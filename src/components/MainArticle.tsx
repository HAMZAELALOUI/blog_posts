import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchPosts } from "../../services/postsService";

interface BlogPost {
  _id?: string;
  title: string;
  content: string;
  date: string;
  image: string;
}

const MainArticle: React.FC = () => {
  const [mainPost, setMainPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const getMainPost = async () => {
      try {
        const posts = await fetchPosts();
        if (posts.length > 0) {
          const sortedPosts = posts.sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
          );
          setMainPost(sortedPosts[0]); // Get the latest post as main article
        }
      } catch (error) {
        console.error("Error fetching main post:", error);
      }
    };

    getMainPost();
  }, []);

  if (!mainPost) {
    return <div className="text-center py-12"><p className="text-gray-500">No main article available.</p></div>;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
      <div className="md:flex">
        <div className="md:w-1/2">
          <Image
            src={mainPost.image || "/assets/default.png"}
            alt="Main Article"
            width={800}
            height={600}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:w-1/2 p-8">
          <div className="text-sm text-gray-500 mb-2">
            Unknown Author | {new Date(mainPost.date).toLocaleDateString()}
          </div>
          <h2 className="text-3xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-300">
            {mainPost.title}
          </h2>
          <p className="mt-4 text-gray-700">
            {mainPost.content.substring(0, 200)}...
          </p>
          <Link href={`/posts/${mainPost._id}`} passHref>
            <span className="mt-6 inline-block text-blue-500 hover:text-blue-700 font-semibold">
              Read more &rarr;
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainArticle;
