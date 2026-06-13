import { useInfiniteQuery } from "@tanstack/react-query";
import { todoListApi } from "./api";
import { useEffect, useRef } from "react";

const useIntersection = (onIntersect: () => void) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          onIntersect();
        }
      });
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [ref, onIntersect]);

  return ref;
};

export const useTodoList = () => {
  const {
    data,
    error,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useInfiniteQuery({
    ...todoListApi.getTodoListInfiniteQueryOptions()
  });

  const intersectionRef = useIntersection(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  });

  const cursor = (
    <div ref={intersectionRef}>
      {isFetchingNextPage && "Loading..."}
      {!hasNextPage && !isFetchingNextPage && "No more data"}
    </div>
  );

  return {
    data,
    error,
    isLoading,
    cursor
  };
};
