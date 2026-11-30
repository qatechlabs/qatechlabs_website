---
title: "Postman Cheat Sheet: Variables, Scripts and Newman"
description: "Variable scopes, pre-request and test scripts, chaining requests, schema checks, data-driven runs and Newman commands."
type: "Cheat sheet"
access: "free"
topic: "API"
---

## Variable scopes (narrowest wins)

| Scope | Use for | Set in script |
| --- | --- | --- |
| Local | One request run | `pm.variables.set('x', 1)` |
| Data | Row from CSV/JSON in a runner | read with `pm.iterationData.get('x')` |
| Environment | Per environment: dev, QA, prod | `pm.environment.set('token', t)` |
| Collection | Shared by the collection | `pm.collectionVariables.set('id', 5)` |
| Global | Everywhere (avoid) | `pm.globals.set('x', 1)` |

Use them as `{{baseUrl}}/users/{{userId}}`. Built-in dynamic values: `{{$guid}}`, `{{$timestamp}}`, `{{$randomEmail}}`, `{{$randomFirstName}}`, `{{$randomInt}}`.

## Test scripts

```js
pm.test('status is 200', () => pm.response.to.have.status(200));
pm.test('responds in under 800 ms', () => pm.expect(pm.response.responseTime).to.be.below(800));
pm.test('JSON content type', () => pm.response.to.have.header('Content-Type', /json/));

const body = pm.response.json();
pm.test('user has the right name', () => pm.expect(body.name).to.eql('Asha'));
pm.test('items is a non-empty array', () => pm.expect(body.items).to.be.an('array').that.is.not.empty);
pm.test('every item has an id', () => body.items.forEach((i) => pm.expect(i).to.have.property('id')));
```

## Chaining requests

```js
// Tests tab of "Login"
pm.environment.set('token', pm.response.json().accessToken);

// Tests tab of "Create order"
pm.collectionVariables.set('orderId', pm.response.json().id);
```

Next requests use `Authorization: Bearer {{token}}` and `{{baseUrl}}/orders/{{orderId}}`. Or set the auth once on the collection and let requests inherit it.

## Pre-request scripts

```js
pm.variables.set('email', `qa+${Date.now()}@test.com`);
pm.variables.set('today', new Date().toISOString().slice(0, 10));

// Refresh the token if missing
if (!pm.environment.get('token')) {
  pm.sendRequest({
    url: pm.environment.get('baseUrl') + '/auth/login',
    method: 'POST',
    header: { 'Content-Type': 'application/json' },
    body: { mode: 'raw', raw: JSON.stringify({ email: 'qa@test.com', password: pm.environment.get('password') }) },
  }, (err, res) => pm.environment.set('token', res.json().accessToken));
}
```

## JSON schema validation

```js
const schema = {
  type: 'object',
  required: ['id', 'name', 'email'],
  properties: {
    id: { type: 'integer' },
    name: { type: 'string' },
    email: { type: 'string', format: 'email' },
  },
};
pm.test('matches schema', () => pm.response.to.have.jsonSchema(schema));
```

## Control the run order

```js
postman.setNextRequest('Get order');  // jump
postman.setNextRequest(null);         // stop the run
```

## Data-driven runs

`users.csv`

```text
email,password,expectedStatus
admin@test.com,Admin@123,200
wrong@test.com,nope,401
```

Use `{{email}}` in the body and `pm.iterationData.get('expectedStatus')` in tests. Select the file in the Collection Runner.

## Newman (command line)

```bash
npm install -g newman newman-reporter-htmlextra
newman run collection.json -e qa.postman_environment.json
newman run collection.json -e qa.json -d users.csv -n 2
newman run collection.json -e qa.json -r cli,htmlextra --reporter-htmlextra-export reports/api.html
newman run "https://api.getpostman.com/collections/<id>?apikey=$POSTMAN_API_KEY"
```

Exit code is non-zero when any test fails, so CI marks the build red.

## Good habits

- Keep secrets in environment variables marked secret, never in the collection
- One folder per resource (Users, Orders), requests named by intent ("Create order with coupon")
- Every request has at least status and key-value assertions
- Clean up data you create (a DELETE at the end of the folder)
