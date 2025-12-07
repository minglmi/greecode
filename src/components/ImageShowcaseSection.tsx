
import React from "react";

const ImageShowcaseSection = () => {
  return (
    <section className="w-full pt-0 pb-8 sm:pb-12 bg-white" id="use-cases">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-gray-900 mb-3 sm:mb-4">
              Use Cases
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Greecode adapts to various coding scenarios and environments
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Full Coding Interview Support Card */}
            <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-teal-200 transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll">
              <div className="relative p-6 bg-gradient-to-br from-teal-50 to-white">
                <div className="absolute top-4 right-4 w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-teal-500 text-white text-xs font-medium shadow-md">
                    PROGRAMMING
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-700 transition-colors duration-300">
                  Full Coding Interview Support
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  You can use Greecode for coding interviews. It can both listen for coding questions and capture the screen if a LeetCode-style question is being screen shared with you.
                </p>
                <div className="flex gap-2 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-medium hover:bg-teal-200 transition-colors duration-200">
                    📺 Video: Desktop
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-medium hover:bg-teal-200 transition-colors duration-200">
                    🌐 Video: Web
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-teal-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>

            {/* Examinations/Tests Card */}
            <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-blue-200 transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll" style={{animationDelay: '0.1s'}}>
              <div className="relative p-6 bg-gradient-to-br from-blue-50 to-white">
                <div className="absolute top-4 right-4 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500 text-white text-xs font-medium shadow-md">
                    EXAMINATIONS
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                  Online Examinations & Tests
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Perfect for academic coding exams, certification tests, and skill assessments. Provides real-time assistance while maintaining academic integrity.
                </p>
                <div className="flex gap-2 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium hover:bg-blue-200 transition-colors duration-200">
                    📺 Video: Desktop
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium hover:bg-blue-200 transition-colors duration-200">
                    🌐 Video: Web
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>

            {/* Hackathon/Hiring Challenges Card */}
            <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-purple-200 transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll" style={{animationDelay: '0.2s'}}>
              <div className="relative p-6 bg-gradient-to-br from-purple-50 to-white">
                <div className="absolute top-4 right-4 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-purple-500 text-white text-xs font-medium shadow-md">
                    COMPETITIONS
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-700 transition-colors duration-300">
                  Hackathons & Hiring Challenges
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  Accelerate your performance in competitive coding events, hackathons, and technical hiring challenges with intelligent code suggestions.
                </p>
                <div className="flex gap-2 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-medium hover:bg-purple-200 transition-colors duration-200">
                    📺 Video: Desktop
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-medium hover:bg-purple-200 transition-colors duration-200">
                    🌐 Video: Web
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </div>
            </div>
          </div>
          
          {/* Additional Features Section */}
          <div className="mt-16 sm:mt-20">
            <div className="text-center mb-8 sm:mb-12 animate-on-scroll">
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-gray-900 mb-3 sm:mb-4">
                Key Features
              </h2>
              <p className="text-base sm:text-lg text-gray-600">
                Advanced capabilities that make Greecode your perfect coding companion
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
              {/* Resume Upload Card */}
              <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-green-200 transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll aspect-square">
                <div className="relative p-6 bg-gradient-to-br from-green-50 to-white h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-500 text-white text-xs font-medium shadow-md">
                      RESUME 📝
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors duration-300">
                    Import your CV
                  </h3>
                  
                  {/* Enhanced Resume Mockup Visual */}
                  <div className="flex-1 flex items-center justify-center mb-4">
                    <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg p-5 w-36 h-44 border border-gray-100 relative overflow-hidden">
                      {/* Header with profile */}
                      <div className="flex items-center mb-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mr-3 shadow-sm">
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <div className="w-20 h-2 bg-gradient-to-r from-gray-400 to-gray-300 rounded-full mb-1"></div>
                          <div className="w-16 h-1 bg-gray-300 rounded-full"></div>
                        </div>
                      </div>
                      
                      {/* Content sections */}
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <div className="w-full h-1 bg-gradient-to-r from-gray-400 to-gray-300 rounded-full"></div>
                          <div className="w-4/5 h-1 bg-gray-300 rounded-full"></div>
                          <div className="w-full h-1 bg-gray-300 rounded-full"></div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <div className="w-5 h-5 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-md flex items-center justify-center shadow-sm">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          </div>
                          <div className="space-y-1 flex-1">
                            <div className="w-full h-1 bg-gray-300 rounded-full"></div>
                            <div className="w-3/4 h-1 bg-gray-200 rounded-full"></div>
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="w-full h-1 bg-gray-300 rounded-full"></div>
                          <div className="w-2/3 h-1 bg-gray-300 rounded-full"></div>
                        </div>
                      </div>
                      
                      {/* Decorative elements */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-100 rounded-full opacity-50"></div>
                      <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-green-200 rounded-full opacity-30"></div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed text-center">
                    Submit your CV once and receive tailored interview responses that align perfectly with your professional background and expertise.
                  </p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </div>

              {/* Multilingual Card */}
              <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-cyan-200 transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll aspect-square" style={{animationDelay: '0.1s'}}>
                <div className="relative p-6 bg-gradient-to-br from-cyan-50 to-white h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-500 text-white text-xs font-medium shadow-md">
                      MULTILINGUAL 🌐
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-cyan-700 transition-colors duration-300">
                    48 Languages
                  </h3>
                  
                  {/* Enhanced Language Visual */}
                  <div className="flex-1 flex items-center justify-center mb-4">
                    <div className="relative w-36 h-36 bg-gradient-to-br from-cyan-100 via-cyan-50 to-white rounded-full flex items-center justify-center shadow-lg">
                      <div className="w-20 h-20 bg-gradient-to-br from-white to-cyan-50 rounded-full flex items-center justify-center shadow-md border border-cyan-100">
                        <svg className="w-10 h-10 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                        </svg>
                      </div>
                      
                      {/* Enhanced flag representations with gradients */}
                      <div className="absolute top-1 left-10 w-5 h-4 bg-gradient-to-r from-red-500 to-red-600 rounded-sm shadow-sm transform rotate-12"></div>
                      <div className="absolute top-10 right-1 w-5 h-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-sm shadow-sm transform -rotate-12"></div>
                      <div className="absolute bottom-1 right-10 w-5 h-4 bg-gradient-to-r from-green-500 to-green-600 rounded-sm shadow-sm transform rotate-12"></div>
                      <div className="absolute bottom-10 left-1 w-5 h-4 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-sm shadow-sm transform -rotate-12"></div>
                      <div className="absolute top-3 right-14 w-5 h-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-sm shadow-sm transform rotate-45"></div>
                      <div className="absolute bottom-3 left-14 w-5 h-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-sm shadow-sm transform -rotate-45"></div>
                      <div className="absolute top-14 right-3 w-5 h-4 bg-gradient-to-r from-pink-500 to-pink-600 rounded-sm shadow-sm transform rotate-90"></div>
                      <div className="absolute bottom-14 left-3 w-5 h-4 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-sm shadow-sm transform -rotate-90"></div>
                      
                      {/* Floating language indicators */}
                      <div className="absolute top-6 left-6 text-xs font-bold text-cyan-700 bg-white px-1 rounded shadow-sm">EN</div>
                      <div className="absolute top-6 right-6 text-xs font-bold text-cyan-700 bg-white px-1 rounded shadow-sm">ES</div>
                      <div className="absolute bottom-6 left-6 text-xs font-bold text-cyan-700 bg-white px-1 rounded shadow-sm">FR</div>
                      <div className="absolute bottom-6 right-6 text-xs font-bold text-cyan-700 bg-white px-1 rounded shadow-sm">DE</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed text-center">
                    Instant multilingual support across global interviews - speak confidently in your preferred language with seamless real-time assistance.
                  </p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-cyan-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {/* AI Summary & Analysis Card */}
              <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-orange-200 transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll aspect-square" style={{animationDelay: '0.2s'}}>
                <div className="relative p-6 bg-gradient-to-br from-orange-50 to-white h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-medium shadow-md">
                      SUMMARY 📊
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-700 transition-colors duration-300">
                    Smart Performance Analytics
                  </h3>
                  
                  {/* Enhanced Analytics Visual */}
                  <div className="flex-1 flex items-center justify-center mb-4">
                    <div className="bg-gradient-to-br from-white to-orange-50 rounded-xl shadow-lg p-5 w-40 h-36 border border-orange-100 relative overflow-hidden">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-sm">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
                            <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
                          </svg>
                        </div>
                        <div className="text-xs font-bold text-orange-600">Performance Report</div>
                      </div>
                      
                      <div className="space-y-3">
                        {/* Score visualization */}
                        <div className="flex items-center justify-between">
                          <div className="w-16 h-2 bg-gradient-to-r from-orange-300 to-orange-400 rounded-full"></div>
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full shadow-sm"></div>
                            <div className="w-2 h-2 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full shadow-sm"></div>
                            <div className="w-2 h-2 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full shadow-sm"></div>
                            <div className="w-2 h-2 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full shadow-sm"></div>
                            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                          </div>
                        </div>
                        
                        {/* Summary section */}
                        <div>
                          <div className="text-xs text-orange-600 font-medium mb-2">KEY INSIGHTS</div>
                          <div className="space-y-1">
                            <div className="w-full h-1 bg-gradient-to-r from-gray-300 to-gray-200 rounded-full"></div>
                            <div className="w-4/5 h-1 bg-gray-300 rounded-full"></div>
                            <div className="w-full h-1 bg-gray-300 rounded-full"></div>
                          </div>
                        </div>
                        
                        {/* Improvement areas */}
                        <div>
                          <div className="text-xs text-gray-500 font-medium mb-2">GROWTH OPPORTUNITIES</div>
                          <div className="flex space-x-2">
                            <div className="w-3 h-3 bg-gradient-to-br from-orange-300 to-orange-400 rounded-md shadow-sm"></div>
                            <div className="w-3 h-3 bg-gradient-to-br from-orange-300 to-orange-400 rounded-md shadow-sm"></div>
                            <div className="w-3 h-3 bg-gray-300 rounded-md"></div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Decorative elements */}
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-orange-200 rounded-full opacity-40"></div>
                      <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-orange-100 rounded-full opacity-30"></div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed text-center">
                    Comprehensive post-interview analysis with actionable insights and personalized improvement strategies powered by advanced AI algorithms.
                  </p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </div>

              {/* Privacy/Undetectable Card */}
              <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-emerald-200 transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll aspect-square" style={{animationDelay: '0.3s'}}>
                <div className="relative p-6 bg-gradient-to-br from-emerald-50 to-white h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-medium shadow-md">
                      STAY UNDETECTED 🛡️
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors duration-300">
                    Complete Stealth Mode
                  </h3>
                  
                  {/* Enhanced Privacy Shield Visual */}
                  <div className="flex-1 flex items-center justify-center mb-4">
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      <div className="w-28 h-32 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600 rounded-t-full rounded-b-xl shadow-xl flex items-center justify-center border-2 border-emerald-300">
                        <div className="w-20 h-24 bg-gradient-to-b from-emerald-100 via-emerald-200 to-emerald-300 rounded-t-full rounded-b-lg flex items-center justify-center shadow-inner">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                            <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      
                      {/* Enhanced privacy indicators */}
                      <div className="absolute top-1 right-1 w-4 h-4 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full animate-pulse shadow-sm"></div>
                      <div className="absolute bottom-1 left-1 w-3 h-3 bg-gradient-to-br from-emerald-300 to-emerald-400 rounded-full animate-pulse shadow-sm" style={{animationDelay: '0.5s'}}></div>
                      <div className="absolute top-2 left-2 w-2 h-2 bg-emerald-200 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                      <div className="absolute bottom-2 right-2 w-2 h-2 bg-emerald-200 rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
                      
                      {/* Status indicators */}
                      <div className="absolute top-10 -left-2 bg-white px-2 py-1 rounded-md shadow-md border border-emerald-200">
                        <div className="text-xs font-bold text-emerald-700">100%</div>
                        <div className="text-xs text-emerald-600">Secure</div>
                      </div>
                      <div className="absolute bottom-10 -right-2 bg-white px-2 py-1 rounded-md shadow-md border border-emerald-200">
                        <div className="text-xs font-bold text-emerald-700">HIDDEN</div>
                        <div className="text-xs text-emerald-600">Mode</div>
                      </div>
                      
                      {/* Floating security elements */}
                      <div className="absolute top-6 right-8 w-1 h-1 bg-emerald-400 rounded-full animate-ping"></div>
                      <div className="absolute bottom-6 left-8 w-1 h-1 bg-emerald-400 rounded-full animate-ping" style={{animationDelay: '0.3s'}}></div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 text-sm leading-relaxed text-center">
                    Military-grade encryption and stealth technology ensure zero detection while seamlessly integrating with any interview platform or monitoring system.
                  </p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageShowcaseSection;
