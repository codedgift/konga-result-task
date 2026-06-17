# Senior Engineer Interview Kit

This repository contains six senior-level interview question sets for engineers working on fintech and adtech platforms. It is designed to be usable immediately by interviewers and approachable for candidates during live or take-home technical sessions.

The kit covers payment orchestration, wallet ledgers, settlement correctness, event-driven ingestion, campaign attribution, budget pacing, idempotency, debugging, observability, and production tradeoffs.

## Challenges

| Area | Challenge | Suggested time |
| --- | --- | --- |
| Fintech | System design: payment orchestration and wallet ledger | 45 to 60 minutes |
| Fintech | Mini app: idempotent internal wallet transfer | 10 to 15 minutes |
| Fintech | Bug hunt: settlement callback correctness | 20 to 30 minutes |
| Adtech | System design: attribution and budget pacing platform | 45 to 60 minutes |
| Adtech | Mini app: click attribution and spend deduction | 10 to 15 minutes |
| Adtech | Bug hunt: campaign budget pacing under retries and day boundaries | 20 to 30 minutes |

## Setup

```bash
npm install
```

Run all challenge tests:

```bash
npm test
```

Some starter tests are expected to fail before a candidate completes TODOs or fixes the bug-hunt defects. That is intentional.

## Run One Challenge

```bash
npm run test:fintech-mini
npm run test:fintech-bug-hunt
npm run test:adtech-mini
npm run test:adtech-bug-hunt
```

## Recommended Interview Flow

1. Start with one system design question.
2. Pick either fintech or adtech depending on the role.
3. Give the candidate one mini-app task.
4. Give the candidate one bug-hunt task.
5. Spend the final 10 minutes on tradeoffs, testing, observability, and production hardening.

## How Interviewers Should Use This Repo

Use the candidate-facing README files inside each challenge folder during the interview. Keep the `answers/` directory private. It contains reference solutions, grading guidance, follow-up prompts, and common mistakes.

For live interviews, start from a clean copy of the repository, share only the relevant challenge folder, and ask the candidate to explain their reasoning as they work. The goal is not just correctness; the goal is to observe judgment, communication, debugging style, and production instincts.

## How Candidates Should Use This Repo

Read the README for the assigned challenge first. Then inspect the starter code and tests. Make the smallest practical changes that satisfy the requirements while preserving clear, maintainable code.

The mini-app challenges contain TODO markers. The bug-hunt challenges contain existing code with subtle defects. Do not rewrite everything unless the interviewer explicitly asks you to.

## Evaluation Dimensions

- Correctness
- Simplicity
- Production awareness
- Domain understanding
- Testing mindset
- Debugging depth
- Communication
- Security and reliability awareness

## Coding Standards

- Use TypeScript strict mode.
- Use clear interfaces and types.
- Use integer minor units for money.
- Avoid external service dependencies.
- Keep challenge code readable.
- Add comments only where useful.
- Do not over-engineer.
- Make the code realistic enough for a senior engineer interview.

## Repository Layout

```text
challenges/
  fintech/
    system-design/
    mini-app/
    bug-hunt/
  adtech/
    system-design/
    mini-app/
    bug-hunt/
shared/
answers/
```

The `answers/` directory is ignored by Git and should be distributed only to interviewers.
