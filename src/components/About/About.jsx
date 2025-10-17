import React from 'react'

export default function About() {
  return (
      <div className="py-16 bg-white">
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  <div className="md:5/12 lg:w-5/12">
                      <img
                          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmpT6rscUaqC6IK1x48k9GU-Av3fgKo0lPgg&s"
                          alt="image"
                      />
                  </div>
                  <div className="md:7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          React development is carried out by passionate developers
                      </h2>
                      <p className="mt-6 text-gray-600">
                         React development is carried out by passionate developers who strive to create dynamic, efficient, and user-friendly web applications.

Behind every great React project stands a team of passionate developers dedicated to crafting seamless user experiences.

Passionate developers drive React development forward, constantly pushing the boundaries of innovation and performance.

React thrives because of the passionate developers who build, optimize, and enhance modern web interfaces every day.

Every React application reflects the creativity and dedication of passionate developers committed to excellence.
                      </p>
                  </div>
              </div>
          </div>
      </div>
  );
}