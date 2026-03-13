// ==========================================
// MONGODB INTERVIEW QUESTIONS & ANSWERS
// ==========================================

const { MongoClient, ObjectId } = require('mongodb');
const mongoose = require('mongoose');

// ==========================================
// BASIC QUESTIONS
// ==========================================

// 1. What is MongoDB?
/*
Answer: MongoDB is a NoSQL document-oriented database that stores data in 
flexible, JSON-like documents (BSON format).

Key Features:
- Document-oriented (stores data as documents)
- Schema-less/flexible schema
- Scalable (horizontal scaling via sharding)
- High performance
- Rich query language
- Indexing support
- Replication and high availability
- Aggregation framework
*/

// 2. What is the difference between SQL and NoSQL databases?
/*
SQL (Relational):
- Fixed schema (tables, rows, columns)
- ACID transactions
- Vertical scaling
- Relationships via foreign keys
- Structured data
- Examples: MySQL, PostgreSQL

NoSQL (Non-relational):
- Flexible schema (documents)
- BASE (Basically Available, Soft state, Eventually consistent)
- Horizontal scaling
- Embedded documents or references
- Unstructured/semi-structured data
- Examples: MongoDB, CouchDB
*/

// 3. What is a Document in MongoDB?
/*
A document is a set of key-value pairs stored in BSON format.
Similar to JSON objects but with additional data types.
*/

const exampleDocument = {
  _id: new ObjectId("507f1f77bcf86cd799439011"),
  name: "John Doe",
  age: 30,
  email: "john@example.com",
  address: {
    street: "123 Main St",
    city: "New York",
    zip: "10001"
  },
  hobbies: ["reading", "gaming"],
  createdAt: new Date()
};

// 4. What is a Collection in MongoDB?
/*
A collection is a group of MongoDB documents.
Similar to a table in relational databases but schema-less.
Collections are created automatically when you insert documents.
*/

// 5. What is BSON?
/*
BSON (Binary JSON) is a binary-encoded serialization of JSON-like documents.
- Supports more data types than JSON (Date, ObjectId, Binary, etc.)
- More efficient for storage and traversal
- Faster to encode/decode
*/

// 6. What is the _id field?
/*
- Unique identifier for each document
- Automatically generated if not provided
- 12-byte ObjectId by default
- Indexed automatically
- Immutable (cannot be changed)

ObjectId structure:
- 4 bytes: timestamp
- 5 bytes: random value
- 3 bytes: incrementing counter
*/

const objectIdExample = new ObjectId();
console.log(objectIdExample.getTimestamp()); // Get creation time

// 7. How to connect to MongoDB?

// Using native MongoDB driver
const connectNativeDriver = async () => {
  const uri = "mongodb://localhost:27017";
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    
    const database = client.db("myDatabase");
    const collection = database.collection("users");
    
    // Perform operations
    
  } catch (error) {
    console.error("Connection error:", error);
  } finally {
    await client.close();
  }
};

// Using Mongoose
const connectMongoose = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/myDatabase', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Mongoose connected");
  } catch (error) {
    console.error("Mongoose connection error:", error);
  }
};

// ==========================================
// CRUD OPERATIONS
// ==========================================

// 8. How to perform CRUD operations?

// CREATE (Insert)
const createOperations = async (collection) => {
  // Insert one document
  const insertOneResult = await collection.insertOne({
    name: "Alice",
    age: 25,
    email: "alice@example.com"
  });
  console.log("Inserted ID:", insertOneResult.insertedId);
  
  // Insert many documents
  const insertManyResult = await collection.insertMany([
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 }
  ]);
  console.log("Inserted IDs:", insertManyResult.insertedIds);
};

