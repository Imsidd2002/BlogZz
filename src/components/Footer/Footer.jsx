import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
    return (
        <section className="relative overflow-hidden py-6 bg-white border-t border-slate-200">
            <div className="relative z-10 mx-auto max-w-7xl px-4">
                <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="mb-4 md:mb-0">
                        <Logo width="100px" />
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-slate-500">
                            &copy; {new Date().getFullYear()} BlogZz. All Rights Reserved.
                        </p>
                    </div>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/" className="text-sm text-slate-500 hover:text-orange-600 transition-colors">
                            Terms
                        </Link>
                        <Link to="/" className="text-sm text-slate-500 hover:text-orange-600 transition-colors">
                            Privacy
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer