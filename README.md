# Assignment 1 | Library Management System
Mohd Sameed Qadri | 075089

Synthetic practice data supplied by student; no external dataset licence established. Not real library operations. Book prices and transaction status are illustrative.

## Run
1. Install MongoDB Community Server, mongosh and Database Tools. Start server.
2. From this folder, import each JSON into a fresh database (do not reimport into populated collections):
   - `mongoimport --db library_management_db --collection members --file data/members.json --jsonArray`
   - `mongoimport --db library_management_db --collection books --file data/books.json --jsonArray`
   - `mongoimport --db library_management_db --collection issues --file data/issues.json --jsonArray`
3. Run `mongosh --file queries/03_validation_indexes.js` and `mongosh --file queries/02_aggregation.js`; redirect output to files if needed.
4. Run `mongosh --file queries/00_copy_demo.js` then `mongosh --file queries/01_crud.js` once, on the separate demo database. Baseline is preserved. Demo must be empty before copying.
5. Run `python verification/verify.py` (standard library only). Compare Python results with MongoDB outputs; ties may differ in book ordering. 
6. Review report and checklist. No live MongoDB execution was available here.