// READ (Find)
const readOperations = async (collection) => {
  // Find one document
  const user = await collection.findOne({ name: "Alice" });
  console.log("Found user:", user);
  
  // Find multiple documents
  const users = await collection.find({ age: { $gte: 25 } }).toArray();
  console.log("Found users:", users);
  
  // Find with projection (select specific fields)
  const usersWithProjection = await collection.find(
    { age: { $gte: 25 } },
    { projection: { name: 1, age: 1, _id: 0 } }
  ).toArray();
  
  // Find with limit and skip (pagination)
  const paginatedUsers = await collection.find()
    .skip(10)
    .limit(5)
    .toArray();
  
  // Find with sorting
  const sortedUsers = await collection.find()
    .sort({ age: -1 }) // -1 for descending, 1 for ascending
    .toArray();
  
  // Count documents
  const count = await collection.countDocuments({ age: { $gte: 25 } });
  console.log("Count:", count);
};

// UPDATE
const updateOperations = async (collection) => {
  // Update one document
  const updateOneResult = await collection.updateOne(
    { name: "Alice" },
    { $set: { age: 26, updated: new Date() } }
  );
  console.log("Modified count:", updateOneResult.modifiedCount);
  
  // Update many documents
  const updateManyResult = await collection.updateMany(
    { age: { $lt: 30 } },
    { $set: { status: "active" } }
  );
  
  // Replace one document (replace entire document)
  const replaceResult = await collection.replaceOne(
    { name: "Bob" },
    { name: "Bob Smith", age: 31, email: "bob@example.com" }
  );
  
  // Update with operators
  await collection.updateOne(
    { name: "Alice" },
    {
      $set: { email: "newemail@example.com" },
      $inc: { age: 1 }, // Increment age by 1
      $push: { hobbies: "swimming" }, // Add to array
      $currentDate: { lastModified: true } // Set current date
    }
  );
};

// DELETE
const deleteOperations = async (collection) => {
  // Delete one document
  const deleteOneResult = await collection.deleteOne({ name: "Alice" });
  console.log("Deleted count:", deleteOneResult.deletedCount);
  
  // Delete many documents
  const deleteManyResult = await collection.deleteMany({ age: { $lt: 25 } });
  console.log("Deleted count:", deleteManyResult.deletedCount);
};

// ==========================================
// QUERY OPERATORS
// ==========================================

// 9. What are MongoDB Query Operators?

const queryOperators = async (collection) => {
  // Comparison Operators
  const comparison = {
    equal: await collection.find({ age: 25 }).toArray(),
    notEqual: await collection.find({ age: { $ne: 25 } }).toArray(),
    greaterThan: await collection.find({ age: { $gt: 25 } }).toArray(),
    greaterThanOrEqual: await collection.find({ age: { $gte: 25 } }).toArray(),
    lessThan: await collection.find({ age: { $lt: 30 } }).toArray(),
    lessThanOrEqual: await collection.find({ age: { $lte: 30 } }).toArray(),
    in: await collection.find({ age: { $in: [25, 30, 35] } }).toArray(),
    notIn: await collection.find({ age: { $nin: [25, 30] } }).toArray()
  };
  
  // Logical Operators
  const logical = {
    and: await collection.find({
      $and: [{ age: { $gte: 25 } }, { age: { $lte: 35 } }]
    }).toArray(),
    
    or: await collection.find({
      $or: [{ age: { $lt: 25 } }, { age: { $gt: 35 } }]
    }).toArray(),
    
    not: await collection.find({
      age: { $not: { $gte: 30 } }
    }).toArray(),
    
    nor: await collection.find({
      $nor: [{ age: { $lt: 25 } }, { status: "inactive" }]
    }).toArray()
  };
  
  // Element Operators
  const element = {
    exists: await collection.find({ email: { $exists: true } }).toArray(),
    type: await collection.find({ age: { $type: "number" } }).toArray()
  };
  
  // Array Operators
  const arrayOps = {
    all: await collection.find({ hobbies: { $all: ["reading", "gaming"] } }).toArray(),
    elemMatch: await collection.find({
      scores: { $elemMatch: { $gte: 80, $lt: 90 } }
    }).toArray(),
    size: await collection.find({ hobbies: { $size: 3 } }).toArray()
  };
  
  // String Operators (Regex)
  const regex = await collection.find({
    name: { $regex: /^John/, $options: 'i' } // Case-insensitive
  }).toArray();
};

