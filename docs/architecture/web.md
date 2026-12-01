---
title: Website
sidebar_position: 6
---

# Website

**caretosher.com** is a handful of static HTML pages in [`web/site/`](https://github.com/care-giver-app/caregiver-v2/tree/main/web/site): the home
page, `/privacy`, `/terms`, `/support` and a 404 page. The App Store listing links to the privacy,
terms and support pages, so **those three URLs must keep working**.

[`infra/lib/web-stack.ts`](https://github.com/care-giver-app/caregiver-v2/blob/main/infra/lib/web-stack.ts) uploads `web/site/` to an S3 bucket and
serves it through CloudFront with its own certificate. A small CloudFront function maps `/privacy`
to `/privacy/index.html`. Prod serves `caretosher.com` and `www.caretosher.com`; dev serves
`dev.caretosher.com`.

To change a page, edit the HTML and merge. The deploy uploads it and clears CloudFront's cache.

A web version of the app has not been started.
[ADR 0009](../decisions/0009-language-and-framework-choices.md) picked Next.js for it.
