import { useState } from "react"
import { Head, router } from "@inertiajs/react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import Heading from "@/components/heading"
import { Separator } from "@/components/ui/separator"
import { Subject, getColumns } from "./columns"
import { SubjectModal } from "./subject-modal"
import admin from "@/routes/admin"

interface SubjectsPageProps {
  subjects: Subject[]
}

export default function SubjectsPage({
  subjects,
}: SubjectsPageProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)

  const onEdit = (subject: Subject) => {
    setSelectedSubject(subject)
    setIsOpen(true)
  }

  const onDelete = (subject: Subject) => {
    if (confirm("Are you sure you want to delete this subject?")) {
      const promise = new Promise((resolve, reject) => {
        router.delete(admin.subjects.destroy(subject.id).url, {
          onSuccess: () => resolve(true),
          onError: () => reject(),
        })
      })

      toast.promise(promise, {
        loading: 'Deleting subject...',
        success: 'Subject deleted successfully',
        error: 'Failed to delete subject',
      })
    }
  }

  const columns = getColumns({ onEdit, onDelete })

  return (
    <>
      <Head title="Subjects" />
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between">
          <Heading
            title={`Subjects (${subjects.length})`}
            description="Manage subjects taught in the school."
          />
          <Button onClick={() => {
            setSelectedSubject(null)
            setIsOpen(true)
          }}>
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        </div>
        <Separator />
        <DataTable
          columns={columns}
          data={subjects}
          searchKey="name"
        />
      </div>
      <SubjectModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        subject={selectedSubject}
      />
    </>
  )
}
