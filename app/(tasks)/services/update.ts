import request from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TaskFormBody } from "../validators";

export const useUpdateTask = (id: number) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: TaskFormBody) => request.patch(`/tasks/${id}`, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] })
    })
}