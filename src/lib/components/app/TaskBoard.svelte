<script lang="ts">
	import type { Task } from '$lib/interfaces/task';
	import TaskCard from './TaskCard.svelte';

	let {
		tasks,
		onSetStatus,
		onToggleInclude,
		onDelete,
		onEdit
	}: {
		tasks: Task[];
		onSetStatus: (id: string, status: import('$lib/interfaces/task').TaskStatus) => void;
		onToggleInclude: (id: string) => void;
		onDelete: (id: string) => void;
		onEdit: (id: string, title: string, description: string) => void;
	} = $props();
</script>

<div class="space-y-2">
	{#if tasks.length === 0}
		<p class="py-8 text-center text-sm text-muted-foreground">
			No tasks yet. Add your first task above.
		</p>
	{:else}
		{#each tasks as task (task.id)}
			<TaskCard {task} {onSetStatus} {onToggleInclude} {onDelete} {onEdit} />
		{/each}
	{/if}
</div>
