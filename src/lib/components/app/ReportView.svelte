<script lang="ts">
	import type { Task, TaskStatus } from '$lib/interfaces/task';
	import type { AppSettings } from '$lib/interfaces/settings';
	import { Button } from '$lib/components/ui/button';
	import { Separator } from '$lib/components/ui/separator';
	import { cn } from '$lib/utils';
	import { Copy, Check, Maximize, CalendarDays } from '@lucide/svelte';

	let { tasks, settings }: { tasks: Task[]; settings: AppSettings } = $props();

	let useCustomRange = $state(false);
	let customStartStr = $state('');
	let customEndStr = $state('');
	let copied = $state(false);
	let isFullscreen = $state(false);

	function getWeekRange(weekStartsOn: 0 | 1): { start: Date; end: Date } {
		const now = new Date();
		const day = now.getDay();
		const diff = (day - weekStartsOn + 7) % 7;
		const start = new Date(now);
		start.setDate(now.getDate() - diff);
		start.setHours(0, 0, 0, 0);
		const end = new Date(start);
		end.setDate(start.getDate() + 6);
		end.setHours(23, 59, 59, 999);
		return { start, end };
	}

	function toInputDate(d: Date): string {
		return d.toISOString().split('T')[0];
	}

	function parseLocalDate(s: string): Date {
		const [y, m, d] = s.split('-').map(Number);
		return new Date(y, m - 1, d);
	}

	function formatDate(d: Date): string {
		return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
	}

	const defaultRange = $derived(getWeekRange(settings.weekStartsOn));

	const dateRange = $derived(
		useCustomRange && customStartStr && customEndStr
			? { start: parseLocalDate(customStartStr), end: parseLocalDate(customEndStr) }
			: defaultRange
	);

	const filteredTasks = $derived(
		tasks.filter((t) => {
			if (!t.includeInReport) return false;
			const created = new Date(t.createdAt);
			return created >= dateRange.start && created <= dateRange.end;
		})
	);

	const statusOrder: TaskStatus[] = ['Done', 'In Progress', 'In Progress', 'Pending', 'Blocked'];
	const uniqueStatusOrder: TaskStatus[] = ['Done', 'In Progress', 'Pending', 'Blocked'];

	const grouped = $derived(
		uniqueStatusOrder.reduce(
			(acc, status) => {
				acc[status] = filteredTasks.filter((t) => t.status === status);
				return acc;
			},
			{} as Record<TaskStatus, Task[]>
		)
	);

	const statusCounts = $derived({
		pending: tasks.filter((t) => t.status === 'Pending').length,
		inProgress: tasks.filter((t) => t.status === 'In Progress').length,
		blocked: tasks.filter((t) => t.status === 'Blocked').length,
		done: tasks.filter((t) => t.status === 'Done').length
	});

	function generateMarkdown(): string {
		let md = `# Weekly Report`;
		if (settings.displayName) md += ` — ${settings.displayName}`;
		md += `\n\n**Week of ${formatDate(dateRange.start)} – ${formatDate(dateRange.end)}**\n\n`;

		for (const status of uniqueStatusOrder) {
			const group = grouped[status];
			if (!group || group.length === 0) continue;
			md += `## ${status}\n`;
			for (const task of group) {
				md += `- **${task.title}**`;
				if (task.description) md += `: ${task.description}`;
				md += '\n';
			}
			md += '\n';
		}

		if (filteredTasks.length === 0) {
			md += '_No tasks included in this report._\n';
		}

		return md;
	}

	async function copyMarkdown() {
		await navigator.clipboard.writeText(generateMarkdown());
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}

	async function toggleFullscreen() {
		if (!document.fullscreenElement) {
			await document.documentElement.requestFullscreen();
			isFullscreen = true;
		} else {
			await document.exitFullscreen();
			isFullscreen = false;
		}
	}

	function onCustomRangeToggle() {
		useCustomRange = !useCustomRange;
		if (useCustomRange && !customStartStr) {
			customStartStr = toInputDate(defaultRange.start);
			customEndStr = toInputDate(defaultRange.end);
		}
	}

	const inputClass =
		'border-input bg-background text-foreground rounded-md border px-2.5 py-1 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:border-ring transition-[color,box-shadow]';
</script>

<div class="mx-auto max-w-2xl space-y-6 p-8">
	<div class="flex items-center justify-between">
		<div>
			<h2 class="text-lg font-semibold tracking-tight">Weekly Report</h2>
			<p class="text-sm text-muted-foreground">
				{formatDate(dateRange.start)} – {formatDate(dateRange.end)}
			</p>
		</div>
		<div class="flex items-center gap-2">
			<Button variant="outline" size="sm" onclick={copyMarkdown} class="h-8 gap-1.5 text-xs">
				{#if copied}
					<Check class="h-3.5 w-3.5" />
					Copied
				{:else}
					<Copy class="h-3.5 w-3.5" />
					Copy markdown
				{/if}
			</Button>
			<Button variant="outline" size="sm" onclick={toggleFullscreen} class="h-8 w-8 p-0">
				<Maximize class="h-3.5 w-3.5" />
			</Button>
		</div>
	</div>

	<!-- Date range -->
	<div class="flex items-center gap-2">
		<Button
			variant={useCustomRange ? 'secondary' : 'outline'}
			size="sm"
			onclick={onCustomRangeToggle}
			class="h-7 gap-1.5 text-xs"
		>
			<CalendarDays class="h-3.5 w-3.5" />
			{useCustomRange ? 'Custom range' : 'This week'}
		</Button>
		{#if useCustomRange}
			<input type="date" bind:value={customStartStr} class={inputClass} />
			<span class="text-xs text-muted-foreground">to</span>
			<input type="date" bind:value={customEndStr} class={inputClass} />
		{/if}
	</div>

	<!-- Status summary -->
	<div class="grid grid-cols-4 gap-3">
		{#each [{ label: 'Done', count: statusCounts.done, class: 'text-emerald-700 dark:text-emerald-400' }, { label: 'In Progress', count: statusCounts.inProgress, class: 'text-blue-700 dark:text-blue-400' }, { label: 'Pending', count: statusCounts.pending, class: 'text-zinc-600 dark:text-zinc-400' }, { label: 'Blocked', count: statusCounts.blocked, class: 'text-red-700 dark:text-red-400' }] as stat}
			<div class="rounded-lg border bg-card p-3 text-center">
				<p class={cn('text-xl font-semibold tabular-nums', stat.class)}>{stat.count}</p>
				<p class="mt-0.5 text-[11px] text-muted-foreground">{stat.label}</p>
			</div>
		{/each}
	</div>

	<Separator />

	<!-- Included tasks -->
	<div class="space-y-5">
		{#if filteredTasks.length === 0}
			<p class="py-6 text-center text-sm text-muted-foreground">
				No tasks marked for this report in the selected date range.
			</p>
		{:else}
			{#each uniqueStatusOrder as status}
				{@const group = grouped[status]}
				{#if group && group.length > 0}
					<div>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
							{status}
						</h3>
						<div class="space-y-1.5">
							{#each group as task (task.id)}
								<div class="rounded-md border bg-card px-3 py-2">
									<p class="text-sm font-medium">{task.title}</p>
									{#if task.description}
										<p class="mt-0.5 text-xs text-muted-foreground">{task.description}</p>
									{/if}
								</div>
							{/each}
						</div>
					</div>
				{/if}
			{/each}
		{/if}
	</div>
</div>
