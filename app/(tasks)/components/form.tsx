import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { TaskFormBody, taskSchema } from "../validators";
import { Task } from "../types";

interface TaskFormProps {
    onSubmit: (data: TaskFormBody) => void;
    pending?: boolean;
    initialData?: Task;
}

const TaskForm = ({ onSubmit, pending, initialData }: TaskFormProps) => {
    const { handleSubmit, register, formState: { errors } } = useForm({
        resolver: zodResolver(taskSchema),
        // @ts-expect-error problem with enum type conversion
        defaultValues: initialData ? {
            description: initialData.description,
            priority: initialData.priority,
            status: initialData.status,
            title: initialData.title
        } : {
            status: "PENDING"
        }
    });

    return <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <div className="w-full">
            <input {...register("title")} className="border border-gray-200 rounded-md py-1.5 px-1 w-full" />
            {errors.title &&
                <p className="text-red-500">{errors.title?.message}</p>
            }
        </div>
        <div className="w-full">
            <textarea {...register("description")} className="w-full border border-gray-200 rounded-md py-1.5 px-1" />
            {errors.description &&
                <p className="text-red-500">{errors.description?.message}</p>
            }
        </div>
        <div className="w-full">
            <select {...register("priority")} className="w-full border border-gray-200 rounded-md py-1.5 px-1">
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
            </select>
            {errors.priority &&
                <p className="text-red-500">{errors.priority?.message}</p>
            }
        </div>
        <button type="submit" disabled={pending} className="bg-blue-400 hover:brightness-95 rounded-md text-white py-1.5">submit</button>
    </form>
}

export default TaskForm;