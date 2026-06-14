import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../auth/AuthProvider.jsx'
import { usersDb } from '../data/mockDb.js'
import { usersApi } from '../api/usersApi.js'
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

  async function saveProfile(e) {
    e.preventDefault()

    try {
      await usersApi.update(user.id, { name, email })
      setAuth({
        ...(auth || {}),
        user: {
          ...(user || {}),
          name,
          email,
        },
      })
      toast.success('Profile details updated!')
    } catch (err) {
      console.error(err)
      toast.error('Failed to update profile.')
    }
  }

  async function changePassword(e) {
    e.preventDefault()

    if (!oldPass || !newPass) {
      toast.error('Enter both passwords')
      return
    }

    try {
      const users = await usersApi.list()
      const currentUser = users.find((u) => String(u.id) === String(user.id))
      
      if (!currentUser || currentUser.password !== oldPass) {
        toast.error('Old password is incorrect.')
        return
      }

      await usersApi.update(user.id, { password: newPass })
      toast.success('Password updated successfully!')
      setOldPass('')
      setNewPass('')
    } catch (err) {
      console.error(err)
      toast.error('Failed to change password.')
    }
  }

  return (
    <div className="stack">
      <Card>
        <CardHeader>
          <CardTitle>
            Profile Workspace Settings
          </CardTitle>
        </CardHeader>
      </Card>

      <div className="grid-2">
        <Card>
          <CardHeader>
            <CardTitle>Personal Details</CardTitle>
          </CardHeader>

          <CardBody>
            <form className="form" onSubmit={saveProfile}>
              <div className="field">
                <Label>Full Name</Label>
                <Input
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  required
                />
              </div>

              <div className="field">
                <Label>Email Address</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />
              </div>

              <div className="field">
                <Label>Change Avatar Photo</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={() =>
                    toast.success(
                      'Profile picture selected'
                    )
                  }
                />
              </div>

              <Button type="submit">
                Save profile
              </Button>
            </form>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              Alert Preferences
            </CardTitle>
          </CardHeader>

          <CardBody>
            <div className="field">
              <Label>Notification Alerts</Label>

              <Select
                value={notify}
                onChange={(e) =>
                  setNotify(e.target.value)
                }
              >
                <option value="ALL">
                  All ticket assignments &
                  comments
                </option>

                <option value="IMPORTANT">
                  Critical high-priority updates
                  only
                </option>

                <option value="NONE">
                  Deactivate workspace sounds &
                  alerts
                </option>
              </Select>
            </div>

            <div
              className="muted"
              style={{
                marginTop: '16px',
                lineHeight: '140%',
              }}
            >
              Active logs will be piped into
              notifications: “Issue Assigned
              Successfully”, “Ticket Closed”, and
              “New Comment Added”.
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            Security & Password
          </CardTitle>
        </CardHeader>

        <CardBody>
          <form
            className="form grid-2"
            onSubmit={changePassword}
          >
            <div className="field">
              <Label>Old Password</Label>

              <Input
                type="password"
                value={oldPass}
                onChange={(e) =>
                  setOldPass(e.target.value)
                }
              />
            </div>

            <div className="field">
              <Label>New Security Key</Label>

              <Input
                type="password"
                value={newPass}
                onChange={(e) =>
                  setNewPass(e.target.value)
                }
              />
            </div>

            <div
              className="span-2"
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
              }}
            >
              <Button type="submit">
                Update key
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}