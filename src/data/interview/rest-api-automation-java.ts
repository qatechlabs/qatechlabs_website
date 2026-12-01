/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'HTTP and REST refresher': [
    ['What is REST?', 'An architectural style where resources are identified by URLs and manipulated with HTTP methods, with stateless requests and usually JSON representations.'],
    ['PUT vs PATCH vs POST?', 'POST creates a resource. PUT replaces it completely. PATCH updates only the fields sent.'],
    ['What do 200, 201, 204, 400, 401, 403, 404, 500 mean?', 'OK, Created, No Content, Bad Request, Unauthorized (no valid auth), Forbidden (no permission), Not Found, Internal Server Error.'],
  ],
  'Java essentials for API automation': [
    ['What is a POJO?', 'A plain Java class with private fields, getters and setters, used to represent request and response bodies.'],
    ['Why use a Map for payloads?', 'Quick for small or dynamic bodies: Map<String, Object> converts to JSON automatically. POJOs are better for large, typed bodies.'],
    ['What is a checked exception you will meet in API tests?', 'IOException when reading payload files; handle it with try-with-resources or declare it.'],
  ],
  'Project setup': [
    ['What dependencies do you need?', 'rest-assured, testng (or JUnit), jackson-databind for JSON mapping, json-schema-validator, and a reporting library.'],
    ['Why Rest Assured over Postman?', 'Tests live in code next to the app, run in CI, support complex logic, data-driven runs and reuse in a framework.'],
    ['What does a basic Rest Assured test look like?', 'given().baseUri(url).when().get("/users/2").then().statusCode(200).body("data.id", equalTo(2));'],
  ],
  'given / when / then': [
    ['What goes in given, when and then?', 'given: setup (headers, params, body, auth). when: the request (get, post). then: validations (status, body, headers).'],
    ['How do you set a base URI for all tests?', 'RestAssured.baseURI = "..." in a @BeforeClass, or better, a RequestSpecification.'],
    ['How do you get the response as a String?', 'Response res = given()...get(); String body = res.asString(); or res.getBody().asPrettyString().'],
  ],
  'POST, PUT, PATCH, DELETE': [
    ['How do you send a POST with a JSON body?', 'given().contentType(ContentType.JSON).body(payload).when().post("/users").then().statusCode(201);'],
    ['How do you verify a DELETE worked?', 'Check the DELETE status (200 or 204), then GET the same id and expect 404.'],
    ['Which status should a successful POST return?', 'Usually 201 Created, often with the new resource in the body or a Location header.'],
  ],
  'Params, headers and cookies': [
    ['Path param vs query param?', 'Path params identify a resource (/users/{id}). Query params filter or modify (/users?page=2).'],
    ['How do you send headers?', '.header("X-Api-Key", key) or .headers(map). Content-Type and Accept are common ones.'],
    ['How do you upload a file?', '.multiPart("file", new File("invoice.pdf")) with a multipart/form-data request.'],
  ],
  'Logging and debugging': [
    ['How do you log requests and responses?', '.log().all() on given and then, or .log().ifValidationFails() to log only when a test fails.'],
    ['A test fails with 415. What does it mean?', 'Unsupported Media Type: usually the Content-Type header is missing or wrong.'],
    ['How do you debug a 500 error?', 'Log the full request, check the payload against the API spec, reproduce in Postman, and share the request and response with developers.'],
  ],
  'Status, headers and response time': [
    ['How do you validate response time?', '.then().time(lessThan(2000L)) checks the response came back in under 2 seconds.'],
    ['How do you validate a header?', '.then().header("Content-Type", containsString("application/json")).'],
    ['Is response time in functional tests a performance test?', 'No. It is a basic sanity check. Real performance testing needs load tools like JMeter or k6.'],
  ],
  'JSONPath and Hamcrest': [
    ['How do you read a nested value?', 'JsonPath: response.jsonPath().getString("data.address.city") or body("data.address.city", equalTo("Pune")).'],
    ['How do you check an array contains a value?', 'body("data.name", hasItem("Rahul")) or hasItems for several values.'],
    ['How do you find an item in an array by condition?', 'Groovy GPath: body("data.find { it.id == 5 }.name", equalTo("Asha")).'],
  ],
  'JSON schema validation': [
    ['What is JSON schema validation?', 'Validating the structure of a response: required fields, types and formats, against a schema file. It catches contract changes.'],
    ['How do you do it in Rest Assured?', '.then().body(matchesJsonSchemaInClasspath("schemas/user.json")).'],
    ['Schema validation vs value assertions?', 'Schema checks structure for every field. Value assertions check business-specific values. Use both.'],
  ],
  'Extracting values': [
    ['How do you extract a value for the next request?', 'int id = given()...post().then().extract().path("id");'],
    ['How do you convert a response to a POJO?', 'User user = response.as(User.class); with Jackson on the classpath.'],
    ['What is deserialization?', 'Converting JSON text into a Java object. Serialization is the reverse.'],
  ],
  'Payloads from String, Map and files': [
    ['Ways to send a request body?', 'A JSON string, a Map, a POJO, or a file (new File("payload.json")).'],
    ['Which one do you prefer and why?', 'POJOs for typed, reusable payloads; files for large fixed payloads; Maps for quick dynamic tests.'],
    ['How do you change one field in a JSON file payload?', 'Read it into a Map or POJO with Jackson, change the field, then send it.'],
  ],
  'POJOs with Jackson': [
    ['What does @JsonProperty do?', 'Maps a Java field to a differently named JSON field, e.g. firstName to first_name.'],
    ['How do you ignore unknown fields in a response?', '@JsonIgnoreProperties(ignoreUnknown = true) on the class, so new fields do not break tests.'],
    ['How do you model nested JSON?', 'Create a class for each nested object and use it as a field type; lists become List<Item>.'],
  ],
  'Builder pattern for test data': [
    ['What is the Builder pattern?', 'A way to create objects step by step with readable chained methods and defaults: User.builder().name("Asha").role("admin").build().'],
    ['Why use it for test data?', 'Each test sets only what matters to it and inherits sensible defaults, which keeps tests short.'],
    ['How do you generate realistic random data?', 'Use a library like JavaFaker or Datafaker for names, emails, addresses, plus timestamps for uniqueness.'],
  ],
  'Authentication': [
    ['Basic auth vs Bearer token?', 'Basic sends base64 username:password on every request. Bearer sends a token from a login or OAuth flow, which can expire and be revoked.'],
    ['How do you use a Bearer token in Rest Assured?', '.header("Authorization", "Bearer " + token), or .auth().oauth2(token).'],
    ['Explain the OAuth 2.0 client credentials flow.', 'The client sends its id and secret to the token endpoint, receives an access token, and sends it with API calls until it expires.'],
  ],
  'Specifications and chaining': [
    ['What is a RequestSpecification?', 'A reusable setup (base URI, headers, auth, content type) built once with RequestSpecBuilder and passed to given().spec(...).'],
    ['What is a ResponseSpecification?', 'Reusable checks such as status 200 and JSON content type, applied with then().spec(...).'],
    ['How do you chain create, update and delete?', 'Extract the id from POST, use it as a path param in PUT and DELETE, then confirm with GET returning 404.'],
  ],
  'Practice day': [
    ['What negative tests do you write for a create-user API?', 'Missing required fields, wrong types, invalid email, duplicate user, too long values, no auth, wrong auth and wrong method.'],
    ['How do you test pagination?', 'Check page size, total counts, first and last pages, out-of-range page, and that items do not repeat across pages.'],
    ['How do you test idempotency?', 'Send the same PUT or DELETE twice and check the result and state are the same.'],
  ],
  'Layered framework': [
    ['Describe a layered API framework.', 'Config layer (env URLs), endpoints/routes, request builders and specs, POJO models, service classes per resource, and tests that call services and assert.'],
    ['Why separate endpoints from tests?', 'If a URL changes, you fix it in one place, and tests read like business actions.'],
    ['How do you handle multiple environments?', 'Properties per env and a -Denv flag that picks base URLs and credentials.'],
  ],
  'Data-driven tests': [
    ['How do you run one API test with many data sets?', 'A TestNG @DataProvider that returns rows from Excel, JSON or CSV.'],
    ['Where should test data come from?', 'Generated in code for uniqueness, external files for business cases, never shared production data.'],
    ['How do you clean up created data?', 'Track created ids and delete them in an @AfterMethod or @AfterClass.'],
  ],
  'Reports and logs': [
    ['How do you add request and response logs to a report?', 'Use a filter (RequestLoggingFilter / custom Filter) that writes to a stream, then attach it to Extent or Allure.'],
    ['What is a Rest Assured filter?', 'A hook that runs around every request, used for logging, auth or reporting.'],
    ['What does a good API test report show?', 'Endpoint, method, status, time, request and response bodies for failures, and environment.'],
  ],
  'API + Selenium UI in one framework and Jenkins': [
    ['Why combine API and UI tests?', 'Use APIs to set up data and verify backend state, and UI only for user journeys, giving faster and more reliable suites.'],
    ['How do you run the API suite in Jenkins?', 'Maven job or pipeline running mvn test -Denv=qa, publishing the report, triggered on push and nightly.'],
    ['What is the test pyramid?', 'Many fast unit tests, a solid layer of API tests, and few UI end-to-end tests at the top.'],
  ],
  'Capstone: user and order APIs': [
    ['What did your capstone cover?', 'CRUD for users and orders, auth, chaining, schema checks, negative tests, data-driven runs and CI reports.'],
    ['How did you validate an order total?', 'Calculate the expected total from item prices and quantities in the test, then compare with the API total.'],
    ['What bug did your tests find?', 'Describe one with STAR, e.g. the API accepted negative quantities, found by a boundary data-driven test.'],
  ],
  'Framework walkthrough': [
    ['Explain your API framework in two minutes.', 'Java, Rest Assured, TestNG, Maven; specs for setup, POJOs with builders, service layer per resource, schema validation, data-driven tests, Extent/Allure reports, Jenkins pipeline.'],
    ['How do you handle token expiry in long runs?', 'Fetch the token once per suite, cache it with its expiry, and refresh it in a filter when it is close to expiring.'],
    ['What would you add next?', 'Contract tests, mocking with WireMock, and performance checks with a dedicated tool.'],
  ],
  'Interview prep and mock': [
    ['How do you test an API with no documentation?', 'Inspect browser network calls, talk to developers, read the code or Swagger if any, and document what you learn as you test.'],
    ['What is the difference between SOAP and REST?', 'SOAP is a protocol using XML envelopes and strict WSDL contracts. REST is a style using HTTP methods and usually JSON, lighter and more common.'],
    ['Tell me about yourself.', 'Two minutes: background, API stack, framework you built, one result with numbers, and why this role.'],
  ],
};
