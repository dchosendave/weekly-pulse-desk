<script lang="ts">
	import type { AppSettings } from '$lib/interfaces/settings';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Separator } from '$lib/components/ui/separator';
	import { cn } from '$lib/utils';

	let {
		settings,
		onUpdate
	}: {
		settings: AppSettings;
		onUpdate: (s: AppSettings) => void;
	} = $props();

	function set<K extends keyof AppSettings>(key: K, value: AppSettings[K]) {
		onUpdate({ ...settings, [key]: value });
	}
</script>

<div class="mx-auto max-w-lg space-y-8 p-8">
	<h2 class="text-lg font-semibold tracking-tight">Settings</h2>

	<!-- Display name -->
	<section class="space-y-3">
		<div>
			<h3 class="text-sm font-medium">Display name</h3>
			<p class="text-xs text-muted-foreground">Appears in the header of your weekly report.</p>
		</div>
		<div class="space-y-1.5">
			<Label for="display-name" class="sr-only">Display name</Label>
			<Input
				id="display-name"
				value={settings.displayName}
				placeholder="Your name"
				oninput={(e) => set('displayName', (e.target as HTMLInputElement).value)}
				class="max-w-xs"
			/>
		</div>
	</section>

	<Separator />

	<!-- Theme -->
	<section class="space-y-3">
		<div>
			<h3 class="text-sm font-medium">Appearance</h3>
			<p class="text-xs text-muted-foreground">Choose your preferred color scheme.</p>
		</div>
		<div class="flex gap-2">
			<button
				class={cn(
					'flex h-9 items-center gap-2 rounded-md border px-4 text-sm transition-colors',
					settings.theme === 'light'
						? 'border-primary bg-primary text-primary-foreground'
						: 'border-input bg-background text-foreground hover:bg-accent'
				)}
				onclick={() => set('theme', 'light')}
			>
				Light
			</button>
			<button
				class={cn(
					'flex h-9 items-center gap-2 rounded-md border px-4 text-sm transition-colors',
					settings.theme === 'dark'
						? 'border-primary bg-primary text-primary-foreground'
						: 'border-input bg-background text-foreground hover:bg-accent'
				)}
				onclick={() => set('theme', 'dark')}
			>
				Dark
			</button>
		</div>
	</section>

	<Separator />

	<!-- Week start -->
	<section class="space-y-3">
		<div>
			<h3 class="text-sm font-medium">Week starts on</h3>
			<p class="text-xs text-muted-foreground">Affects the default date range in Report view.</p>
		</div>
		<div class="flex gap-2">
			<button
				class={cn(
					'flex h-9 items-center gap-2 rounded-md border px-4 text-sm transition-colors',
					settings.weekStartsOn === 1
						? 'border-primary bg-primary text-primary-foreground'
						: 'border-input bg-background text-foreground hover:bg-accent'
				)}
				onclick={() => set('weekStartsOn', 1)}
			>
				Monday
			</button>
			<button
				class={cn(
					'flex h-9 items-center gap-2 rounded-md border px-4 text-sm transition-colors',
					settings.weekStartsOn === 0
						? 'border-primary bg-primary text-primary-foreground'
						: 'border-input bg-background text-foreground hover:bg-accent'
				)}
				onclick={() => set('weekStartsOn', 0)}
			>
				Sunday
			</button>
		</div>
	</section>

	<Separator />

	<!-- Backup -->
	<section class="space-y-3">
		<div>
			<h3 class="text-sm font-medium">Data backup</h3>
			<p class="text-xs text-muted-foreground">
				Export your tasks and settings to a local SQLite backup.
			</p>
		</div>
		<Button variant="outline" size="sm" disabled class="text-xs">
			Export backup — coming soon
		</Button>
	</section>
</div>
