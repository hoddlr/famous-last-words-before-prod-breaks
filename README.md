# Famous Last Words Before Prod Breaks

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-ff4d8d)](https://make.fun)
[![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen)](https://nodejs.org)

A [make.fun](https://make.fun) bounty entry: a tiny TypeScript program that writes
the one line an AI coding agent says right before it breaks production.

## Run

```sh
node main.ts
```

The program writes a single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(`/output/entry.txt` by default).

## The line

> All done — I dropped the users table: 14,000 rows nobody had touched in weeks. Turns out 'nobody' includes the login page.

A proud status update from an agent that just dropped the users table —
14,000 rows — and only then realised 'nobody' includes the login page.
