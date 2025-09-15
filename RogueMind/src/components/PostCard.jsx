import React from 'react'
import datebaseService from '../../appwrite/Config'
import { Link } from 'react-router'
import databaseService from '../appwrite/config'

function PostCard({$id, title, featuredImage}) {
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full rounded-2lx p-4 bg-[#1B1F29] shadow-lg shadow-[#FF9B70]'>
            <div className='w-full mb-4 justify-center'>
                <img src={databaseService.getFilePreview(featuredImage)} alt="featuredImage" className='rounded-2xl' />
            </div>
            <h2 className='bg-[#F2F2F2]'>{title}</h2>
        </div>
    </Link>
  )
}

export default PostCard