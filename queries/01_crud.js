const lib = db.getSiblingDB("library_management_demo");
// Run only after copying baseline data into the demo database.
// Create
printjson(lib.members.insertOne({member_id: 116, name: "Test Member", email: "t@example.com", city: "Delhi", age: 26, membership_type: "Standard"}));
// Read
printjson(lib.books.find({category: "Computer Science"}) .toArray());
printjson(lib.members.find({membership_type: "Student", city: "Delhi"}) .toArray());
// Update
printjson(lib.books.updateOne({book_id: 201}, {$inc: {copies_available: -1}}));
printjson(lib.issues.updateMany({status: "Overdue"}, {$set: {reminder_sent: true}}));
// Delete
printjson(lib.members.deleteOne({member_id: 116}));
