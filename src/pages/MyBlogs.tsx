// src/pages/my-blogs.tsx
import React from 'react';
import UserBlogs from '../components/UserBlogs';

const MyBlogs: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 pt-24">
      <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-800">My Blog Posts</h1>
      <UserBlogs />
    </div>
  );
};

export default MyBlogs;
