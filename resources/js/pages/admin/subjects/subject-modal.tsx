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
import { Subject } from "./columns"
import admin from "@/routes/admin"

interface SubjectModalProps {
  isOpen: boolean
  onClose: () => void
  subject: Subject | null
}

export function SubjectModal({
  isOpen,
  onClose,
  subject,
}: SubjectModalProps) {
  const isEditing = !!subject

  const { data, setData, post, put, processing, errors, reset } = useForm({
    name: "",
    code: "",
  })

  useEffect(() => {
    if (subject) {
      setData({
        name: subject.name,
        code: subject.code,
      })
    } else {
      reset()
    }
  }, [subject, setData, reset])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const promise = new Promise((resolve, reject) => {
      if (isEditing && subject) {
        put(admin.subjects.update(subject.id).url, {
          onSuccess: () => {
            onClose()
            reset()
            resolve(true)
          },
          onError: () => reject(),
        })
      } else {
        post(admin.subjects.store().url, {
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
      loading: isEditing ? 'Updating subject...' : 'Creating subject...',
      success: isEditing ? 'Subject updated successfully' : 'Subject created successfully',
      error: 'Failed to save subject',
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Subject" : "Create Subject"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="code">Code</Label>
            <Input
              id="code"
              value={data.code}
              onChange={(e) => setData("code", e.target.value)}
              placeholder="e.g. MATH01"
            />
            {errors.code && (
              <p className="text-sm text-destructive">{errors.code}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={data.name}
              onChange={(e) => setData("name", e.target.value)}
              placeholder="e.g. Mathematics"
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
