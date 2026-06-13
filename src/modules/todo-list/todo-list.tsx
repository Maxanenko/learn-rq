import { useCreateTodo } from "./use-create-todo";
import { useTodoList } from "./use-todo-list";

export const TodoList = () => {
  const { data, error, isLoading } = useTodoList();
  const { handleSubmit, isPending } = useCreateTodo();

  if (isLoading) return <div>Loading...</div>;

  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="p-4 mx-auto max-w-xl">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          className="border border-gray-300 rounded-md p-2 disabled:opacity-50 disabled:cursor-not-allowed"
          name="text"
          disabled={isPending}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white rounded-md p-2 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isPending}
        >
          Add +
        </button>
      </form>
      <ul className={"list-style-none flex flex-col gap-2"}>
        {data?.length > 0 &&
          data.map(task => (
            <li key={task.id} className="p-2 rounded-md bg-gray-100">
              {task.text}
            </li>
          ))}
      </ul>
    </div>
  );
};
