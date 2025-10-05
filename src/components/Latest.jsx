import React from 'react'

const Latest = () => {
  const posts = [
    {
      title: "How AI is Transforming the Future of Work",
      desc: "Explore how artificial intelligence is reshaping industries, enhancing productivity, and opening new career paths in the modern workforce.",
      img: "https://images.unsplash.com/photo-1560264418-c4445382edbc?q=80&w=800"
    },
    {
      title: "The Rise of Automation in Daily Life",
      desc: "From smart homes to self-driving cars, automation is changing how we live, work, and interact.",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800"
    },
    {
      title: "Future of Remote Work with AI Tools",
      desc: "AI-powered collaboration tools are revolutionizing remote work, making global teamwork easier than ever.",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800"
    },
  ];

  return (
    <div className="p-8 bg-gray-50">
      {/* Centered Title Section */}
      <div className="flex justify-center mb-8">
        <h2 className="text-3xl font-bold text-indigo-600 relative inline-block group">
          Latest News
          <span className="block h-[3px] w-0 bg-indigo-600 transition-all duration-300 group-hover:w-full mx-auto"></span>
        </h2>
      </div>

      {/* Cards Section */}
      <div className="flex flex-wrap justify-center gap-6">
        {posts.map((post, index) => (
          <div 
            key={index} 
            className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <a href="#">
              <img 
                className="rounded-t-lg w-96 h-56 object-cover object-top" 
                src={post.img} 
                alt={post.title} 
              />
            </a>
            <div className="p-5">
              <a href="#">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
                  {post.title}
                </h5>
              </a>
              <p className="mb-3 font-normal text-gray-700">{post.desc}</p>
              <a 
                href="#" 
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-indigo-500 rounded-lg hover:bg-indigo-600 focus:ring-4 focus:outline-none focus:ring-indigo-300"
              >
                Read more
                <svg 
                  className="rtl:rotate-180 w-3.5 h-3.5 ms-2" 
                  aria-hidden="true" 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 14 10"
                >
                  <path 
                    stroke="currentColor" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M1 5h12m0 0L9 1m4 4L9 9" 
                  />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Latest
