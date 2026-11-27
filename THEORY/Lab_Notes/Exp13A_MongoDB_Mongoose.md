# Theory — Experiment 13A: MongoDB & Mongoose

## ODM Concepts
- **MongoDB:** Document-oriented NoSQL database storing BSON/JSON documents in collections.
- **Mongoose:** Object Data Modeling (ODM) library for Node.js that adds application-level structure over MongoDB:
  - **Schema:** Defines field types, `required`, `unique`, and `default` values.
  - **Model:** Compiled class (`mongoose.model('User', userSchema)`) used to query and persist documents (`users` collection).
  - **CRUD Operations:** `.save()`, `.find()`, `.findOne()`, `.updateOne()`, `.deleteOne()`.
  - **Error Code `11000`:** Indicates a MongoDB unique index violation (duplicate username or email).

> Note: Production applications should hash passwords with `bcrypt` rather than storing plain text.

- **Lab Implementation:** [LAB/Exp13A_Express_Mongoose_Users](../LAB/Exp13A_Express_Mongoose_Users/README.md)
