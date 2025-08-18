import "./Column.css";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import Task from "../Task/Task.tsx";

export interface TaskType {
  id: string;
  title: string;
  columnId: string;
}

interface ColumnProps {
  column: {
    id: string;
    title: string;
    tasks: TaskType[];
  };
}

const Column = ({ column }: ColumnProps) => {
  // Делаем колонку droppable зоной
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${column.id}`,
  });

  return (
    <div ref={setNodeRef} className={`column ${isOver ? "column-over" : ""}`}>
      <h3 className="column-title">{column.title}</h3>
      <SortableContext
        items={column.tasks}
        strategy={verticalListSortingStrategy}
      >
        {column.tasks.map((task) => (
          <Task
            key={task.id}
            id={task.id}
            title={task.title}
            columnId={task.columnId}
          />
        ))}
      </SortableContext>

      {/* Показываем подсказку, если колонка пустая */}
      {column.tasks.length === 0 && (
        <div className="empty-column-hint">Перетащите задачу сюда</div>
      )}

      {/* Добавляем невидимую область для перетаскивания в конец колонки */}
      <div className="column-drop-zone" />
    </div>
  );
};

export default Column;
