import { Link } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <nav className="w-full bg-gradient-to-r from-indigo-900 via-blue-900 to-cyan-900 shadow-lg border-b border-indigo-700/50">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="relative flex h-20 items-center justify-between">
                    {/* Mobile menu button */}
                    <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                        <button 
                            type="button" 
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="relative inline-flex items-center justify-center rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                        >
                            <span className="sr-only">Open main menu</span>
                            {mobileMenuOpen ? (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="size-6">
                                    <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="size-6">
                                    <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                        </button>
                    </div>

                    {/* Logo and navigation */}
                    <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                        <div className="flex shrink-0 items-center">
                            <Link 
                                to="/" 
                                className="text-2xl font-bold bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent hover:scale-105 transition-transform"
                            >
                                Omdani
                            </Link>
                        </div>
                        <div className="hidden sm:ml-8 sm:flex sm:items-center">
                            <div className="flex space-x-1">
                                <Link 
                                    to="/" 
                                    className="rounded-lg px-4 py-2 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200"
                                >
                                    Home
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Auth buttons */}
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                        <div className="flex items-center space-x-3">
                            <Link 
                                to="/login" 
                                className="rounded-lg px-5 py-2.5 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200 border border-white/20 hover:border-white/40"
                            >
                                Login
                            </Link>
                            <Link 
                                to="/register" 
                                className="rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg hover:from-indigo-700 hover:to-cyan-700 hover:shadow-xl transition-all duration-200 transform hover:scale-105 active:scale-95"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="block sm:hidden border-t border-white/10 bg-indigo-950/50 backdrop-blur-sm">
                    <div className="space-y-1 px-2 pt-4 pb-4">
                        <Link 
                            to="/" 
                            className="block rounded-lg px-4 py-3 text-base font-medium text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link 
                            to="/login" 
                            className="block rounded-lg px-4 py-3 text-base font-medium text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200 border border-white/20"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Login
                        </Link>
                        <Link 
                            to="/register" 
                            className="block rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 px-4 py-3 text-base font-semibold text-white shadow-lg text-center hover:from-indigo-700 hover:to-cyan-700 transition-all duration-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar