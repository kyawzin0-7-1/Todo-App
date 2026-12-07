import { useEffect, useRef, useState } from "react";
import Header from "./Header";
import Item from "./Item";

import {
  Box,
  Chip,
  Container,
  Divider,
  IconButton,
  List,
  OutlinedInput,
  Paper,
  Typography,
} from "@mui/material";

import {
  Add as AddIcon,
  CheckCircle as CheckCircleIcon,
  FormatListBulleted,
  TaskAlt,
} from "@mui/icons-material";

import "./App.css";

const initialData = [
  { id: 4, name: "Apple", done: false },
  { id: 3, name: "Banana", done: true },
  { id: 2, name: "Orange", done: false },
  { id: 1, name: "Lemon", done: false },
];

export default function App() {
  const inputRef = useRef(null);

  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem("taskflow-tasks");

    return savedData ? JSON.parse(savedData) : initialData;
  });

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(data));
  }, [data]);

  const activeTasks = data.filter((item) => !item.done);
  const completedTasks = data.filter((item) => item.done);

  const addItem = (event) => {
    event.preventDefault();

    const name = inputRef.current.value.trim();

    if (!name) return;

    setData((prev) => [{ id: Date.now(), name, done: false }, ...prev]);

    inputRef.current.value = "";
  };

  const delItem = (id) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  const toggle = (id) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  };

  return (
    <Box className="app">
      <Header count={activeTasks.length} />

      <Container maxWidth="md" className="main-container">
        <Box className="welcome-section">
          <Box>
            <Typography className="eyebrow">YOUR PERSONAL WORKSPACE</Typography>

            <Typography variant="h3" className="welcome-title">
              Stay focused.
              <br />
              Get things done.
            </Typography>

            <Typography className="welcome-description">
              Organize your day, one task at a time.
            </Typography>
          </Box>

          <Box className="welcome-icon">
            <TaskAlt />
          </Box>
        </Box>

        <Box className="stats-grid">
          <Paper className="stat-card" elevation={0}>
            <Box className="stat-icon active-icon">
              <FormatListBulleted />
            </Box>
            <Typography className="stat-number">
              {activeTasks.length}
            </Typography>
            <Typography className="stat-label">Active tasks</Typography>
          </Paper>

          <Paper className="stat-card" elevation={0}>
            <Box className="stat-icon completed-icon">
              <CheckCircleIcon />
            </Box>
            <Typography className="stat-number">
              {completedTasks.length}
            </Typography>
            <Typography className="stat-label">Completed</Typography>
          </Paper>
        </Box>

        <Paper className="add-card" elevation={0}>
          <Typography variant="h6" className="section-title">
            Add a new task
          </Typography>

          <Typography className="section-description">
            What would you like to accomplish?
          </Typography>

          <Box component="form" onSubmit={addItem} className="add-form">
            <OutlinedInput
              inputRef={inputRef}
              fullWidth
              placeholder="Enter your task..."
              className="task-input"
              endAdornment={
                <IconButton type="submit" color="primary" aria-label="Add task">
                  <AddIcon />
                </IconButton>
              }
            />
          </Box>
        </Paper>

        <Box className="task-section">
          <Box className="section-heading">
            <Box>
              <Typography variant="h6" className="section-title">
                My tasks
              </Typography>
              <Typography className="section-description">
                Tasks waiting to be completed
              </Typography>
            </Box>

            <Chip label={`${activeTasks.length} Active`} />
          </Box>

          <Paper className="task-card" elevation={0}>
            {activeTasks.length > 0 ? (
              <List disablePadding>
                {activeTasks.map((item) => (
                  <Item
                    key={item.id}
                    item={item}
                    remove={delItem}
                    toggle={toggle}
                  />
                ))}
              </List>
            ) : (
              <Box className="empty-state">
                <CheckCircleIcon />
                <Typography>All caught up!</Typography>
                <Typography className="section-description">
                  You have no pending tasks.
                </Typography>
              </Box>
            )}
          </Paper>
        </Box>

        <Divider className="task-divider" />

        <Box className="task-section">
          <Box className="section-heading">
            <Box>
              <Typography variant="h6" className="section-title">
                Completed
              </Typography>
              <Typography className="section-description">
                Tasks you have finished
              </Typography>
            </Box>

            <Chip label={`${completedTasks.length} Done`} color="success" />
          </Box>

          <Paper className="task-card" elevation={0}>
            {completedTasks.length > 0 ? (
              <List disablePadding>
                {completedTasks.map((item) => (
                  <Item
                    key={item.id}
                    item={item}
                    remove={delItem}
                    toggle={toggle}
                  />
                ))}
              </List>
            ) : (
              <Box className="empty-state">
                <Typography>No completed tasks yet.</Typography>
              </Box>
            )}
          </Paper>
        </Box>

        <Box className="app-footer">
          <Typography>Small steps. Big progress.</Typography>
        </Box>
      </Container>
    </Box>
  );
}
