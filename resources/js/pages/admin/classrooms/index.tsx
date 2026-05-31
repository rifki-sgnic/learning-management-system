import { useState } from "react"
import { Head, router } from "@inertiajs/react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import Heading from "@/components/heading"
import { Separator } from "@/components/ui/separator"
import { Classroom, getColumns } from "./columns"
import { ClassroomModal } from "./classroom-modal"
import admin from "@/routes/admin"

interface ClassroomsPageProps {
  classrooms: Classroom[]
  classNames: { id: number, name: string }[]
  academicYears: { id: number, name: string, semester: string }[]
  teachers: { id: number, user: { name: string } }[]
}

export default function ClassroomsPage({
  classrooms,
  classNames,
  academicYears,
  teachers,
}: ClassroomsPageProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedClassroom, setSelectedClassroom] = useState<Classroom | null>(null)

  const onEdit = (classroom: Classroom) => {
    setSelectedClassroom(classroom)
    setIsOpen(true)
  }

  const onDelete = (classroom: Classroom) => {
    if (confirm("Are you sure you want to delete this classroom?")) {
      const promise = new Promise((resolve, reject) => {
        router.delete(admin.classrooms.destroy(classroom.id).url, {
          onSuccess: () => resolve(true),
          onError: () => reject(),
        })
      })

      toast.promise(promise, {
        loading: 'Deleting classroom...',
        success: 'Classroom deleted successfully',
        error: 'Failed to delete classroom',
      })
    }
  }

  const columns = getColumns({ onEdit, onDelete })

  return (
    <>
      <Head title="Classrooms" />
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between">
          <Heading
            title={`Classrooms (${classrooms.length})`}
            description="Manage classrooms and assign homeroom teachers."
          />
          <Button onClick={() => {
            setSelectedClassroom(null)
            setIsOpen(true)
          }}>
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        </div>
        <Separator />
        <DataTable
          columns={columns}
          data={classrooms}
          searchKey="className"
        />
      </div>
      <ClassroomModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        classroom={selectedClassroom}
        classNames={classNames}
        academicYears={academicYears}
        teachers={teachers}
      />
    </>
  )
}
