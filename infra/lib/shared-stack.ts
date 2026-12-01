import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as appconfig from 'aws-cdk-lib/aws-appconfig';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as cognito from 'aws-cdk-lib/aws-cognito';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { flagContent } from './appconfig-content';

export type Stage = 'dev' | 'prod';

export type V1Entity =
  | 'user'
  | 'device'
  | 'team'
  | 'membership'
  | 'invitation'
  | 'receiver'
  | 'care-instructions'
  | 'tracker'
  | 'schedule'
  | 'entry'
  | 'journal-note'
  | 'coverage-schedule'
  | 'assignment';

interface V1TableSpec {
  pk: string;
  sk?: string;
  ttl?: string;
  indexes?: { name: string; pk: string; sk?: string }[];
}

// Keys and indexes per docs/decisions/0012-target-data-model.md.
const v1TableSpecs: Record<V1Entity, V1TableSpec> = {
  user: { pk: 'user_id', indexes: [{ name: 'email-index', pk: 'email' }] },
  device: { pk: 'user_id', sk: 'device_id' },
  team: { pk: 'team_id' },
  membership: {
    pk: 'user_id',
    sk: 'team_id',
    indexes: [{ name: 'team-index', pk: 'team_id', sk: 'user_id' }],
  },
  invitation: {
    pk: 'code',
    ttl: 'expires_at',
    indexes: [
      { name: 'team-index', pk: 'team_id' },
      { name: 'email-index', pk: 'email' },
    ],
  },
  receiver: {
    pk: 'receiver_id',
    indexes: [{ name: 'team-index', pk: 'team_id', sk: 'created_at' }],
  },
  'care-instructions': { pk: 'receiver_id' },
  tracker: {
    pk: 'tracker_id',
    indexes: [{ name: 'receiver-index', pk: 'receiver_id', sk: 'created_at' }],
  },
  schedule: {
    pk: 'schedule_id',
    indexes: [{ name: 'tracker-index', pk: 'tracker_id', sk: 'created_at' }],
  },
  entry: {
    pk: 'entry_id',
    indexes: [
      { name: 'tracker-time', pk: 'tracker_id', sk: 'timeline_at' },
      { name: 'receiver-time', pk: 'receiver_id', sk: 'timeline_at' },
      { name: 'open-index', pk: 'receiver_id', sk: 'open_at' },
      { name: 'schedule-index', pk: 'schedule_id', sk: 'occurrence_at' },
    ],
  },
  'journal-note': {
    pk: 'note_id',
    indexes: [{ name: 'receiver-time', pk: 'receiver_id', sk: 'at' }],
  },
  'coverage-schedule': {
    pk: 'coverage_schedule_id',
    indexes: [{ name: 'receiver-index', pk: 'receiver_id', sk: 'created_at' }],
  },
  assignment: {
    pk: 'assignment_id',
    indexes: [
      { name: 'receiver-time', pk: 'receiver_id', sk: 'starts_at' },
      { name: 'coverage-schedule-index', pk: 'coverage_schedule_id', sk: 'starts_at' },
    ],
  },
};

export interface SharedStackProps extends cdk.StackProps {
  stage: Stage;
}

export class SharedStack extends cdk.Stack {
  public readonly alarmTopic: sns.Topic;
  public readonly appConfigApplicationId: string;
  public readonly appConfigEnvironmentId: string;
  public readonly appConfigProfileId: string;
  /** The ADR 0012 target model: every table the API reads and writes. */
  public readonly v1Tables: Record<V1Entity, dynamodb.Table>;
  public readonly userPool: cognito.UserPool;
  public readonly userPoolClient: cognito.UserPoolClient;

