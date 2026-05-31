import { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import {
    Plus,
    MoreVertical,
    Pencil,
    Trash,
    ChevronDown,
    ChevronUp,
    FileText,
    UserCheck,
    ClipboardList,
    HelpCircle,
    Eye,
    EyeOff,
    LayoutGrid,
    ChevronLeft,
} from 'lucide-react';
import { toast } from 'sonner';

import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import teacher from '@/routes/teacher';

interface Item {
    id: number;
    item_type: string;
    item_id: number;
    order_position: number;
    item: {
        id: number;
        title: string;
        content?: string;
        instructions?: string;
        date?: string;
    };
}

interface Chapter {
    id: number;
    title: string;
    description: string;
    is_published: boolean;
    order_position: number;
    items: Item[];
}

interface SubjectClassroom {
    id: number;
    subject: { name: string; code: string };
    classroom: { grade: number; class_name: { name: string } };
    chapters: Chapter[];
}

export default function LmsBuilder({
    subjectClassroom,
}: {
    subjectClassroom: SubjectClassroom;
}) {
    const [isChapterModalOpen, setIsChapterModalOpen] = useState(false);
    const [isItemModalOpen, setIsItemModalOpen] = useState(false);
    const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(
        null,
    );
    const [editingChapter, setEditingChapter] = useState<Chapter | null>(null);

    // Chapter Form
    const chapterForm = useForm({
        title: '',
        description: '',
        is_published: true,
    });

    // Item Form
    const itemForm = useForm({
        type: 'material',
        title: '',
        content: '',
        date: '',
    });

    const onAddChapter = () => {
        setEditingChapter(null);
        chapterForm.reset();
        setIsChapterModalOpen(true);
    };

    const onEditChapter = (chapter: Chapter) => {
        setEditingChapter(chapter);
        chapterForm.setData({
            title: chapter.title,
            description: chapter.description || '',
            is_published: chapter.is_published,
        });
        setIsChapterModalOpen(true);
    };

    const onChapterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const promise = new Promise((resolve, reject) => {
            if (editingChapter) {
                chapterForm.put(
                    teacher.lms.chapters.update(editingChapter.id).url,
                    {
                        onSuccess: () => {
                            setIsChapterModalOpen(false);
                            resolve(true);
                        },
                        onError: () => reject(),
                    },
                );
            } else {
                chapterForm.post(
                    teacher.lms.chapters.store(subjectClassroom.id).url,
                    {
                        onSuccess: () => {
                            setIsChapterModalOpen(false);
                            resolve(true);
                        },
                        onError: () => reject(),
                    },
                );
            }
        });

        toast.promise(promise, {
            loading: 'Saving chapter...',
            success: 'Chapter saved successfully',
            error: 'Failed to save chapter',
        });
    };

    const onDeleteChapter = (chapterId: number) => {
        if (confirm('Delete this chapter and all its contents?')) {
            const promise = new Promise((resolve, reject) => {
                router.delete(teacher.lms.chapters.destroy(chapterId).url, {
                    onSuccess: () => resolve(true),
                    onError: () => reject(),
                });
            });
            toast.promise(promise, {
                loading: 'Deleting chapter...',
                success: 'Chapter deleted',
                error: 'Failed to delete chapter',
            });
        }
    };

    const onAddItem = (chapter: Chapter) => {
        setSelectedChapter(chapter);
        itemForm.reset();
        setIsItemModalOpen(true);
    };

    const onItemSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedChapter) return;

        const promise = new Promise((resolve, reject) => {
            itemForm.post(teacher.lms.items.store(selectedChapter.id).url, {
                onSuccess: () => {
                    setIsItemModalOpen(false);
                    resolve(true);
                },
                onError: () => reject(),
            });
        });

        toast.promise(promise, {
            loading: 'Adding item...',
            success: 'Item added successfully',
            error: 'Failed to add item',
        });
    };

    const onDeleteItem = (itemId: number) => {
        if (confirm('Remove this item?')) {
            const promise = new Promise((resolve, reject) => {
                router.delete(teacher.lms.items.destroy(itemId).url, {
                    onSuccess: () => resolve(true),
                    onError: () => reject(),
                });
            });
            toast.promise(promise, {
                loading: 'Removing item...',
                success: 'Item removed',
                error: 'Failed to remove item',
            });
        }
    };

    const getItemIcon = (type: string) => {
        if (type.includes('Material'))
            return <FileText className="h-4 w-4 text-blue-500" />;
        if (type.includes('Attendance'))
            return <UserCheck className="h-4 w-4 text-green-500" />;
        if (type.includes('Assignment'))
            return <ClipboardList className="h-4 w-4 text-orange-500" />;
        if (type.includes('Quiz'))
            return <HelpCircle className="h-4 w-4 text-purple-500" />;
        return <LayoutGrid className="h-4 w-4" />;
    };

    const getItemLabel = (type: string) => {
        if (type.includes('Material')) return 'Material';
        if (type.includes('Attendance')) return 'Attendance';
        if (type.includes('Assignment')) return 'Assignment';
        if (type.includes('Quiz')) return 'Quiz';
        return 'Item';
    };

    return (
        <>
            <Head title={`${subjectClassroom.subject.name} - Builder`} />
            <div className="flex-1 space-y-4 p-8 pt-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" asChild>
                            <Link href={teacher.lms.index().url}>
                                <ChevronLeft className="h-5 w-5" />
                            </Link>
                        </Button>
                        <Heading
                            title={`${subjectClassroom.subject.name}`}
                            description={`Class ${subjectClassroom.classroom.grade} ${subjectClassroom.classroom.class_name.name} curriculum builder.`}
                        />
                    </div>
                    <Button onClick={onAddChapter}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Chapter
                    </Button>
                </div>
                <Separator />

                <div className="mx-auto max-w-4xl space-y-4">
                    {subjectClassroom.chapters.length > 0 ? (
                        subjectClassroom.chapters.map((chapter) => (
                            <Collapsible
                                key={chapter.id}
                                className="rounded-lg border bg-card shadow-sm"
                            >
                                <div className="flex items-center justify-between p-4">
                                    <div className="flex flex-1 items-center gap-3">
                                        <CollapsibleTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 w-8 p-0"
                                            >
                                                <ChevronDown className="h-4 w-4" />
                                            </Button>
                                        </CollapsibleTrigger>
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg font-semibold">
                                                    {chapter.title}
                                                </span>
                                                {chapter.is_published ? (
                                                    <Badge
                                                        variant="default"
                                                        className="h-4 text-[10px]"
                                                    >
                                                        Published
                                                    </Badge>
                                                ) : (
                                                    <Badge
                                                        variant="secondary"
                                                        className="h-4 text-[10px]"
                                                    >
                                                        Draft
                                                    </Badge>
                                                )}
                                            </div>
                                            {chapter.description && (
                                                <p className="line-clamp-1 text-sm text-muted-foreground">
                                                    {chapter.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => onAddItem(chapter)}
                                        >
                                            <Plus className="mr-2 h-3 w-3" />
                                            Add Content
                                        </Button>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 w-8 p-0"
                                                >
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem
                                                    onClick={() =>
                                                        onEditChapter(chapter)
                                                    }
                                                >
                                                    <Pencil className="mr-2 h-4 w-4" />
                                                    Edit Chapter
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className="text-destructive focus:text-destructive"
                                                    onClick={() =>
                                                        onDeleteChapter(
                                                            chapter.id,
                                                        )
                                                    }
                                                >
                                                    <Trash className="mr-2 h-4 w-4" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </div>

                                <CollapsibleContent className="px-4 pb-4">
                                    <div className="mt-2 space-y-2 border-t pt-2">
                                        {chapter.items.length > 0 ? (
                                            chapter.items.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="group flex items-center justify-between rounded-md border border-transparent bg-muted/40 p-3 transition-all hover:border-primary/20"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="rounded border bg-background p-2">
                                                            {getItemIcon(
                                                                item.item_type,
                                                            )}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-sm font-medium">
                                                                    {
                                                                        item
                                                                            .item
                                                                            .title
                                                                    }
                                                                </span>
                                                                <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                                                                    {getItemLabel(
                                                                        item.item_type,
                                                                    )}
                                                                </span>
                                                            </div>
                                                            {item.item.date && (
                                                                <p className="text-xs text-muted-foreground">
                                                                    Scheduled:{' '}
                                                                    {
                                                                        item
                                                                            .item
                                                                            .date
                                                                    }
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="h-8 w-8 p-0 text-destructive opacity-0 transition-opacity group-hover:opacity-100"
                                                        onClick={() =>
                                                            onDeleteItem(
                                                                item.id,
                                                            )
                                                        }
                                                    >
                                                        <Trash className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="rounded-md border-2 border-dashed py-8 text-center text-sm text-muted-foreground">
                                                This chapter has no content yet.
                                            </div>
                                        )}
                                    </div>
                                </CollapsibleContent>
                            </Collapsible>
                        ))
                    ) : (
                        <div className="rounded-xl border-2 border-dashed py-20 text-center">
                            <LayoutGrid className="mx-auto h-12 w-12 text-muted-foreground opacity-30" />
                            <h3 className="mt-4 text-lg font-semibold">
                                Build Your Curriculum
                            </h3>
                            <p className="mx-auto mt-2 max-w-xs text-muted-foreground">
                                Start by adding your first chapter to organize
                                your teaching materials.
                            </p>
                            <Button className="mt-6" onClick={onAddChapter}>
                                <Plus className="mr-2 h-4 w-4" />
                                Add First Chapter
                            </Button>
                        </div>
                    )}
                </div>
            </div>

            {/* Chapter Modal */}
            <Dialog
                open={isChapterModalOpen}
                onOpenChange={setIsChapterModalOpen}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {editingChapter
                                ? 'Edit Chapter'
                                : 'Add New Chapter'}
                        </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={onChapterSubmit} className="space-y-4 pt-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Chapter Title</Label>
                            <Input
                                id="title"
                                value={chapterForm.data.title}
                                onChange={(e) =>
                                    chapterForm.setData('title', e.target.value)
                                }
                                placeholder="e.g. Chapter 1: Introduction to Algebra"
                            />
                            {chapterForm.errors.title && (
                                <p className="text-xs text-destructive">
                                    {chapterForm.errors.title}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">
                                Description (Optional)
                            </Label>
                            <Textarea
                                id="description"
                                value={chapterForm.data.description}
                                onChange={(e) =>
                                    chapterForm.setData(
                                        'description',
                                        e.target.value,
                                    )
                                }
                                placeholder="Brief overview of what will be learned."
                            />
                        </div>
                        <div className="flex items-center space-x-2">
                            <Button
                                type="button"
                                variant={
                                    chapterForm.data.is_published
                                        ? 'default'
                                        : 'outline'
                                }
                                className="flex-1"
                                onClick={() =>
                                    chapterForm.setData('is_published', true)
                                }
                            >
                                <Eye className="mr-2 h-4 w-4" /> Published
                            </Button>
                            <Button
                                type="button"
                                variant={
                                    !chapterForm.data.is_published
                                        ? 'default'
                                        : 'outline'
                                }
                                className="flex-1"
                                onClick={() =>
                                    chapterForm.setData('is_published', false)
                                }
                            >
                                <EyeOff className="mr-2 h-4 w-4" /> Draft
                            </Button>
                        </div>
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsChapterModalOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={chapterForm.processing}
                            >
                                Save Chapter
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Item Modal */}
            <Dialog open={isItemModalOpen} onOpenChange={setIsItemModalOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle>
                            Add Content to {selectedChapter?.title}
                        </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={onItemSubmit} className="space-y-4 pt-4">
                        <div className="space-y-2">
                            <Label htmlFor="item_type">Content Type</Label>
                            <Select
                                value={itemForm.data.type}
                                onValueChange={(v) =>
                                    itemForm.setData('type', v)
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="material">
                                        Material (Read/Watch)
                                    </SelectItem>
                                    <SelectItem value="attendance">
                                        Attendance Session
                                    </SelectItem>
                                    <SelectItem value="assignment">
                                        Assignment (Submission)
                                    </SelectItem>
                                    <SelectItem value="quiz">
                                        Interactive Quiz
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="item_title">Title</Label>
                            <Input
                                id="item_title"
                                value={itemForm.data.title}
                                onChange={(e) =>
                                    itemForm.setData('title', e.target.value)
                                }
                                placeholder="Content name"
                            />
                            {itemForm.errors.title && (
                                <p className="text-xs text-destructive">
                                    {itemForm.errors.title}
                                </p>
                            )}
                        </div>

                        {(itemForm.data.type === 'material' ||
                            itemForm.data.type === 'assignment') && (
                            <div className="space-y-2">
                                <Label htmlFor="item_content">
                                    {itemForm.data.type === 'material'
                                        ? 'Content'
                                        : 'Instructions'}
                                </Label>
                                <Textarea
                                    id="item_content"
                                    className="min-h-[100px]"
                                    value={itemForm.data.content}
                                    onChange={(e) =>
                                        itemForm.setData(
                                            'content',
                                            e.target.value,
                                        )
                                    }
                                    placeholder={`Write your ${itemForm.data.type} here...`}
                                />
                            </div>
                        )}

                        {itemForm.data.type === 'attendance' && (
                            <div className="space-y-2">
                                <Label htmlFor="item_date">Date</Label>
                                <Input
                                    id="item_date"
                                    type="date"
                                    value={itemForm.data.date}
                                    onChange={(e) =>
                                        itemForm.setData('date', e.target.value)
                                    }
                                />
                            </div>
                        )}

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsItemModalOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={itemForm.processing}
                            >
                                Add Content
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
