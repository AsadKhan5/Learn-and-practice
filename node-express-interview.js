// ==========================================
// NODE.JS & EXPRESS INTERVIEW QUESTIONS
// ==========================================

/*
TABLE OF CONTENTS:
1. Node.js Basics
2. Event Loop & Asynchronous Programming
3. Modules & NPM
4. File System & Streams
5. Buffer & Binary Data
6. Child Processes
7. Clustering & Performance
8. Express.js Basics
9. Middleware
10. Routing
11. Error Handling
12. Security
13. Database Integration
14. Testing
15. Advanced Topics
*/

// ==========================================
// 1. NODE.JS BASICS
// ==========================================

// Q1: What is Node.js?
/*
Answer: Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine.
It allows JavaScript to run on the server side.

Key Features:
- Asynchronous and Event-driven
- Single-threaded with event loop
- Non-blocking I/O operations
- Fast execution (V8 engine)
- NPM (Node Package Manager)
- Cross-platform

Architecture:
┌─────────────────────────────────┐
│     JavaScript Code             │
├─────────────────────────────────┤
│     Node.js Bindings            │
├─────────────────────────────────┤
│  V8 Engine  │  libuv (Event    │
│  (JS Engine)│   Loop & I/O)    │
└─────────────────────────────────┘
*/

// Q2: What is the Event Loop in Node.js?
/*
Answer: The Event Loop is what allows Node.js to perform non-blocking I/O operations
despite JavaScript being single-threaded.

Event Loop Phases:
┌───────────────────────────┐
┌─>│       timers             │  - executes setTimeout/setInterval callbacks
│  └──────────┬────────────────┘
│  ┌──────────┴────────────────┐
│  │   pending callbacks       │  - executes I/O callbacks deferred to next loop
│  └──────────┬────────────────┘
│  ┌──────────┴────────────────┐
│  │       idle, prepare       │  - internal use only
│  └──────────┬────────────────┘
│  ┌──────────┴────────────────┐
│  │         poll              │  - retrieve new I/O events
│  └──────────┬────────────────┘
│  ┌──────────┴────────────────┐
│  │         check             │  - setImmediate() callbacks
│  └──────────┬────────────────┘
│  ┌──────────┴────────────────┐
│  │    close callbacks        │  - close event callbacks
│  └──────────┬────────────────┘
└─────────────┘
*/

// Example: Event Loop Order
console.log('1. Start');

setTimeout(() => {
  console.log('2. setTimeout');
}, 0);

setImmediate(() => {
  console.log('3. setImmediate');
});

process.nextTick(() => {
  console.log('4. nextTick');
});

Promise.resolve().then(() => {
  console.log('5. Promise');
});

console.log('6. End');

// Output: 1, 6, 4, 5, 2, 3 (or 2, 3 may vary)

// Q3: What is the difference between process.nextTick() and setImmediate()?
/*
process.nextTick():
- Executes after current operation completes, before event loop continues
- Higher priority than setImmediate
- Can starve event loop if used recursively

setImmediate():
- Executes in next iteration of event loop
- After I/O events
- Cannot starve event loop
*/

// Example
console.log('Start');

setImmediate(() => {
  console.log('setImmediate');
});

process.nextTick(() => {
  console.log('nextTick');
});

console.log('End');
// Output: Start, End, nextTick, setImmediate

// Q4: What is Node.js Global Object?
/*
Answer: Global object contains globally accessible properties and methods.

Common Global Objects:
- global: Global namespace object
- process: Process information and control
- console: Console output
- Buffer: Handle binary data
- __dirname: Current directory path
- __filename: Current file path
- require(): Import modules
- module: Current module information
- exports: Export module members
*/

// Example: Using Global Objects
console.log(__dirname);  // Current directory
console.log(__filename); // Current file path
console.log(process.cwd()); // Current working directory
console.log(process.env.NODE_ENV); // Environment variable

// Q5: What is the difference between Node.js and Browser JavaScript?
/*
Node.js:
- Has 'global' object
- Has 'process' object
- Can access file system
- No DOM/BOM
- Has module system (CommonJS/ESM)
- Runs on server

Browser:
- Has 'window' object
- No 'process' object
- Cannot access file system directly
- Has DOM/BOM
- Has module system (ESM mainly)
- Runs on client
*/

