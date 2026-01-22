import React from 'react';
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
  return (
    <Link to={`/post/${$id}`}>
      <div className='w-full bg-white border border-slate-200 rounded-2xl p-4 h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-orange-200'>
        <div className='w-full justify-center mb-4 overflow-hidden rounded-xl h-48'>
          <img
            src={appwriteService.getFilePreview(featuredImage)}
            alt={title}
            className='w-full h-full object-cover transition-transform duration-500 hover:scale-110'
          />
        </div>
        <h2 className='text-lg font-semibold text-slate-800 line-clamp-2'>{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
