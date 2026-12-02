import { useMemo, useState } from "react";
import { usePage } from "@inertiajs/react";
import {
    Calendar,
    Check,
    ChevronsUpDown,
    FolderKanban,
    Layers,
    ListTodo,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group";

const STATUS_CONFIG: Record<
    SprintType["status"],
    { label: string; badgeClass: string; dotClass: string }
> = {
    active: {
        label: "Aktif",
        badgeClass:
            "bg-emerald-500/10 text-emerald-700 border-emerald-200 dark:text-emerald-400",
        dotClass: "bg-emerald-500",
    },
    planned: {
        label: "Direncanakan",
        badgeClass:
            "bg-blue-500/10 text-blue-700 border-blue-200 dark:text-blue-400",
        dotClass: "bg-blue-500",
    },
    completed: {
        label: "Selesai",
        badgeClass:
            "bg-slate-500/10 text-slate-600 border-slate-200 dark:text-slate-400",
        dotClass: "bg-slate-400",
    },
};

function formatDateRange(start: string, end: string) {
    const formatter = new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
    });
    return `${formatter.format(new Date(start))} – ${formatter.format(new Date(end))}`;
}

export function ProjectDetailSprint({
    updateQuery,
    sprintsList,
}: {
    updateQuery: (params: Record<string, any>) => void;
    sprintsList: SprintType[];
}) {
    const { query } = usePage().props;
    const [open, setOpen] = useState(false);

    const currentSprintParam = query.sprint ?? "";

    const selectedSprint = useMemo(
        () => sprintsList.find((s) => s.id === currentSprintParam),
        [sprintsList, currentSprintParam],
    );

    const sortedSprints = useMemo(() => {
        const order = { active: 0, planned: 1, completed: 2 };
        return [...sprintsList].sort((a, b) => {
            if (order[a.status] !== order[b.status]) {
                return order[a.status] - order[b.status];
            }
            return b.number - a.number;
        });
    }, [sprintsList]);

    const activeTabValue = useMemo(() => {
        if (currentSprintParam === "without") return "without";
        if (selectedSprint) return "sprint";
        return "";
    }, [currentSprintParam, selectedSprint]);

    const handleTabChange = (val: string) => {
        if (val === "" || val === "without") {
            updateQuery({ sprint: val });
            return;
        }

        if (val === "sprint") {
            const targetSprint =
                selectedSprint ??
                sortedSprints.find((s) => s.status === "active") ??
                sortedSprints[0];

            if (targetSprint) {
                updateQuery({ sprint: targetSprint.id });
            } else {
                setOpen(true);
            }
        }
    };

    const handleSelectSprint = (sprintId: string) => {
        updateQuery({ sprint: sprintId });
        setOpen(false);
    };

    return (
        <CardContent className="px-4 py-3 border-t border-b bg-muted/30">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 flex-1">
                    <Tabs
                        value={activeTabValue}
                        onValueChange={handleTabChange}
                        className="w-auto"
                    >
                        <TabsList className="h-9 rounded-lg border p-1 shadow-xs">
                            <TabsTrigger value="">
                                <Layers />
                                Semua Tugas
                            </TabsTrigger>

                            <TabsTrigger value="without">
                                <ListTodo />
                                Tugas Biasa
                            </TabsTrigger>

                            <TabsTrigger
                                value="sprint"
                                disabled={sprintsList.length === 0}
                            >
                                <FolderKanban />
                                Sprint
                            </TabsTrigger>
                        </TabsList>
                    </Tabs>

                    {sprintsList.length > 0 && (
                        <>
                            <Separator
                                orientation="vertical"
                                className="hidden sm:block h-6 mx-0.5"
                            />

                            <Popover open={open} onOpenChange={setOpen}>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        role="combobox"
                                        aria-expanded={open}
                                        className={cn(
                                            "h-9 justify-between gap-2 bg-background px-3 font-normal min-w-[230px] max-w-[340px]",
                                            selectedSprint &&
                                                "border-primary/40 ring-1 ring-primary/10",
                                        )}
                                    >
                                        {selectedSprint ? (
                                            <div className="flex items-center gap-2 truncate">
                                                <span
                                                    className={cn(
                                                        "h-2 w-2 rounded-full shrink-0",
                                                        STATUS_CONFIG[
                                                            selectedSprint
                                                                .status
                                                        ].dotClass,
                                                    )}
                                                />
                                                <span className="font-semibold text-foreground shrink-0">
                                                    Sprint{" "}
                                                    {selectedSprint.number}
                                                </span>
                                                <span className="text-muted-foreground truncate">
                                                    — {selectedSprint.name}
                                                </span>
                                            </div>
                                        ) : (
                                            <span className="text-muted-foreground">
                                                Pilih Sprint (
                                                {sprintsList.length})...
                                            </span>
                                        )}
                                        <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
                                    </Button>
                                </PopoverTrigger>

                                <PopoverContent
                                    className="w-lg p-0"
                                    align="start"
                                >
                                    <Command>
                                        <CommandInput placeholder="Cari nomor atau nama sprint..." />
                                        <CommandList className="max-h-[280px]">
                                            <CommandEmpty>
                                                Sprint tidak ditemukan.
                                            </CommandEmpty>
                                            <CommandGroup heading="Daftar Sprint">
                                                {sortedSprints.map((sprint) => {
                                                    const statusCfg =
                                                        STATUS_CONFIG[
                                                            sprint.status
                                                        ];
                                                    const isSelected =
                                                        selectedSprint?.id ===
                                                        sprint.id;

                                                    return (
                                                        <CommandItem
                                                            key={sprint.id}
                                                            value={`Sprint ${sprint.number} ${sprint.name}`}
                                                            onSelect={() =>
                                                                handleSelectSprint(
                                                                    sprint.id,
                                                                )
                                                            }
                                                            className="flex items-start justify-between gap-2 py-2.5 cursor-pointer"
                                                        >
                                                            <div className="flex items-start gap-2.5 min-w-0">
                                                                <Check
                                                                    className={cn(
                                                                        "mt-0.5 h-4 w-4 shrink-0 text-primary",
                                                                        isSelected
                                                                            ? "opacity-100"
                                                                            : "opacity-0",
                                                                    )}
                                                                />
                                                                <div className="flex flex-col min-w-0">
                                                                    <div className="flex items-center gap-1.5">
                                                                        <span className="font-semibold text-sm">
                                                                            Sprint{" "}
                                                                            {
                                                                                sprint.number
                                                                            }
                                                                        </span>
                                                                        <span className="text-sm text-foreground truncate">
                                                                            {
                                                                                sprint.name
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                    <span className="text-xs text-muted-foreground">
                                                                        {formatDateRange(
                                                                            sprint.start_date,
                                                                            sprint.end_date,
                                                                        )}
                                                                    </span>
                                                                </div>
                                                            </div>

                                                            <Badge
                                                                variant="outline"
                                                                className={cn(
                                                                    "text-[10px] px-1.5 py-0 shrink-0 font-medium",
                                                                    statusCfg.badgeClass,
                                                                )}
                                                            >
                                                                {
                                                                    statusCfg.label
                                                                }
                                                            </Badge>
                                                        </CommandItem>
                                                    );
                                                })}
                                            </CommandGroup>
                                        </CommandList>
                                    </Command>
                                </PopoverContent>
                            </Popover>
                        </>
                    )}
                </div>

                {selectedSprint && (
                    <InputGroup className="max-w-[160px]">
                        <InputGroupInput
                            readOnly
                            value={formatDateRange(
                                selectedSprint.start_date,
                                selectedSprint.end_date,
                            )}
                        />
                        <InputGroupAddon>
                            <Calendar />
                        </InputGroupAddon>
                    </InputGroup>
                )}
            </div>
        </CardContent>
    );
}