// ==========================================
// 2. EVENT LOOP & ASYNCHRONOUS PROGRAMMING
// ==========================================

// Q6: What are Callbacks in Node.js?
/*
Answer: Callbacks are functions passed as arguments to be executed after
an asynchronous operation completes.

Callback Pattern: callback(error, result)
- First parameter: error (null if no error)
- Second parameter: result
*/

// Example: Callback Pattern
const fs = require('fs');

fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('Data:', data);
});

// Q7: What is Callback Hell and how to avoid it?
/*
Answer: Callback Hell is nested callbacks that make code hard to read and maintain.

Solutions:
1. Promises
2. Async/Await
3. Modularization
4. Named functions
*/

// Example: Callback Hell
fs.readFile('file1.txt', 'utf8', (err, data1) => {
  if (err) return console.error(err);
  
  fs.readFile('file2.txt', 'utf8', (err, data2) => {
    if (err) return console.error(err);
    
    fs.readFile('file3.txt', 'utf8', (err, data3) => {
      if (err) return console.error(err);
      console.log(data1, data2, data3);
    });
  });
});

// Solution 1: Promises
const readFilePromise = (filename) => {
  return new Promise((resolve, reject) => {
    fs.readFile(filename, 'utf8', (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
};

readFilePromise('file1.txt')
  .then(data1 => readFilePromise('file2.txt'))
  .then(data2 => readFilePromise('file3.txt'))
  .then(data3 => console.log(data3))
  .catch(err => console.error(err));

// Solution 2: Async/Await
const readFilesAsync = async () => {
  try {
    const data1 = await readFilePromise('file1.txt');
    const data2 = await readFilePromise('file2.txt');
    const data3 = await readFilePromise('file3.txt');
    console.log(data1, data2, data3);
  } catch (err) {
    console.error(err);
  }
};

// Q8: What are Promises in Node.js?
/*
Answer: Promises represent eventual completion or failure of an asynchronous operation.

States:
- Pending: Initial state
- Fulfilled: Operation completed successfully
- Rejected: Operation failed

Methods:
- then(): Handle success
- catch(): Handle error
- finally(): Execute regardless of result
*/

// Example: Creating Promises
const myPromise = new Promise((resolve, reject) => {
  const success = true;
  
  setTimeout(() => {
    if (success) {
      resolve('Operation successful');
    } else {
      reject(new Error('Operation failed'));
    }
  }, 1000);
});

myPromise
  .then(result => console.log(result))
  .catch(error => console.error(error))
  .finally(() => console.log('Operation complete'));

// Q9: What is async/await?
/*
Answer: Async/await is syntactic sugar for Promises, making asynchronous code
look synchronous.

Rules:
- async functions always return a Promise
- await can only be used inside async functions
- await pauses execution until Promise resolves
*/

// Example: Async/Await
const fetchData = async () => {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};

// Parallel execution with async/await
const fetchMultipleData = async () => {
  try {
    const [data1, data2, data3] = await Promise.all([
      fetch('https://api.example.com/data1').then(r => r.json()),
      fetch('https://api.example.com/data2').then(r => r.json()),
      fetch('https://api.example.com/data3').then(r => r.json())
    ]);
    
    console.log(data1, data2, data3);
  } catch (error) {
    console.error(error);
  }
};

// Q10: What is EventEmitter in Node.js?
/*
Answer: EventEmitter is a class that allows objects to emit and listen to events.
It's the foundation of Node.js event-driven architecture.

Methods:
- on(event, listener): Add listener
- emit(event, ...args): Trigger event
- once(event, listener): Add one-time listener
- removeListener(event, listener): Remove listener
- removeAllListeners([event]): Remove all listeners
*/

// Example: Using EventEmitter
const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

// Register listener
myEmitter.on('event', (data) => {
  console.log('Event occurred:', data);
});

// Register one-time listener
myEmitter.once('oneTime', () => {
  console.log('This will only fire once');
});

// Emit events
myEmitter.emit('event', { message: 'Hello' });
myEmitter.emit('oneTime');
myEmitter.emit('oneTime'); // Won't fire

// Real-world example: Custom Logger
class Logger extends EventEmitter {
  log(message) {
    console.log(message);
    this.emit('log', { message, timestamp: new Date() });
  }
  
  error(message) {
    console.error(message);
    this.emit('error', { message, timestamp: new Date() });
  }
}

const logger = new Logger();

logger.on('log', (data) => {
  // Save to database
  console.log('Saving log:', data);
});

logger.on('error', (data) => {
  // Send alert
  console.log('Sending alert:', data);
});

logger.log('Application started');
logger.error('Something went wrong');

// ==========================================
// 3. MODULES & NPM
// ==========================================

// Q11: What are Modules in Node.js?
/*
Answer: Modules are reusable blocks of code whose existence doesn't impact other code.

Types:
1. Core Modules: Built-in (fs, http, path, etc.)
2. Local Modules: User-created modules
3. Third-party Modules: Installed via NPM

Module Systems:
- CommonJS (require/module.exports)
- ES Modules (import/export)
*/

// Example: Creating a Module (CommonJS)
// math.js
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;

module.exports = { add, subtract };
// OR
exports.add = add;
exports.subtract = subtract;

// Using the module
const math = require('./math');
console.log(math.add(5, 3)); // 8

// Example: ES Modules
// math.mjs
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export default { add, subtract };

// Using ES Module
import math, { add } from './math.mjs';
console.log(add(5, 3));

// Q12: What is the difference between module.exports and exports?
/*
Answer:
- module.exports: Actual object exported from module
- exports: Reference to module.exports

exports is a shorthand, but reassigning it breaks the reference.
*/

// Example: Correct Usage
// ✓ This works
exports.func = () => console.log('Hello');

// ✓ This works
module.exports.func = () => console.log('Hello');

// ✓ This works
module.exports = {
  func: () => console.log('Hello')
};

// ✗ This doesn't work (breaks reference)
exports = {
  func: () => console.log('Hello')
};

// Q13: What is NPM?
/*
Answer: NPM (Node Package Manager) is the default package manager for Node.js.

Commands:
- npm init: Initialize project
- npm install <package>: Install package
- npm install -g <package>: Install globally
- npm uninstall <package>: Remove package
- npm update: Update packages
- npm list: List installed packages
- npm run <script>: Run script from package.json

package.json:
- Project metadata
- Dependencies
- Scripts
- Version information
*/

// Example: package.json
/*
{
  "name": "my-app",
  "version": "1.0.0",
  "description": "My Node.js application",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.0",
    "mongoose": "^6.0.0"
  },
  "devDependencies": {
    "nodemon": "^2.0.0",
    "jest": "^27.0.0"
  }
}
*/

// Q14: What is the difference between dependencies and devDependencies?
/*
Answer:
dependencies: Required for production
- Installed in production
- Used at runtime
- Example: express, mongoose

devDependencies: Only needed for development
- Not installed in production
- Used for development/testing
- Example: nodemon, jest, eslint
*/

// Q15: What is package-lock.json?
/*
Answer: package-lock.json locks exact versions of dependencies.

Purpose:
- Ensures consistent installations
- Records exact dependency tree
- Improves installation speed
- Should be committed to version control
*/

// ==========================================
// 4. FILE SYSTEM & STREAMS
// ==========================================

// Q16: How to work with File System in Node.js?
/*
Answer: Use 'fs' module for file operations.

Methods:
- fs.readFile(): Read file asynchronously
- fs.readFileSync(): Read file synchronously
- fs.writeFile(): Write file asynchronously
- fs.appendFile(): Append to file
- fs.unlink(): Delete file
- fs.mkdir(): Create directory
- fs.readdir(): Read directory
*/

// Example: File Operations
const fs = require('fs');
const path = require('path');

// Read file asynchronously
fs.readFile('example.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log('File content:', data);
});

// Read file synchronously
try {
  const data = fs.readFileSync('example.txt', 'utf8');
  console.log(data);
} catch (err) {
  console.error('Error:', err);
}

// Write file
fs.writeFile('output.txt', 'Hello World', (err) => {
  if (err) throw err;
  console.log('File written');
});

// Append to file
fs.appendFile('output.txt', '\nNew line', (err) => {
  if (err) throw err;
  console.log('Content appended');
});

// Delete file
fs.unlink('temp.txt', (err) => {
  if (err) throw err;
  console.log('File deleted');
});

// Create directory
fs.mkdir('newDir', { recursive: true }, (err) => {
  if (err) throw err;
  console.log('Directory created');
});

// Read directory
fs.readdir('.', (err, files) => {
  if (err) throw err;
  console.log('Files:', files);
});

// Check if file exists
fs.access('file.txt', fs.constants.F_OK, (err) => {
  if (err) {
    console.log('File does not exist');
  } else {
    console.log('File exists');
  }
});

// Get file stats
fs.stat('file.txt', (err, stats) => {
  if (err) throw err;
  console.log('Is file:', stats.isFile());
  console.log('Is directory:', stats.isDirectory());
  console.log('File size:', stats.size);
  console.log('Created:', stats.birthtime);
  console.log('Modified:', stats.mtime);
});

// Q17: What is fs.promises?
/*
Answer: fs.promises provides Promise-based file system methods.

Benefits:
- Cleaner async/await syntax
- Better error handling
- No callback hell
*/

// Example: Using fs.promises
const fsPromises = require('fs').promises;

const readFileAsync = async () => {
  try {
    const data = await fsPromises.readFile('file.txt', 'utf8');
    console.log(data);
  } catch (err) {
    console.error('Error:', err);
  }
};

const writeFileAsync = async () => {
  try {
    await fsPromises.writeFile('output.txt', 'Hello World');
    console.log('File written');
  } catch (err) {
    console.error('Error:', err);
  }
};

const copyFileAsync = async () => {
  try {
    await fsPromises.copyFile('source.txt', 'destination.txt');
    console.log('File copied');
  } catch (err) {
    console.error('Error:', err);
  }
};

// Q18: What are Streams in Node.js?
/*
Answer: Streams are objects for reading/writing data in chunks instead of all at once.

Types:
1. Readable: Read data (fs.createReadStream)
2. Writable: Write data (fs.createWriteStream)
3. Duplex: Both read and write (TCP socket)
4. Transform: Modify data while reading/writing (zlib)

Benefits:
- Memory efficient
- Time efficient
- Composable with pipes
*/

// Example: Readable Stream
const readable = fs.createReadStream('large-file.txt', {
  encoding: 'utf8',
  highWaterMark: 16 * 1024 // 16KB chunks
});

readable.on('data', (chunk) => {
  console.log('Received chunk:', chunk.length);
});

readable.on('end', () => {
  console.log('Reading complete');
});

readable.on('error', (err) => {
  console.error('Error:', err);
});

// Example: Writable Stream
const writable = fs.createWriteStream('output.txt');

writable.write('First line\n');
writable.write('Second line\n');
writable.end('Final line\n');

writable.on('finish', () => {
  console.log('Writing complete');
});

// Example: Pipe (Copy file)
const source = fs.createReadStream('source.txt');
const destination = fs.createWriteStream('destination.txt');

source.pipe(destination);

source.on('end', () => {
  console.log('File copied');
});

// Example: Transform Stream
const { Transform } = require('stream');

const upperCase = new Transform({
  transform(chunk, encoding, callback) {
    this.push(chunk.toString().toUpperCase());
    callback();
  }
});

fs.createReadStream('input.txt')
  .pipe(upperCase)
  .pipe(fs.createWriteStream('output.txt'));

// Example: Readable Stream from Array
const { Readable } = require('stream');

const readableFromArray = Readable.from(['Hello', ' ', 'World']);

readableFromArray.on('data', (chunk) => {
  console.log(chunk);
});

// Q19: What is the difference between Stream and Buffer?
/*
Stream:
- Process data in chunks
- Memory efficient for large data
- Can start processing before all data arrives
- Used for continuous data flow

Buffer:
- Stores entire data in memory
- Good for small data
- Must load all data before processing
- Fixed size
*/

// ==========================================
// 5. BUFFER & BINARY DATA
// ==========================================

// Q20: What is Buffer in Node.js?
/*
Answer: Buffer is a class for handling binary data directly.

Used for:
- File I/O
- Network I/O
- Image processing
- Cryptography

Methods:
- Buffer.from(): Create buffer
- Buffer.alloc(): Allocate buffer
- toString(): Convert to string
- toJSON(): Convert to JSON
*/

// Example: Buffer Operations
// Create buffer from string
const buf1 = Buffer.from('Hello World');
console.log(buf1); // <Buffer 48 65 6c 6c 6f 20 57 6f 72 6c 64>

// Create empty buffer
const buf2 = Buffer.alloc(10);
console.log(buf2); // <Buffer 00 00 00 00 00 00 00 00 00 00>

// Create unsafe buffer (faster but may contain old data)
const buf3 = Buffer.allocUnsafe(10);

// Write to buffer
buf2.write('Hello');
console.log(buf2.toString()); // Hello

// Buffer from array
const buf4 = Buffer.from([72, 101, 108, 108, 111]);
console.log(buf4.toString()); // Hello

// Concatenate buffers
const buf5 = Buffer.concat([buf1, Buffer.from(' Node.js')]);
console.log(buf5.toString()); // Hello World Node.js

// Buffer length
console.log(buf1.length); // 11

// Compare buffers
const buf6 = Buffer.from('ABC');
const buf7 = Buffer.from('ABC');
console.log(buf6.equals(buf7)); // true

// Copy buffer
const buf8 = Buffer.alloc(5);
buf1.copy(buf8, 0, 0, 5);
console.log(buf8.toString()); // Hello

// ==========================================
// 6. CHILD PROCESSES
// ==========================================

// Q21: What is Child Process in Node.js?
/*
Answer: Child Process allows Node.js to run system commands and create sub-processes.

Methods:
1. spawn(): Launch command, returns stream
2. exec(): Launch command, buffers output
3. execFile(): Similar to exec, more efficient
4. fork(): Special case of spawn for Node.js files

When to use:
- CPU-intensive tasks
- Running system commands
- Parallel processing
- Isolating code
*/

// Example: spawn()
const { spawn } = require('child_process');

const ls = spawn('ls', ['-lh', '/usr']);

ls.stdout.on('data', (data) => {
  console.log(`stdout: ${data}`);
});

ls.stderr.on('data', (data) => {
  console.error(`stderr: ${data}`);
});

ls.on('close', (code) => {
  console.log(`Process exited with code ${code}`);
});

// Example: exec()
const { exec } = require('child_process');

exec('ls -lh', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error}`);
    return;
  }
  console.log(`stdout: ${stdout}`);
  console.error(`stderr: ${stderr}`);
});

// Example: fork() - Communication between processes
// parent.js
const { fork } = require('child_process');

const child = fork('child.js');

child.send({ message: 'Hello from parent' });

child.on('message', (msg) => {
  console.log('Parent received:', msg);
});

// child.js
process.on('message', (msg) => {
  console.log('Child received:', msg);
  process.send({ message: 'Hello from child' });
});

// Example: CPU-intensive task in child process
// heavy-task.js
const heavyComputation = (n) => {
  let result = 0;
  for (let i = 0; i < n; i++) {
    result += Math.sqrt(i);
  }
  return result;
};

process.on('message', (msg) => {
  const result = heavyComputation(msg.n);
  process.send({ result });
});

// main.js
const child = fork('heavy-task.js');

child.send({ n: 1000000 });

child.on('message', (msg) => {
  console.log('Result:', msg.result);
  child.kill();
});

// ==========================================
// 7. CLUSTERING & PERFORMANCE
// ==========================================

// Q22: What is Cluster Module in Node.js?
/*
Answer: Cluster module allows creating child processes that share server ports.

Benefits:
- Utilize multiple CPU cores
- Better performance
- Load balancing
- Increased availability

Use cases:
- Production servers
- High-traffic applications
- CPU-intensive operations
*/

// Example: Basic Cluster
const cluster = require('cluster');
const http = require('http');
const numCPUs = require('os').cpus().length;

if (cluster.isMaster) {
  console.log(`Master ${process.pid} is running`);
  
  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  
  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died`);
    // Restart worker
    cluster.fork();
  });
} else {
  // Workers share TCP connection
  http.createServer((req, res) => {
    res.writeHead(200);
    res.end(`Hello from worker ${process.pid}\n`);
  }).listen(8000);
  
  console.log(`Worker ${process.pid} started`);
}

