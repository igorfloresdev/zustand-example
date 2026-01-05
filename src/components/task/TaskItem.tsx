import { useTaskStore } from "../../store/task";
export default function TaskItem() {
  const { tasks, removeTask, editTask } = useTaskStore();

  return (
    <ul className="flex flex-col gap-6 w-full max-w-[600px]">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="bg-slate-100 w-full rounded p-2 flex items-center justify-between relative"
        >
          <p className="break-all">{task.text}</p>
          <div className="flex gap-2 absolute bottom-4 right-0">
            <button
              onClick={() => removeTask(task.id)}
              className="bg-red-500 px-2 rounded text-white font-medium"
            >
              Excluir
            </button>
            <button
              className="bg-red-500 px-2 rounded text-white font-medium"
              onClick={() =>
                editTask(
                  task.id,
                  prompt("Novo Nome da Tarefa", task.text) || task.text
                )
              }
            >
              Editar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
