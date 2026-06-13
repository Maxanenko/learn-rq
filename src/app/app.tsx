import { queryClient } from "../shared/api/query-client";
import { TodoList } from "../modules/todo-list";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { QueryClientProvider } from "@tanstack/react-query";

export const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <div>
        <TodoList />
      </div>
    </QueryClientProvider>
  );
};
