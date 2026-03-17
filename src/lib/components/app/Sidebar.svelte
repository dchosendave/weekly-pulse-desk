<script lang="ts">
    import { cn } from "$lib/utils";
    import { ListTodo, FileText, Settings } from "@lucide/svelte";

    type View = "tasks" | "report" | "settings";

    let {
        currentView,
        onNavigate,
    }: {
        currentView: View;
        onNavigate: (v: View) => void;
    } = $props();

    const navItems: { id: View; label: string; icon: typeof ListTodo }[] = [
        { id: "tasks", label: "Tasks", icon: ListTodo },
        { id: "report", label: "Report", icon: FileText },
        { id: "settings", label: "Settings", icon: Settings },
    ];
</script>

<nav
    class="flex h-full w-52 shrink-0 flex-col border-r border-sidebar-border bg-sidebar"
>
    <div class="px-4 pt-6 pb-4">
        <p
            class="text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40"
        >
            Weekly Pulse
        </p>
    </div>

    <div class="flex-1 space-y-0.5 px-2">
        {#each navItems as item}
            {@const Icon = item.icon}
            <button
                class={cn(
                    "flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
                    currentView === item.id
                        ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                        : "font-normal text-sidebar-foreground/60 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                )}
                onclick={() => onNavigate(item.id)}
            >
                <Icon class="h-4 w-4 shrink-0" />
                {item.label}
            </button>
        {/each}
    </div>
</nav>
