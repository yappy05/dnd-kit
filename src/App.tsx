import "./App.css";
import {
  closestCorners,
  DndContext,
  type DragEndEvent,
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

function App() {
  const [tasks, setTasks] = useState([
    { id: "1", title: "Изучить React" },
    { id: "2", title: "Изучить dnd-kit" },
    { id: "3", title: "Создать проект" },
    { id: "4", title: "Добавить стили" },
  ]);

  const addTask = (title: string) => {
    const newId = (tasks.length + 1).toString();
    setTasks((prevState) => [...prevState, { id: newId, title: title }]);
  };

  const getTaskPos = (id: string) => tasks.findIndex((task) => task.id === id);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setTasks((tasks) => {
      const originalPos = getTaskPos(active.id as string);
      const newPos = getTaskPos(over.id as string);

      return arrayMove(tasks, originalPos, newPos);
    });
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
        <h1>My Tasks</h1>
        <DndContext
          sensors={sensors}
          onDragEnd={handleDragEnd}
          collisionDetection={closestCorners}
        >
            <Input onSubmit={addTask}/>
          <Column tasks={tasks} />
        </DndContext>
      </div>
    </>
  );
}

export default App;
