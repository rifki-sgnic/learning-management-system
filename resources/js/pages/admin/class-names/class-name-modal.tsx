import { useEffect } from "react"
import { useForm } from "@inertiajs/react"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ClassName } from "./columns"
import admin from "@/routes/admin"

interface ClassNameModalProps {
  isOpen: boolean
  onClose: () => void
  classNameData: ClassName | null
}

export function ClassNameModal({
  isOpen,
  onClose,
  classNameData,
}: ClassNameModalProps) {
  const isEditing = !!classNameData

  const { data, setData, post, put, processing, errors, reset } = useForm({
    name: "",
  })

  useEffect(() => {
    if (classNameData) {
      setData({
        name: classNameData.name,
      })
    } else {
      reset()
    }
  }, [classNameData, setData, reset])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const promise = new Promise((resolve, reject) => {
      if (isEditing && classNameData) {
        put(admin.classNames.update(classNameData.id).url, {
          onSuccess: () => {
            onClose()
            reset()
            resolve(true)
          },
          onError: () => reject(),
        })
      } else {
        post(admin.classNames.store().url, {
          onSuccess: () => {
            onClose()
            reset()
            resolve(true)
          },
          onError: () => reject(),
        })
      }
    })

    toast.promise(promise, {
      loading: isEditing ? 'Updating class name...' : 'Creating class name...',
      success: isEditing ? 'Class name updated successfully' : 'Class name created successfully',
      error: 'Failed to save class name',
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Class Name" : "Create Class Name"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={data.name}
              onChange={(e) => setData("name", e.target.value)}
              placeholder="e.g. X, XI, XII"
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={processing}>
              {isEditing ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
