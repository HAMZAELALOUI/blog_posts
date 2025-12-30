import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchPosts } from "../../services/postsService";

interface BlogPost {
  _id?: string;
  title: string;
  content: string;
  date: string;
  image: string;
}

const FeaturedArticle: React.FC = () => {
  const [featuredPost, setFeaturedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const getFeaturedPost = async () => {
      try {
        const posts = await fetchPosts();
        if (posts.length > 0) {
          const sortedPosts = posts.sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
          );
          setFeaturedPost(sortedPosts[0]); // Get the latest post as featured
        }
      } catch (error) {
        console.error("Error fetching featured post:", error);
      }
    };

    getFeaturedPost();
  }, []);

  if (!featuredPost) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No featured article available.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
      <h3 className="text-3xl font-extrabold text-gray-800 p-6">
        Featured Article
      </h3>
      <div className="relative">
        <Image
          src={featuredPost.image || "/assets/default.png"}
          alt="Featured"
          width={1200}
          height={800}
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40" />
      </div>
      <div className="p-6">
        <div className="text-sm text-gray-500 mb-2">
          Unknown Author | {new Date(featuredPost.date).toLocaleDateString()}
        </div>
        <h2 className="text-4xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-300">
          {featuredPost.title}
        </h2>
        <p className="mt-4 text-gray-700">
          {featuredPost.content.substring(0, 150)}...
        </p>
        <Link href={`/posts/${featuredPost._id}`} passHref>
          <span className="mt-6 inline-block text-blue-500 hover:text-blue-700 font-semibold">
            Read more &rarr;
          </span>
        </Link>
      </div>
    </div>
  );
};

export default FeaturedArticle;