// Example: Advanced Cluster with Express
const express = require('express');

if (cluster.isMaster) {
  const workers = [];
  
  for (let i = 0; i < numCPUs; i++) {
    const worker = cluster.fork();
    workers.push(worker);
  }
  
  cluster.on('online', (worker) => {
    console.log(`Worker ${worker.process.pid} is online`);
  });
  
  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died`);
    const index = workers.indexOf(worker);
    workers.splice(index, 1);
    workers.push(cluster.fork());
  });
  
  // Graceful shutdown
  process.on('SIGTERM', () => {
    workers.forEach(worker => {
      worker.kill();
    });
  });
} else {
  const app = express();
  
  app.get('/', (req, res) => {
    res.send(`Worker ${process.pid} handled request`);
  });
  
  app.listen(3000, () => {
    console.log(`Worker ${process.pid} listening on port 3000`);
  });
}

// Q23: How to improve Node.js performance?
/*
Answer: Performance optimization techniques:

1. Use Clustering
2. Implement Caching
3. Use Asynchronous Operations
4. Optimize Database Queries
5. Use Compression
6. Enable HTTP/2
7. Use CDN for static files
8. Implement Load Balancing
9. Use PM2 for process management
10. Profile and monitor application
*/

// Example: Caching
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 100 });

app.get('/api/data/:id', async (req, res) => {
  const { id } = req.params;
  
  // Check cache
  const cachedData = cache.get(id);
  if (cachedData) {
    return res.json(cachedData);
  }
  
  // Fetch from database
  const data = await database.findById(id);
  
  // Store in cache
  cache.set(id, data);
  
  res.json(data);
});

// Example: Compression
const compression = require('compression');

app.use(compression());

// Example: Connection pooling
const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'mydb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// ==========================================
// 8. EXPRESS.JS BASICS
// ==========================================

// Q24: What is Express.js?
/*
Answer: Express.js is a minimal and flexible Node.js web application framework.

Features:
- Routing
- Middleware support
- Template engines
- HTTP utility methods
- Static file serving
- Error handling

Benefits:
- Fast development
- Minimal boilerplate
- Large ecosystem
- Easy to learn
*/

// Example: Basic Express Server
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

// Q25: What is Middleware in Express?
/*
Answer: Middleware functions have access to request, response, and next function.

Types:
1. Application-level middleware
2. Router-level middleware
3. Error-handling middleware
4. Built-in middleware
5. Third-party middleware

Middleware signature: (req, res, next) => {}
*/

// Example: Custom Middleware
// Logger middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next(); // Pass control to next middleware
};

app.use(logger);

// Authentication middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  // Verify token
  try {
    const decoded = jwt.verify(token, 'secret');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

app.get('/protected', authenticate, (req, res) => {
  res.json({ message: 'Protected route', user: req.user });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Q26: What are the built-in middleware in Express?
/*
Answer: Express has several built-in middleware:

1. express.json(): Parse JSON payloads
2. express.urlencoded(): Parse URL-encoded data
3. express.static(): Serve static files
4. express.raw(): Parse raw buffers
5. express.text(): Parse text
*/

// Example: Built-in Middleware
app.use(express.json()); // Parse JSON
app.use(express.urlencoded({ extended: true })); // Parse form data
app.use(express.static('public')); // Serve static files

app.post('/api/users', (req, res) => {
  console.log(req.body); // Access parsed JSON
  res.json({ message: 'User created', data: req.body });
});

// Q27: How does Routing work in Express?
/*
Answer: Routing determines how application responds to client requests.

Methods:
- app.get(): GET requests
- app.post(): POST requests
- app.put(): PUT requests
- app.delete(): DELETE requests
- app.all(): All HTTP methods
- app.use(): Middleware/Router
*/

// Example: Basic Routing
app.get('/users', (req, res) => {
  res.json({ users: [] });
});

app.post('/users', (req, res) => {
  res.status(201).json({ message: 'User created' });
});

app.put('/users/:id', (req, res) => {
  res.json({ message: `User ${req.params.id} updated` });
});

app.delete('/users/:id', (req, res) => {
  res.json({ message: `User ${req.params.id} deleted` });
});

// Route parameters
app.get('/users/:id/posts/:postId', (req, res) => {
  const { id, postId } = req.params;
  res.json({ userId: id, postId });
});

// Query parameters
app.get('/search', (req, res) => {
  const { q, page, limit } = req.query;
  res.json({ query: q, page, limit });
});

// Q28: What is Express Router?
/*
Answer: Router is a mini Express application for organizing routes.

Benefits:
- Modular routing
- Better code organization
- Reusable route handlers
- Middleware per router
*/

// Example: Express Router
// routes/users.js
const express = require('express');
const router = express.Router();

// Middleware for this router
router.use((req, res, next) => {
  console.log('User routes accessed');
  next();
});

router.get('/', (req, res) => {
  res.json({ users: [] });
});

router.get('/:id', (req, res) => {
  res.json({ user: { id: req.params.id } });
});

router.post('/', (req, res) => {
  res.status(201).json({ message: 'User created' });
});

module.exports = router;

// app.js
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

// Q29: How to handle errors in Express?
/*
Answer: Error handling in Express uses error-handling middleware.

Rules:
- Must have 4 parameters: (err, req, res, next)
- Must be defined last
- Can have multiple error handlers
*/

// Example: Error Handling
// Custom error class
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Async error wrapper
const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};

// Route with error handling
app.get('/api/users/:id', catchAsync(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  
  if (!user) {
    return next(new AppError('User not found', 404));
  }
  
  res.json({ user });
}));

// 404 handler
app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl}`, 404));
});

