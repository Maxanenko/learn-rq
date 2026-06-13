import { useQuery } from "@tanstack/react-query";
import { todoListApi } from "./api";

export const useTodoList = () => {
  const { data, error, isLoading } = useQuery({
    ...todoListApi.getTodoListQueryOptions(),
    select: data => data.toReversed()
  });

  return {
    data,
    error,
    isLoading
  };
};
