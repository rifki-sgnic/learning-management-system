import { useState } from "react"
import { Head, router } from "@inertiajs/react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import Heading from "@/components/heading"
import { Separator } from "@/components/ui/separator"
import { ClassName, getColumns } from "./columns"
import { ClassNameModal } from "./class-name-modal"
import admin from "@/routes/admin"

interface ClassNamesPageProps {
  classNames: ClassName[]
}

export default function ClassNamesPage({
  classNames,
}: ClassNamesPageProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedClassName, setSelectedClassName] = useState<ClassName | null>(null)

  const onEdit = (className: ClassName) => {
    setSelectedClassName(className)
    setIsOpen(true)
  }

  const onDelete = (className: ClassName) => {
    if (confirm("Are you sure you want to delete this class name?")) {
      const promise = new Promise((resolve, reject) => {
        router.delete(admin.classNames.destroy(className.id).url, {
          onSuccess: () => resolve(true),
          onError: () => reject(),
        })
      })

      toast.promise(promise, {
        loading: 'Deleting class name...',
        success: 'Class name deleted successfully',
        error: 'Failed to delete class name',
      })
    }
  }

  const columns = getColumns({ onEdit, onDelete })

  return (
    <>
      <Head title="Class Names" />
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between">
          <Heading
            title={`Class Names (${classNames.length})`}
            description="Manage class names (e.g. Grade X, XI, XII)."
          />
          <Button onClick={() => {
            setSelectedClassName(null)
            setIsOpen(true)
          }}>
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        </div>
        <Separator />
        <DataTable
          columns={columns}
          data={classNames}
          searchKey="name"
        />
      </div>
      <ClassNameModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        classNameData={selectedClassName}
      />
    </>
  )
}
