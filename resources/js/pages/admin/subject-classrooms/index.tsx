import { useState } from "react"
import { Head, router } from "@inertiajs/react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import Heading from "@/components/heading"
import { Separator } from "@/components/ui/separator"
import { SubjectClassroom, getColumns } from "./columns"
import { SubjectClassroomModal } from "./subject-classroom-modal"
import admin from "@/routes/admin"

interface SubjectClassroomsPageProps {
  subjectClassrooms: SubjectClassroom[]
  classrooms: { id: number, grade: number, className: { name: string } }[]
  subjects: { id: number, name: string, code: string }[]
  teachers: { id: number, user: { name: string } }[]
}

export default function SubjectClassroomsPage({
  subjectClassrooms,
  classrooms,
  subjects,
  teachers,
}: SubjectClassroomsPageProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedData, setSelectedData] = useState<SubjectClassroom | null>(null)

  const onEdit = (data: SubjectClassroom) => {
    setSelectedData(data)
    setIsOpen(true)
  }

  const onDelete = (data: SubjectClassroom) => {
    if (confirm("Are you sure you want to remove this assignment?")) {
      const promise = new Promise((resolve, reject) => {
        router.delete(admin.subjectClassrooms.destroy(data.id).url, {
          onSuccess: () => resolve(true),
          onError: () => reject(),
        })
      })

      toast.promise(promise, {
        loading: 'Removing assignment...',
        success: 'Assignment removed successfully',
        error: 'Failed to remove assignment',
      })
    }
  }

  const columns = getColumns({ onEdit, onDelete })

  return (
    <>
      <Head title="Subject Assignments" />
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between">
          <Heading
            title={`Subject Assignments (${subjectClassrooms.length})`}
            description="Manage which subject is taught in which class and by which teacher."
          />
          <Button onClick={() => {
            setSelectedData(null)
            setIsOpen(true)
          }}>
            <Plus className="mr-2 h-4 w-4" />
            Assign Subject
          </Button>
        </div>
        <Separator />
        <DataTable
          columns={columns}
          data={subjectClassrooms}
          searchKey="subject_name"
        />
      </div>
      <SubjectClassroomModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        data={selectedData}
        classrooms={classrooms}
        subjects={subjects}
        teachers={teachers}
      />
    </>
  )
}
