import { useState } from "react"
import { Head, router } from "@inertiajs/react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import Heading from "@/components/heading"
import { Separator } from "@/components/ui/separator"
import { User, getColumns } from "./columns"
import { UserModal } from "./user-modal"
import admin from "@/routes/admin"

interface UsersPageProps {
  users: User[]
}

export default function UsersPage({
  users,
}: UsersPageProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  const onEdit = (user: User) => {
    setSelectedUser(user)
    setIsOpen(true)
  }

  const onDelete = (user: User) => {
    if (confirm("Are you sure you want to delete this user? This will also delete their profile.")) {
      const promise = new Promise((resolve, reject) => {
        router.delete(admin.users.destroy(user.id).url, {
          onSuccess: () => resolve(true),
          onError: () => reject(),
        })
      })

      toast.promise(promise, {
        loading: 'Deleting user...',
        success: 'User deleted successfully',
        error: 'Failed to delete user',
      })
    }
  }

  const columns = getColumns({ onEdit, onDelete })

  return (
    <>
      <Head title="Users" />
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between">
          <Heading
            title={`Users (${users.length})`}
            description="Manage all users, including admins, teachers, and students."
          />
          <Button onClick={() => {
            setSelectedUser(null)
            setIsOpen(true)
          }}>
            <Plus className="mr-2 h-4 w-4" />
            Add New
          </Button>
        </div>
        <Separator />
        <DataTable
          columns={columns}
          data={users}
          searchKey="name"
        />
      </div>
      <UserModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        user={selectedUser}
      />
    </>
  )
}
