const src=db.getSiblingDB("library_management_db");
const demo=db.getSiblingDB("library_management_demo");
for(const n of ["members","books","issues"]){if(demo.getCollection(n).countDocuments()) throw Error("Demo must be empty");}
for(const n of ["members","books","issues"]){demo.getCollection(n).insertMany(src.getCollection(n).find().toArray());}
