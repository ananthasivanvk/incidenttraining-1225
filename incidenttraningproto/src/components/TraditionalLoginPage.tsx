import { useState } from "react";
import { ShieldCheck, Eye, EyeOff } from "lucide-react";

export function TraditionalLoginPage({
  onLogin,
  onM365Login,
}: {
  onLogin: (role: "student" | "faculty", name: string) => void;
  onM365Login: () => void;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate authentication
    setTimeout(() => {
      if (
        username === "student@actvet.gov.ae" &&
        password === "student123"
      ) {
        onLogin("student", "Student Adveti");
      } else if (
        username === "faculty@actvet.gov.ae" &&
        password === "admin123"
      ) {
        onLogin("faculty", "Dr. Richards");
      } else {
        setError("Invalid username or password");
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleM365Login = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onM365Login();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl border border-slate-200 p-8 md:p-10">
          {/* Logo Section */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3">
              <ShieldCheck
                className="w-10 h-10 text-blue-600"
                strokeWidth={2}
              />
              <div className="flex flex-col">
                <span className="text-blue-900">
                  Incident Investigation Training
                </span>
              </div>
            </div>
          </div>

          {/* Login Heading */}
          <div className="text-center mb-8">
            <h1 className="text-slate-800">LOGIN</h1>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSignIn} className="space-y-5">
            {/* Username Field */}
            <div>
              <label
                htmlFor="username"
                className="block text-slate-700 mb-2"
              >
                Username:
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-slate-700 mb-2"
              >
                Password:
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </button>
            </div>
          </form>

          
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-slate-500 text-xs">
          <p>Authorized Access Only</p>
        </div>
      </div>
    </div>
  );
}