import React from 'react';

const About = () => {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="text-2xl font-medium title-font mb-4 text-gray-900">OUR TEAM</h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">We are a passionate group of software engineers and computer science educators dedicated to making complex topics accessible to everyone.</p>
        </div>
        <div className="flex flex-wrap -m-4">
          <div className="p-4 lg:w-1/3 md:w-1/2">
            <div className="h-full flex flex-col items-center text-center">
              <img alt="team" className="flex-shrink-0 rounded-lg w-full h-56 object-cover object-center mb-4" src="https://picsum.photos/id/1005/720/600" />
              <div className="w-full">
                <h2 className="title-font font-medium text-lg text-gray-900">Jane Doe</h2>
                <h3 className="text-gray-500 mb-3">Lead Developer & Algorithm Expert</h3>
                <p className="mb-4">Expert in system architecture and high-performance computing.</p>
              </div>
            </div>
          </div>
          <div className="p-4 lg:w-1/3 md:w-1/2">
            <div className="h-full flex flex-col items-center text-center">
              <img alt="team" className="flex-shrink-0 rounded-lg w-full h-56 object-cover object-center mb-4" src="https://picsum.photos/id/1011/720/600" />
              <div className="w-full">
                <h2 className="title-font font-medium text-lg text-gray-900">John Smith</h2>
                <h3 className="text-gray-500 mb-3">Frontend Specialist & UI/UX</h3>
                <p className="mb-4">Passionate about creating intuitive user interfaces and modern web technologies.</p>
              </div>
            </div>
          </div>
          <div className="p-4 lg:w-1/3 md:w-1/2">
            <div className="h-full flex flex-col items-center text-center">
              <img alt="team" className="flex-shrink-0 rounded-lg w-full h-56 object-cover object-center mb-4" src="https://picsum.photos/id/1025/720/600" />
              <div className="w-full">
                <h2 className="title-font font-medium text-lg text-gray-900">Alex Ray</h2>
                <h3 className="text-gray-500 mb-3">DevOps & Cloud Engineer</h3>
                <p className="mb-4">Ensures our platform is scalable, reliable, and secure using the latest cloud tech.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;