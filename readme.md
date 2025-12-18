# Tasks API

## Project Description

This project implements a simple backend API built with **Node.js** and **Express** to manage tasks. It allows basic CRUD operations (Create, Read, Update, Delete) for tasks and stores them in a JSON file (`data.json`). The API is designed to handle task management, including adding, updating, retrieving, and deleting tasks.

This project is a great starting point for learning how to build a RESTful API with Node.js and Express, while working with file-based data storage.

## Chosen Object: Task

The main object managed in this API is a **task**. Each task has the following properties:
- **id**: A unique identifier for the task, generated using the current timestamp (`Date.now()`).
- **title**: The title or name of the task (required).
- **description**: An optional description that provides more details about the task.

### Example Task:

```json
{
  "id": 1609459200000,
  "title": "Buy groceries",
  "description": "Buy milk, eggs, and bread"
}
```

## Setup Instructions

### 1. Install Dependencies

Navigate to the project folder and run the following command to install all required dependencies:

```bash
npm install express
```

```bash
node server.js
```

The server will be running on port 3000. You can access the API at:

http://localhost:3000


