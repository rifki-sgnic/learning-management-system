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
import { Textarea } from "@/components/ui/textarea"
import { User } from "./columns"
import admin from "@/routes/admin"

interface UserModalProps {
  isOpen: boolean
  onClose: () => void
  user: User | null
}

export function UserModal({
  isOpen,
  onClose,
  user,
}: UserModalProps) {
  const isEditing = !!user

  const { data, setData, post, put, processing, errors, reset } = useForm({
    name: "",
    email: "",
    password: "",
    role: "student",
    // Teacher fields
    nip: "",
    degree: "",
    phone: "",
    teacher_gender: "male",
    teacher_address: "",
    // Student fields
    nisn: "",
    guardian_name: "",
    guardian_phone: "",
    student_gender: "male",
    student_address: "",
  })

  useEffect(() => {
    if (user) {
      setData({
        name: user.name,
        email: user.email,
        password: "",
        role: user.role,
        nip: user.teacher?.nip || "",
        degree: user.teacher?.degree || "",
        phone: user.teacher?.phone || "",
        teacher_gender: user.teacher?.gender === 'M' ? 'male' : 'female',
        teacher_address: user.teacher?.address || "",
        nisn: user.student?.nisn || "",
        guardian_name: user.student?.guardian_name || "",
        guardian_phone: user.student?.guardian_phone || "",
        student_gender: user.student?.gender === 'M' ? 'male' : 'female',
        student_address: user.student?.address || "",
      } as any)
    } else {
      reset()
    }
  }, [user, setData, reset])

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const promise = new Promise((resolve, reject) => {
      if (isEditing && user) {
        put(admin.users.update(user.id).url, {
          onSuccess: () => {
            onClose()
            reset()
            resolve(true)
          },
          onError: () => reject(),
        })
      } else {
        post(admin.users.store().url, {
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
      loading: isEditing ? 'Updating user...' : 'Creating user...',
      success: isEditing ? 'User updated successfully' : 'User created successfully',
      error: 'Failed to save user',
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl overflow-y-auto max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit User" : "Create User"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={data.name}
                onChange={(e) => setData("name", e.target.value)}
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
              />
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password {isEditing && "(Leave blank to keep current)"}</Label>
              <Input
                id="password"
                type="password"
                value={data.password}
                onChange={(e) => setData("password", e.target.value)}
              />
              {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={data.role} onValueChange={(value) => setData("role", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="superadmin">Super Admin</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="teacher">Teacher</SelectItem>
                  <SelectItem value="student">Student</SelectItem>
                </SelectContent>
              </Select>
              {errors.role && <p className="text-xs text-destructive">{errors.role}</p>}
            </div>
          </div>

          {data.role === "teacher" && (
            <div className="border-t pt-4 space-y-4">
              <h3 className="font-semibold">Teacher Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nip">NIP</Label>
                  <Input id="nip" value={data.nip} onChange={(e) => setData("nip", e.target.value)} />
                  {errors.nip && <p className="text-xs text-destructive">{errors.nip}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="degree">Degree</Label>
                  <Input id="degree" value={data.degree} onChange={(e) => setData("degree", e.target.value)} />
                  {errors.degree && <p className="text-xs text-destructive">{errors.degree}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" value={data.phone} onChange={(e) => setData("phone", e.target.value)} />
                  {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teacher_gender">Gender</Label>
                  <Select value={data.teacher_gender} onValueChange={(value) => setData("teacher_gender", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="teacher_address">Address</Label>
                <Textarea id="teacher_address" value={data.teacher_address} onChange={(e) => setData("teacher_address", e.target.value)} />
                {errors.teacher_address && <p className="text-xs text-destructive">{errors.teacher_address}</p>}
              </div>
            </div>
          )}

          {data.role === "student" && (
            <div className="border-t pt-4 space-y-4">
              <h3 className="font-semibold">Student Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nisn">NISN</Label>
                  <Input id="nisn" value={data.nisn} onChange={(e) => setData("nisn", e.target.value)} />
                  {errors.nisn && <p className="text-xs text-destructive">{errors.nisn}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="student_gender">Gender</Label>
                  <Select value={data.student_gender} onValueChange={(value) => setData("student_gender", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.student_gender && <p className="text-xs text-destructive">{errors.student_gender}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guardian_name">Guardian Name</Label>
                  <Input id="guardian_name" value={data.guardian_name} onChange={(e) => setData("guardian_name", e.target.value)} />
                  {errors.guardian_name && <p className="text-xs text-destructive">{errors.guardian_name}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guardian_phone">Guardian Phone</Label>
                  <Input id="guardian_phone" value={data.guardian_phone} onChange={(e) => setData("guardian_phone", e.target.value)} />
                  {errors.guardian_phone && <p className="text-xs text-destructive">{errors.guardian_phone}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="student_address">Address</Label>
                <Textarea id="student_address" value={data.student_address} onChange={(e) => setData("student_address", e.target.value)} />
                {errors.student_address && <p className="text-xs text-destructive">{errors.student_address}</p>}
              </div>
            </div>
          )}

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
