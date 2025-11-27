export enum TaskPriority {
    LOW,
    MEDIUM,
    HIGH,
};

export enum TaskStatus {
    PENDING,
    IN_PROGRESS,
    COMPLETED,
}

export interface Task {
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    id: number;
    createdAt: string;
    updatedAt: string;
}