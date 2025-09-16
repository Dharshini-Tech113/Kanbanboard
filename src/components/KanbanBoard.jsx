import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

// Initial task data
const initialData = {
  todo: [
    { id: "task-1", content: "Learn React" },
    { id: "task-2", content: "Practice JavaScript" },
  ],
  inProgress: [
    { id: "task-3", content: "Build Kanban Board" },
  ],
  done: [
    { id: "task-4", content: "Setup Project" },
  ],
};

const KanbanBoard = () => {
  const [tasks, setTasks] = useState(initialData);
  const [newTask, setNewTask] = useState("");
  const [selectedColumn, setSelectedColumn] = useState("todo");

  // Handle drag end
  const onDragEnd = (result) => {
    const { source, destination } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    const sourceColumn = Array.from(tasks[source.droppableId]);
    const [removed] = sourceColumn.splice(source.index, 1);

    const destColumn = Array.from(tasks[destination.droppableId]);
    destColumn.splice(destination.index, 0, removed);

    setTasks({
      ...tasks,
      [source.droppableId]: sourceColumn,
      [destination.droppableId]: destColumn,
    });
  };

  // Add new task
  const addTask = () => {
    if (newTask.trim() === "") return;

    const newTaskObj = {
      id: `task-${Date.now()}`,
      content: newTask,
    };

    setTasks({
      ...tasks,
      [selectedColumn]: [...tasks[selectedColumn], newTaskObj],
    });

    setNewTask("");
  };

  // Delete task
  const deleteTask = (columnId, taskId) => {
    const updatedColumn = tasks[columnId].filter((task) => task.id !== taskId);
    setTasks({
      ...tasks,
      [columnId]: updatedColumn,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Kanban Board</h1>

      {/* Add Task Section */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <input
          type="text"
          placeholder="Enter new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={{ padding: "8px", width: "250px", marginRight: "10px" }}
        />
        <select
          value={selectedColumn}
          onChange={(e) => setSelectedColumn(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        >
          <option value="todo">Todo</option>
          <option value="inProgress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button
          onClick={addTask}
          style={{
            padding: "8px 16px",
            background: "blue",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Task
        </button>
      </div>

      {/* Kanban Columns */}
      <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        <DragDropContext onDragEnd={onDragEnd}>
          {Object.entries(tasks).map(([columnId, columnTasks]) => (
            <Droppable droppableId={columnId} key={columnId}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    background: "#f4f4f4",
                    padding: "10px",
                    borderRadius: "8px",
                    width: "280px",
                    minHeight: "400px",
                  }}
                >
                  <h2 style={{ textAlign: "center" }}>
                    {columnId.toUpperCase()}
                  </h2>
                  {columnTasks.map((task, index) => (
                    <Draggable
                      key={task.id}
                      draggableId={task.id}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            userSelect: "none",
                            padding: "10px",
                            margin: "0 0 10px 0",
                            background: "white",
                            borderRadius: "6px",
                            boxShadow: "0px 2px 5px rgba(0,0,0,0.2)",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            ...provided.draggableProps.style,
                          }}
                        >
                          <span>{task.content}</span>
                          <button
                            onClick={() => deleteTask(columnId, task.id)}
                            style={{
                              background: "red",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              padding: "4px 8px",
                              cursor: "pointer",
                            }}
                          >
                            X
                          </button>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </DragDropContext>
      </div>
    </div>
  );
};

export default KanbanBoard;
