import request from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDeleteTask = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => request.delete(`/tasks/${id}`),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] })
    })
}