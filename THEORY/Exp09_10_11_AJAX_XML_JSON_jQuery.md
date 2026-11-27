# Theory — Experiments 9, 10 & 11 (Combined): AJAX, XML, JSON & jQuery

## AJAX Architecture
AJAX (Asynchronous JavaScript and XML) lets web pages exchange data with a server over HTTP and update specific DOM sections without a full-page reload.

## XML vs JSON
- **XML:** Hierarchical tag-based format parsed in the browser using `DOMParser` (`parseFromString(..., "application/xml")`), checking for `<parsererror>`.
- **JSON:** Compact key-value / array interchange format native to REST APIs, parsed with `response.json()` or `JSON.parse()`.

## Fetch API vs jQuery `$.ajax()`
- **Fetch API:** Native browser Promise-based API; requires checking `if (!response.ok)` because HTTP 404/500 does not automatically reject.
- **jQuery `$.ajax()`:** Simplifies selectors (`$()`), event binding (`.on()`), and `success`/`error` callbacks when jQuery is loaded.

- **Lab Implementation:** [LAB/Exp09_10_11_AJAX_XML_JSON_jQuery](../LAB/Exp09_10_11_AJAX_XML_JSON_jQuery/README.md)