// Global error handler
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  
  if (process.env.NODE_ENV === 'development') {
    res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack
    });
  } else {
    // Production error
    if (err.isOperational) {
      res.status(err.statusCode).json({
        status: err.status,
        message: err.message
      });
    } else {
      console.error('ERROR 💥', err);
      res.status(500).json({
        status: 'error',
        message: 'Something went wrong'
      });
    }
  }
});

// Q30: How to serve static files in Express?
/*
Answer: Use express.static() middleware to serve static files.
*/

// Example: Static Files
app.use(express.static('public'));
// Now files in 'public' are accessible at root
// http://localhost:3000/image.jpg

// Multiple static directories
app.use(express.static('public'));
app.use(express.static('files'));

// Virtual path prefix
app.use('/static', express.static('public'));
// http://localhost:3000/static/image.jpg

// Absolute path
const path = require('path');
app.use('/static', express.static(path.join(__dirname, 'public')));

// ==========================================
// 9. ADVANCED EXPRESS TOPICS
// ==========================================

// Q31: What is Template Engine in Express?
/*
Answer: Template engines generate HTML dynamically.

Popular engines:
- EJS (Embedded JavaScript)
- Pug (formerly Jade)
- Handlebars
- Mustache
*/

// Example: Using EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/profile', (req, res) => {
  res.render('profile', {
    user: {
      name: 'John Doe',
      email: 'john@example.com'
    }
  });
});

