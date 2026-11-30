---
title: "Challenge: The API changed and every test stayed green"
description: "A backend team renamed a field and the mobile app broke in production, but your 120 API tests all passed. Find the gap and close it with schema validation."
type: "Challenge"
access: "free"
topic: "API"
level: "Intermediate"
---

## The problem

On Friday the backend team renamed `amount` to `totalAmount` in the `GET /orders/{id}` response. On Monday the mobile app showed every order as ₹0 and support was flooded. Your API suite (Rest Assured, 120 tests) passed the whole time.

A typical test from the suite:

```java
@Test
public void getOrderReturns200() {
    given().pathParam("id", 1042)
    .when().get("/orders/{id}")
    .then().statusCode(200)
           .body("id", equalTo(1042))
           .body("status", notNullValue());
}
```

## Your task

1. Explain why the suite did not catch the change.
2. Add a check that would have failed on Friday.
3. Suggest a process change so it is caught before it is merged.

## Hints

- What does the test assert about fields it does not mention?
- Who depends on the shape of this response?

## Solution

**Why it passed.** The test checks the status code and two fields. It says nothing about `amount`, so removing or renaming it changes nothing for the test. Many API suites are like this: lots of tests, each checking a status code and one or two values. They prove the endpoint answers, not that it keeps its **contract**.

**Add JSON Schema validation.** Save the agreed contract as a schema, `src/test/resources/schemas/order.json`:

```json
{
  "type": "object",
  "required": ["id", "status", "amount", "currency", "items"],
  "properties": {
    "id": { "type": "integer" },
    "status": { "enum": ["PLACED", "PAID", "SHIPPED", "CANCELLED"] },
    "amount": { "type": "number", "minimum": 0 },
    "currency": { "type": "string", "pattern": "^[A-Z]{3}$" },
    "items": { "type": "array", "minItems": 1 }
  },
  "additionalProperties": false
}
```

Validate it in the test (needs the `json-schema-validator` dependency from Rest Assured):

```java
import static io.restassured.module.jsv.JsonSchemaValidator.matchesJsonSchemaInClasspath;

@Test
public void orderMatchesContract() {
    given().pathParam("id", 1042)
    .when().get("/orders/{id}")
    .then().statusCode(200)
           .body(matchesJsonSchemaInClasspath("schemas/order.json"));
}
```

On Friday this fails twice: `amount` is missing (required), and `totalAmount` is an unexpected extra property.

**Process change.** Run the contract tests in the backend's pull request pipeline, not only in the QA nightly run. For teams with several consumers (web, mobile, partners), consumer-driven contract testing with a tool like Pact lets each consumer publish what it needs, and the provider build fails if it breaks any consumer.

## Interview angle

When asked "How do you test APIs?", go beyond status codes: positive and negative cases, **schema or contract validation**, auth, boundary values, and idempotency. Then tell this story: "Our suite was green while production broke; we added schema validation and ran it in the backend PR pipeline."
