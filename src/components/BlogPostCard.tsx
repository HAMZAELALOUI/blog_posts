import React from "react";
import Link from "next/link";
import Image from "next/image";

interface BlogPostCardProps {
  title: string;
  summary: string;
  slug: string;
  author: string;
  date: string;
  image: string;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({
  title,
  summary,
  slug,
  author,
  date,
  image,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6 transition-transform duration-300 hover:scale-105">
      <Image
        src={image || "/assets/default.png"}
        alt={title}
        width={800}
        height={600}
        className="w-full h-56 object-cover"
      />
      <div className="p-6">
        <div className="text-sm text-gray-500 mb-2">
          {author} | {new Date(date).toLocaleDateString()}
        </div>
        <Link href={`/posts/${slug}`} passHref>
          <h2 className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-300">
            {title}
          </h2>
        </Link>
        <p className="mt-2 text-gray-700">{summary}</p>
        <Link href={`/posts/${slug}`} passHref>
          <span className="mt-4 inline-block text-blue-500 hover:text-blue-700 font-semibold">
            Read more &rarr;
          </span>
        </Link>
      </div>
    </div>
  );
};

export default BlogPostCard;
