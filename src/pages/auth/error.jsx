import Link from 'next/link';
import { useRouter } from 'next/router';

export default function OAuthError() {
  const router = useRouter();
  const { error, provider } = router.query;

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="bg-danger bg-opacity-10 p-5 text-center border-bottom">
                <h1 className="display-6 fw-bold text-danger mb-2">⚠️ OAuth Setup Issue</h1>
                <p className="lead text-muted">
                  {provider ? `${provider} authentication failed` : 'Authentication error'}
                </p>
              </div>

              <div className="card-body p-5">
                <div className="alert alert-danger mb-4">
                  <strong>Error Details:</strong>
                  <p className="mb-0 mt-2 small">
                    {error || 'The OAuth credentials are not properly configured'}
                  </p>
                </div>

                <div className="mb-4">
                  <h5 className="fw-bold mb-3">🔧 Quick Fix:</h5>
                  <div className="list-group">
                    <div className="list-group-item border-0 bg-light p-3 rounded-2 mb-2">
                      <strong>1. Verify `.env.local` exists:</strong>
                      <p className="small text-muted mb-0 mt-1">
                        Should be in the project root directory with OAuth credentials filled in.
                      </p>
                    </div>
                    <div className="list-group-item border-0 bg-light p-3 rounded-2 mb-2">
                      <strong>2. Check redirect URIs match:</strong>
                      <p className="small text-muted mb-0 mt-1">
                        Must be: <code>http://localhost:3000/api/auth/callback/{provider}</code>
                      </p>
                    </div>
                    <div className="list-group-item border-0 bg-light p-3 rounded-2">
                      <strong>3. Restart dev server:</strong>
                      <p className="small text-muted mb-0 mt-1">
                        Run: <code>npm run dev</code> (Ctrl+C then restart)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="alert alert-info mb-4">
                  <strong>💡 Alternative:</strong> Use the <strong>Demo Account</strong> while you set up OAuth:
                  <ul className="small mb-0 mt-2">
                    <li>Email: <code>demo@test.com</code></li>
                    <li>Password: <code>password123</code></li>
                  </ul>
                </div>

                <div className="d-grid gap-2 mb-3">
                  <Link href="/auth/signin" className="btn btn-primary btn-lg rounded-pill">
                    Back to Sign In
                  </Link>
                  <button
                    onClick={() => window.location.href = '/'}
                    className="btn btn-outline-secondary btn-lg rounded-pill"
                  >
                    Continue as Guest
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 card border-0 bg-warning bg-opacity-10 rounded-4">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3">📖 OAuth Setup Guide</h6>

                <div className="mb-3">
                  <strong className="small">For Google OAuth:</strong>
                  <ol className="small text-muted mb-0">
                    <li>Visit <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer">Google Cloud Console</a></li>
                    <li>Create new project or select existing one</li>
                    <li>Enable Google+ API</li>
                    <li>Go to Credentials → Create OAuth 2.0 Web credentials</li>
                    <li>Add these Authorized Redirect URIs:
                      <code className="d-block mt-1">http://localhost:3000/api/auth/callback/google</code>
                    </li>
                    <li>Copy Client ID and Secret to `.env.local`</li>
                    <li>Restart: <code>npm run dev</code></li>
                  </ol>
                </div>

                <div>
                  <strong className="small">For GitHub OAuth:</strong>
                  <ol className="small text-muted mb-0">
                    <li>Go to <a href="https://github.com/settings/developers" target="_blank" rel="noopener noreferrer">GitHub Developer Settings</a></li>
                    <li>Click "New OAuth App"</li>
                    <li>Set Authorization Callback URL to:
                      <code className="d-block mt-1">http://localhost:3000/api/auth/callback/github</code>
                    </li>
                    <li>Copy Client ID and Secret to `.env.local`</li>
                    <li>Restart: <code>npm run dev</code></li>
                  </ol>
                </div>

                <div className="mt-3 p-3 bg-light rounded-2 border-start border-warning border-4">
                  <strong className="small d-block">⚠️ Important:</strong>
                  <p className="small text-muted mb-0 mt-1">
                    After updating `.env.local`, you <strong>must restart</strong> the dev server by pressing Ctrl+C and running `npm run dev` again. Environment variables are only loaded on server startup.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 card border-0 bg-success bg-opacity-10 rounded-4">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3">✅ Verification Checklist</h6>
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="check1" disabled />
                  <label className="form-check-label small" htmlFor="check1">
                    `.env.local` file exists in project root
                  </label>
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="check2" disabled />
                  <label className="form-check-label small" htmlFor="check2">
                    All OAuth credentials are filled in (not placeholder values)
                  </label>
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="check3" disabled />
                  <label className="form-check-label small" htmlFor="check3">
                    Redirect URIs match exactly in OAuth provider settings
                  </label>
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="check4" disabled />
                  <label className="form-check-label small" htmlFor="check4">
                    Dev server restarted after updating `.env.local`
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        code {
          background-color: #f5f5f5;
          padding: 2px 6px;
          border-radius: 3px;
          font-size: 0.85em;
          color: #e83e8c;
        }
        .border-start {
          border-left: 4px solid;
        }
      `}</style>
    </div>
  );
}
