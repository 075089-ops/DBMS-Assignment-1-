const lib = db.getSiblingDB("library_management_db");
// Issues per status with total fines
printjson(lib.issues.aggregate([{$group: {_id: "$status", count: {$sum: 1}, fines: {$sum: "$fine_amount"}}}]) .toArray());

// Most borrowed books
printjson(lib.issues.aggregate([
  {$unwind: "$books"},
  {$group: {_id: "$books.book_id", times_issued: {$sum: "$books.quantity"}}},
  {$lookup: {from: "books", localField: "_id", foreignField: "book_id", as: "b"}},
  {$unwind: "$b"},
  {$project: {_id: 0, title: "$b.title", category: "$b.category", times_issued: 1}},
  {$sort: {times_issued: -1, title: 1}}, {$limit: 5}
]) .toArray());

// Members with most issues
printjson(lib.issues.aggregate([
  {$group: {_id: "$member_id", total: {$sum: 1}}},
  {$sort: {total: -1, _id: 1}}, {$limit: 5},
  {$lookup: {from: "members", localField: "_id", foreignField: "member_id", as: "m"}},
  {$unwind: "$m"},
  {$project: {_id: 0, name: "$m.name", membership_type: "$m.membership_type", total: 1}}
]) .toArray());

// Popular categories
printjson(lib.issues.aggregate([
  {$unwind: "$books"},
  {$lookup: {from: "books", localField: "books.book_id", foreignField: "book_id", as: "b"}},
  {$unwind: "$b"},
  {$group: {_id: "$b.category", issued: {$sum: "$books.quantity"}}},
  {$sort: {issued: -1}}
]) .toArray());
