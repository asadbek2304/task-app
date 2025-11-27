import request from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TaskFormBody } from "../validators";

export const useCreateTask = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: TaskFormBody) => request.post('/tasks', data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] })
    })
}