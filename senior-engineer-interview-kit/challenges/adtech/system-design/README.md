# Adtech System Design: Attribution and Budget Pacing Platform

## Scenario

Design an ad attribution and campaign budget pacing platform that receives impressions, clicks, conversions, and billing events at high volume.

Advertisers need near-real-time campaign reporting, fraud filtering, spend tracking, and budget enforcement. The platform should handle Kafka-style event streams, retries, duplicate events, delayed conversions, and operational reconciliation.

## Requirements

Your design should include:

- Impression ingestion
- Click tracking
- Conversion attribution
- Campaign budget management
- Event deduplication
- Fraud detection
- Real-time reporting
- Batch reconciliation
- Billing
- Kafka-style event streams
- Data warehouse or analytics store
- Low-latency APIs
- High-volume ingestion
- Observability

## Discussion Prompts

Explain:

- Services and ownership boundaries
- Data flow from ingestion to reporting
- Event schema and event versioning
- Attribution model
- Deduplication strategy
- Budget enforcement
- Race conditions around spend
- Fraud detection
- Storage choices
- Reporting model
- Scaling approach
- Failure handling
- Backpressure strategy

## Deliverable

Whiteboard or describe the architecture. Be specific about the low-latency path, the analytical path, and where correctness controls live.

## Time Expectation

45 to 60 minutes.

## Evaluation Focus

- High-volume event ingestion design
- Budget correctness under retries and concurrency
- Attribution tradeoffs
- Analytical storage choices
- Fraud and deduplication thinking
- Observability and replay strategy
- Communication of tradeoffs
