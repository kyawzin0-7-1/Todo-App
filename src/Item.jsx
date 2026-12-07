import { IconButton, ListItem, ListItemText, Tooltip } from "@mui/material";

import {
  Delete as DeleteIcon,
  RadioButtonUnchecked as UncheckedIcon,
  Replay as UndoIcon,
} from "@mui/icons-material";

export default function Item({ item, remove, toggle }) {
  return (
    <ListItem className={`task-item ${item.done ? "is-done" : ""}`}>
      <Tooltip title={item.done ? "Undo" : "Complete"}>
        <IconButton
          onClick={() => toggle(item.id)}
          className={`check-button ${item.done ? "checked" : ""}`}
          aria-label={item.done ? "Undo task" : "Complete task"}
        >
          {item.done ? <UndoIcon /> : <UncheckedIcon />}
        </IconButton>
      </Tooltip>

      <ListItemText primary={item.name} className="task-text" />

      <Tooltip title="Delete task">
        <IconButton
          onClick={() => remove(item.id)}
          className="delete-button"
          aria-label="Delete task"
        >
          <DeleteIcon />
        </IconButton>
      </Tooltip>
    </ListItem>
  );
}