  constructor(scope: Construct, id: string, props: SharedStackProps) {
    super(scope, id, props);

    const stageLabel = props.stage === 'prod' ? 'Prod' : 'Dev';

    this.alarmTopic = new sns.Topic(this, 'AlarmTopic', {
      topicName: `caregiver-${props.stage}-alarms`,
      displayName: `Caregiver ${stageLabel} Alarms`,
    });

    const appConfigApp = new appconfig.CfnApplication(this, 'FlagsApp', {
      name: `caregiver-${props.stage}`,
    });

    const schema = fs.readFileSync(path.join(__dirname, 'appconfig-schema.json'), 'utf-8');

    const profile = new appconfig.CfnConfigurationProfile(this, 'FlagsProfile', {
      applicationId: appConfigApp.ref,
      name: 'flags',
      locationUri: 'hosted',
      type: 'AWS.Freeform',
      validators: [
        {
          type: 'JSON_SCHEMA',
          content: JSON.stringify(JSON.parse(schema)),
        },
      ],
    });

    const env = new appconfig.CfnEnvironment(this, 'FlagsEnv', {
      applicationId: appConfigApp.ref,
      name: props.stage,
    });

    const hostedVersion = new appconfig.CfnHostedConfigurationVersion(this, 'FlagsVersion', {
      applicationId: appConfigApp.ref,
      configurationProfileId: profile.ref,
      contentType: 'application/json',
      content: JSON.stringify(flagContent(props.stage)),
    });

    const strategy = new appconfig.CfnDeploymentStrategy(this, 'FlagsStrategy', {
      name: `caregiver-${props.stage}-all-at-once`,
      deploymentDurationInMinutes: 0,
      growthFactor: 100,
      finalBakeTimeInMinutes: 0,
      replicateTo: 'NONE',
    });

    new appconfig.CfnDeployment(this, 'FlagsDeploy', {
      applicationId: appConfigApp.ref,
      configurationProfileId: profile.ref,
      configurationVersion: hostedVersion.ref,
      environmentId: env.ref,
      deploymentStrategyId: strategy.ref,
    });

    this.appConfigApplicationId = appConfigApp.ref;
    this.appConfigEnvironmentId = env.ref;
    this.appConfigProfileId = profile.ref;

    new cdk.CfnOutput(this, 'AppConfigApplicationId', { value: this.appConfigApplicationId });
    new cdk.CfnOutput(this, 'AppConfigEnvironmentId', { value: this.appConfigEnvironmentId });
    new cdk.CfnOutput(this, 'AppConfigProfileId', { value: this.appConfigProfileId });

    const removalPolicy =
      props.stage === 'prod' ? cdk.RemovalPolicy.RETAIN : cdk.RemovalPolicy.DESTROY;
    const tableBase = {
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy,
      pointInTimeRecoverySpecification: {
        pointInTimeRecoveryEnabled: props.stage === 'prod',
      },
    };
    const s = dynamodb.AttributeType.STRING;

    const v1Tables = {} as Record<V1Entity, dynamodb.Table>;
    for (const [entity, spec] of Object.entries(v1TableSpecs) as [V1Entity, V1TableSpec][]) {
      const id = `V1${entity.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase())}Table`;
      const table = new dynamodb.Table(this, id, {
        ...tableBase,
        tableName: `caregiver-${props.stage}-v1-${entity}`,
        partitionKey: { name: spec.pk, type: s },
        sortKey: spec.sk ? { name: spec.sk, type: s } : undefined,
        timeToLiveAttribute: spec.ttl,
      });
      for (const ix of spec.indexes ?? []) {
        table.addGlobalSecondaryIndex({
          indexName: ix.name,
          partitionKey: { name: ix.pk, type: s },
          sortKey: ix.sk ? { name: ix.sk, type: s } : undefined,
        });
      }
      v1Tables[entity] = table;
    }
    this.v1Tables = v1Tables;

    this.userPool = new cognito.UserPool(this, 'UserPool', {
      userPoolName: `caregiver-${props.stage}`,
      selfSignUpEnabled: true,
      signInAliases: { email: true },
      autoVerify: { email: true },
      // Change email: the old address keeps signing in and receiving mail until
      // the code sent to the new one is confirmed.
      keepOriginal: { email: true },
      standardAttributes: {
        email: { required: true, mutable: true },
        fullname: { required: false, mutable: true },
      },
      passwordPolicy: { minLength: 8, requireLowercase: true, requireDigits: true },
      removalPolicy: props.stage === 'prod' ? cdk.RemovalPolicy.RETAIN : cdk.RemovalPolicy.DESTROY,
    });

    // Public client for the native iOS app (no secret). userSrp is what the app
    // uses; adminUserPassword lets server-side test sign-in mint a token.
    this.userPoolClient = this.userPool.addClient('AppClient', {
      userPoolClientName: `caregiver-${props.stage}-app`,
      authFlows: { userSrp: true, adminUserPassword: true },
      generateSecret: false,
      // A wrong password and an unknown email answer alike, as the PRD's Sign in asks.
      preventUserExistenceErrors: true,
    });

    new cdk.CfnOutput(this, 'UserPoolId', { value: this.userPool.userPoolId });
    new cdk.CfnOutput(this, 'UserPoolClientId', { value: this.userPoolClient.userPoolClientId });

    cdk.Tags.of(this).add('Project', 'Caregiver');
    cdk.Tags.of(this).add('Stage', props.stage);
  }
}
