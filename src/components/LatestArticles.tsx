import React, { useEffect, useState } from "react";
import BlogPostCard from "./BlogPostCard";
import { fetchPosts } from "../../services/postsService";

interface BlogPost {
  _id?: string;
  title: string;
  content: string;
  date: string;
  image: string;
}

const LatestArticles: React.FC = () => {
  const [latestPosts, setLatestPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const getLatestPosts = async () => {
      try {
        const posts = await fetchPosts();
        if (posts.length > 0) {
          const sortedPosts = posts.sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
          );
          setLatestPosts(sortedPosts.slice(0, 3));
        }
      } catch (error) {
        console.error("Error fetching latest posts:", error);
      }
    };

    getLatestPosts();
  }, []);

  return (
    <div className="py-12">
      <h3 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
        Latest Articles
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {latestPosts.length > 0 ? (
          latestPosts.map((post) => (
            <BlogPostCard
              key={post._id}
              title={post.title}
              summary={post.content.substring(0, 100)}
              slug={post._id}
              author="Unknown"
              date={new Date(post.date).toLocaleDateString()}
              image={post.image}
            />
          ))
        ) : (
          <p className="text-center text-gray-500">No latest articles available.</p>
        )}
      </div>
    </div>
  );
};

export default LatestArticles;
