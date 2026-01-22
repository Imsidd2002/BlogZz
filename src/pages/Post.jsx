import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-12 bg-orange-50/30 min-h-screen">
            <Container>
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="w-full relative p-4 sm:p-8">
                        <div className="w-full flex justify-center mb-8 relative rounded-2xl overflow-hidden shadow-lg aspect-video">
                            <img
                                src={appwriteService.getFilePreview(post.featuredImage)}
                                alt={post.title}
                                className="w-full h-full object-cover"
                            />

                            {isAuthor && (
                                <div className="absolute right-6 top-6 flex space-x-3">
                                    <Link to={`/edit-post/${post.$id}`}>
                                        <Button bgColor="bg-green-500" className="shadow-md hover:bg-green-600">
                                            Edit
                                        </Button>
                                    </Link>
                                    <Button bgColor="bg-red-500" onClick={deletePost} className="shadow-md hover:bg-red-600">
                                        Delete
                                    </Button>
                                </div>
                            )}
                        </div>
                        <div className="w-full mb-8 text-center">
                            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
                                {post.title}
                            </h1>
                            <div className="mt-4 flex justify-center items-center text-slate-500 text-sm">
                                <span>Published with BlogZz</span>
                            </div>
                        </div>
                        <div className="browser-css prose prose-orange lg:prose-xl mx-auto px-4 pb-8 text-slate-700 leading-relaxed">
                            {parse(post.content)}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    ) : null;
}