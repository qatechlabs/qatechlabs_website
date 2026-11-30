---
title: "20 Java Programs Asked in QA Automation Interviews"
description: "The coding questions automation interviews really ask, each with a clean Java solution and the concept being tested."
type: "Question bank"
access: "free"
topic: "Career"
---

## How to use this

Type each program yourself, then explain it out loud as if in an interview. Interviewers care about clear logic and edge cases more than clever one-liners.

## Strings

**1. Reverse a string**

```java
String reverse(String s) { return new StringBuilder(s).reverse().toString(); }
// without StringBuilder
String rev = ""; for (int i = s.length() - 1; i >= 0; i--) rev += s.charAt(i);
```

**2. Palindrome check**

```java
boolean isPalindrome(String s) {
  String c = s.replaceAll("[^A-Za-z0-9]", "").toLowerCase();
  int i = 0, j = c.length() - 1;
  while (i < j) if (c.charAt(i++) != c.charAt(j--)) return false;
  return true;
}
```

**3. Count occurrences of each character**

```java
Map<Character, Integer> counts = new LinkedHashMap<>();
for (char ch : s.toCharArray()) counts.merge(ch, 1, Integer::sum);
```

**4. First non-repeated character**

```java
for (Map.Entry<Character, Integer> e : counts.entrySet()) if (e.getValue() == 1) return e.getKey();
```

**5. Reverse each word in a sentence**

```java
String result = Arrays.stream(s.split(" "))
    .map(w -> new StringBuilder(w).reverse().toString())
    .collect(Collectors.joining(" "));
```

**6. Anagram check**

```java
boolean anagram(String a, String b) {
  char[] x = a.toLowerCase().toCharArray(), y = b.toLowerCase().toCharArray();
  Arrays.sort(x); Arrays.sort(y);
  return Arrays.equals(x, y);
}
```

**7. Count vowels and consonants**

```java
int v = 0, c = 0;
for (char ch : s.toLowerCase().toCharArray())
  if (Character.isLetter(ch)) { if ("aeiou".indexOf(ch) >= 0) v++; else c++; }
```

**8. Remove duplicates from a string**

```java
String unique = s.chars().distinct().mapToObj(ch -> String.valueOf((char) ch)).collect(Collectors.joining());
```

## Numbers

**9. Fibonacci series**

```java
int a = 0, b = 1;
for (int i = 0; i < n; i++) { System.out.print(a + " "); int t = a + b; a = b; b = t; }
```

**10. Prime check**

```java
boolean isPrime(int n) {
  if (n < 2) return false;
  for (int i = 2; (long) i * i <= n; i++) if (n % i == 0) return false;
  return true;
}
```

**11. Factorial (iterative and recursive)**

```java
long fact(int n) { long f = 1; for (int i = 2; i <= n; i++) f *= i; return f; }
long factR(int n) { return n <= 1 ? 1 : n * factR(n - 1); }
```

**12. Swap two numbers without a third variable**

```java
a = a + b; b = a - b; a = a - b;
```

**13. Armstrong number**

```java
boolean armstrong(int n) {
  int digits = String.valueOf(n).length(), sum = 0, t = n;
  while (t > 0) { sum += Math.pow(t % 10, digits); t /= 10; }
  return sum == n;
}
```

## Arrays and collections

**14. Largest and second largest**

```java
int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
for (int x : arr) { if (x > first) { second = first; first = x; } else if (x > second && x != first) second = x; }
```

**15. Find duplicates in an array**

```java
Set<Integer> seen = new HashSet<>(), dups = new HashSet<>();
for (int x : arr) if (!seen.add(x)) dups.add(x);
```

**16. Missing number from 1 to n**

```java
int expected = n * (n + 1) / 2, sum = 0;
for (int x : arr) sum += x;
int missing = expected - sum;
```

**17. Sort an array without built-ins (bubble sort)**

```java
for (int i = 0; i < arr.length - 1; i++)
  for (int j = 0; j < arr.length - 1 - i; j++)
    if (arr[j] > arr[j + 1]) { int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t; }
```

**18. Two numbers that add up to a target**

```java
Map<Integer, Integer> idx = new HashMap<>();
for (int i = 0; i < arr.length; i++) {
  Integer j = idx.get(target - arr[i]);
  if (j != null) return new int[]{j, i};
  idx.put(arr[i], i);
}
```

## Automation-flavoured

**19. Read data from Excel with Apache POI**

```java
try (Workbook wb = new XSSFWorkbook(new FileInputStream("data.xlsx"))) {
  Sheet sheet = wb.getSheet("Login");
  for (Row row : sheet) {
    String user = row.getCell(0).getStringCellValue();
    String pass = row.getCell(1).getStringCellValue();
  }
}
```

**20. Find all broken links on a page**

```java
for (WebElement a : driver.findElements(By.tagName("a"))) {
  String href = a.getAttribute("href");
  if (href == null || !href.startsWith("http")) continue;
  HttpURLConnection c = (HttpURLConnection) new URL(href).openConnection();
  c.setRequestMethod("HEAD"); c.connect();
  if (c.getResponseCode() >= 400) System.out.println("Broken: " + href + " " + c.getResponseCode());
}
```

## Concepts they will ask about alongside

- `==` vs `.equals()`, `String` immutability, `StringBuilder` vs `StringBuffer`
- `ArrayList` vs `LinkedList`, `HashMap` vs `TreeMap` vs `LinkedHashMap`, `HashSet`
- Overloading vs overriding, abstract class vs interface
- Checked vs unchecked exceptions, `final` / `finally` / `finalize`
- Where you used each OOP concept in your framework
