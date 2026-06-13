import { useMutation } from "@tanstack/react-query";
import { todoListApi, todoQueryKey } from "./api";
import { nanoid } from "nanoid";
import { queryClient } from "../../shared/api/query-client";

export const useCreateTodo = () => {
  const { mutate: createTodo, isPending } = useMutation({
    mutationFn: todoListApi.createTodo,
    onSettled: async () => {
      await queryClient.invalidateQueries({
        queryKey: todoQueryKey.todoList()
      });
    }
  });

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = String(formData.get("text") ?? "");

    if (!text.trim()) {
      alert("Please enter a task");
      return;
    }

    createTodo({ id: nanoid(), text, done: false });
  };

  return { handleSubmit, isPending };
};
