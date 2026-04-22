import { signIn, useSession } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

export default function SignIn() {
  const router = useRouter();
  const { data: session } = useSession();
  const [email, setEmail] = useState('demo@test.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState(null);

  useEffect(() => {
    if (router.query.error) {
      setError(`Authentication error: ${router.query.error}`);
    }
  }, [router.query]);

  if (session) {
    router.push('/');
    return null;
  }

  const handleCredentialSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
      } else if (result?.ok) {
        router.push('/');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="bg-dark text-white p-5 text-center">
                <h1 className="display-6 fw-bold mb-2">My Store</h1>
                <p className="lead mb-0">Sign in to your account</p>
              </div>

              <div className="card-body p-5">
                {error && (
                  <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <small>{error}</small>
                    <button
                      type="button"
                      className="btn-close btn-sm"
                      onClick={() => setError('')}
                    ></button>
                  </div>
                )}

                <div className="mb-4">
               

                  <form onSubmit={handleCredentialSignIn}>
                    <div className="mb-3">
                      <label className="form-label small fw-bold text-muted">Email</label>
                      <input
                        type="email"
                        className="form-control rounded-3"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="demo@test.com"
                      />
                      <small className="text-muted d-block mt-1">Default: demo@test.com</small>
                    </div>

                    <div className="mb-4">
                      <label className="form-label small fw-bold text-muted">Password</label>
                      <input
                        type="password"
                        className="form-control rounded-3"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="password123"
                      />
                      <small className="text-muted d-block mt-1">Default: password123</small>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-primary w-100 py-2 rounded-pill fw-bold mb-4"
                    >
                      {loading ? 'Signing in...' : 'Sign in with Demo Account'}
                    </button>
                  </form>
                </div>

                <div className="my-4 position-relative">
                  <div className="border-top"></div>
                  <div 
                    className="position-absolute top-50 start-50 translate-middle bg-white px-2"
                    style={{ transform: 'translate(-50%, -50%)' }}
                  >
                    <small className="text-muted">REAL OAUTH</small>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-muted text-center small mb-3">
                    📌 OAuth requires setup. Use demo account or see instructions below.
                  </p>

                  <button
                    onClick={() => signIn('github')}
                    className="btn btn-dark w-100 py-3 mb-3 rounded-pill d-flex align-items-center justify-content-center gap-3 fw-bold transition-all"
                    style={{ fontSize: '1rem' }}
                    title="Requires GitHub OAuth credentials in .env.local"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    <span>Sign in with GitHub</span>
                  </button>

                  <button
                    onClick={() => signIn('google')}
                    className="btn btn-light border border-2 w-100 py-3 rounded-pill d-flex align-items-center justify-content-center gap-3 fw-bold transition-all"
                    style={{ fontSize: '1rem', borderColor: '#ddd', color: '#333' }}
                    title="Requires Google OAuth credentials in .env.local"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <span>Sign in with Google</span>
                  </button>
                </div>

                <Link 
                  href="/"
                  className="btn btn-outline-secondary w-100 py-2 rounded-pill fw-bold"
                >
                  Continue as Guest
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .transition-all {
          transition: all 0.3s ease;
        }
        button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
        }
        .btn-dark:hover {
          background-color: #1a1a1a;
        }
        .btn-light:hover {
          background-color: #f8f9fa;
          border-color: #999 !important;
        }
        code {
          background-color: #f5f5f5;
          padding: 2px 6px;
          border-radius: 3px;
          font-size: 0.85em;
        }
      `}</style>
    </div>
  );
}
