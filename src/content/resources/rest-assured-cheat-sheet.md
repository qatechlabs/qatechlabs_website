---
title: "Rest Assured Cheat Sheet (Java)"
description: "given/when/then requests, validations with Hamcrest and JSONPath, POJOs, auth, specs, schema checks and logging."
type: "Cheat sheet"
access: "free"
topic: "API"
---

## Dependencies (Maven)

```xml
<dependency><groupId>io.rest-assured</groupId><artifactId>rest-assured</artifactId><version>5.x.x</version><scope>test</scope></dependency>
<dependency><groupId>io.rest-assured</groupId><artifactId>json-schema-validator</artifactId><version>5.x.x</version><scope>test</scope></dependency>
<dependency><groupId>com.fasterxml.jackson.core</groupId><artifactId>jackson-databind</artifactId><version>2.x.x</version></dependency>
```

```java
import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;
```

## Basic requests

```java
given().baseUri("https://api.example.com")
.when().get("/users/2")
.then().statusCode(200).body("data.first_name", equalTo("Janet"));

given().contentType(ContentType.JSON).body("{\"name\":\"Asha\",\"job\":\"QA\"}")
.when().post("/users")
.then().statusCode(201).body("id", notNullValue());

given().pathParam("id", 2).queryParam("expand", "orders")
.when().put("/users/{id}")
.then().statusCode(200);

when().delete("/users/2").then().statusCode(204);
```

## Validations

```java
.then()
  .statusCode(200)
  .contentType(ContentType.JSON)
  .header("Cache-Control", containsString("no-store"))
  .time(lessThan(1500L))
  .body("data.size()", greaterThan(0))
  .body("data.email", hasItem("asha@test.com"))
  .body("data.find { it.id == 7 }.first_name", equalTo("Michael"))
  .body("total", equalTo(12));
```

## Extract values

```java
Response res = given().get("/users?page=2");
int total = res.path("total");
String email = res.jsonPath().getString("data[0].email");
List<String> names = res.jsonPath().getList("data.first_name");

String token = given().body(creds).post("/login").then().extract().path("token");
```

## POJOs (serialization and deserialization)

```java
public class User { public String name; public String job; /* getters, setters */ }

User u = new User(); u.name = "Asha"; u.job = "QA";
User created = given().contentType(ContentType.JSON).body(u)
    .post("/users").then().statusCode(201).extract().as(User.class);
```

## Authentication

```java
given().auth().preemptive().basic("user", "pass");
given().auth().oauth2(token);
given().header("Authorization", "Bearer " + token);
given().header("x-api-key", System.getenv("API_KEY"));
```

## Request and response specifications

```java
RequestSpecification req = new RequestSpecBuilder()
    .setBaseUri(Config.baseUrl())
    .setContentType(ContentType.JSON)
    .addHeader("Authorization", "Bearer " + token)
    .addFilter(new AllureRestAssured())
    .build();

ResponseSpecification ok = new ResponseSpecBuilder()
    .expectStatusCode(200).expectContentType(ContentType.JSON).build();

given().spec(req).get("/orders").then().spec(ok);
```

## JSON schema validation

```java
.then().body(JsonSchemaValidator.matchesJsonSchemaInClasspath("schemas/user.json"));
```

## Files and forms

```java
given().multiPart("file", new File("data/invoice.pdf")).post("/upload");
given().formParam("username", "qa").formParam("password", "x").post("/login");
```

## Logging

```java
given().log().all()            // request
.then().log().ifValidationFails();
RestAssured.enableLoggingOfRequestAndResponseIfValidationFails();
```

## Framework layout that scales

```text
src/test/java
  ├─ config/        Config.java (env, base URLs from properties or env vars)
  ├─ endpoints/     Routes.java (paths), UserEndpoints.java (calls)
  ├─ payloads/      User.java (POJOs), UserFactory.java (test data builders)
  ├─ tests/         UserTests.java (TestNG tests, only assertions here)
  └─ utils/         SpecFactory.java, ExtentListener.java
src/test/resources
  ├─ schemas/       user.json
  └─ testng.xml
```
