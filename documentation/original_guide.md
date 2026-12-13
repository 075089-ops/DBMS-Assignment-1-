# How to do it: Step-by-step

## A. Generate the data
1. Install Python 3 (no extra libraries needed).
2. Run: `python generate_dataset.py`
3. A `data/` folder is created with members.json, books.json, issues.json.

## B. Import into MongoDB Compass
1. Connect to `mongodb://localhost:27017`.
2. Create database `library_management_db` with collection `members`.
3. Open it -> ADD DATA -> Import JSON -> choose `members.json`.
4. Create collections `books` and `issues`; import their files the same way.
5. Verify counts: members 15, books 20, issues 30.

## C. Import via terminal (optional)
mongoimport --db library_management_db --collection members --file data/members.json --jsonArray
mongoimport --db library_management_db --collection books   --file data/books.json   --jsonArray
mongoimport --db library_management_db --collection issues  --file data/issues.json  --jsonArray

## D. CRUD examples
use library_management_db

// Create
db.members.insertOne({member_id: 116, name: "Test Member", email: "t@example.com", city: "Delhi", age: 26, membership_type: "Standard"})
// Read
db.books.find({category: "Computer Science"})
db.members.find({membership_type: "Student", city: "Delhi"})
// Update
db.books.updateOne({book_id: 201}, {$inc: {copies_available: -1}})
db.issues.updateMany({status: "Overdue"}, {$set: {reminder_sent: true}})
// Delete
db.members.deleteOne({member_id: 116})

## E. Aggregation examples
// Issues per status with total fines
db.issues.aggregate([{$group: {_id: "$status", count: {$sum: 1}, fines: {$sum: "$fine_amount"}}}])

// Most borrowed books
db.issues.aggregate([
  {$unwind: "$books"},
  {$group: {_id: "$books.book_id", times_issued: {$sum: "$books.quantity"}}},
  {$lookup: {from: "books", localField: "_id", foreignField: "book_id", as: "b"}},
  {$unwind: "$b"},
  {$project: {_id: 0, title: "$b.title", category: "$b.category", times_issued: 1}},
  {$sort: {times_issued: -1}}, {$limit: 5}
])

// Members with most issues
db.issues.aggregate([
  {$group: {_id: "$member_id", total: {$sum: 1}}},
  {$sort: {total: -1}}, {$limit: 5},
  {$lookup: {from: "members", localField: "_id", foreignField: "member_id", as: "m"}},
  {$unwind: "$m"},
  {$project: {_id: 0, name: "$m.name", membership_type: "$m.membership_type", total: 1}}
])

// Popular categories
db.issues.aggregate([
  {$unwind: "$books"},
  {$lookup: {from: "books", localField: "books.book_id", foreignField: "book_id", as: "b"}},
  {$unwind: "$b"},
  {$group: {_id: "$b.category", issued: {$sum: 1}}},
  {$sort: {issued: -1}}
])

## F. Validation / cleaning checks
// Due date should be after issue date
db.issues.find({$expr: {$lte: ["$due_date", "$issue_date"]}})
// Issues referencing missing members
db.issues.aggregate([
  {$lookup: {from: "members", localField: "member_id", foreignField: "member_id", as: "m"}},
  {$match: {m: {$size: 0}}}
])
// Duplicate emails
db.members.aggregate([{$group: {_id: "$email", n: {$sum: 1}}}, {$match: {n: {$gt: 1}}}])
// Unique indexes
db.members.createIndex({member_id: 1}, {unique: true})
db.books.createIndex({book_id: 1}, {unique: true})
db.issues.createIndex({issue_id: 1}, {unique: true})
