import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import type { PaginationResponse } from "../../../shared/api";
import { jsonServerApi } from "../../../shared/api/api-instece";


export type TodoDTO = {
  id: string;
  text: string;
  done: boolean;
};

export const todoQueryKey = {
  todoList: () => ["tasks"] as const,
  todoListInfinite: () => ["tasks", "infinite"] as const,
  todoListPage: (page: number) => [...todoQueryKey.todoList(), page] as const,
};

export type GetTodoListResponse = PaginationResponse<TodoDTO>;

export const todoListApi = {

  getTodoListQueryOptions: () => {
    return queryOptions({
      queryKey: todoQueryKey.todoList(),
      queryFn: (meta) => jsonServerApi<TodoDTO[]>(`/tasks`, {
        signal: meta.signal
      }),
    })
  },

  getTodoListWithPaginationQueryOptions: ({page = 1 }: {page?: number}) => {
    return queryOptions({
      queryKey: todoQueryKey.todoListPage(page),
      queryFn: (meta) => jsonServerApi<TodoDTO[]>(`/tasks?_page=${page}&_per_page=10`, {
        signal: meta.signal
      }),
    })
  },

  getTodoListInfiniteQueryOptions: () => {
    return infiniteQueryOptions({
      queryKey: todoQueryKey.todoListInfinite(),
      queryFn: meta => jsonServerApi<GetTodoListResponse>(`/tasks?_page=${meta.pageParam}&_per_page=10`, {
        signal: meta.signal
      }),
      initialPageParam: 1,
      getNextPageParam: lastPage => lastPage.next,
      select: data => {
        console.log(data);
        return data.pages.flatMap(page => page.data);
      }
    })
  },

  createTodo: (task: TodoDTO) => {
    return jsonServerApi<TodoDTO>(`/tasks`, {
      method: "POST",
      json: task
    })
  },

  updateTodo: (id: string, data: Partial<TodoDTO>) => {
    return jsonServerApi<TodoDTO>(`/tasks/${id}`, {
      method: "PATCH",
      json: data
    })
  },

  deleteTodo: (id: string) => {
    return jsonServerApi<TodoDTO>(`/tasks/${id}`, {
      method: "DELETE",
    })
  }
};