// ==========================================
// UPDATE OPERATORS
// ==========================================

// 10. What are MongoDB Update Operators?

const updateOperators = async (collection) => {
  // Field Update Operators
  await collection.updateOne(
    { name: "John" },
    {
      $set: { age: 31 }, // Set field value
      $unset: { middleName: "" }, // Remove field
      $inc: { views: 1 }, // Increment by value
      $mul: { price: 1.1 }, // Multiply by value
      $min: { lowScore: 50 }, // Update if value is less than current
      $max: { highScore: 100 }, // Update if value is greater than current
      $currentDate: { lastModified: true }, // Set to current date
      $rename: { "name": "fullName" } // Rename field
    }
  );
  
  // Array Update Operators
  await collection.updateOne(
    { name: "John" },
    {
      $push: { hobbies: "cooking" }, // Add to array
      $pop: { hobbies: 1 }, // Remove last element (1) or first (-1)
      $pull: { hobbies: "gaming" }, // Remove all matching elements
      $addToSet: { tags: "new" }, // Add if not exists (unique)
      $pullAll: { scores: [0, 5] } // Remove all specified values
    }
  );
  
  // Array with $each
  await collection.updateOne(
    { name: "John" },
    {
      $push: {
        hobbies: {
          $each: ["swimming", "running"],
          $position: 0, // Insert at position
          $slice: 5, // Keep only first 5 elements
          $sort: 1 // Sort array
        }
      }
    }
  );
};

// ==========================================
// AGGREGATION FRAMEWORK
// ==========================================

// 11. What is the Aggregation Framework?
/*
Aggregation operations process data records and return computed results.
Uses pipeline stages to transform documents.
*/

const aggregationExamples = async (collection) => {
  // Basic aggregation
  const result1 = await collection.aggregate([
    { $match: { status: "active" } }, // Filter documents
    { $group: { _id: "$age", count: { $sum: 1 } } }, // Group by age
    { $sort: { count: -1 } } // Sort by count
  ]).toArray();
  
  // Complex aggregation pipeline
  const result2 = await collection.aggregate([
    // Stage 1: Match (filter)
    { $match: { age: { $gte: 18 } } },
    
    // Stage 2: Project (select fields)
    {
      $project: {
        name: 1,
        age: 1,
        ageGroup: {
          $cond: {
            if: { $lt: ["$age", 30] },
            then: "young",
            else: "adult"
          }
        }
      }
    },
    
    // Stage 3: Group (aggregate)
    {
      $group: {
        _id: "$ageGroup",
        count: { $sum: 1 },
        avgAge: { $avg: "$age" },
        minAge: { $min: "$age" },
        maxAge: { $max: "$age" },
        users: { $push: "$name" }
      }
    },
    
    // Stage 4: Sort
    { $sort: { avgAge: -1 } },
    
    // Stage 5: Limit
    { $limit: 10 },
    
    // Stage 6: Skip
    { $skip: 0 }
  ]).toArray();
  
  // Lookup (JOIN)
  const joinResult = await collection.aggregate([
    {
      $lookup: {
        from: "orders", // Collection to join
        localField: "_id", // Field from current collection
        foreignField: "userId", // Field from orders collection
        as: "userOrders" // Output array field
      }
    }
  ]).toArray();
  
  // Unwind (deconstruct array)
  const unwindResult = await collection.aggregate([
    { $unwind: "$hobbies" }, // Create separate doc for each hobby
    { $group: { _id: "$hobbies", count: { $sum: 1 } } }
  ]).toArray();
  
  // AddFields
  const addFieldsResult = await collection.aggregate([
    {
      $addFields: {
        fullName: { $concat: ["$firstName", " ", "$lastName"] },
        isAdult: { $gte: ["$age", 18] }
      }
    }
  ]).toArray();
};

