"use client";

import { useParams, useRouter } from "next/navigation";
import TaskForm from "../components/form";
import { useCreateTask } from "../services/create";
import { TaskFormBody } from "../validators";
import ErrorToast from "@/components/error-toast";
import { useUpdateTask } from "../services/update";
import { useTaskDetail } from "../services/detail";



const TaskUpdate = () => {
    const { id } = useParams();
    const { data, isLoading } = useTaskDetail(Number(id));
    const { mutate, isPending, error } = useUpdateTask(Number(id));
    const router = useRouter();

    const handleCreateTask = (data: TaskFormBody) => {
        mutate(data, {
            onSuccess: () => {
                router.replace("/")
            }
        })
    }
    return <section className="my-4">
        <h1 className="font-semibold text-2xl mb-4">Create task</h1>
        {error &&
            <ErrorToast message={error.message} />
        }
        {isLoading &&
            <div className="my-4 flex items-center justify-center">
                <p className="text-sm">Loading...</p>
            </div>
        }
        {data &&
            <TaskForm onSubmit={handleCreateTask} pending={isPending} initialData={data} />
        }
    </section>
};

export default TaskUpdate;