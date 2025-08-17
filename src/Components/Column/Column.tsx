import "./Column.css";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import Task from "../Task/Task.tsx";

export interface TaskType {
  id: string;
  title: string;
}

interface ColumnProps {
  tasks: TaskType[];
}

const Column = ({ tasks }: ColumnProps) => {
  return (
    <div className={"column"}>
      <SortableContext items={tasks} strategy={verticalListSortingStrategy}>
        {tasks.map((task) => (
          <Task key={task.id} id={task.id} title={task.title} />
        ))}
      </SortableContext>
    </div>
  );
};

export default Column;