// 12. Aggregation Operators

const aggregationOperators = async (collection) => {
  const result = await collection.aggregate([
    {
      $project: {
        // Arithmetic Operators
        total: { $add: ["$price", "$tax"] },
        difference: { $subtract: ["$price", "$discount"] },
        product: { $multiply: ["$price", "$quantity"] },
        quotient: { $divide: ["$total", "$count"] },
        remainder: { $mod: ["$value", 10] },
        
        // String Operators
        uppercase: { $toUpper: "$name" },
        lowercase: { $toLower: "$email" },
        concatenated: { $concat: ["$firstName", " ", "$lastName"] },
        substring: { $substr: ["$name", 0, 5] },
        
        // Comparison Operators
        isEqual: { $eq: ["$status", "active"] },
        isGreater: { $gt: ["$age", 18] },
        
        // Logical Operators
        andCondition: { $and: [{ $eq: ["$status", "active"] }, { $gt: ["$age", 18] }] },
        orCondition: { $or: [{ $eq: ["$role", "admin"] }, { $eq: ["$role", "moderator"] }] },
        
        // Date Operators
        year: { $year: "$createdAt" },
        month: { $month: "$createdAt" },
        day: { $dayOfMonth: "$createdAt" },
        dayOfWeek: { $dayOfWeek: "$createdAt" },
        
        // Array Operators
        arraySize: { $size: "$tags" },
        firstElement: { $arrayElemAt: ["$items", 0] },
        arraySlice: { $slice: ["$items", 3] },
        
        // Conditional Operators
        conditional: {
          $cond: {
            if: { $gte: ["$score", 60] },
            then: "Pass",
            else: "Fail"
          }
        },
        
        switchCase: {
          $switch: {
            branches: [
              { case: { $gte: ["$score", 90] }, then: "A" },
              { case: { $gte: ["$score", 80] }, then: "B" },
              { case: { $gte: ["$score", 70] }, then: "C" }
            ],
            default: "F"
          }
        }
      }
    }
  ]).toArray();
};

// ==========================================
// INDEXING
// ==========================================

// 13. What is Indexing in MongoDB?
/*
Indexes improve query performance by creating a data structure
that allows MongoDB to locate documents quickly.
Without indexes, MongoDB must scan every document.
*/

const indexingOperations = async (collection) => {
  // Create single field index
  await collection.createIndex({ email: 1 }); // 1 for ascending, -1 for descending
  
  // Create compound index
  await collection.createIndex({ lastName: 1, firstName: 1 });
  
  // Create unique index
  await collection.createIndex({ username: 1 }, { unique: true });
  
  // Create text index (for text search)
  await collection.createIndex({ description: "text", title: "text" });
  
  // Create TTL index (auto-delete after time)
  await collection.createIndex(
    { createdAt: 1 },
    { expireAfterSeconds: 3600 } // Delete after 1 hour
  );
  
  // Create partial index (index subset of documents)
  await collection.createIndex(
    { status: 1 },
    { partialFilterExpression: { age: { $gte: 18 } } }
  );
  
  // Create sparse index (only index documents with the field)
  await collection.createIndex({ phoneNumber: 1 }, { sparse: true });
  
  // List indexes
  const indexes = await collection.indexes();
  console.log("Indexes:", indexes);
  
  // Drop index
  await collection.dropIndex("email_1");
  
  // Drop all indexes (except _id)
  await collection.dropIndexes();
  
  // Get index statistics
  const stats = await collection.aggregate([{ $indexStats: {} }]).toArray();
};

// 14. Types of Indexes

