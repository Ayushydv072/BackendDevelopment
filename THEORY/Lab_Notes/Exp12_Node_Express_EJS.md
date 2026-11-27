# Theory — Experiment 12: Node.js, Express.js, EJS & Nodemon

## Server-Side JavaScript Stack
- **Node.js:** V8-powered, event-driven, non-blocking I/O runtime for JavaScript outside the browser.
- **NPM:** Package manager (`package.json`, `dependencies` vs `devDependencies`, npm scripts).
- **Express.js:** Minimalist web framework providing routing (`app.get`, `app.post`), middleware (`express.json()`, `express.urlencoded()`), and response helpers (`res.send()`, `res.json()`, `res.status()`, `res.render()`).
- **Request Data:** `req.params` (route path segments), `req.query` (URL query strings), and `req.body` (parsed POST payloads).
- **EJS:** Server-side templating engine (`<%=` escaped output, `<%` JS control flow) configured with `app.set('view engine', 'ejs')`.
- **Nodemon:** Development watcher (`npm install nodemon -D`) that auto-restarts the server on file changes.

- **Lab Implementation:** [LAB/Exp12_Node_Express_EJS](../LAB/Exp12_Node_Express_EJS/README.md)
