/**
 * Directory of testing tools. One plain sentence each and a link to the tool's OFFICIAL site only.
 * [name, category, what it is, official url, free: 'open' (open source) | 'free' (free tier) | 'paid']
 */
export type QaTool = [name: string, category: string, what: string, url: string, cost: 'open' | 'free' | 'paid'];

export const toolCategories = ['Web automation', 'Mobile automation', 'API testing', 'Performance', 'Test frameworks', 'CI/CD and environments', 'Security', 'Visual and accessibility', 'Test management', 'AI for testing'] as const;

export const qaTools: QaTool[] = [
  ['Playwright', 'Web automation', 'Browser automation from Microsoft for Chromium, Firefox and WebKit, with auto-waiting, parallel runs and a trace viewer.', 'https://playwright.dev', 'open'],
  ['Selenium', 'Web automation', 'The long-standing standard for driving real browsers from Java, Python, C#, JavaScript and more.', 'https://www.selenium.dev', 'open'],
  ['Cypress', 'Web automation', 'JavaScript end-to-end and component testing that runs inside the browser, with an interactive runner.', 'https://www.cypress.io', 'open'],
  ['WebdriverIO', 'Web automation', 'A JavaScript automation framework for web and mobile built on the WebDriver protocol.', 'https://webdriver.io', 'open'],
  ['Robot Framework', 'Web automation', 'Keyword-driven automation in Python, where tests read like tables of plain-language steps.', 'https://robotframework.org', 'open'],
  ['BrowserStack', 'Web automation', 'A cloud of real browsers and devices to run manual and automated tests on.', 'https://www.browserstack.com', 'paid'],
  ['Sauce Labs', 'Web automation', 'A cloud testing platform with browsers, emulators and real devices.', 'https://saucelabs.com', 'paid'],

  ['Appium', 'Mobile automation', 'Automation for native, hybrid and mobile web apps on Android and iOS using the WebDriver protocol.', 'https://appium.io', 'open'],
  ['Maestro', 'Mobile automation', 'Mobile UI testing with flows written in simple YAML.', 'https://maestro.dev', 'open'],
  ['Espresso', 'Mobile automation', 'Google\'s framework for UI tests that run inside an Android app.', 'https://developer.android.com/training/testing/espresso', 'open'],
  ['XCUITest', 'Mobile automation', 'Apple\'s framework for UI tests of iOS apps, part of Xcode.', 'https://developer.apple.com/documentation/xctest', 'free'],

  ['Postman', 'API testing', 'Send API requests, organise them in collections, add test scripts and run them in bulk.', 'https://www.postman.com', 'free'],
  ['Bruno', 'API testing', 'An API client that stores collections as plain files in your Git repository.', 'https://www.usebruno.com', 'open'],
  ['Insomnia', 'API testing', 'An API client for REST, GraphQL and gRPC.', 'https://insomnia.rest', 'free'],
  ['REST Assured', 'API testing', 'A Java library for testing REST APIs in a given, when, then style.', 'https://rest-assured.io', 'open'],
  ['Swagger', 'API testing', 'Tools for designing, documenting and trying APIs described with the OpenAPI specification.', 'https://swagger.io', 'open'],
  ['WireMock', 'API testing', 'A mock server that returns the API responses you define, for testing without the real service.', 'https://wiremock.org', 'open'],
  ['Pact', 'API testing', 'Contract testing that checks a service and its consumers agree on requests and responses.', 'https://pact.io', 'open'],

  ['Apache JMeter', 'Performance', 'Load testing with thread groups, samplers and listeners, from a graphical interface or the command line.', 'https://jmeter.apache.org', 'open'],
  ['Grafana k6', 'Performance', 'Load tests written in JavaScript, with thresholds that pass or fail a CI run.', 'https://k6.io', 'open'],
  ['Gatling', 'Performance', 'Load testing as code, with detailed HTML reports.', 'https://gatling.io', 'open'],
  ['Locust', 'Performance', 'Load testing where user behaviour is written in Python.', 'https://locust.io', 'open'],
  ['Grafana', 'Performance', 'Dashboards that chart response times, throughput and server metrics during a test.', 'https://grafana.com', 'open'],
  ['Lighthouse', 'Performance', 'Google\'s audit of a web page\'s loading performance, accessibility and best practices.', 'https://developer.chrome.com/docs/lighthouse', 'open'],

  ['TestNG', 'Test frameworks', 'A Java test framework with groups, data providers, parallel runs and XML suites.', 'https://testng.org', 'open'],
  ['JUnit', 'Test frameworks', 'The standard unit test framework for Java.', 'https://junit.org', 'open'],
  ['pytest', 'Test frameworks', 'The most widely used Python test framework, built on plain functions and fixtures.', 'https://pytest.org', 'open'],
  ['Jest', 'Test frameworks', 'A JavaScript test framework with mocking and snapshot testing built in.', 'https://jestjs.io', 'open'],
  ['Vitest', 'Test frameworks', 'A fast unit test framework for projects built with Vite.', 'https://vitest.dev', 'open'],
  ['Cucumber', 'Test frameworks', 'Runs tests written in plain-language Gherkin for behaviour-driven development.', 'https://cucumber.io', 'open'],
  ['Allure Report', 'Test frameworks', 'Turns test results from many frameworks into a readable report with steps, screenshots and history.', 'https://allurereport.org', 'open'],

  ['Jenkins', 'CI/CD and environments', 'An automation server that builds software and runs tests on every change or on a schedule.', 'https://www.jenkins.io', 'open'],
  ['GitHub Actions', 'CI/CD and environments', 'CI/CD built into GitHub, configured with YAML workflow files in the repository.', 'https://github.com/features/actions', 'free'],
  ['GitLab CI/CD', 'CI/CD and environments', 'Pipelines built into GitLab, configured in a .gitlab-ci.yml file.', 'https://docs.gitlab.com/ci/', 'free'],
  ['Docker', 'CI/CD and environments', 'Packages an application and its dependencies into a container that runs the same everywhere.', 'https://www.docker.com', 'free'],
  ['Testcontainers', 'CI/CD and environments', 'Starts real databases and services in containers from inside your tests, then removes them.', 'https://testcontainers.com', 'open'],
  ['Git', 'CI/CD and environments', 'Version control that records every change and lets a team work through branches and merges.', 'https://git-scm.com', 'open'],
  ['DBeaver', 'CI/CD and environments', 'A database client for running SQL against most databases.', 'https://dbeaver.io', 'open'],

  ['OWASP ZAP', 'Security', 'A free security scanner that records traffic and probes a web application for common vulnerabilities.', 'https://www.zaproxy.org', 'open'],
  ['Burp Suite', 'Security', 'A proxy-based toolkit for manual web security testing: intercept, change and replay requests.', 'https://portswigger.net/burp', 'free'],
  ['SonarQube', 'Security', 'Static analysis that finds bugs, security weaknesses and code smells in source code.', 'https://www.sonarsource.com/products/sonarqube/', 'free'],

  ['axe', 'Visual and accessibility', 'An accessibility testing engine from Deque, used in browser extensions and inside automated tests.', 'https://www.deque.com/axe/', 'open'],
  ['Percy', 'Visual and accessibility', 'Visual regression testing that compares screenshots across builds and browsers.', 'https://percy.io', 'free'],
  ['Applitools', 'Visual and accessibility', 'Visual testing that uses AI to compare screens and ignore insignificant differences.', 'https://applitools.com', 'free'],

  ['Jira', 'Test management', 'Issue and project tracking from Atlassian, where most teams log stories and defects.', 'https://www.atlassian.com/software/jira', 'free'],
  ['TestRail', 'Test management', 'Test case management: organise cases, plan runs and report results.', 'https://www.testrail.com', 'paid'],
  ['Xray', 'Test management', 'Test management inside Jira, linking tests to requirements and defects.', 'https://www.getxray.app', 'paid'],
  ['Zephyr', 'Test management', 'Test management for Jira from SmartBear.', 'https://smartbear.com/test-management/zephyr/', 'paid'],

  ['Claude Code', 'AI for testing', 'Anthropic\'s coding agent that reads a repository, edits files and runs commands and tests.', 'https://www.anthropic.com/claude-code', 'paid'],
  ['GitHub Copilot', 'AI for testing', 'AI code completion, chat and an agent mode inside the editor and on GitHub.', 'https://github.com/features/copilot', 'free'],
  ['Cursor', 'AI for testing', 'A code editor built around AI chat and agents.', 'https://cursor.com', 'free'],
  ['Playwright MCP', 'AI for testing', 'An MCP server from Microsoft that lets an AI assistant drive a real browser through Playwright.', 'https://github.com/microsoft/playwright-mcp', 'open'],
  ['Model Context Protocol', 'AI for testing', 'The open standard for connecting AI assistants to tools and data, with a directory of servers.', 'https://modelcontextprotocol.io', 'open'],
  ['promptfoo', 'AI for testing', 'A command-line tool for running evals and red-team tests on prompts and AI applications.', 'https://www.promptfoo.dev', 'open'],
  ['DeepEval', 'AI for testing', 'A Python framework for writing evals of AI applications in a pytest style.', 'https://deepeval.com', 'open'],
  ['Ragas', 'AI for testing', 'A library of metrics for evaluating RAG systems, such as faithfulness and answer relevance.', 'https://www.ragas.io', 'open'],
];
