"use client"

import { useState } from "react";
import { useTaskList } from "../services/list";
import TaskItem from "./task-item";
import { useDeleteTask } from "../services/delete";

const TaskList = () => {
    const [paginationParams, setPaginationParams] = useState({ skip: 0, take: 10 })
    const { data, error, isLoading } = useTaskList(paginationParams);
    const {mutate: deleteTask} = useDeleteTask();

    const list = data?.pages.flatMap(page => page || []) || [];

    const handleDelete =(id: number) => {
        deleteTask(id);
    }

    if(error) {
        return <div className="my-4 flex items-center justify-center">
            <p className="text-sm text-red-500">{error.message}</p>
        </div>
    }

    if(isLoading) {
        return <div className="my-4 flex items-center justify-center">
            <p className="text-sm">Loading...</p>
        </div>
    }

    if(list.length === 0) {
        return <div className="my-4 flex items-center justify-center">
            <p className="text-sm">No tasks yet</p>
        </div>
    }

    return <ul className="mt-4 space-y-3">{list.map(task => <li key={task.id}>
        <TaskItem data={task} onEdit={handleDelete} />
    </li>)}</ul>
}

export default TaskList;