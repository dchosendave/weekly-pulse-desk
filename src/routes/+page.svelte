<script lang="ts">
	import type { Task, TaskStatus } from '$lib/interfaces/task';
	import type { AppSettings } from '$lib/interfaces/settings';
	import Sidebar from '$lib/components/app/Sidebar.svelte';
	import TaskForm from '$lib/components/app/TaskForm.svelte';
	import TaskBoard from '$lib/components/app/TaskBoard.svelte';
	import ReportView from '$lib/components/app/ReportView.svelte';
	import SettingsView from '$lib/components/app/SettingsView.svelte';

	type View = 'tasks' | 'report' | 'settings';

	let currentView = $state<View>('tasks');

	let tasks = $state<Task[]>([]);

	let settings = $state<AppSettings>({
		displayName: '',
		theme: 'light',
		weekStartsOn: 1
	});

	$effect(() => {
		if (settings.theme === 'dark') {
			document.documentElement.classList.add('dark');
		} else {
			document.documentElement.classList.remove('dark');
		}
	});

	function nowIso() {
		return new Date().toISOString();
	}

	function addTask(title: string, description: string) {
		const next: Task = {
			id: crypto.randomUUID(),
			title,
			description,
			status: 'Pending',
			includeInReport: false,
			createdAt: nowIso(),
			updatedAt: nowIso()
		};
		tasks = [next, ...tasks];
	}

	function editTask(id: string, title: string, description: string) {
		tasks = tasks.map((t) => (t.id === id ? { ...t, title, description, updatedAt: nowIso() } : t));
	}

	function deleteTask(id: string) {
		tasks = tasks.filter((t) => t.id !== id);
	}

	function setStatus(id: string, status: TaskStatus) {
		tasks = tasks.map((t) => (t.id === id ? { ...t, status, updatedAt: nowIso() } : t));
	}

	function toggleInclude(id: string) {
		tasks = tasks.map((t) =>
			t.id === id ? { ...t, includeInReport: !t.includeInReport, updatedAt: nowIso() } : t
		);
	}
</script>

<div class="flex h-screen overflow-hidden bg-background text-foreground">
	<Sidebar {currentView} onNavigate={(v) => (currentView = v)} />

	<main class="flex-1 overflow-y-auto">
		{#if currentView === 'tasks'}
			<div class="mx-auto max-w-2xl space-y-6 p-8">
				<h2 class="text-lg font-semibold tracking-tight">Tasks</h2>

				<section class="rounded-lg border bg-card p-5 shadow-xs">
					<h3 class="mb-4 text-sm font-medium text-muted-foreground">New task</h3>
					<TaskForm onAdd={addTask} />
				</section>

				<section>
					<h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						All tasks <span class="font-normal normal-case">({tasks.length})</span>
					</h3>
					<TaskBoard
						{tasks}
						onSetStatus={setStatus}
						onToggleInclude={toggleInclude}
						onDelete={deleteTask}
						onEdit={editTask}
					/>
				</section>
			</div>
		{:else if currentView === 'report'}
			<ReportView {tasks} {settings} />
		{:else if currentView === 'settings'}
			<SettingsView {settings} onUpdate={(s) => (settings = s)} />
		{/if}
	</main>
</div>
