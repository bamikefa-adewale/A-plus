import React from 'react'

interface UsersTabProps {
  users: any[]
  subscriptions: any[]
  getSubscriptionStatusColor: (status: string) => string
  formatDate: (date: string | Date) => string
  setSelectedUser: (user: any) => void
  setShowUpdateUserModal: (show: boolean) => void
  setShowDeleteUserModal: (show: boolean) => void
  setShowUserModal: (show: boolean) => void
}

const UsersTab: React.FC<UsersTabProps> = ({
  users,
  subscriptions,
  getSubscriptionStatusColor,
  formatDate,
  setSelectedUser,
  setShowUpdateUserModal,
  setShowDeleteUserModal,
  setShowUserModal
}) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Users</h2>
      <div className="bg-white rounded-lg shadow">
        <div className="p-4">
          {users.length > 0 ? (
            <div className="space-y-4">
              {users.map((user) => (
                <div key={user.id} className="border-b pb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold">{user.name}</h3>
                      <p className="text-gray-600">{user.email}</p>
                    </div>
                    <div className="space-x-2">
                      <button
                        onClick={() => {
                          setSelectedUser(user)
                          setShowUpdateUserModal(true)
                        }}
                        className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          setSelectedUser(user)
                          setShowDeleteUserModal(true)
                        }}
                        className="px-3 py-1 bg-red-600 text-white rounded text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No users found</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default UsersTab
