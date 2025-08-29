import React from 'react';
import { Link } from 'react-router-dom';
// Use an online image for the hero section

const Home = () => {
  return (
    <>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
          <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">The Modern Coding Blog
              <br className="hidden lg:inline-block" />for CS Enthusiasts
            </h1>
            <p className="mb-8 leading-relaxed">Explore deep dives into data structures, algorithms, and system design. Your journey to becoming a 10x engineer starts here.</p>
            <div className="flex justify-center">
              <Link to="/blog" className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">
                Read Our Latest
              </Link>
              <Link to="/about" className="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">Learn More</Link>
            </div>
          </div>
          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
          <img
           className="object-cover object-center rounded"
           alt="A computer screen showing HTML code"
           src="https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg"/> 
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="text-gray-600 body-font bg-white">
        <div className="container px-5 py-24 mx-auto">
            <div className="flex flex-wrap w-full mb-20 flex-col items-center text-center">
                <h1 className="sm:text-3xl text-2xl font-medium title-font mb-2 text-gray-900">Featured Computer Science Posts</h1>
                <p className="lg:w-1/2 w-full leading-relaxed text-gray-500">Curated articles on topics that matter for your next big project or interview.</p>
            </div>
            <div className="flex flex-wrap -m-4">
              {/* Sample Post 1 */}
              <div className="xl:w-1/3 md:w-1/2 p-4">
                  <div className="border border-gray-200 p-6 rounded-lg">
                  <h2 className="text-lg text-gray-900 font-medium title-font mb-2">Data Structures in JavaScript</h2>
                  <p className="leading-relaxed text-base">From linked lists to hash maps, understand the building blocks of efficient applications.</p>
                  </div>
              </div>
              {/* Sample Post 2 */}
              <div className="xl:w-1/3 md:w-1/2 p-4">
                  <div className="border border-gray-200 p-6 rounded-lg">
                  <h2 className="text-lg text-gray-900 font-medium title-font mb-2">Understanding Asynchronous Code</h2>
                  <p className="leading-relaxed text-base">A deep dive into Promises, async/await, and the event loop in Node.js.</p>
                  </div>
              </div>
               {/* Sample Post 3 */}
               <div className="xl:w-1/3 md:w-1/2 p-4">
                  <div className="border border-gray-200 p-6 rounded-lg">
                  <h2 className="text-lg text-gray-900 font-medium title-font mb-2">System Design: Scaling a Database</h2>
                  <p className="leading-relaxed text-base">Explore strategies like sharding, replication, and caching for high-traffic systems.</p>
                  </div>
              </div>
            </div>
        </div>
      </section>
    </>
  );
};

export default Home;