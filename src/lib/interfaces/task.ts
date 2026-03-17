
export type TaskStatus = "Pending" | "In Progress" | "Blocked" | "Done";

export interface Task {
	id: string;
	title: string;
	description: string;
	status: TaskStatus;
	includeInReport: boolean;
	createdAt: string;
	updatedAt: string;
}