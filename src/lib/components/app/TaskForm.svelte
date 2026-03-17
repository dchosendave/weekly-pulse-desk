<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';

	let { onAdd }: { onAdd: (title: string, description: string) => void } = $props();

	let title = $state('');
	let description = $state('');

	function submit() {
		if (!title.trim()) return;
		onAdd(title.trim(), description.trim());
		title = '';
		description = '';
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') submit();
	}
</script>

<div class="space-y-3">
	<div class="grid gap-3 sm:grid-cols-2">
		<div class="space-y-1.5">
			<Label for="task-title" class="text-xs font-medium text-muted-foreground">Title</Label>
			<Input
				id="task-title"
				bind:value={title}
				placeholder="Implement report date filtering"
				onkeydown={onKeydown}
			/>
		</div>
		<div class="space-y-1.5">
			<Label for="task-description" class="text-xs font-medium text-muted-foreground"
				>Description <span class="text-muted-foreground/50">(optional)</span></Label
			>
			<Input
				id="task-description"
				bind:value={description}
				placeholder="What changed?"
				onkeydown={onKeydown}
			/>
		</div>
	</div>
	<Button size="sm" onclick={submit} disabled={!title.trim()}>Add task</Button>
</div>