const indexTypes = `
1. Single Field Index: Index on a single field
   db.collection.createIndex({ field: 1 })

2. Compound Index: Index on multiple fields
   db.collection.createIndex({ field1: 1, field2: -1 })

3. Multikey Index: Index on array fields (automatic)
   db.collection.createIndex({ tags: 1 })

4. Text Index: For text search
   db.collection.createIndex({ content: "text" })

5. Geospatial Index: For location queries
   db.collection.createIndex({ location: "2dsphere" })

6. Hashed Index: For hash-based sharding
   db.collection.createIndex({ _id: "hashed" })

7. Wildcard Index: Index on all fields
   db.collection.createIndex({ "$**": 1 })
`;

// ==========================================
// MONGOOSE ODM
// ==========================================

// 15. What is Mongoose?
/*
Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js.
Provides schema-based solution to model application data.
*/

// Define Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: 3,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    validate: {
      validator: function(v) {
        return /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v);
      },
      message: 'Invalid email format'
    }
  },
  age: {
    type: Number,
    min: 0,
    max: 120,
    default: 18
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended'],
    default: 'active'
  },
  address: {
    street: String,
    city: String,
    country: { type: String, default: 'USA' }
  },
  hobbies: [String],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: Date
}, {
  timestamps: true, // Automatically manage createdAt and updatedAt
  collection: 'users' // Specify collection name
});

// Virtual properties (not stored in DB)
userSchema.virtual('fullInfo').get(function() {
  return `${this.name} (${this.age} years old)`;
});

// Instance methods
userSchema.methods.greet = function() {
  return `Hello, my name is ${this.name}`;
};

// Static methods
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email });
};

// Query helpers
userSchema.query.byAge = function(age) {
  return this.where({ age });
};

// Middleware (Hooks)
userSchema.pre('save', async function(next) {
  console.log('Before saving user');
  if (this.isModified('email')) {
    this.email = this.email.toLowerCase();
  }
  next();
});

userSchema.post('save', function(doc, next) {
  console.log('User saved:', doc._id);
  next();
});

// Create Model
const User = mongoose.model('User', userSchema);

// 16. Mongoose CRUD Operations

const mongooseCRUD = async () => {
  // CREATE
  const newUser = new User({
    name: 'John Doe',
    email: 'john@example.com',
    age: 30
  });
  await newUser.save();
  
  // Or use create
  const user2 = await User.create({
    name: 'Jane Doe',
    email: 'jane@example.com'
  });
  
  // Insert many
  await User.insertMany([
    { name: 'Alice', email: 'alice@example.com' },
    { name: 'Bob', email: 'bob@example.com' }
  ]);
  
  // READ
  const allUsers = await User.find();
  const oneUser = await User.findOne({ email: 'john@example.com' });
  const userById = await User.findById('507f1f77bcf86cd799439011');
  
  // With conditions
  const activeUsers = await User.find({ status: 'active' });
  
  // With select (projection)
  const usersWithSelect = await User.find().select('name email -_id');
  
  // With limit and skip
  const paginatedUsers = await User.find().skip(10).limit(5);
  
  // With sort
  const sortedUsers = await User.find().sort({ age: -1, name: 1 });
  
  // With populate (for references)
  // const userWithOrders = await User.findById(id).populate('orders');
  
  // Count
  const count = await User.countDocuments({ status: 'active' });
  
  // UPDATE
  const updatedUser = await User.findByIdAndUpdate(
    '507f1f77bcf86cd799439011',
    { age: 31 },
    { new: true, runValidators: true } // Return updated doc and run validators
  );
  
  const updatedByEmail = await User.findOneAndUpdate(
    { email: 'john@example.com' },
    { $inc: { age: 1 } },
    { new: true }
  );
  
  await User.updateMany(
    { age: { $lt: 18 } },
    { status: 'inactive' }
  );
  
  // DELETE
  await User.findByIdAndDelete('507f1f77bcf86cd799439011');
  await User.findOneAndDelete({ email: 'john@example.com' });
  await User.deleteMany({ status: 'inactive' });
};

