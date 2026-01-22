import React, { useEffect, useState } from 'react'
import appwriteService from "../appwrite/config"
import { Container, PostCard } from '../components'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'


function Home() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        appwriteService.getPosts([]).then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])
    const navigate = useNavigate()



    if (posts.length === 0) {
        return (
            <div className="w-full">
                {/* Hero Main */}
                <div className="w-full py-20 lg:py-32 text-center bg-white border-b border-orange-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-brand-gradient opacity-5 skew-y-12 transform -translate-y-1/2 pointer-events-none"></div>
                    <Container>
                        <div className="max-w-4xl mx-auto relative z-10">
                            <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold mb-6 animate-pulse">
                                🚀 The Future of Blogging is Here
                            </span>
                            <h1 className="text-6xl md:text-7xl font-extrabold mb-8 tracking-tight text-slate-900 leading-tight">
                                Share Your Story with <br className="hidden md:block" />
                                <span className="text-brand-gradient">The World.</span>
                            </h1>
                            <p className="text-xl md:text-2xl text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto">
                                Join a thriving community of writers and readers.
                                BlogZz gives you the tools to create, connect, and monetize your passion.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                                <Link to="/signup">
                                    <button className="text-xl font-bold bg-brand-gradient text-white px-10 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105 active:scale-95 shadow-orange-200">
                                        Start Writing Now
                                    </button>
                                </Link>
                                <Link to="/all-posts">
                                    <button className="text-xl font-semibold bg-white text-slate-700 border border-slate-200 px-10 py-4 rounded-full shadow-sm hover:shadow-md transition-all hover:bg-slate-50">
                                        Explore Stories
                                    </button>
                                </Link>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-slate-100 py-8 mb-16">
                                <div>
                                    <div className="text-3xl font-bold text-slate-900">100k+</div>
                                    <div className="text-slate-500 text-sm">Active Readers</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-slate-900">50k+</div>
                                    <div className="text-slate-500 text-sm">Stories Published</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-slate-900">10k+</div>
                                    <div className="text-slate-500 text-sm">Writers</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-slate-900">150+</div>
                                    <div className="text-slate-500 text-sm">Countries</div>
                                </div>
                            </div>
                        </div>
                    </Container>
                </div>

                {/* Features Section */}
                <div className="py-24 bg-orange-50/30">
                    <Container>
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why write on BlogZz?</h2>
                            <p className="text-lg text-slate-600">Everything you need to focus on what matters most — your words.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="p-8 rounded-3xl bg-white shadow-sm border border-orange-100 hover:shadow-md transition-all">
                                <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-2xl mb-6">✍️</div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">Powerful Editor</h3>
                                <p className="text-slate-600 leading-relaxed">Our distraction-free editor helps you capture your ideas without clutter. Rich formatting included.</p>
                            </div>
                            <div className="p-8 rounded-3xl bg-white shadow-sm border border-orange-100 hover:shadow-md transition-all">
                                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-2xl mb-6">🤝</div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">Engaged Audience</h3>
                                <p className="text-slate-600 leading-relaxed">Connect directly with readers who love what you write. Build a loyal following from day one.</p>
                            </div>
                            <div className="p-8 rounded-3xl bg-white shadow-sm border border-orange-100 hover:shadow-md transition-all">
                                <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center text-2xl mb-6">📈</div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">Analytics that Matter</h3>
                                <p className="text-slate-600 leading-relaxed">Understand your audience with detailed insights. See what works and grow your reach.</p>
                            </div>
                        </div>
                    </Container>
                </div>

                {/* Trending Topics (Visual Only) */}
                <div className="py-16 bg-white border-t border-slate-100">
                    <Container>
                        <p className="text-center text-slate-400 font-semibold uppercase tracking-widest text-sm mb-8">Trending Topics</p>
                        <div className="flex flex-wrap justify-center gap-4">
                            {['Technology', 'Startups', 'Programming', 'Design', 'Productivity', 'Life Lessons', 'Artificial Intelligence', 'Health', 'Future'].map((tag) => (
                                <span key={tag} className="px-6 py-2 rounded-full border border-slate-200 text-slate-600 hover:border-orange-500 hover:text-orange-600 cursor-pointer transition-colors bg-slate-50">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </Container>
                </div>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )

}

export default Home