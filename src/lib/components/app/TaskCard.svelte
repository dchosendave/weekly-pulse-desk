<script lang="ts">
	import type { Task, TaskStatus } from "$lib/interfaces/task";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import * as Select from "$lib/components/ui/select";
	import { cn } from "$lib/utils";
	import { Pencil, Trash2, Check, X } from "@lucide/svelte";

	let {
		task,
		onSetStatus,
		onToggleInclude,
		onDelete,
		onEdit,
	}: {
		task: Task;
		onSetStatus: (id: string, status: TaskStatus) => void;
		onToggleInclude: (id: string) => void;
		onDelete: (id: string) => void;
		onEdit: (id: string, title: string, description: string) => void;
	} = $props();

	const statuses: TaskStatus[] = [
		"Pending",
		"In Progress",
		"Blocked",
		"Done",
	];

	let editing = $state(false);
	let editTitle = $state("");
	let editDescription = $state("");

	function startEdit() {
		editTitle = task.title;
		editDescription = task.description;
		editing = true;
	}

	function saveEdit() {
		if (!editTitle.trim()) return;
		onEdit(task.id, editTitle.trim(), editDescription.trim());
		editing = false;
	}

	function cancelEdit() {
		editing = false;
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === "Enter") saveEdit();
		if (e.key === "Escape") cancelEdit();
	}

	const triggerClass = $derived(
		task.status === "Done"
			? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400"
			: task.status === "In Progress"
				? "bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400"
				: task.status === "Blocked"
					? "bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400"
					: "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
	);
</script>

<article
	class="group rounded-lg border bg-card px-4 py-3 transition-shadow hover:shadow-sm"
>
	{#if editing}
		<div class="space-y-2">
			<Input
				bind:value={editTitle}
				placeholder="Task title"
				class="h-8 text-sm font-medium"
				onkeydown={onKeydown}
				autofocus
			/>
			<Input
				bind:value={editDescription}
				placeholder="Description (optional)"
				class="h-8 text-sm"
				onkeydown={onKeydown}
			/>
			<div class="flex gap-2">
				<Button
					size="sm"
					onclick={saveEdit}
					disabled={!editTitle.trim()}
				>
					<Check class="mr-1 h-3 w-3" />
					Save
				</Button>
				<Button variant="ghost" size="sm" onclick={cancelEdit}>
					<X class="mr-1 h-3 w-3" />
					Cancel
				</Button>
			</div>
		</div>
	{:else}
		<div class="flex items-start justify-between gap-3">
			<div class="min-w-0 flex-1">
				<p class="truncate text-sm font-medium leading-tight">
					{task.title}
				</p>
				{#if task.description}
					<p class="mt-0.5 truncate text-xs text-muted-foreground">
						{task.description}
					</p>
				{/if}
			</div>

			<div class="flex shrink-0 items-center gap-2">
				<Select.Root
					type="single"
					value={task.status}
					onValueChange={(v) => onSetStatus(task.id, v as TaskStatus)}
				>
					<Select.Trigger class={triggerClass}>
						{task.status}
					</Select.Trigger>
					<Select.Content>
						{#each statuses as s}
							<Select.Item value={s} label={s} />
						{/each}
					</Select.Content>
				</Select.Root>

				{#if task.includeInReport}
					<span
						class="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-700 dark:bg-violet-900/20 dark:text-violet-400"
					>
						In report
					</span>
				{/if}
			</div>
		</div>

		<div class="mt-3 flex items-center gap-2">
			<Button
				variant="outline"
				size="sm"
				class="h-7 text-xs"
				onclick={() => onToggleInclude(task.id)}
			>
				{task.includeInReport ? "Remove from report" : "Add to report"}
			</Button>
			<div
				class="ml-auto flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100"
			>
				<Button
					variant="ghost"
					size="sm"
					class="h-7 w-7 p-0"
					onclick={startEdit}
				>
					<Pencil class="h-3.5 w-3.5" />
				</Button>
				<Button
					variant="ghost"
					size="sm"
					class="h-7 w-7 p-0 text-destructive hover:text-destructive"
					onclick={() => onDelete(task.id)}
				>
					<Trash2 class="h-3.5 w-3.5" />
				</Button>
			</div>
		</div>
	{/if}
</article>