// 17. Mongoose Relationships

// One-to-One
const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  bio: String,
  website: String
});

// One-to-Many (Embedded)
const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  comments: [{
    text: String,
    author: String,
    createdAt: { type: Date, default: Date.now }
  }]
});

// One-to-Many (Referenced)
const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    quantity: Number
  }],
  total: Number
});

// Many-to-Many
const studentSchema = new mongoose.Schema({
  name: String,
  courses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  }]
});

const courseSchema = new mongoose.Schema({
  title: String,
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student'
  }]
});

// Using populate
const getStudentWithCourses = async (studentId) => {
  const student = await Student.findById(studentId)
    .populate('courses', 'title description') // Populate with specific fields
    .populate({
      path: 'courses',
      populate: { path: 'instructor' } // Nested populate
    });
  
  return student;
};

// ==========================================
// ADVANCED TOPICS
// ==========================================

// 18. What is Sharding?
/*
Sharding is horizontal scaling by distributing data across multiple servers.
- Each shard is an independent database
- Shards together make up a single logical database
- Uses shard key to distribute data

Benefits:
- Handles large data sets
- High throughput
- Horizontal scaling

Components:
- Shards: Store data
- Config Servers: Store metadata
- Query Routers (mongos): Route queries to appropriate shards
*/

// 19. What is Replication?
/*
Replication provides redundancy and high availability.

Replica Set:
- Primary node: Receives all write operations
- Secondary nodes: Replicate primary's data
- Automatic failover if primary fails

Benefits:
- Data redundancy
- High availability
- Read scaling (read from secondaries)
- Disaster recovery
*/

// 20. Transactions in MongoDB
/*
Multi-document ACID transactions (MongoDB 4.0+)
*/

const transactionExample = async () => {
  const session = await mongoose.startSession();
  
  try {
    session.startTransaction();
    
    // Transfer money between accounts
    await Account.updateOne(
      { _id: fromAccountId },
      { $inc: { balance: -amount } },
      { session }
    );
    
    await Account.updateOne(
      { _id: toAccountId },
      { $inc: { balance: amount } },
      { session }
    );
    
    await session.commitTransaction();
    console.log('Transaction committed');
  } catch (error) {
    await session.abortTransaction();
    console.error('Transaction aborted:', error);
    throw error;
  } finally {
    session.endSession();
  }
};

// 21. Schema Design Patterns

// Pattern 1: Embedding (One-to-Few)
const blogPostEmbedded = {
  title: "MongoDB Best Practices",
  content: "...",
  comments: [
    { author: "John", text: "Great post!" },
    { author: "Jane", text: "Very helpful" }
  ]
};

// Pattern 2: Referencing (One-to-Many)
const blogPostReferenced = {
  _id: ObjectId("..."),
  title: "MongoDB Best Practices",
  content: "..."
};

const commentSeparate = {
  _id: ObjectId("..."),
  postId: ObjectId("..."), // Reference to post
  author: "John",
  text: "Great post!"
};

// Pattern 3: Hybrid Approach (One-to-Squillions)
const productWithReviews = {
  _id: ObjectId("..."),
  name: "Laptop",
  recentReviews: [ // Embed recent reviews
    { rating: 5, text: "Excellent!" }
  ],
  reviewCount: 1250,
  avgRating: 4.5
};

// Separate collection for all reviews
const allReviews = {
  productId: ObjectId("..."),
  reviews: [/* thousands of reviews */]
};

// Pattern 4: Bucket Pattern (Time Series)
const temperatureReadings = {
  sensor_id: 123,
  start_date: ISODate("2024-01-01T00:00:00Z"),
  end_date: ISODate("2024-01-01T01:00:00Z"),
  measurements: [
    { timestamp: ISODate("2024-01-01T00:00:00Z"), temp: 20.5 },
    { timestamp: ISODate("2024-01-01T00:01:00Z"), temp: 20.7 }
    // ... many measurements in one document
  ]
};

