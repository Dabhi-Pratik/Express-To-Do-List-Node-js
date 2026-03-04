import express from "express";
import HttpError from "./middleware/HttpError.js";

const app = express();
const port = 5000;

app.use(express.json());

let todoList = [
{
    id: 1,
    title: "Morning Exercise",
    description: "Do 15 minutes of stretching or light workout"
},
{
    id: 2,
    title: "Read a Book",
    description: "Read at least 10 pages of a book"
},
{
    id: 3,
    title: "Study JavaScript",
    description: "Practice JavaScript concepts for 1 hour"
},
{
    id: 4,
    title: "Work on Project",
    description: "Continue building the Node.js To-Do API project"
},
{
    id: 5,
    title: "Practice Coding",
    description: "Solve 2 programming problems"
},
{
    id: 6,
    title: "Watch Tutorial",
    description: "Watch a backend development tutorial"
},
{
    id: 7,
    title: "Plan Tomorrow",
    description: "Write down goals and tasks for tomorrow"
}
];

// Home Page
app.get("/", (req, res) => {
    res.status(200).json({ message: "Welcome to To-Do List" });
});

// Get all todos
app.post("/todos", (req, res) => {
    res.status(200).json({message: "Todo list retrieved successfully.....!",todoList});
});

// Get todo by id
app.get("/todos/:id", (req, res) => {

    const id = Number(req.params.id);

    const todo = todoList.find((t) => t.id === id);

    if (!todo) {
        return res.status(404).json("To-do item not found");
    }

    res.status(200).json(todo);
});

// Create todo
app.post("/add", (req, res) => {

    const { title, description } = req.body;

    const newTodo = {
        id: new Date().getTime(),
        title,
        description
    };

    todoList.push(newTodo);

    res.status(201).json({message: "To do item created successfully...!",newTodo});

});

// Update todo using PATCH
app.patch("/todos/:id", (req, res) => {

    const id = Number(req.params.id);

    const { task, description } = req.body;

    const todo = todoList.find((t) => t.id === id);

    if (!todo) {
        return res.status(404).json({message: "To do item not found"});
    }

    if (task !== undefined) {
        todo.task = task;
    }

    if (description !== undefined) {
        todo.description = description;
    }

    res.status(200).json({message: "To do item updated successfully....!",todo});

});

// Replace todo using PUT
app.put("/todos/:id", (req, res) => {

    const id = Number(req.params.id);

    const { task, description } = req.body;

    const index = todoList.findIndex((t) => t.id === id);

    if (index === -1) {
        return res.status(404).json({message: "To do item not found....!"});
    }

    todoList[index] = {
        ...todoList[index],
        task,
        description
    };

    res.status(200).json({message: "To do item updated successfully....!",todo: todoList[index] });

});

// Delete todo
app.delete("/todos/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = todoList.findIndex((t) => t.id === id);

    if (index === -1) {
        return res.status(404).json({message: "To do item not found"});
    }

    todoList.splice(index, 1);

    res.status(200).json({
        message: "To do item deleted successfully....!"});

});

// Undefined route handling
app.use((req, res, next) => {
    next(new HttpError("requested route not found", 404));
});

// Centralized error handling
app.use((error, req, res, next) => {

    if (req.headersSent) {
        return next(error);
    }

    res.status(error.statusCode || 500).json({ message: error.message || "internal server error please try again later" });

});

app.listen(port, () => {
    console.log("server running on port", port);
});