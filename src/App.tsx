import "./App.css";
import {
  closestCorners,
  DndContext,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useState } from "react";
import Column from "./Components/Column/Column.tsx";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import Input from "./Components/Input/Input.tsx";
import Task from "./Components/Task/Task.tsx";

// Тип для задачи
interface Task {
  id: string;
  title: string;
  columnId: string;
}

// Тип для колонки
interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

function App() {
  // Начальное состояние с тремя колонками
  const [columns, setColumns] = useState<Column[]>([
    {
      id: "todo",
      title: "To Do",
      tasks: [
        { id: "1", title: "Изучить React", columnId: "todo" },
        { id: "2", title: "Изучить dnd-kit", columnId: "todo" },
      ],
    },
    {
      id: "inProgress",
      title: "In Progress",
      tasks: [{ id: "3", title: "Создать проект", columnId: "inProgress" }],
    },
    {
      id: "done",
      title: "Done",
      tasks: [{ id: "4", title: "Добавить стили", columnId: "done" }],
    },
  ]);

  // Состояние для DragOverlay
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  // Добавление новой задачи в первую колонку (To Do)
  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      columnId: "todo",
    };

    setColumns((prevColumns) =>
      prevColumns.map((col) =>
        col.id === "todo" ? { ...col, tasks: [...col.tasks, newTask] } : col
      )
    );
  };

  // Обработка начала перетаскивания
  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = columns
      .flatMap((col) => col.tasks)
      .find((t) => t.id === active.id);
    if (task) {
      setActiveTask(task);
    }
  };

  // Обработка окончания перетаскивания
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Если перетаскиваем задачу на другую задачу
    if (activeId !== overId) {
      // Находим колонки
      const activeColumn = columns.find((col) =>
        col.tasks.some((task) => task.id === activeId)
      );

      // Проверяем, перетаскиваем ли мы на колонку или на задачу
      let targetColumn: Column | undefined;

      if (overId.startsWith("column-")) {
        // Перетаскиваем на колонку
        const columnId = overId.replace("column-", "");
        targetColumn = columns.find((col) => col.id === columnId);
      } else {
        // Перетаскиваем на задачу
        targetColumn = columns.find((col) =>
          col.tasks.some((task) => task.id === overId)
        );
      }

      if (activeColumn && targetColumn) {
        // Если задачи в одной колонке - просто меняем порядок
        if (activeColumn.id === targetColumn.id) {
          setColumns((prevColumns) =>
            prevColumns.map((col) => {
              if (col.id === activeColumn.id) {
                const oldIndex = col.tasks.findIndex(
                  (task) => task.id === activeId
                );
                const newIndex = col.tasks.findIndex(
                  (task) => task.id === overId
                );
                return {
                  ...col,
                  tasks: arrayMove(col.tasks, oldIndex, newIndex),
                };
              }
              return col;
            })
          );
        } else {
          // Если задачи в разных колонках - перемещаем задачу
          setColumns((prevColumns) =>
            prevColumns.map((col) => {
              if (col.id === activeColumn.id) {
                // Убираем задачу из исходной колонки
                return {
                  ...col,
                  tasks: col.tasks.filter((task) => task.id !== activeId),
                };
              }
              if (col.id === targetColumn!.id) {
                // Добавляем задачу в новую колонку
                const activeTask = activeColumn.tasks.find(
                  (task) => task.id === activeId
                );
                if (activeTask) {
                  const newTasks = [...col.tasks];

                  if (overId.startsWith("column-")) {
                    // Перетаскиваем на колонку - добавляем в конец
                    newTasks.push({ ...activeTask, columnId: col.id });
                  } else {
                    // Перетаскиваем на задачу - определяем позицию
                    const overIndex = col.tasks.findIndex(
                      (task) => task.id === overId
                    );
                    const newTask = { ...activeTask, columnId: col.id };

                    // Вставляем задачу перед целевой задачей
                    // Это дает интуитивное поведение: задача вставляется туда, куда указывает курсор
                    newTasks.splice(overIndex, 0, newTask);
                  }

                  return {
                    ...col,
                    tasks: newTasks,
                  };
                }
              }
              return col;
            })
          );
        }
      }
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <>
      <div className="App">
        <h1>My Kanban Board</h1>
        <Input onSubmit={addTask} />

        <DndContext
          // sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          collisionDetection={closestCorners}
        >
          <div className="columns-container">
            {columns.map((column) => (
              <Column key={column.id} column={column} />
            ))}
          </div>

          {/* DragOverlay для показа проекции перетаскиваемого объекта */}
          <DragOverlay>
            {activeTask ? (
              <Task
                id={activeTask.id}
                title={activeTask.title}
                columnId={activeTask.columnId}
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </>
  );
}

export default App;
