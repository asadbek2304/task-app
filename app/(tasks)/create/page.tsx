"use client";

import { useRouter } from "next/navigation";
import TaskForm from "../components/form";
import { useCreateTask } from "../services/create";
import { TaskFormBody } from "../validators";
import ErrorToast from "@/components/error-toast";

const TaskCreate = () => {
    const { mutate, isPending, error } = useCreateTask();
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
        <TaskForm onSubmit={handleCreateTask} pending={isPending} />
    </section>
};

export default TaskCreate;