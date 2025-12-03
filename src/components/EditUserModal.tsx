import { X } from "lucide-react";
import { useState } from "react";

interface EditUserModalProps {
  user: {
    name: string;
    role: string;
    status: string;
    id: string;
    email?: string;
    department?: string;
  };
  onClose: () => void;
  onSave: (userData: any) => void;
}

export function EditUserModal({ user, onClose, onSave }: EditUserModalProps) {
  const [formData, setFormData] = useState({
    fullName: user.name,
    department: user.department || "Engineering",
    status: user.status,
    promoteToFaculty: false
  });

  const departments = [
    "Engineering",
    "Computer Science",
    "Education",
    "Safety & Security",
    "Chemistry",
    "Physics",
    "Administration"
  ];

  const statuses = ["Active", "Inactive"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: user.id });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-slate-800">Edit User: {user.name} ({user.id})</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Email (Read Only) */}
          <div>
            <p className="text-slate-600">
              Email: <span className="text-slate-800">{user.email || `${user.name.toLowerCase().replace(' ', '.')}@uni.edu`}</span> (Read Only - Linked to M365)
            </p>
          </div>

          {/* Update Details Section */}
          <div>
            <h3 className="text-slate-700 mb-4 border-b border-slate-200 pb-2">
              Update Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-slate-700 mb-2">
                  Full Name:
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-2">
                  Department:
                </label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 mb-2">
                  Status:
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Role Management Section */}
          {user.role === "Student" && (
            <div>
              <h3 className="text-slate-700 mb-4 border-b border-slate-200 pb-2">
                Role Management
              </h3>
              
              <div className="mb-4">
                <p className="text-slate-600">Current Role: <span className="text-slate-800">{user.role}</span></p>
              </div>

              <label className="flex items-start gap-3 p-4 border border-amber-300 bg-amber-50 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.promoteToFaculty}
                  onChange={(e) => setFormData({ ...formData, promoteToFaculty: e.target.checked })}
                  className="mt-1 w-5 h-5 text-blue-600"
                />
                <div>
                  <span className="text-slate-700">Promote to Faculty Admin (Caution)</span>
                </div>
              </label>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
