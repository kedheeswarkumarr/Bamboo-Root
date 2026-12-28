
```tsx
import { useState } from 'react';
import { Navigate, Link, useNavigate } from 'react-router-dom';
import {
  Leaf,
  Lock,
  Mail,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminLoginPage() {
  const { session, signIn, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F8F5EC]">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#536B50] border-t-transparent" />
      </div>
    );
  }

  if (session) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const { error: signInError } = await signIn(email, password);

    if (signInError) {
      setError(signInError);
      setSubmitting(false);
    } else {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#F8F5EC] px-4 py-16 sm:px-6">
      {/* Background decoration */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-[#D9C99A]/40" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full border border-[#D9C99A]/40" />

      <div className="relative w-full max-w-md">
        <Link
          to="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-[#536B50] transition hover:text-[#263B2D]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Store
        </Link>

        <div className="overflow-hidden rounded-3xl border border-[#E6DFCF] bg-white shadow-xl">
          {/* Card Header */}
          <div className="bg-[#263B2D] px-8 py-9 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C99A]/40 bg-white/10">
              <Leaf className="h-8 w-8 text-[#D9C99A]" />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#D9C99A]">
              PRITHVAYANA
            </p>

            <h1 className="mt-3 font-serif text-3xl font-semibold text-[#F8F5EC]">
              Admin Login
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#F8F5EC]/70">
              Access your store management dashboard.
            </p>
          </div>

          {/* Login Form */}
          <div className="p-7 sm:p-8">
            <div className="mb-6 flex items-center gap-3 rounded-xl bg-[#F1EEE3] p-4">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#536B50]" />
              <p className="text-xs leading-5 text-[#536B50]">
                Secure administrator access for managing products,
                inventory, and orders.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-semibold text-[#263B2D]"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8B967F]" />

                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="username"
                    className="w-full rounded-xl border border-[#E6DFCF] bg-[#FDFCF8] py-3.5 pl-12 pr-4 text-sm text-[#263B2D] outline-none transition placeholder:text-gray-400 focus:border-[#536B50] focus:ring-2 focus:ring-[#536B50]/10"
                    placeholder="Enter your admin email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-2 block text-sm font-semibold text-[#263B2D]"
                >
                  Password
                </label>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8B967F]" />

                  <input
                    id="admin-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-[#E6DFCF] bg-[#FDFCF8] py-3.5 pl-12 pr-4 text-sm text-[#263B2D] outline-none transition placeholder:text-gray-400 focus:border-[#536B50] focus:ring-2 focus:ring-[#536B50]/10"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#263B2D] px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#536B50] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Signing in...' : 'Sign In to Dashboard'}
              </button>
            </form>

            <div className="mt-7 border-t border-[#EEE9DE] pt-6 text-center">
              <div className="flex items-center justify-center gap-2">
                <Leaf className="h-4 w-4 text-[#536B50]" />
                <span className="font-serif text-sm italic text-[#536B50]">
                  A Sustainable Lifestyle Movement
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```
