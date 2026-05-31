import { ColumnDef } from '@tanstack/react-table';
import {
    MoreHorizontal,
    Pencil,
    Trash,
    Shield,
    User as UserIcon,
    GraduationCap,
    BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

export type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    teacher?: {
        nip: string;
        degree: string;
        phone?: string;
        gender?: string;
        address?: string;
    };
    student?: {
        nisn: string;
        gender?: string;
        guardian_name?: string;
        guardian_phone?: string;
        address?: string;
    };
    className?: {
        name: string;
    };
};

interface ColumnProps {
    onEdit: (user: User) => void;
    onDelete: (user: User) => void;
}

const roleConfig: Record<
    string,
    {
        label: string;
        icon: any;
        variant: 'default' | 'secondary' | 'outline' | 'destructive';
    }
> = {
    superadmin: { label: 'Super Admin', icon: Shield, variant: 'destructive' },
    admin: { label: 'Admin', icon: UserIcon, variant: 'default' },
    teacher: { label: 'Teacher', icon: BookOpen, variant: 'secondary' },
    student: { label: 'Student', icon: GraduationCap, variant: 'outline' },
};

export const getColumns = ({
    onEdit,
    onDelete,
}: ColumnProps): ColumnDef<User>[] => [
    {
        accessorKey: 'name',
        header: 'Name',
    },
    {
        accessorKey: 'email',
        header: 'Email',
    },
    {
        accessorKey: 'role',
        header: 'Role',
        cell: ({ row }) => {
            const role = row.getValue('role') as string;
            const config = roleConfig[role] || {
                label: role,
                icon: UserIcon,
                variant: 'outline',
            };
            const Icon = config.icon;

            return (
                <Badge
                    variant={config.variant}
                    className="flex w-fit items-center gap-1"
                >
                    <Icon className="h-3 w-3" />
                    {config.label}
                </Badge>
            );
        },
    },
    {
        id: 'info',
        header: 'Profile Info',
        cell: ({ row }) => {
            const user = row.original;
            if (user.role === 'teacher' && user.teacher) {
                return (
                    <span className="text-xs text-muted-foreground">
                        NIP: {user.teacher.nip}
                    </span>
                );
            }
            if (user.role === 'student' && user.student) {
                return (
                    <span className="text-xs text-muted-foreground">
                        NISN: {user.student.nisn}
                    </span>
                );
            }
            return null;
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => {
            const user = row.original;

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
                        <DropdownMenuItem onClick={() => onEdit(user)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => onDelete(user)}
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
