import request from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { Task } from "../types";

export const useTaskDetail = (id: number) => useQuery<Task>({
    queryKey: ['task', id],
    queryFn: () => request.get(`/tasks/${id}`),
})