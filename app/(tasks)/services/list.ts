import request from "@/lib/axios";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Task } from "../types";

export const useTaskList = (params: { skip?: number; take?: number }) => useInfiniteQuery<Task[]>({
    queryKey: ['tasks'],
    queryFn: () => request.get('/tasks', { params }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
        return 1
    }
})