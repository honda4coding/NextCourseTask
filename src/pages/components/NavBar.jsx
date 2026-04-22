import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';
import Image from 'next/image';

const NavBar = () => {
    const { data: session } = useSession();

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow">
            <div className="container">
                <Link className="navbar-brand fw-bold" href="/">My Store</Link>
                <div className="navbar-nav ms-auto d-flex align-items-center gap-3">
                    <Link className="nav-link active" href="/">Home</Link>
                    <Link className="nav-link" href="/products">Products</Link>
                    <Link className="nav-link" href="/contactus">Contact Us</Link>
                    <Link className="nav-link" href="/cart">Cart</Link>
                    
                    {session ? (
                        <div className="d-flex align-items-center gap-2">
                            {session.user?.image && (
                                <Image
                                    src={session.user.image}
                                    alt={session.user.name || 'User'}
                                    width={32}
                                    height={32}
                                    className="rounded-circle"
                                />
                            )}
                            <span className="text-light small me-2">{session.user?.name}</span>
                            <button 
                                onClick={() => signOut()}
                                className="btn btn-outline-light btn-sm"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <button 
                            onClick={() => signIn()}
                            className="btn btn-outline-light btn-sm"
                        >
                            Login
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default NavBar;