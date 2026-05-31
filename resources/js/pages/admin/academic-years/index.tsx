import { useState } from "react"
import { Head, router } from "@inertiajs/react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import Heading from "@/components/heading"
import { Separator } from "@/components/ui/separator"
import { AcademicYear, getColumns } from "./columns"
import { AcademicYearModal } from "./academic-year-modal"
import admin from "@/routes/admin"

interface AcademicYearsPageProps {
  academicYears: AcademicYear[]
}

export default function AcademicYearsPage({
  academicYears,
}: AcademicYearsPageProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedAcademicYear, setSelectedAcademicYear] = useState<AcademicYear | null>(null)

  const onEdit = (academicYear: AcademicYear) => {
    setSelectedAcademicYear(academicYear)
    setIsOpen(true)
  }

  const onDelete = (academicYear: AcademicYear) => {
    if (confirm("Are you sure you want to delete this academic year?")) {
      const promise = new Promise((resolve, reject) => {
        router.delete(admin.academicYears.destroy(academicYear.id).url, {
          onSuccess: () => resolve(true),
          onError: () => reject(),
        })
      })

      toast.promise(promise, {
        loading: 'Deleting academic year...',
        success: 'Academic year deleted successfully',
        error: 'Failed to delete academic year',
      })
    }
  }

  const columns = getColumns({ onEdit, onDelete })

  return (
    <>
      <Head title="Academic Years" />
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between">
          <Heading
            title={`Academic Years (${academicYears.length})`}
            description="Manage academic years for the school."
          />
          <Button onClick={() => {
            setSelectedAcademicYear(null)
            setIsOpen(true)
          }}>
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        </div>
        <Separator />
        <DataTable
          columns={columns}
          data={academicYears}
          searchKey="name"
        />
      </div>
      <AcademicYearModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        academicYear={selectedAcademicYear}
      />
    </>
  )
}