// 22. Performance Optimization

const performanceOptimization = async (collection) => {
  // Use projection to return only needed fields
  const users = await collection.find(
    { status: 'active' },
    { projection: { name: 1, email: 1 } }
  ).toArray();
  
  // Use lean() in Mongoose (returns plain JS objects, faster)
  const leanUsers = await User.find().lean();
  
  // Use indexes
  await collection.createIndex({ email: 1 });
  
  // Batch operations
  const bulkOps = [
    { insertOne: { document: { name: "John" } } },
    { updateOne: { filter: { name: "Jane" }, update: { $set: { age: 25 } } } },
    { deleteOne: { filter: { name: "Bob" } } }
  ];
  await collection.bulkWrite(bulkOps);
  
  // Use explain() to analyze queries
  const explanation = await collection.find({ email: 'john@example.com' })
    .explain('executionStats');
  console.log('Query execution stats:', explanation);
  
  // Connection pooling
  const client = new MongoClient(uri, {
    maxPoolSize: 50,
    minPoolSize: 10
  });
};

// 23. Text Search

const textSearchExample = async (collection) => {
  // Create text index
  await collection.createIndex({ description: "text", title: "text" });
  
  // Text search
  const results = await collection.find({
    $text: { $search: "mongodb database" }
  }).toArray();
  
  // Text search with score
  const scoredResults = await collection.find(
    { $text: { $search: "mongodb" } },
    { score: { $meta: "textScore" } }
  ).sort({ score: { $meta: "textScore" } }).toArray();
  
  // Phrase search
  const phraseResults = await collection.find({
    $text: { $search: "\"exact phrase\"" }
  }).toArray();
  
  // Exclude words
  const excludeResults = await collection.find({
    $text: { $search: "mongodb -relational" }
  }).toArray();
};

// 24. Geospatial Queries

const geospatialExample = async (collection) => {
  // Create 2dsphere index
  await collection.createIndex({ location: "2dsphere" });
  
  // Find near a point
  const nearbyPlaces = await collection.find({
    location: {
      $near: {
        $geometry: {
          type: "Point",
          coordinates: [-73.9667, 40.78] // [longitude, latitude]
        },
        $maxDistance: 5000 // in meters
      }
    }
  }).toArray();
  
  // Find within polygon
  const placesInArea = await collection.find({
    location: {
      $geoWithin: {
        $geometry: {
          type: "Polygon",
          coordinates: [[
            [-73.9, 40.7],
            [-73.9, 40.8],
            [-74.0, 40.8],
            [-74.0, 40.7],
            [-73.9, 40.7]
          ]]
        }
      }
    }
  }).toArray();
  
  // Find intersecting
  const intersecting = await collection.find({
    location: {
      $geoIntersects: {
        $geometry: {
          type: "Point",
          coordinates: [-73.9667, 40.78]
        }
      }
    }
  }).toArray();
};

// 25. Change Streams (Real-time data)

const changeStreamExample = async (collection) => {
  const changeStream = collection.watch();
  
  changeStream.on('change', (change) => {
    console.log('Change detected:', change);
    
    switch (change.operationType) {
      case 'insert':
        console.log('New document:', change.fullDocument);
        break;
      case 'update':
        console.log('Updated fields:', change.updateDescription);
        break;
      case 'delete':
        console.log('Deleted document ID:', change.documentKey);
        break;
    }
  });
  
  // Watch specific operations
  const insertStream = collection.watch([
    { $match: { operationType: 'insert' } }
  ]);
  
  // Watch specific fields
  const specificFieldStream = collection.watch([
    { $match: { 'updateDescription.updatedFields.status': { $exists: true } } }
  ]);
};

// 26. Data Validation

