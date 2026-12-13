const lib = db.getSiblingDB("library_management_db");
// Due date should be after issue date
printjson(lib.issues.find({$expr: {$lte: ["$due_date", "$issue_date"]}}) .toArray());
// Issues referencing missing members
printjson(lib.issues.aggregate([
  {$lookup: {from: "members", localField: "member_id", foreignField: "member_id", as: "m"}},
  {$match: {m: {$size: 0}}}
]) .toArray());
// Duplicate emails
printjson(lib.members.aggregate([{$group: {_id: "$email", n: {$sum: 1}}}, {$match: {n: {$gt: 1}}}]) .toArray());
// Unique indexes
printjson(lib.members.createIndex({member_id: 1}, {unique: true}));
printjson(lib.books.createIndex({book_id: 1}, {unique: true}));
printjson(lib.issues.createIndex({issue_id: 1}, {unique: true}));
printjson(lib.issues.aggregate([{$unwind:"$books"},{$lookup:{from:"books",localField:"books.book_id",foreignField:"book_id",as:"b"}},{$match:{b:{$size:0}}}]).toArray());