// views/profile.ejs
/*
<!DOCTYPE html>
<html>
<head>
  <title>Profile</title>
</head>
<body>
  <h1>Welcome, <%= user.name %></h1>
  <p>Email: <%= user.email %></p>
</body>
</html>
*/

// Q32: How to implement CORS in Express?
/*
Answer: CORS (Cross-Origin Resource Sharing) allows requests from different origins.
*/

// Example: CORS
const cors = require('cors');

// Enable all CORS requests
app.use(cors());

// Configure CORS
app.use(cors({
  origin: 'https://example.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 3600
}));

// Dynamic origin
app.use(cors({
  origin: (origin, callback) => {
    const allowedOrigins = ['https://example.com', 'https://api.example.com'];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));

// Q33: How to implement Rate Limiting?
/*
Answer: Rate limiting restricts number of requests from a client.
*/

// Example: Rate Limiting
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Different limits for different routes
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: 'Too many login attempts'
});

app.post('/api/login', authLimiter, (req, res) => {
  // Login logic
});

// Q34: How to implement File Upload in Express?
/*
Answer: Use multer middleware for handling multipart/form-data.
*/

// Example: File Upload
const multer = require('multer');

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: fileFilter
});

// Single file upload
app.post('/upload', upload.single('avatar'), (req, res) => {
  res.json({
    message: 'File uploaded',
    file: req.file
  });
});