const validationExample = async (db) => {
  // Create collection with validation
  await db.createCollection('users', {
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['name', 'email', 'age'],
        properties: {
          name: {
            bsonType: 'string',
            description: 'must be a string and is required'
          },
          email: {
            bsonType: 'string',
            pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
            description: 'must be a valid email'
          },
          age: {
            bsonType: 'int',
            minimum: 0,
            maximum: 120,
            description: 'must be an integer between 0 and 120'
          },
          status: {
            enum: ['active', 'inactive', 'pending'],
            description: 'can only be one of the enum values'
          }
        }
      }
    },
    validationLevel: 'strict', // or 'moderate'
    validationAction: 'error' // or 'warn'
  });
};

// 27. Backup and Restore

const backupRestore = `
# Backup database
mongodump --db myDatabase --out /backup/path

# Backup specific collection
mongodump --db myDatabase --collection users --out /backup/path

# Backup with compression
mongodump --db myDatabase --gzip --archive=/backup/backup.gz

# Restore database
mongorestore --db myDatabase /backup/path/myDatabase

# Restore specific collection
mongorestore --db myDatabase --collection users /backup/path/myDatabase/users.bson

# Restore from compressed backup
mongorestore --gzip --archive=/backup/backup.gz
`;

// 28. Common Interview Questions & Answers

const interviewQuestionsAnswers = `
Q: What is the difference between MongoDB and MySQL?
A: MongoDB is NoSQL (document-based, flexible schema, horizontal scaling),
   MySQL is SQL (relational, fixed schema, vertical scaling)

Q: When to use MongoDB vs SQL databases?
A: Use MongoDB for:
   - Flexible/evolving schemas
   - Large volumes of unstructured data
   - High write loads
   - Horizontal scaling needs
   Use SQL for:
   - Complex transactions
   - Complex joins
   - Strict data consistency

Q: What is the maximum document size in MongoDB?
A: 16 MB per document (BSON document size limit)

Q: What is the difference between find() and findOne()?
A: find() returns a cursor to multiple documents
   findOne() returns a single document

Q: What is the purpose of the _id field?
A: Unique identifier, automatically indexed, immutable

Q: How does MongoDB ensure high availability?
A: Through replica sets with automatic failover

Q: What is the difference between save() and insert()?
A: save() updates if document exists, inserts if not
   insert() only inserts new documents

Q: What is denormalization?
A: Storing redundant data to improve read performance
   Common practice in MongoDB (embedding documents)

Q: What is the oplog?
A: Operation log in replica sets, records all write operations

Q: How to handle large files in MongoDB?
A: Use GridFS (stores files as chunks, handles files > 16MB)
`;

// ==========================================
// BEST PRACTICES
// ==========================================

const bestPractices = `
1. Schema Design:
   - Embed for one-to-few relationships
   - Reference for one-to-many relationships
   - Denormalize read-heavy data
   - Consider query patterns

2. Indexing:
   - Create indexes for frequently queried fields
   - Use compound indexes wisely
   - Monitor index usage with explain()
   - Remove unused indexes

3. Performance:
   - Use projection to limit returned fields
   - Implement pagination
   - Use aggregation pipeline efficiently
   - Enable connection pooling

4. Security:
   - Enable authentication
   - Use role-based access control
   - Encrypt data at rest and in transit
   - Regularly update MongoDB
   - Use environment variables for credentials

5. Monitoring:
   - Monitor database performance
   - Set up alerts
   - Analyze slow queries
   - Regular backups

6. Development:
   - Use Mongoose for schema validation
   - Implement proper error handling
   - Use transactions for multi-document operations
   - Write tests for database operations
`;

// Export examples
module.exports = {
  connectNativeDriver,
  connectMongoose,
  createOperations,
  readOperations,
  updateOperations,
  deleteOperations,
  aggregationExamples,
  indexingOperations,
  mongooseCRUD,
  transactionExample,
  performanceOptimization,
  textSearchExample,
  geospatialExample,
  changeStreamExample
};
