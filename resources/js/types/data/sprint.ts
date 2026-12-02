interface SprintType {
    id: string;
    project_id: string;
    number: number;
    name: string;
    description?: string | null;
    status: "planned" | "active" | "completed";
    start_date: string;
    end_date: string;
    tasks_done?: number;
    tasks_total?: number;
}

interface SprintListType {
    id: string;
    number?: number;
    name: string;
}
