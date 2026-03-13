/*
============================================
SOCKET.IO EXPLANATION & CHAT APPLICATION
============================================

WHAT IS SOCKET.IO?
- Socket.IO is a library that enables real-time, bidirectional, event-based communication
- Works between web clients (browsers) and servers
- Built on top of WebSockets but provides fallbacks for older browsers
- Automatic reconnection support

WHY USE SOCKET.IO?
- Real-time updates (chat, notifications, live feeds)
- Cross-browser compatibility
- Automatic reconnection
- Room & namespace support
- Broadcasting capabilities
*/

// ============================================
// BACKEND CODE (Node.js + Express + Socket.IO)
// ============================================

/*
INSTALLATION COMMANDS:
npm init -y
npm install express socket.io
npm install nodemon --save-dev  (optional, for auto-restart)

To run: node socket.io.js
*/

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Serve static files
app.use(express.static(path.join(__dirname, '../')));

// Store connected users
const users = {};

// SOCKET.IO CONNECTION EVENT
// Fired when a client connects to the server
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);
  
  /*
  IMPORTANT SOCKET.IO METHODS & PROPERTIES:
  
  1. socket.id - Unique identifier for each connection
  2. socket.on(event, callback) - Listen for events from client
  3. socket.emit(event, data) - Send event to specific client
  4. socket.broadcast.emit(event, data) - Send to all except sender
  5. io.emit(event, data) - Send to ALL connected clients
  6. socket.join(room) - Join a room
  7. socket.leave(room) - Leave a room
  8. io.to(room).emit(event, data) - Send to specific room
  9. socket.disconnect() - Disconnect the socket
  10. socket.rooms - Get rooms the socket is in
  */

  // USER JOIN EVENT
  socket.on('user-joined', (username) => {
    users[socket.id] = username;
    
    // Notify all clients that a new user joined
    io.emit('user-connected', {
      username: username,
      userId: socket.id,
      message: `${username} joined the chat`,
      totalUsers: Object.keys(users).length
    });
    
    // Send current users list to the new user
    socket.emit('users-list', users);
  });

  // CHAT MESSAGE EVENT
  socket.on('chat-message', (data) => {
    const username = users[socket.id];
    
    // Broadcast message to all clients
    io.emit('message', {
      username: username,
      message: data.message,
      timestamp: new Date().toLocaleTimeString(),
      userId: socket.id
    });
  });

  // TYPING INDICATOR EVENT
  socket.on('typing', () => {
    const username = users[socket.id];
    // Broadcast to all except sender
    socket.broadcast.emit('user-typing', username);
  });

  socket.on('stop-typing', () => {
    socket.broadcast.emit('user-stop-typing');
  });

  // PRIVATE MESSAGE EVENT (using rooms)
  socket.on('private-message', (data) => {
    const { recipientId, message } = data;
    const sender = users[socket.id];
    
    // Send to specific user
    io.to(recipientId).emit('private-message', {
      from: sender,
      message: message,
      timestamp: new Date().toLocaleTimeString()
    });
  });

  // DISCONNECT EVENT
  socket.on('disconnect', () => {
    const username = users[socket.id];
    delete users[socket.id];
    
    // Notify all clients that user left
    io.emit('user-disconnected', {
      username: username,
      message: `${username} left the chat`,
      totalUsers: Object.keys(users).length
    });
    
    console.log('User disconnected:', username);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

/*
============================================
METHOD EXPLANATIONS IN DETAIL:
============================================

1. io.on('connection', callback)
   - Listens for new client connections
   - Callback receives socket object for that client
   - Each connection gets unique socket.id

2. socket.emit(event, data)
   - Sends event to ONLY this specific client
   - Example: socket.emit('welcome', 'Hello!')

3. socket.broadcast.emit(event, data)
   - Sends to ALL clients EXCEPT the sender
   - Example: socket.broadcast.emit('new-user', username)

4. io.emit(event, data)
   - Sends to ALL connected clients (including sender)
   - Example: io.emit('message', chatMessage)

5. io.to(room).emit(event, data)
   - Sends to all clients in a specific room
   - Example: io.to('room1').emit('room-message', data)

6. socket.join(room) / socket.leave(room)
   - Add/remove socket from a room
   - Useful for group chats, game rooms, etc.

7. socket.on('disconnect')
   - Automatic event when client disconnects
   - Clean up user data, notify others

8. socket.disconnect()
   - Manually disconnect a socket from server side
   - Example: socket.disconnect(true)
*/

/*
============================================
FRONTEND CODE (HTML + JavaScript)
============================================

Create a file: c:\Users\k-Tech 41\Desktop\practice\index.html

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Socket.IO Chat Application</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    #login-container {
      background: white;
      padding: 40px;
      border-radius: 10px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
      text-align: center;
    }

    #login-container h2 {
      margin-bottom: 20px;
      color: #333;
    }

    #username-input {
      padding: 12px;
      width: 250px;
      border: 2px solid #667eea;
      border-radius: 5px;
      font-size: 16px;
      margin-bottom: 15px;
    }

    #join-btn {
      padding: 12px 30px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 5px;
      font-size: 16px;
      cursor: pointer;
      transition: background 0.3s;
    }

    #join-btn:hover {
      background: #5568d3;
    }

    #chat-container {
      display: none;
      background: white;
      width: 90%;
      max-width: 800px;
      height: 80vh;
      border-radius: 10px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
      overflow: hidden;
      flex-direction: column;
    }

    #chat-header {
      background: #667eea;
      color: white;
      padding: 20px;
      text-align: center;
    }

    #messages {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
      background: #f5f5f5;
    }

    .message {
      margin-bottom: 15px;
      padding: 10px 15px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }

    .message.own {
      background: #e3f2fd;
      margin-left: 50px;
    }

    .message .username {
      font-weight: bold;
      color: #667eea;
      margin-bottom: 5px;
    }

    .message .timestamp {
      font-size: 11px;
      color: #999;
      margin-left: 10px;
    }

    .system-message {
      text-align: center;
      color: #999;
      font-style: italic;
      margin: 10px 0;
      font-size: 14px;
    }

    #typing-indicator {
      padding: 10px 20px;
      color: #667eea;
      font-style: italic;
      font-size: 14px;
      min-height: 35px;
    }

    #message-form {
      display: flex;
      padding: 20px;
      background: white;
      border-top: 1px solid #e0e0e0;
    }

    #message-input {
      flex: 1;
      padding: 12px;
      border: 2px solid #667eea;
      border-radius: 5px;
      font-size: 16px;
      margin-right: 10px;
    }

    #send-btn {
      padding: 12px 30px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 5px;
      font-size: 16px;
      cursor: pointer;
      transition: background 0.3s;
    }

    #send-btn:hover {
      background: #5568d3;
    }

    #user-count {
      position: absolute;
      top: 25px;
      right: 25px;
      background: rgba(255,255,255,0.2);
      padding: 8px 15px;
      border-radius: 20px;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <!-- Login Screen -->
  <div id="login-container">
    <h2>Join Chat Room</h2>
    <input type="text" id="username-input" placeholder="Enter your username" maxlength="20">
    <br>
    <button id="join-btn">Join Chat</button>
  </div>

  <!-- Chat Screen -->
  <div id="chat-container">
    <div id="chat-header">
      <h2>Socket.IO Chat Room</h2>
      <span id="user-count">0 users online</span>
    </div>
    <div id="messages"></div>
    <div id="typing-indicator"></div>
    <form id="message-form">
      <input type="text" id="message-input" placeholder="Type a message..." autocomplete="off">
      <button type="submit" id="send-btn">Send</button>
    </form>
  </div>

  <!-- Socket.IO Client Library -->
  <script src="https://cdn.socket.io/4.5.4/socket.io.min.js"></script>
  
  <script>
    // CLIENT-SIDE SOCKET.IO CODE

    let socket;
    let username;
    let typingTimer;

    // DOM Elements
    const loginContainer = document.getElementById('login-container');
    const chatContainer = document.getElementById('chat-container');
    const usernameInput = document.getElementById('username-input');
    const joinBtn = document.getElementById('join-btn');
    const messageForm = document.getElementById('message-form');
    const messageInput = document.getElementById('message-input');
    const messagesDiv = document.getElementById('messages');
    const typingIndicator = document.getElementById('typing-indicator');
    const userCount = document.getElementById('user-count');

    // Join Chat Event
    joinBtn.addEventListener('click', joinChat);
    usernameInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') joinChat();
    });

    function joinChat() {
      username = usernameInput.value.trim();
      if (!username) {
        alert('Please enter a username');
        return;
      }

      // Connect to Socket.IO server
      socket = io('http://localhost:3000');

      // CLIENT-SIDE SOCKET.IO METHODS:
      
      // 1. io() or io(url) - Connect to server
      //    Returns socket object
      
      // 2. socket.emit(event, data) - Send event to server
      //    Example: socket.emit('chat-message', { message: 'Hello' })
      
      // 3. socket.on(event, callback) - Listen for events from server
      //    Example: socket.on('message', (data) => { console.log(data) })
      
      // 4. socket.off(event) - Remove event listener
      //    Example: socket.off('message')
      
      // 5. socket.disconnect() - Disconnect from server
      //    Example: socket.disconnect()
      
      // 6. socket.connected - Check if connected (boolean)
      
      // 7. socket.id - Get unique socket ID

      // Connection established
      socket.on('connect', () => {
        console.log('Connected to server with ID:', socket.id);
        socket.emit('user-joined', username);
        loginContainer.style.display = 'none';
        chatContainer.style.display = 'flex';
      });

      // Listen for messages
      socket.on('message', (data) => {
        displayMessage(data, data.userId === socket.id);
      });

      // User connected notification
      socket.on('user-connected', (data) => {
        displaySystemMessage(data.message);
        userCount.textContent = `${data.totalUsers} users online`;
      });

      // User disconnected notification
      socket.on('user-disconnected', (data) => {
        displaySystemMessage(data.message);
        userCount.textContent = `${data.totalUsers} users online`;
      });

      // Typing indicator
      socket.on('user-typing', (username) => {
        typingIndicator.textContent = `${username} is typing...`;
      });

      socket.on('user-stop-typing', () => {
        typingIndicator.textContent = '';
      });

      // Private message
      socket.on('private-message', (data) => {
        displayPrivateMessage(data);
      });

      // Connection error
      socket.on('connect_error', (error) => {
        console.error('Connection error:', error);
        alert('Could not connect to server');
      });

      // Disconnection
      socket.on('disconnect', (reason) => {
        console.log('Disconnected:', reason);
        displaySystemMessage('You have been disconnected');
      });
    }

    // Send Message
    messageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = messageInput.value.trim();
      
      if (message && socket) {
        socket.emit('chat-message', { message });
        messageInput.value = '';
        socket.emit('stop-typing');
        typingIndicator.textContent = '';
      }
    });

    // Typing indicator
    messageInput.addEventListener('input', () => {
      if (!socket) return;
      
      socket.emit('typing');
      clearTimeout(typingTimer);
      
      typingTimer = setTimeout(() => {
        socket.emit('stop-typing');
      }, 1000);
    });

    // Display Functions
    function displayMessage(data, isOwn) {
      const messageEl = document.createElement('div');
      messageEl.className = `message ${isOwn ? 'own' : ''}`;
      messageEl.innerHTML = `
        <div class="username">
          ${data.username}
          <span class="timestamp">${data.timestamp}</span>
        </div>
        <div>${data.message}</div>
      `;
      messagesDiv.appendChild(messageEl);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    function displaySystemMessage(message) {
      const messageEl = document.createElement('div');
      messageEl.className = 'system-message';
      messageEl.textContent = message;
      messagesDiv.appendChild(messageEl);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    function displayPrivateMessage(data) {
      const messageEl = document.createElement('div');
      messageEl.className = 'message';
      messageEl.style.background = '#fff3cd';
      messageEl.innerHTML = `
        <div class="username">
          ${data.from} (Private)
          <span class="timestamp">${data.timestamp}</span>
        </div>
        <div>${data.message}</div>
      `;
      messagesDiv.appendChild(messageEl);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
  </script>
</body>
</html>
*/

/*
============================================
COMMON INTERVIEW QUESTIONS & ANSWERS
============================================

Q1: What is the difference between WebSocket and Socket.IO?
A: WebSocket is a protocol for real-time communication. Socket.IO is a library built on top of WebSockets that provides:
   - Automatic reconnection
   - Fallback to HTTP long-polling if WebSockets unavailable
   - Room and namespace support
   - Broadcasting capabilities
   - Better cross-browser compatibility

Q2: Explain the difference between socket.emit(), socket.broadcast.emit(), and io.emit()
A: 
   - socket.emit() - Sends to ONLY the specific client
   - socket.broadcast.emit() - Sends to ALL clients EXCEPT the sender
   - io.emit() - Sends to ALL connected clients including sender

Q3: What are namespaces and rooms in Socket.IO?
A: 
   Namespaces: Separate communication channels on same connection
   Example: const adminNamespace = io.of('/admin');
   
   Rooms: Groups within a namespace for targeted broadcasting
   Example: socket.join('room1');

Q4: How does Socket.IO handle reconnection?
A: Socket.IO automatically attempts to reconnect when connection is lost.
   Can configure with:
   io.connect(url, {
     reconnection: true,
     reconnectionAttempts: 5,
     reconnectionDelay: 1000
   });

Q5: What is the difference between 'connect' and 'connection' events?
A: 
   - 'connection' - Server-side event when client connects
   - 'connect' - Client-side event when connection established

Q6: How to implement private messaging?
A: Use socket.to(recipientId).emit() or rooms:
   socket.to(recipientSocketId).emit('private-message', data);

Q7: What are acknowledgements in Socket.IO?
A: Callbacks to confirm message received:
   // Server
   socket.emit('question', data, (answer) => {
     console.log(answer);
   });
   
   // Client
   socket.on('question', (data, callback) => {
     callback('received');
   });

Q8: How to handle authentication with Socket.IO?
A: Use middleware or handshake authentication:
   io.use((socket, next) => {
     const token = socket.handshake.auth.token;
     if (isValidToken(token)) {
       next();
     } else {
       next(new Error('Authentication error'));
     }
   });

Q9: What is the difference between polling and WebSocket transport?
A: 
   - Polling: Client repeatedly requests server for updates (HTTP long-polling)
   - WebSocket: Persistent bidirectional connection
   Socket.IO tries WebSocket first, falls back to polling if needed

Q10: How to handle scalability with multiple servers?
A: Use Socket.IO with Redis adapter:
    const redisAdapter = require('socket.io-redis');
    io.adapter(redisAdapter({ host: 'localhost', port: 6379 }));
    Allows Socket.IO to work across multiple server instances

Q11: Explain Socket.IO event lifecycle
A: 
    1. Client connects -> 'connection' event on server
    2. Exchange custom events with socket.emit() and socket.on()
    3. Client disconnects -> 'disconnect' event on server
    4. Auto-reconnection attempts if connection lost

Q12: How to broadcast to all clients except in a specific room?
A: Use broadcast with rooms:
    socket.broadcast.to('room1').emit('message', data);

Q13: What are volatile events?
A: Events that won't be queued if client not ready:
    socket.volatile.emit('data', value);
    Useful for real-time data where old data becomes irrelevant

Q14: How to get all connected clients?
A: 
    // All sockets in default namespace
    io.sockets.sockets.size
    
    // Get array of socket IDs
    const sockets = await io.fetchSockets();

Q15: What is the purpose of socket.handshake?
A: Contains connection metadata:
    - socket.handshake.query - Query parameters
    - socket.handshake.headers - HTTP headers
    - socket.handshake.auth - Authentication data
    - socket.handshake.address - Client IP

============================================
BONUS: ADVANCED CONCEPTS
============================================

1. MIDDLEWARE:
io.use((socket, next) => {
  // Validate, authenticate, or modify socket
  if (socket.handshake.query.token === 'valid') {
    next();
  } else {
    next(new Error('Unauthorized'));
  }
});

2. BINARY DATA:
socket.emit('image', { image: buffer });

3. COMPRESSION:
socket.compress(true).emit('data', largeData);

4. ACKNOWLEDGEMENTS WITH TIMEOUT:
socket.timeout(5000).emit('event', data, (err, response) => {
  if (err) {
    console.log('Timeout or error');
  }
});

5. CUSTOM PARSER:
const customParser = require('socket.io-msgpack-parser');
const io = require('socket.io')(server, {
  parser: customParser
});
*/

