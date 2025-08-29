import React from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    category: "ALGORITHMS",
    title: "A Visual Guide to Big O Notation",
    description: "Understanding time and space complexity is fundamental. This guide breaks it down with easy-to-understand examples and visuals.",
  },
  {
    id: 2,
    category: "WEB DEVELOPMENT",
    title: "The Difference Between SSR, CSR, and SSG",
    description: "Server-Side Rendering, Client-Side Rendering, and Static Site Generation are key concepts in modern web dev. Learn when to use each.",
  },
  {
    id: 3,
    category: "DATABASES",
    title: "SQL vs. NoSQL: Which to Choose for Your Next Project?",
    description: "We compare relational and non-relational databases, exploring the pros and cons of systems like PostgreSQL and MongoDB.",
  },
];


const Blog = () => {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap w-full mb-20">
          <div className="lg:w-1/2 w-full mb-6 lg:mb-0">
            <h1 className="sm:text-3xl text-2xl font-medium title-font mb-2 text-gray-900">The Computer Science Blog</h1>
            <div className="h-1 w-20 bg-indigo-500 rounded"></div>
          </div>
          <p className="lg:w-1/2 w-full leading-relaxed text-gray-500">Your go-to resource for articles on software engineering, from low-level concepts to high-level architecture.</p>
        </div>
        <div className="flex flex-wrap -m-4">
          {blogPosts.map((post) => (
            <div key={post.id} className="xl:w-1/3 md:w-1/2 p-4">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="tracking-widest text-indigo-500 text-xs font-medium title-font">{post.category}</h3>
                <h2 className="text-lg text-gray-900 font-medium title-font mb-4">{post.title}</h2>
                <p className="leading-relaxed text-base">{post.description}</p>
                <Link to="#" className="text-indigo-500 inline-flex items-center mt-4">Read More
                    <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14"></path>
                        <path d="M12 5l7 7-7 7"></path>
                    </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;