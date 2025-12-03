import { X } from "lucide-react";
import { useState } from "react";

interface AddUserModalProps {
  onClose: () => void;
  onAdd: (userData: any) => void;
}

export function AddUserModal({ onClose, onAdd }: AddUserModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    employeeId: "",
    department: "",
    role: "Student"
  });

  const departments = [
    "Select Department",
    "Engineering",
    "Computer Science",
    "Education",
    "Safety & Security",
    "Chemistry",
    "Physics",
    "Administration"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-slate-800">Add New User</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* User Information Section */}
          <div>
            <h3 className="text-slate-700 mb-4 border-b border-slate-200 pb-2">
              User Information
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-slate-700 mb-2">
                  Full Name:
                </label>
                <input
                  type="text"
                  placeholder="Enter Full Name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-2">
                  Email (M365):
                </label>
                <input
                  type="email"
                  placeholder="Enter School Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <p className="text-slate-500 text-sm mt-1">
                  *(Must match their Microsoft Entra ID)
                </p>
              </div>
            </div>
          </div>

          {/* Academic Details Section */}
          <div>
            <h3 className="text-slate-700 mb-4 border-b border-slate-200 pb-2">
              Academic Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-slate-700 mb-2">
                  Student/Staff ID:
                </label>
                <input
                  type="text"
                  placeholder="Enter ID (e.g., S-10293)"
                  value={formData.employeeId}
                  onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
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
                  required
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* System Role Section */}
          <div>
            <h3 className="text-slate-700 mb-4 border-b border-slate-200 pb-2">
              System Role
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-start gap-3 p-4 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="radio"
                  name="role"
                  value="Student"
                  checked={formData.role === "Student"}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="mt-1 w-5 h-5 text-blue-600"
                />
                <div>
                  <span className="text-slate-700">Student</span>
                  <p className="text-slate-500 text-sm">Can take exams and view own results</p>
                </div>
              </label>

              <label className="flex items-start gap-3 p-4 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                <input
                  type="radio"
                  name="role"
                  value="Faculty"
                  checked={formData.role === "Faculty"}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="mt-1 w-5 h-5 text-blue-600"
                />
                <div>
                  <span className="text-slate-700">Faculty</span>
                  <p className="text-slate-500 text-sm">Can manage users and grade exams</p>
                </div>
              </label>
            </div>
          </div>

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
              Add User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
