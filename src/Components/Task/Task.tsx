import "./Task.css";
import type { TaskType } from "../Column/Column.tsx";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const Task = ({ id, title, columnId }: TaskType) => {
  const {
    attributes,
    listeners,
    transform,
    transition,
    setNodeRef,
    isDragging,
  } = useSortable({ id });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      className={`task ${isDragging ? "isDragging" : ""}`}
    >
      <input type="checkbox" className={"input"} />
      {title}
    </div>
  );
};

export default Task;
