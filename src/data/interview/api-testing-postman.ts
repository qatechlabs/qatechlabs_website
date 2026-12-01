/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'How the web talks': [
    ['What is an API?', 'An interface that lets two programs talk. The client sends a request and the server returns a response, usually JSON over HTTP.'],
    ['REST vs SOAP vs GraphQL?', 'REST uses resources and HTTP methods. SOAP uses XML envelopes with strict contracts. GraphQL uses one endpoint where the client asks exactly for the fields it needs.'],
    ['Why test APIs and not just the UI?', 'APIs are faster to test, catch bugs earlier, cover business rules directly and are less brittle than UI tests.'],
  ],
  'HTTP in depth': [
    ['What are the main HTTP methods?', 'GET reads, POST creates, PUT replaces, PATCH partly updates, DELETE removes.'],
    ['401 vs 403?', '401 means not authenticated (missing or bad credentials). 403 means authenticated but not allowed.'],
    ['What are HTTP headers? Give examples.', 'Metadata sent with requests and responses: Content-Type, Accept, Authorization, Cache-Control, Set-Cookie.'],
  ],
  'JSON and XML': [
    ['What data types does JSON support?', 'String, number, boolean, null, object and array.'],
    ['JSON vs XML?', 'JSON is lighter and maps naturally to objects. XML is more verbose, supports attributes and namespaces, and is used by SOAP.'],
    ['How do you read a nested value in Postman?', 'const data = pm.response.json(); data.user.address.city; arrays use indexes like data.items[0].name.'],
  ],
  'Workspaces and collections': [
    ['What is a collection?', 'A group of saved requests, with folders, variables, auth and scripts, that can be run together and shared.'],
    ['How do you share collections with the team?', 'Use a team workspace, or export the collection JSON and commit it to Git.'],
    ['What is a workspace?', 'A space that holds collections, environments and APIs, personal or shared with a team.'],
  ],
  'All request types': [
    ['How do you send a JSON body?', 'Body tab, raw, choose JSON, paste the payload. Postman sets Content-Type to application/json.'],
    ['form-data vs x-www-form-urlencoded?', 'form-data supports files and is multipart. urlencoded sends key=value pairs in the body without files.'],
    ['How do you verify a resource was deleted?', 'Send the DELETE, then GET the same id and expect 404.'],
  ],
  'API docs and Swagger': [
    ['What is Swagger / OpenAPI?', 'A standard way to describe APIs: endpoints, parameters, request and response schemas and auth. Tools generate docs and tests from it.'],
    ['How do you import an API into Postman?', 'Import the OpenAPI file or URL; Postman creates a collection with every endpoint.'],
    ['What do you check first when reading API docs?', 'Base URL, auth method, required fields, response codes and error formats.'],
  ],
  'Variables and environments': [
    ['What variable scopes does Postman have?', 'Global, collection, environment, data and local. The narrowest scope wins.'],
    ['Why use environments?', 'To run the same collection against dev, QA and prod by switching base URLs and credentials, without editing requests.'],
    ['How do you generate random data?', 'Dynamic variables like {{$randomEmail}}, {{$guid}} and {{$timestamp}}.'],
  ],
  'Practice day': [
    ['How do you avoid hard-coded values in requests?', 'Replace URLs, ids and tokens with {{variables}} set in environments or scripts.'],
    ['What is the difference between initial and current value?', 'The initial value is synced and shared; the current value stays local. Keep secrets in current values only.'],
    ['How do you organise a big collection?', 'Folders per resource or flow, consistent names, shared auth at collection level, and descriptions on requests.'],
  ],
  'Auth types': [
    ['Which auth types does Postman support?', 'No auth, API key, Bearer token, Basic auth, Digest, OAuth 1.0 and 2.0, AWS signature and more.'],
    ['What is a JWT?', 'A signed token with three base64 parts (header, payload, signature) carrying claims such as user id and expiry.'],
    ['How do you reuse a token across requests?', 'Save it from the login response into a variable and set Bearer {{token}} at collection level.'],
  ],
  'OAuth 2.0': [
    ['Explain OAuth 2.0 in simple words.', 'A way to get an access token from an authorisation server so an app can call an API on a user\'s behalf without seeing their password.'],
    ['Access token vs refresh token?', 'The access token is short-lived and used on calls. The refresh token is longer-lived and used to get a new access token.'],
    ['What OAuth grant types do you know?', 'Authorization code (with PKCE), client credentials, and the older password and implicit grants.'],
  ],
  'Test scripts': [
    ['How do you assert a status code?', 'pm.test("Status is 200", () => pm.response.to.have.status(200));'],
    ['How do you check a body value?', 'pm.test("name", () => pm.expect(pm.response.json().name).to.eql("Asha"));'],
    ['How do you check response time?', 'pm.expect(pm.response.responseTime).to.be.below(1000);'],
  ],
  'Pre-request scripts and chaining': [
    ['What is a pre-request script?', 'JavaScript that runs before the request, e.g. to generate data, compute a signature or fetch a token.'],
    ['How do you chain requests?', 'In the first request\'s tests, pm.environment.set("userId", pm.response.json().id); then use {{userId}} in the next request.'],
    ['How do you control request order in a run?', 'Requests run in collection order; pm.execution.setNextRequest("name") can jump or stop (null).'],
  ],
  'Schema validation': [
    ['How do you validate a schema in Postman?', 'Define a JSON schema in the script and use pm.response.to.have.jsonSchema(schema).'],
    ['Why validate schema?', 'It catches missing fields and wrong types that individual value checks miss.'],
    ['What negative tests do you run?', 'Missing fields, wrong types, invalid tokens, wrong methods and non-existent ids, checking status and error messages.'],
  ],
  'Runner and Newman': [
    ['How do you run a collection with different data?', 'Collection Runner with a CSV or JSON data file; each row is one iteration, read with {{column}} or pm.iterationData.'],
    ['What is Newman?', 'Postman\'s command-line runner: newman run collection.json -e env.json -d data.csv -r htmlextra. Used in CI.'],
    ['How do you run Postman tests in CI?', 'Export or fetch the collection, run it with Newman in a Jenkins or GitHub Actions job, and publish the HTML report.'],
  ],
  'Mocks, monitors and interview prep': [
    ['What is a mock server?', 'A fake API returning saved example responses, so front-end and tests can work before the real API exists.'],
    ['What is a monitor?', 'A scheduled cloud run of a collection that alerts you when checks fail.'],
    ['How do you write a good API bug report?', 'Endpoint, method, headers, body, expected vs actual status and body, environment, and a cURL or collection link to reproduce.'],
  ],
  'Mini project and presentation': [
    ['Walk me through your Postman project.', 'Collection structure, environments, auth, chained flows, assertions and schema checks, data-driven run and Newman report.'],
    ['How did you decide what to test?', 'Main CRUD flows first, then auth, validations, negative and boundary cases.'],
    ['What is your next step after Postman?', 'Code-based API automation with Rest Assured or Playwright, to build frameworks that run in CI.'],
  ],
};
