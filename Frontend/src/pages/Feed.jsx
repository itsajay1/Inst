/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {
    const [posts, setPosts] = useState([{
        _id: 1,
        image: 'https://images.unsplash.com/photo-1547721064-da6cfb341d50?w=500&q=80&auto=format&fit=crop',
        caption: 'This is the first post'
    }]);

    useEffect(() => {  
        axios.get('http://localhost:3000/posts')
        .then((res) =>{
            setPosts(res.data.posts)
        })
    }, [])


    return (
        <section className='feed-section'>
            {posts.length > 0 ? (
                posts.map(post => (
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <p>No posts available.</p>
            )}
        </section>
    )
}

export default Feed
