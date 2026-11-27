# Backend Development Theory (`THEORY/`)

This folder contains the Theory coursework for Backend Development (`CSFS3008P`): **2 Assignments**, **8 Unit Code Files (Units 1–5)**, and **Lab Concept Notes**.

## Assignments

| Assignment | Title | Path | Stack / Topics |
|---|---|---|---|
| **Assignment 1** | LocalStorage Notes App (Unit 1 L07 Task 12) | [Assignment_1_Notes_App](./Assignment_1_Notes_App/README.md) ([index.html](./Assignment_1_Notes_App/index.html)) | HTML, CSS, JavaScript, `localStorage`, JSON CRUD |
| **Assignment 2** | PostgreSQL as SQL + NoSQL: Working with JSONB | [Assignment 2 PostgreSQL JSONB vs MongoDB.md](./Assignment%202%20PostgreSQL%20JSONB%20vs%20MongoDB.md) | PostgreSQL `JSONB`, GIN Indexing, `EXPLAIN ANALYZE`, MongoDB |

## Unit Code Files (Units 1–5)

| Unit | File | Topics Covered | How to Run |
|---|---|---|---|
| **Unit 1** | [Unit1_HTTP_Session_Server.js](./Unit1_HTTP_Session_Server.js) | HTTP Request/Response, Cookies, Server-Side Sessions, SSR | `node Unit1_HTTP_Session_Server.js` |
| **Unit 1** | [Unit1_FastAPI_REST.py](./Unit1_FastAPI_REST.py) | RESTful APIs with FastAPI & Pydantic CRUD | `uvicorn Unit1_FastAPI_REST:app --reload` |
| **Unit 2** | [Unit2_Schema_CRUD_Queries.sql](./Unit2_Schema_CRUD_Queries.sql) | 3NF Normalization, Relational CRUD, Joins & Index Optimization | Run in PostgreSQL (`psql`) |
| **Unit 2** | [Unit2_Auth_RBAC_API.js](./Unit2_Auth_RBAC_API.js) | API Versioning (`/api/v1`), HMAC Token Auth, RBAC | `node Unit2_Auth_RBAC_API.js` |
| **Unit 3** | [Unit3_Middleware_Caching_Server.js](./Unit3_Middleware_Caching_Server.js) | Middleware Pipeline, Third-Party API Aggregation, TTL Caching | `node Unit3_Middleware_Caching_Server.js` |
| **Unit 4** | [Unit4_Health_Logging_Service.py](./Unit4_Health_Logging_Service.py) | Structured JSON Logging, `/health` Check & `/students` API | `python Unit4_Health_Logging_Service.py` |
| **Unit 4** | [Unit4_Automation_API_Test.py](./Unit4_Automation_API_Test.py) | Automated API Integration Tests (`unittest`) | `python -m unittest Unit4_Automation_API_Test.py -v` |
| **Unit 5** | [Unit5_WebSocket_Microservice_Profiler.js](./Unit5_WebSocket_Microservice_Profiler.js) | Real-Time Pub/Sub, Circuit Breaker, FaaS Handler & `perf_hooks` | `node Unit5_WebSocket_Microservice_Profiler.js` |

## Lab Experiment Theory Notes (`Lab_Notes/`)

| Experiment | Topic | Document |
|---|---|---|
| **Exp 01** | HTML5 Structure, Semantic Tags, Forms & Interactive APIs | [Exp01_HTML5.md](./Lab_Notes/Exp01_HTML5.md) |
| **Exp 02** | Cascading Style Sheets, Specificity, Box Model, Flexbox & Grid | [Exp02_CSS.md](./Lab_Notes/Exp02_CSS.md) |
| **Exp 03** | Responsive Web Design, Viewport & Media Queries | [Exp03_Responsive_Design.md](./Lab_Notes/Exp03_Responsive_Design.md) |
| **Exp 04** | CSS Frameworks — Bootstrap 5 vs Tailwind CSS | [Exp04_Bootstrap_Tailwind.md](./Lab_Notes/Exp04_Bootstrap_Tailwind.md) |
| **Exp 05** | JavaScript Arrays, Objects, and Functions | [Exp05_JS_Arrays_Objects_Functions.md](./Lab_Notes/Exp05_JS_Arrays_Objects_Functions.md) |
| **Exp 07 & 08** | ES6 Features, DOM Tree & Event Propagation *(Combined)* | [Exp07_08_ES6_DOM_Events.md](./Lab_Notes/Exp07_08_ES6_DOM_Events.md) |
| **Exp 09, 10 & 11** | AJAX, XML, JSON & jQuery Architecture *(Combined)* | [Exp09_10_11_AJAX_XML_JSON_jQuery.md](./Lab_Notes/Exp09_10_11_AJAX_XML_JSON_jQuery.md) |
| **Exp 12** | Node.js Runtime, NPM, Express.js, EJS & Nodemon | [Exp12_Node_Express_EJS.md](./Lab_Notes/Exp12_Node_Express_EJS.md) |
| **Exp 13A** | MongoDB, Mongoose Schemas & Models | [Exp13A_MongoDB_Mongoose.md](./Lab_Notes/Exp13A_MongoDB_Mongoose.md) |
| **Exp 14** | Relational (PostgreSQL + JSONB) vs Document (MongoDB) Databases | [Exp14_PostgreSQL_vs_MongoDB.md](./Lab_Notes/Exp14_PostgreSQL_vs_MongoDB.md) |
| **Exp 15** | Django MVT Pattern, ORM, Admin & Template Inheritance | [Exp15_Django_MVT_CRUD.md](./Lab_Notes/Exp15_Django_MVT_CRUD.md) |

---

Back to [Main Repository README](../README.md) | View [Lab Implementations](../LAB/README.md)
