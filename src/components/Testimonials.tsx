
import React, { useRef } from "react";

// Add CSS animation for scrolling
const scrollingStyles = `
  @keyframes scroll-left {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  
  .animate-scroll-left {
    animation: scroll-left 60s linear infinite;
  }
  
  .animate-scroll-left:hover {
    animation-play-state: paused;
  }
`;

interface TestimonialProps {
  content: string;
  author: string;
  role: string;
  gradient: string;
  backgroundImage?: string;
}

const testimonials: TestimonialProps[] = [{
  content: "Greecode helped me ace my Google interview! The real-time assistance was undetectable and gave me the confidence to tackle complex algorithms.",
  author: "",
  role: "Software Engineer, Google",
  gradient: "from-blue-700 via-indigo-800 to-purple-900",
  backgroundImage: "/background-section1.png"
}, {
  content: "I landed my dream job at Meta thanks to Greecode. The AI solutions were spot-on and helped me solve problems I would have struggled with otherwise.",
  author: "",
  role: "Frontend Developer, Meta",
  gradient: "from-indigo-900 via-purple-800 to-orange-500",
  backgroundImage: "/background-section2.png"
}, {
  content: "The multilingual support was a game-changer for my international interviews. Greecode seamlessly adapted to different coding platforms and languages.",
  author: "",
  role: "Full Stack Developer, Microsoft",
  gradient: "from-purple-800 via-pink-700 to-red-500",
  backgroundImage: "/background-section3.png"
}, {
  content: "As someone who struggled with coding interviews, Greecode gave me the edge I needed. Now I'm working at my target company with confidence.",
  author: "",
  role: "Backend Engineer, Amazon",
  gradient: "from-orange-600 via-red-500 to-purple-600",
  backgroundImage: "/background-section1.png"
}, {
  content: "The privacy protection features gave me peace of mind during my Netflix interview. No detection whatsoever!",
  author: "",
  role: "Senior Developer, Netflix",
  gradient: "from-red-600 via-pink-500 to-purple-600",
  backgroundImage: "/background-section2.png"
}, {
  content: "Greecode's lightning-fast responses helped me solve LeetCode hard problems in real-time during my Apple interview.",
  author: "",
  role: "iOS Developer, Apple",
  gradient: "from-gray-700 via-gray-600 to-gray-800",
  backgroundImage: "/background-section3.png"
}, {
  content: "The multi-platform support was incredible. Worked flawlessly across HackerRank, CodeSignal, and custom platforms.",
  author: "",
  role: "DevOps Engineer, Spotify",
  gradient: "from-green-600 via-teal-500 to-blue-600",
  backgroundImage: "/background-section1.png"
}, {
  content: "I went from failing interviews to landing offers at 3 FAANG companies. Greecode completely transformed my interview game.",
  author: "",
  role: "Machine Learning Engineer, Tesla",
  gradient: "from-red-500 via-orange-500 to-yellow-500",
  backgroundImage: "/background-section2.png"
}, {
  content: "The smart code analysis feature helped me understand optimal solutions instantly. Got hired at Uber on my first try!",
  author: "",
  role: "Backend Engineer, Uber",
  gradient: "from-black via-gray-800 to-gray-900",
  backgroundImage: "/background-section3.png"
}, {
  content: "Greecode's undetectable operation gave me confidence during proctored interviews. Now working at my dream startup!",
  author: "",
  role: "Full Stack Developer, Stripe",
  gradient: "from-purple-600 via-blue-500 to-indigo-600",
  backgroundImage: "/background-section1.png"
}, {
  content: "The real-time communication feature seamlessly integrated with Zoom during my remote interview. Absolutely flawless!",
  author: "",
  role: "Frontend Engineer, Airbnb",
  gradient: "from-pink-500 via-red-500 to-orange-500",
  backgroundImage: "/background-section2.png"
}, {
  content: "From struggling with basic algorithms to solving complex system design problems. Greecode made the impossible possible.",
  author: "",
  role: "Senior SDE, LinkedIn",
  gradient: "from-blue-600 via-indigo-500 to-purple-600",
  backgroundImage: "/background-section3.png"
}];

const TestimonialCard = ({
  content,
  author,
  role,
  backgroundImage = "/background-section1.png"
}: TestimonialProps) => {
  return <div className="bg-cover bg-center rounded-2xl p-8 h-full flex flex-col justify-between text-white transform transition-all duration-500 hover:scale-105 hover:-translate-y-3 relative overflow-hidden group shadow-xl hover:shadow-2xl hover:shadow-orange-500/20" style={{
    backgroundImage: `url('${backgroundImage}')`
  }}>
      {/* Enhanced corner element */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 z-10 rounded-bl-2xl opacity-90 group-hover:opacity-100 transition-all duration-300">
        <div className="absolute bottom-2 left-2 w-3 h-3 bg-white rounded-full animate-pulse"></div>
      </div>
      
      {/* Quote icon */}
      <div className="absolute top-6 left-6 w-8 h-8 text-white/30 group-hover:text-white/50 transition-colors duration-300">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M14,17H17L19,13V7H13V13H16M6,17H9L11,13V7H5V13H8L6,17Z" />
        </svg>
      </div>
      
      <div className="relative z-0 mt-8">
        <p className="text-lg sm:text-xl mb-8 font-medium leading-relaxed pr-16 group-hover:text-white transition-colors duration-300">{`"${content}"`}</p>
        <div className="border-t border-white/20 pt-4">
          <p className="text-white/70 group-hover:text-white/90 transition-colors duration-300 text-sm font-semibold">{role}</p>
        </div>
      </div>
      
      {/* Shine effect */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
      </div>
    </div>;
};

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Inject CSS styles
  React.useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = scrollingStyles;
    document.head.appendChild(styleElement);
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return <section className="py-0 relative overflow-hidden" id="testimonials" ref={sectionRef}>
      {/* Enhanced background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-orange-50/20"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      
      <div className="section-container opacity-0 animate-on-scroll relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-2 text-black">
              What others say
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full"></div>
          </div>
          <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
            Real success stories from developers who transformed their careers with Greecode
          </p>
        </div>
        
        {/* Scrolling testimonials container */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-left space-x-6" style={{ width: 'calc(400px * 24)' }}>
            {/* First set of testimonials */}
            {testimonials.map((testimonial, index) => (
              <div key={index} className="flex-shrink-0 w-96 h-64">
                <TestimonialCard 
                  content={testimonial.content} 
                  author={testimonial.author} 
                  role={testimonial.role} 
                  gradient={testimonial.gradient} 
                  backgroundImage={testimonial.backgroundImage} 
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {testimonials.map((testimonial, index) => (
              <div key={`duplicate-${index}`} className="flex-shrink-0 w-96 h-64">
                <TestimonialCard 
                  content={testimonial.content} 
                  author={testimonial.author} 
                  role={testimonial.role} 
                  gradient={testimonial.gradient} 
                  backgroundImage={testimonial.backgroundImage} 
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>;
};

export default Testimonials;