// Multiple files
app.post('/upload-multiple', upload.array('photos', 10), (req, res) => {
  res.json({
    message: 'Files uploaded',
    files: req.files
  });
});

// Multiple fields
app.post('/upload-fields', upload.fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'gallery', maxCount: 8 }
]), (req, res) => {
  res.json({
    message: 'Files uploaded',
    files: req.files
  });
});

// Q35: How to implement Session Management?
/*
Answer: Use express-session for session management.
*/

// Example: Session Management
const session = require('express-session');

app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production', // HTTPS only in production
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Set session data
app.post('/login', (req, res) => {
  req.session.userId = user.id;
  req.session.username = user.username;
  res.json({ message: 'Logged in' });
});

// Access session data
app.get('/profile', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  res.json({ username: req.session.username });
});

// Destroy session
app.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out' });
  });
});

// Q36: How to implement JWT Authentication?
/*
Answer: JWT (JSON Web Token) for stateless authentication.
*/

// Example: JWT Authentication
const jwt = require('jsonwebtoken');

// Generate token
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  
  // Verify credentials
  const user = await User.findOne({ username });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Create token
  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  
  res.json({ token });
});

// Verify token middleware
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const token = authHeader.split(' ')[1]; // Bearer TOKEN
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

app.get('/protected', authenticateJWT, (req, res) => {
  res.json({ message: 'Protected data', user: req.user });
});

