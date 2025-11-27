import Link from "next/link";
import { Task } from "../types";

interface TaskItemProps {
    data: Task;
    onEdit: (id: number)=> void
}

const TaskItem = ({data, onEdit}: TaskItemProps) => {
    return <div className="border rounded-md border-blue-300 p-2">
        <p className="text-base font-medium">{data.title}</p>
        <p className="text-sm">{data.description}</p>
        <div className="flex items-center justify-between text-sm">
            <span>Priority: <span className="font-semibold">{data.priority}</span></span>
            <span>Status: <span className="font-semibold">{data.status}</span></span>
        </div>
        <div className="flex items-center gap-2 mt-3">
            <Link href={`/${data.id}`} className="py-1 px-3 rounded-md border border-gray-500">Edit</Link>
            <button onClick={() => onEdit(data.id)} className="py-1 px-3 rounded-md bg-red-500 text-white">Delete</button>
        </div>
    </div>
}

export default TaskItem