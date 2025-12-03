import { useState } from "react";
import { ArrowLeft, Search, Plus, Edit, XCircle, Trash2 } from "lucide-react";
import { AddUserModal } from "./AddUserModal";
import { EditUserModal } from "./EditUserModal";
import { DeactivateUserModal } from "./DeactivateUserModal";
import { DeleteUserModal } from "./DeleteUserModal";

interface UserManagementProps {
  onBack: () => void;
}

export function UserManagement({ onBack }: UserManagementProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const [users, setUsers] = useState([
    { name: "Alice Smith", role: "Student", status: "Active", id: "S-101", email: "alice.smith@uni.edu", department: "Chemistry" },
    { name: "Bob Jones", role: "Student", status: "Active", id: "S-102", email: "bob.jones@uni.edu", department: "Engineering" },
    { name: "Dr. Richards", role: "Faculty", status: "Active", id: "F-005", email: "dr.richards@uni.edu", department: "Safety & Security" },
    { name: "Charlie Brown", role: "Student", status: "Active", id: "S-103", email: "charlie.brown@uni.edu", department: "Computer Science" },
    { name: "Diana Prince", role: "Student", status: "Active", id: "S-104", email: "diana.prince@uni.edu", department: "Education" },
    { name: "Eve Williams", role: "Faculty", status: "Active", id: "F-006", email: "eve.williams@uni.edu", department: "Administration" },
  ]);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddUser = (userData: any) => {
    // In a real app, this would make an API call
    const newUser = {
      name: userData.fullName,
      role: userData.role,
      status: "Active",
      id: userData.employeeId,
      email: userData.email,
      department: userData.department
    };
    setUsers([...users, newUser]);
  };

  const handleEditUser = (userData: any) => {
    // In a real app, this would make an API call
    setUsers(users.map(user => 
      user.id === userData.id 
        ? { ...user, name: userData.fullName, department: userData.department, status: userData.status }
        : user
    ));
  };

  const handleDeactivateUser = () => {
    // In a real app, this would make an API call
    if (selectedUser) {
      setUsers(users.map(user => 
        user.id === selectedUser.id 
          ? { ...user, status: "Inactive" }
          : user
      ));
    }
  };

  const handleEditClick = (user: any) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  const handleDeactivateClick = (user: any) => {
    setSelectedUser(user);
    setShowDeactivateModal(true);
  };

  const handleDeleteClick = (user: any) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  const handleDeleteUser = () => {
    // In a real app, this would make an API call to permanently delete the user
    if (selectedUser) {
      setUsers(users.filter(user => user.id !== selectedUser.id));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="px-6 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <h1 className="text-slate-800">User Management</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow border border-slate-200 p-6">
          {/* Action Bar */}
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add User
            </button>

            <div className="flex items-center gap-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by Name/ID"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-80 px-4 py-2 pr-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              </div>
              <button className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors">
                Go
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-slate-700">Name</th>
                  <th className="text-left py-3 px-4 text-slate-700">Role</th>
                  <th className="text-left py-3 px-4 text-slate-700">Status</th>
                  <th className="text-left py-3 px-4 text-slate-700">ID</th>
                  <th className="text-left py-3 px-4 text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user, index) => (
                  <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-slate-700">{user.name}</td>
                    <td className="py-3 px-4 text-slate-700">{user.role}</td>
                    <td className="py-3 px-4">
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-700">{user.id}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleEditClick(user)}
                          className="flex items-center gap-1 px-3 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDeactivateClick(user)}
                          className="flex items-center gap-1 px-3 py-1 text-amber-600 hover:bg-amber-50 rounded transition-colors"
                        >
                          <XCircle className="w-4 h-4" />
                          Deact
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(user)}
                          className="flex items-center gap-1 px-3 py-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-50 transition-colors"
            >
              &lt;
            </button>
            <button
              onClick={() => setCurrentPage(1)}
              className={`px-3 py-1 border rounded transition-colors ${
                currentPage === 1
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-slate-300 hover:bg-slate-50"
              }`}
            >
              1
            </button>
            <button
              onClick={() => setCurrentPage(2)}
              className={`px-3 py-1 border rounded transition-colors ${
                currentPage === 2
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-slate-300 hover:bg-slate-50"
              }`}
            >
              2
            </button>
            <button
              onClick={() => setCurrentPage(3)}
              className={`px-3 py-1 border rounded transition-colors ${
                currentPage === 3
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-slate-300 hover:bg-slate-50"
              }`}
            >
              3
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}
              className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-50 transition-colors"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddUserModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddUser}
        />
      )}

      {showEditModal && selectedUser && (
        <EditUserModal
          user={selectedUser}
          onClose={() => setShowEditModal(false)}
          onSave={handleEditUser}
        />
      )}

      {showDeactivateModal && selectedUser && (
        <DeactivateUserModal
          userName={selectedUser.name}
          onClose={() => setShowDeactivateModal(false)}
          onConfirm={handleDeactivateUser}
        />
      )}

      {showDeleteModal && selectedUser && (
        <DeleteUserModal
          userName={selectedUser.name}
          userId={selectedUser.id}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDeleteUser}
        />
      )}
    </div>
  );
}