// Refresh token
app.post('/refresh', (req, res) => {
  const { refreshToken } = req.body;
  
  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid refresh token' });
    }
    
    const accessToken = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );
    
    res.json({ accessToken });
  });
});

// Q37: How to implement Validation in Express?
/*
Answer: Use validation libraries like express-validator or Joi.
*/

// Example: express-validator
const { body, validationResult } = require('express-validator');

app.post('/api/users',
  // Validation rules
  body('email').isEmail().normalizeEmail(),
  body('username').isLength({ min: 3, max: 20 }).trim(),
  body('password').isLength({ min: 8 }).matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])/),
  body('age').optional().isInt({ min: 18, max: 120 }),
  
  // Handler
  (req, res) => {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    // Process valid data
    res.json({ message: 'User created' });
  }
);

// Custom validator
const customValidation = body('username').custom(async (value) => {
  const user = await User.findOne({ username: value });
  if (user) {
    throw new Error('Username already exists');
  }
  return true;
});

// Example: Joi
const Joi = require('joi');

const userSchema = Joi.object({
  username: Joi.string().min(3).max(20).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])/).required(),
  age: Joi.number().integer().min(18).max(120)
});

const validateUser = (req, res, next) => {
  const { error } = userSchema.validate(req.body, { abortEarly: false });
  
  if (error) {
    return res.status(400).json({
      errors: error.details.map(d => d.message)
    });
  }
  
  next();
};

