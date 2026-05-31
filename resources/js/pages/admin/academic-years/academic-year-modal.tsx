import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import admin from '@/routes/admin';
import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { AcademicYear } from './columns';

interface AcademicYearModalProps {
    isOpen: boolean;
    onClose: () => void;
    academicYear: AcademicYear | null;
}

export function AcademicYearModal({
    isOpen,
    onClose,
    academicYear,
}: AcademicYearModalProps) {
    const isEditing = !!academicYear;

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        semester: '',
        is_active: false,
    });

    useEffect(() => {
        if (academicYear) {
            setData({
                name: academicYear.name,
                semester: academicYear.semester,
                is_active: academicYear.is_active,
            });
        } else {
            reset();
        }
    }, [academicYear, setData, reset]);

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const promise = new Promise((resolve, reject) => {
            if (isEditing && academicYear) {
                put(admin.academicYears.update(academicYear.id).url, {
                    onSuccess: () => {
                        onClose();
                        reset();
                        resolve(true);
                    },
                    onError: () => reject(),
                });
            } else {
                post(admin.academicYears.store().url, {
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
                ? 'Updating academic year...'
                : 'Creating academic year...',
            success: isEditing
                ? 'Academic year updated successfully'
                : 'Academic year created successfully',
            error: 'Failed to save academic year',
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {isEditing
                            ? 'Edit Academic Year'
                            : 'Create Academic Year'}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="e.g. 2023/2024"
                        />
                        {errors.name && (
                            <p className="text-sm text-destructive">
                                {errors.name}
                            </p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="semester">Semester</Label>
                        <Select
                            value={data.semester}
                            onValueChange={(value) =>
                                setData('semester', value)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select semester" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Odd">Odd</SelectItem>
                                <SelectItem value="Even">Even</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.semester && (
                            <p className="text-sm text-destructive">
                                {errors.semester}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="is_active"
                            checked={data.is_active}
                            onCheckedChange={(checked) =>
                                setData('is_active', !!checked)
                            }
                        />
                        <Label htmlFor="is_active">Active</Label>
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
                            {isEditing ? 'Update' : 'Create'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
