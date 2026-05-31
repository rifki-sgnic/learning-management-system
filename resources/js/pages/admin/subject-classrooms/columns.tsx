import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Pencil, Trash, BookMarked, GraduationCap, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type SubjectClassroom = {
  id: number
  classroom_id: number
  subject_id: number
  teacher_id: number
  classroom: { grade: number, className: { name: string } }
  subject: { name: string, code: string }
  teacher: { user: { name: string } }
}

interface ColumnProps {
  onEdit: (data: SubjectClassroom) => void
  onDelete: (data: SubjectClassroom) => void
}

export const getColumns = ({ onEdit, onDelete }: ColumnProps): ColumnDef<SubjectClassroom>[] => [
  {
    accessorKey: "classroom.className.name",
    header: "Classroom",
    cell: ({ row }) => (
        <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
            <span>Class {row.original.classroom?.grade} {row.original.classroom?.className?.name || 'N/A'}</span>
        </div>
    )
  },
  {
    id: "subject_name",
    accessorKey: "subject.name",
    header: "Subject",
    cell: ({ row }) => (
        <div className="flex items-center gap-2">
            <BookMarked className="h-4 w-4 text-muted-foreground" />
            <span>{row.original.subject?.name || 'N/A'} ({row.original.subject?.code})</span>
        </div>
    )
  },
  {
    accessorKey: "teacher.user.name",
    header: "Teacher",
    cell: ({ row }) => (
        <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span>{row.original.teacher?.user?.name || 'N/A'}</span>
        </div>
    )
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const data = row.original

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
            <DropdownMenuItem onClick={() => onEdit(data)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onClick={() => onDelete(data)}
            >
              <Trash className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