app.post('/api/users', validateUser, (req, res) => {
  res.json({ message: 'User created' });
});

// ==========================================
// 10. DATABASE INTEGRATION
// ==========================================

// Q38: How to connect MongoDB with Express?
/*
Answer: Use Mongoose ODM (Object Data Modeling) library.
*/

// Example: MongoDB with Mongoose
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/myapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Define Schema
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 20
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email']
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  age: {
    type: Number,
    min: 18,
    max: 120
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Methods
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

// Statics
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email });
};

// Create Model
const User = mongoose.model('User', userSchema);

// CRUD Operations
// Create
app.post('/api/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Read
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .limit(10)
      .skip(0);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update
app.put('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete
app.delete('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Q39: How to use PostgreSQL with Express?
/*
Answer: Use pg (node-postgres) library or Sequelize ORM.
*/

// Example: PostgreSQL with pg
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'myapp',
  user: 'postgres',
  password: 'password',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

// Query
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Parameterized query (prevent SQL injection)
app.get('/api/users/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Transaction
app.post('/api/transfer', async (req, res) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    await client.query(
      'UPDATE accounts SET balance = balance - $1 WHERE id = $2',
      [amount, fromAccount]
    );
    
    await client.query(
      'UPDATE accounts SET balance = balance + $1 WHERE id = $2',
      [amount, toAccount]
    );
    
    await client.query('COMMIT');
    res.json({ message: 'Transfer successful' });
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: error.message });
  } finally {
    client.release();
  }
});

// ==========================================
// EXPORTS
// ==========================================

module.exports = {
  // Core concepts covered in examples above
};
