import React from "react";
import courses from "../data/courses";

// --- HELPER COMPONENTS FOR DETAIL PAGE ---
const Section = ({ title, children }) => (
  <div className="mt-12">
    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 border-b-2 border-green-200 pb-2">
      {title}
    </h2>
    {children}
  </div>
);

const CheckListItem = ({ children }) => (
  <li className="flex items-start">
    <svg
      className="h-6 w-6 text-green-500 mr-3 flex-shrink-0 mt-1"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
    <span className="text-gray-600">{children}</span>
  </li>
);

const CourseBanner = () => (
  <div className="mt-12 bg-green-600 rounded-lg shadow-xl relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
    <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-teal-500 opacity-95"></div>
    <div className="relative p-8 md:p-12 flex flex-col md:flex-row justify-between items-center text-white">
      <div className="text-center md:text-left mb-6 md:mb-0">
        <h3 className="text-2xl md:text-3xl font-extrabold">
          Ready to Start Your Career?
        </h3>
        <p className="mt-2 text-green-100 max-w-lg">
          Enroll today and gain the skills you need to turn your passion into a
          profession.
        </p>
      </div>
      <div className="flex-shrink-0">
        <button className="bg-white text-green-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-transform transform hover:scale-105 shadow-lg text-lg">
          Enroll Now
        </button>
      </div>
    </div>
  </div>
);

const CourseDetailPage = ({ courseId, onBack }) => {
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <div className="text-center py-20">
        <p>Course not found.</p>
        <button
          onClick={onBack}
          className="mt-4 text-green-600 hover:underline"
        >
          &larr; Back to all courses
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div
        className="relative h-90 md:h-120 bg-cover bg-center"
        style={{ backgroundImage: `url(${course.heroImage})` }}
      >
        <div className="absolute inset-0  flex items-center justify-center">
          
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 md:py-16">
        <button
          onClick={onBack}
          className="mb-8 inline-flex items-center text-green-600 hover:text-green-800 font-medium transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
          Back to all courses
        </button>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              About The Course
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              {course.longDescription}
            </p>

            {course.tools && (
              <div className="flex flex-wrap gap-2 mb-8">
                {course.tools.map((tool) => (
                  <span
                    key={tool}
                    className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}

            {course.whyChoose && (
              <>
                <Section title="🌟 Why Choose This Course?">
                  <div className="space-y-4">
                    {course.whyChoose.map((item) => (
                      <div
                        key={item.title}
                        className="bg-gray-50 p-4 rounded-lg border-l-4 border-green-400"
                      >
                        <h4 className="font-semibold text-gray-800">
                          {item.title}
                        </h4>
                        <p className="text-gray-600 mt-1">{item.details}</p>
                      </div>
                    ))}
                  </div>
                </Section>
                <CourseBanner />
              </>
            )}

            {course.coreModules && (
              <>
                <Section title="🌟 Core Training Modules">
                  <div className="grid md:grid-cols-2 gap-6">
                    {course.coreModules.map((item) => (
                      <div
                        key={item.title}
                        className="bg-gray-50 p-5 rounded-lg border-l-4 border-cyan-400"
                      >
                        <h4 className="font-semibold text-gray-800 text-lg mb-2">
                          {item.title}
                        </h4>
                        <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                          {item.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </Section>
                <CourseBanner />
              </>
            )}

            {course.curriculum && course.curriculum[0].month && (
              <>
                <Section title={`📅 Course Roadmap – ${course.courseDuration}`}>
                  <div className="relative border-l-2 border-green-200 pl-4">
                    {course.curriculum.map((item, index) => (
                      <div
                        key={item.month}
                        className={`relative mb-10 ml-4 sm:ml-6 ${ 
                          index === course.curriculum.length - 1 ? "mb-0" : "" 
                        }`}
                      >
                        <span className="absolute -left-[2.7rem] sm:-left-[3.2rem] flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full ring-4 sm:ring-8 ring-white">
                          <span className="font-bold text-green-700 text-sm sm:text-base">
                            M{item.month}
                          </span>
                        </span>
                        <div className="p-4 sm:p-5 bg-white border border-gray-200/80 rounded-lg shadow-sm ml-4 sm:ml-4 transform hover:scale-[1.02] transition-transform duration-300">
                          <h4 className="font-semibold text-md sm:text-lg text-gray-800 mb-2">
                            {item.topic}
                          </h4>
                          <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                            {item.details.map((detail) => (
                              <li key={detail}>{detail}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </Section>
                {course.id === 3 && <CourseBanner />}
              </>
            )}

            {course.careerOpportunities && (
              <Section title="🚀 Career Opportunities">
                <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                  {course.careerOpportunities.map((item) => (
                    <CheckListItem key={item}>{item}</CheckListItem>
                  ))}
                </ul>
              </Section>
            )}

            {course.courseHighlights && (
              <Section title="✨ Course Highlights">
                <ul className="space-y-3">
                  {course.courseHighlights.map((item) => (
                    <CheckListItem key={item}>{item}</CheckListItem>
                  ))}
                </ul>
              </Section>
            )}

            {course.idealFor && (
              <Section title="💡 Ideal For">
                <ul className="space-y-3">
                  {course.idealFor.map((item) => (
                    <CheckListItem key={item}>{item}</CheckListItem>
                  ))}
                </ul>
              </Section>
            )}
          </div>
          {/* Right Column (Sidebar) */}
          <div>
            <div className="sticky top-28">
              <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm">
                <div className="p-6">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                    {course.courseDuration
                      ? "Course Overview"
                      : "Service Overview"}
                  </h3>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {course.images.slice(1).map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`${course.title} preview ${index + 2}`}
                        className="rounded-md object-cover w-full h-24"
                      />
                    ))}
                    {course.images.length === 3 && (
                      <div className="rounded-md object-cover w-full h-24 bg-gray-200 flex items-center justify-center text-gray-500 text-sm col-span-2">
                        More+
                      </div>
                    )}
                    {course.images.length > 3 && (
                      <div className="rounded-md object-cover w-full h-24 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                        More+
                      </div>
                    )}
                  </div>

                  <div className="border-t border-gray-200 pt-4 space-y-3 text-sm">
                    {course.courseDuration && (
                      <div className="grid grid-cols-2 items-center">
                        <span className="font-semibold text-gray-700">
                          Duration
                        </span>
                        <span className="text-gray-800 font-medium text-right">
                          {course.courseDuration}
                        </span>
                      </div>
                    )}
                    {course.courseBreakdown && (
                      <div className="grid grid-cols-2 items-center">
                        <span className="font-semibold text-gray-700">
                          Pacing
                        </span>
                        <span className="text-gray-600 text-right">
                          {course.courseBreakdown}
                        </span>
                      </div>
                    )}
                    {course.courseModes && (
                      <div className="grid grid-cols-2 items-center">
                        <span className="font-semibold text-gray-700">
                          Mode
                        </span>
                        <span className="text-gray-600 text-right">
                          {course.courseModes.join(" / ")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="bg-gray-100 px-6 py-4 rounded-b-lg">
                  <button className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition-transform transform hover:scale-105 shadow-lg shadow-green-500/20">
                    {course.courseDuration ? "Enroll Now" : "Get a Quote"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
