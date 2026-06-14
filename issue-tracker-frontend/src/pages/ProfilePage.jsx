import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../auth/AuthProvider.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card, CardBody, CardHeader, CardTitle } from '../components/ui/Card.jsx'
import { Input, Label, Select } from '../components/ui/Field.jsx'

export function ProfilePage() {
  const { user, setAuth, auth } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [notify, setNotify] = useState('ALL')
  const [oldPass, setOldPass] = useState('')
  const [newPass, setNewPass] = useState('')

  function saveProfile(e) {
    e.preventDefault()
    setAuth({ ...(auth || {}), user: { ...(user || {}), name, email } })
    toast.success('Profile Updated')
  }

  function changePassword(e) {
    e.preventDefault()
    setOldPass('')
    setNewPass('')
    toast.success('Password Changed Successfully')
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>Profile & Settings</CardTitle>
        </CardHeader>
      </Card>

      <div className="grid-2">
        <Card>
          <CardHeader>
            <CardTitle>Edit profile</CardTitle>
          </CardHeader>
          <CardBody>
            <form className="form" onSubmit={saveProfile}>
              <div className="field">
                <Label>Full name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="field">
                <Label>Email</Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="field">
                <Label>Upload profile picture</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={() => toast.success('Profile picture selected')}
                />
              </div>
              <Button type="submit">Save</Button>
            </form>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notification settings</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="field">
              <Label>Notifications</Label>
              <Select value={notify} onChange={(e) => setNotify(e.target.value)}>
                <option value="ALL">All</option>
                <option value="IMPORTANT">Important only</option>
                <option value="NONE">Off</option>
              </Select>
            </div>
            <div className="muted">
              Example notifications: “Issue Assigned Successfully”, “Ticket Closed”, “New Comment
              Added”.
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Change password</CardTitle>
        </CardHeader>
        <CardBody>
          <form className="form grid-2" onSubmit={changePassword}>
            <div className="field">
              <Label>Old password</Label>
              <Input type="password" value={oldPass} onChange={(e) => setOldPass(e.target.value)} />
            </div>
            <div className="field">
              <Label>New password</Label>
              <Input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} />
            </div>
            <div className="span-2">
              <Button type="submit">Update password</Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}

