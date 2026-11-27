# Backend Development (`CSFS3008P`)

- **Live Web Portal (GitHub Pages):** [https://ayushydv072.github.io/BackendDevelopment/](https://ayushydv072.github.io/BackendDevelopment/)

Repository for Backend Development coursework organized into two main folders:
- [`LAB/`](./LAB/README.md) — Runnable hands-on lab experiments and applications.
- [`THEORY/`](./THEORY/README.md) — Theory assignments (Assignment 1 & 2), Unit 1–5 code files, and experiment concept notes.

## Repository Structure

```text
BackendDevelopment/
├── README.md
├── .gitignore
├── .gitattributes
├── LAB/
│   ├── README.md
│   ├── exp1.html
│   ├── Exp01_HTML5/
│   ├── Exp02_CSS/
│   ├── Exp03_Responsive_HTML_CSS/
│   ├── Exp04_Bootstrap_Tailwind/
│   ├── Exp05_JS_Arrays_Objects_Functions/
│   ├── Exp07_08_ES6_DOM_Events/
│   ├── Exp09_10_11_AJAX_XML_JSON_jQuery/
│   ├── Exp12_Node_Express_EJS/
│   ├── Exp13A_Express_Mongoose_Users/
│   ├── Exp14_PostgreSQL_MongoDB/
│   └── Exp15_Django_Todo/
└── THEORY/
    ├── README.md
    ├── Assignment_1_Notes_App/
    ├── Assignment 2 PostgreSQL JSONB vs MongoDB.md
    ├── Unit1_HTTP_Session_Server.js
    ├── Unit1_FastAPI_REST.py
    ├── Unit2_Schema_CRUD_Queries.sql
    ├── Unit2_Auth_RBAC_API.js
    ├── Unit3_Middleware_Caching_Server.js
    ├── Unit4_Health_Logging_Service.py
    ├── Unit4_Automation_API_Test.py
    ├── Unit5_WebSocket_Microservice_Profiler.js
    └── Lab_Notes/
```

## Lab & Experiment Routing (`LAB/` & `THEORY/Lab_Notes/`)

| # | Experiment Title | Lab Implementation (`LAB/`) | Theory Notes (`THEORY/`) |
|---|---|---|---|
| **1** | Web Page with All HTML5 Elements | [Lab Exp 01](./LAB/Exp01_HTML5/README.md) ([HTML5 Showcase](./LAB/Exp01_HTML5/index.html) \| [Personal Page](./LAB/exp1.html)) | [Theory Exp 01](./THEORY/Lab_Notes/Exp01_HTML5.md) |
| **2** | Cascading Style Sheets (Inline, Internal, External, Layouts, Animations) | [Lab Exp 02](./LAB/Exp02_CSS/README.md) | [Theory Exp 02](./THEORY/Lab_Notes/Exp02_CSS.md) |
| **3** | Responsive Web Page with Pure HTML & CSS | [Lab Exp 03](./LAB/Exp03_Responsive_HTML_CSS/README.md) | [Theory Exp 03](./THEORY/Lab_Notes/Exp03_Responsive_Design.md) |
| **4** | Responsive Web Pages with Bootstrap & Tailwind CSS | [Lab Exp 04](./LAB/Exp04_Bootstrap_Tailwind/README.md) | [Theory Exp 04](./THEORY/Lab_Notes/Exp04_Bootstrap_Tailwind.md) |
| **5** | JavaScript Arrays, Objects, and Functions | [Lab Exp 05](./LAB/Exp05_JS_Arrays_Objects_Functions/README.md) | [Theory Exp 05](./THEORY/Lab_Notes/Exp05_JS_Arrays_Objects_Functions.md) |
| **7 & 8** | ES6, DOM Manipulation, and Event Handling *(Combined)* | [Lab Exp 07 & 08](./LAB/Exp07_08_ES6_DOM_Events/README.md) | [Theory Exp 07 & 08](./THEORY/Lab_Notes/Exp07_08_ES6_DOM_Events.md) |
| **9, 10 & 11** | AJAX, XML, JSON, and jQuery Interactive Website *(Combined)* | [Lab Exp 09, 10 & 11](./LAB/Exp09_10_11_AJAX_XML_JSON_jQuery/README.md) | [Theory Exp 09, 10 & 11](./THEORY/Lab_Notes/Exp09_10_11_AJAX_XML_JSON_jQuery.md) |
| **12** | Node.js, NPM, Express.js, EJS Templating & Nodemon | [Lab Exp 12](./LAB/Exp12_Node_Express_EJS/README.md) | [Theory Exp 12](./THEORY/Lab_Notes/Exp12_Node_Express_EJS.md) |
| **13A** | Express + Mongoose User Registration & Login System | [Lab Exp 13A](./LAB/Exp13A_Express_Mongoose_Users/README.md) | [Theory Exp 13A](./THEORY/Lab_Notes/Exp13A_MongoDB_Mongoose.md) |
| **14** | Relational vs Document Databases (PostgreSQL & MongoDB) | [Lab Exp 14](./LAB/Exp14_PostgreSQL_MongoDB/README.md) | [Theory Exp 14](./THEORY/Lab_Notes/Exp14_PostgreSQL_vs_MongoDB.md) |
| **15** | Django To-Do Application (CRUD, Admin, Templates, Static Files) | [Lab Exp 15](./LAB/Exp15_Django_Todo/README.md) | [Theory Exp 15](./THEORY/Lab_Notes/Exp15_Django_MVT_CRUD.md) |

## Theory Assignments & Unit Code Routing (`THEORY/`)

| Item | Description | Route |
|---|---|---|
| **Assignment 1** | LocalStorage Notes App (Unit 1 L07 Task 12) | [THEORY/Assignment_1_Notes_App](./THEORY/Assignment_1_Notes_App/README.md) |
| **Assignment 2** | PostgreSQL JSONB (SQL + NoSQL) vs MongoDB | [THEORY/Assignment 2 PostgreSQL JSONB vs MongoDB.md](./THEORY/Assignment%202%20PostgreSQL%20JSONB%20vs%20MongoDB.md) |
| **Unit 1 Code** | HTTP + Cookies + Sessions + SSR (`Node.js`) & FastAPI REST (`Python`) | [Unit1_HTTP_Session_Server.js](./THEORY/Unit1_HTTP_Session_Server.js) \| [Unit1_FastAPI_REST.py](./THEORY/Unit1_FastAPI_REST.py) |
| **Unit 2 Code** | Normalized 3NF Schema + CRUD (`SQL`) & Auth + RBAC API (`Node.js`) | [Unit2_Schema_CRUD_Queries.sql](./THEORY/Unit2_Schema_CRUD_Queries.sql) \| [Unit2_Auth_RBAC_API.js](./THEORY/Unit2_Auth_RBAC_API.js) |
| **Unit 3 Code** | Middleware Pipeline + TTL Caching Server (`Node.js`) | [Unit3_Middleware_Caching_Server.js](./THEORY/Unit3_Middleware_Caching_Server.js) |
| **Unit 4 Code** | Structured Logging + `/health` Service & Automated API Tests (`Python`) | [Unit4_Health_Logging_Service.py](./THEORY/Unit4_Health_Logging_Service.py) \| [Unit4_Automation_API_Test.py](./THEORY/Unit4_Automation_API_Test.py) |
| **Unit 5 Code** | Real-Time Pub/Sub, Circuit Breaker, FaaS & Profiler (`Node.js`) | [Unit5_WebSocket_Microservice_Profiler.js](./THEORY/Unit5_WebSocket_Microservice_Profiler.js) |

## Quick Folder Index

- Open [LAB/README.md](./LAB/README.md) for setup commands and entry points for all lab implementations.
- Open [THEORY/README.md](./THEORY/README.md) for assignments, unit code files, and theory guides.
