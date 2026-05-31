import { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal, Pencil, Trash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type Classroom = {
    id: number;
    class_name_id: number;
    academic_year_id: number;
    homeroom_teacher_id: number;
    grade: number;
    class_name: { name: string };
    academic_year: { name: string; semester: string };
    homeroom_teacher: { user: { name: string } };
};

interface ColumnProps {
    onEdit: (classroom: Classroom) => void;
    onDelete: (classroom: Classroom) => void;
}

export const getColumns = ({
    onEdit,
    onDelete,
}: ColumnProps): ColumnDef<Classroom>[] => [
    {
        id: 'className',
        accessorKey: 'class_name.name',
        header: 'Class Name',
        cell: ({ row }) => row.original.class_name?.name || 'N/A',
    },
    {
        accessorKey: 'grade',
        header: 'Grade',
    },
    {
        accessorKey: 'academic_year.name',
        header: 'Academic Year',
        cell: ({ row }) =>
            row.original.academic_year
                ? `${row.original.academic_year.name} (${row.original.academic_year.semester})`
                : 'N/A',
    },
    {
        accessorKey: 'homeroom_teacher.user.name',
        header: 'Homeroom Teacher',
        cell: ({ row }) => row.original.homeroom_teacher?.user?.name || 'N/A',
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const classroom = row.original;

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => onEdit(classroom)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => onDelete(classroom)}
                        >
                            <Trash className="mr-2 h-4 w-4" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
