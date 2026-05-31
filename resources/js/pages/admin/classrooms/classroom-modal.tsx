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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Classroom } from "./columns"
import admin from "@/routes/admin"

interface ClassroomModalProps {
  isOpen: boolean
  onClose: () => void
  classroom: Classroom | null
  classNames: { id: number, name: string }[]
  academicYears: { id: number, name: string, semester: string }[]
  teachers: { id: number, user: { name: string } }[]
}

export function ClassroomModal({
  isOpen,
  onClose,
  classroom,
  classNames,
  academicYears,
  teachers,
}: ClassroomModalProps) {
  const isEditing = !!classroom

  const { data, setData, post, put, processing, errors, reset } = useForm({
    class_name_id: "",
    academic_year_id: "",
    homeroom_teacher_id: "",
    grade: "",
  })

  useEffect(() => {
    if (classroom) {
      setData({
        class_name_id: classroom.class_name_id.toString(),
        academic_year_id: classroom.academic_year_id.toString(),
        homeroom_teacher_id: classroom.homeroom_teacher_id.toString(),
        grade: classroom.grade.toString(),
      })
    } else {
      reset()
    }
  }, [classroom, setData, reset])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const promise = new Promise((resolve, reject) => {
      if (isEditing && classroom) {
        put(admin.classrooms.update(classroom.id).url, {
          onSuccess: () => {
            onClose()
            reset()
            resolve(true)
          },
          onError: () => reject(),
        })
      } else {
        post(admin.classrooms.store().url, {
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
      loading: isEditing ? 'Updating classroom...' : 'Creating classroom...',
      success: isEditing ? 'Classroom updated successfully' : 'Classroom created successfully',
      error: 'Failed to save classroom',
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Classroom" : "Create Classroom"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="class_name_id">Class Name</Label>
            <Select value={data.class_name_id} onValueChange={(value) => setData("class_name_id", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select class name" />
              </SelectTrigger>
              <SelectContent>
                {classNames.map((cn) => (
                  <SelectItem key={cn.id} value={cn.id.toString()}>{cn.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.class_name_id && <p className="text-xs text-destructive">{errors.class_name_id}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="grade">Grade</Label>
            <Input
              id="grade"
              type="number"
              value={data.grade}
              onChange={(e) => setData("grade", e.target.value)}
              placeholder="e.g. 10"
            />
            {errors.grade && <p className="text-xs text-destructive">{errors.grade}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="academic_year_id">Academic Year</Label>
            <Select value={data.academic_year_id} onValueChange={(value) => setData("academic_year_id", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select academic year" />
              </SelectTrigger>
              <SelectContent>
                {academicYears.map((ay) => (
                  <SelectItem key={ay.id} value={ay.id.toString()}>{ay.name} ({ay.semester})</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.academic_year_id && <p className="text-xs text-destructive">{errors.academic_year_id}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="homeroom_teacher_id">Homeroom Teacher</Label>
            <Select value={data.homeroom_teacher_id} onValueChange={(value) => setData("homeroom_teacher_id", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select teacher" />
              </SelectTrigger>
              <SelectContent>
                {teachers.map((t) => (
                  <SelectItem key={t.id} value={t.id.toString()}>{t.user.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.homeroom_teacher_id && <p className="text-xs text-destructive">{errors.homeroom_teacher_id}</p>}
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
