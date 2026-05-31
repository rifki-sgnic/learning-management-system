import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { toast } from 'sonner';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { SubjectClassroom } from './columns';
import admin from '@/routes/admin';

interface SubjectClassroomModalProps {
    isOpen: boolean;
    onClose: () => void;
    data: SubjectClassroom | null;
    classrooms: { id: number; grade: number; class_name: { name: string } }[];
    subjects: { id: number; name: string; code: string }[];
    teachers: { id: number; user: { name: string } }[];
}

export function SubjectClassroomModal({
    isOpen,
    onClose,
    data,
    classrooms,
    subjects,
    teachers,
}: SubjectClassroomModalProps) {
    const isEditing = !!data;

    const {
        data: formData,
        setData,
        post,
        put,
        processing,
        errors,
        reset,
    } = useForm({
        classroom_id: '',
        subject_id: '',
        teacher_id: '',
    });

    useEffect(() => {
        if (data) {
            setData({
                classroom_id: data.classroom_id.toString(),
                subject_id: data.subject_id.toString(),
                teacher_id: data.teacher_id.toString(),
            });
        } else {
            reset();
        }
    }, [data]);

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const promise = new Promise((resolve, reject) => {
            if (isEditing && data) {
                put(admin.subjectClassrooms.update(data.id).url, {
                    onSuccess: () => {
                        onClose();
                        reset();
                        resolve(true);
                    },
                    onError: () => reject(),
                });
            } else {
                post(admin.subjectClassrooms.store().url, {
                    onSuccess: () => {
                        onClose();
                        reset();
                        resolve(true);
                    },
                    onError: () => reject(),
                });
            }
        });

        toast.promise(promise, {
            loading: isEditing
                ? 'Updating assignment...'
                : 'Creating assignment...',
            success: isEditing
                ? 'Assignment updated successfully'
                : 'Subject assigned successfully',
            error: 'Failed to save assignment',
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {isEditing
                            ? 'Edit Assignment'
                            : 'Assign Subject to Class'}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="classroom_id">Classroom</Label>
                        <Select
                            value={formData.classroom_id}
                            onValueChange={(value) =>
                                setData('classroom_id', value)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select classroom" />
                            </SelectTrigger>
                            <SelectContent>
                                {classrooms.map((c) => (
                                    <SelectItem
                                        key={c.id}
                                        value={c.id.toString()}
                                    >
                                        Class {c.grade} {c.class_name.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.classroom_id && (
                            <p className="text-xs text-destructive">
                                {errors.classroom_id}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="subject_id">Subject</Label>
                        <Select
                            value={formData.subject_id}
                            onValueChange={(value) =>
                                setData('subject_id', value)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select subject" />
                            </SelectTrigger>
                            <SelectContent>
                                {subjects.map((s) => (
                                    <SelectItem
                                        key={s.id}
                                        value={s.id.toString()}
                                    >
                                        {s.name} ({s.code})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.subject_id && (
                            <p className="text-xs text-destructive">
                                {errors.subject_id}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="teacher_id">
                            Teacher (Assign to this class-subject)
                        </Label>
                        <Select
                            value={formData.teacher_id}
                            onValueChange={(value) =>
                                setData('teacher_id', value)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select teacher" />
                            </SelectTrigger>
                            <SelectContent>
                                {teachers.map((t) => (
                                    <SelectItem
                                        key={t.id}
                                        value={t.id.toString()}
                                    >
                                        {t.user.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.teacher_id && (
                            <p className="text-xs text-destructive">
                                {errors.teacher_id}
                            </p>
                        )}
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {isEditing ? 'Update' : 'Assign'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
