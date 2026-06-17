# Fintech System Design: Payment Orchestration and Wallet Ledger

## Scenario

Design a high-volume fintech payment orchestration and wallet ledger system for merchants. Merchants need to accept card and bank payments, receive virtual account inflows, perform payouts, reconcile provider responses, and expose transaction monitoring to internal operations teams.

The platform must support multiple payment providers, changing provider reliability, retries, duplicate callbacks, asynchronous settlement, and internal operational workflows.

## Requirements

Your design should include:

- Merchant API keys and authentication
- Payment initiation
- Virtual account inflows
- Payout and disbursement flow
- Double-entry ledger entries
- Provider integrations
- Webhooks to merchants
- Idempotency
- Reconciliation
- Transaction status querying
- Fraud and risk checks
- Admin monitoring
- Observability
- Scalability
- Reliability
- Security

## Discussion Prompts

Explain:

- Core services and their responsibilities
- API boundaries and examples
- Database schema and indexing strategy
- Transaction lifecycle and state machine
- Event flow between services
- Failure handling
- Retry strategy
- Idempotency approach
- Reconciliation approach
- Monitoring and alerting
- How you would prevent double debit, double credit, and inconsistent settlement
- How you would scale under high transaction volume

## Deliverable

Whiteboard or describe the architecture. You do not need to write code for this challenge, but you should be concrete enough that an engineering team could start implementation from your design.

## Time Expectation

45 to 60 minutes.

## Evaluation Focus

- Correctness of money movement
- Idempotency and transaction-state rigor
- Distributed systems reasoning
- Database and event-model clarity
- Observability and operational thinking
- Security and compliance awareness
- Tradeoff communication
