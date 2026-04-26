import React, { useState } from 'react';
import { Clock, Flame, Award, Bell, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MyCourses() {
  const navigate = useNavigate();
  const [activeInterest, setActiveInterest] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const interests = ['All', 'Full Stack', 'Frontend', 'Backend', 'AI/ML', 'Data Science', 'Cloud', 'Cyber Security', 'DSA', 'UI/UX', 'Soft Skills'];

  const recommendedCoursesData = [
    { id: 101, title: "MERN Stack Development", category: "Full Stack", level: "Intermediate", duration: "12 Weeks", description: "Learn to build modern web apps with MongoDB, Express, React, and Node.js." },
    { id: 102, title: "Java Full Stack Development", category: "Full Stack", level: "Beginner", duration: "16 Weeks", description: "Comprehensive Java backend with Spring Boot and React frontend." },
    { id: 103, title: "Full Stack Development with AI", category: "Full Stack", level: "Advanced", duration: "14 Weeks", description: "Integrate AI/ML models into full stack web applications." },
    
    { id: 104, title: "React.js Complete Course", category: "Frontend", level: "Beginner", duration: "8 Weeks", description: "Master React.js from basics to advanced concepts." },
    { id: 105, title: "JavaScript Mastery", category: "Frontend", level: "Intermediate", duration: "10 Weeks", description: "Deep dive into ES6+, async JS, and modern patterns." },
    { id: 106, title: "Tailwind CSS for Beginners", category: "Frontend", level: "Beginner", duration: "4 Weeks", description: "Build responsive UIs quickly with utility-first CSS." },
    
    { id: 107, title: "Node.js and Express.js", category: "Backend", level: "Intermediate", duration: "8 Weeks", description: "Build scalable REST APIs and backend services." },
    { id: 108, title: "FastAPI with Python", category: "Backend", level: "Intermediate", duration: "6 Weeks", description: "High-performance Python web framework for APIs." },
    { id: 109, title: "MongoDB for Developers", category: "Backend", level: "Beginner", duration: "5 Weeks", description: "NoSQL database design and querying fundamentals." },
    
    { id: 110, title: "Machine Learning Basics", category: "AI/ML", level: "Beginner", duration: "10 Weeks", description: "Introduction to supervised and unsupervised learning." },
    { id: 111, title: "AI Interview Preparation", category: "AI/ML", level: "Intermediate", duration: "4 Weeks", description: "Ace your AI/ML engineer interviews with practice." },
    { id: 112, title: "NLP for Beginners", category: "AI/ML", level: "Intermediate", duration: "8 Weeks", description: "Text processing, sentiment analysis, and language models." },
    
    { id: 113, title: "Python for Data Analysis", category: "Data Science", level: "Beginner", duration: "6 Weeks", description: "Pandas, NumPy, and data wrangling with Python." },
    { id: 114, title: "SQL for Data Analysts", category: "Data Science", level: "Beginner", duration: "4 Weeks", description: "Complex queries, window functions, and optimization." },
    { id: 115, title: "Data Visualization with Power BI", category: "Data Science", level: "Beginner", duration: "6 Weeks", description: "Create interactive dashboards and BI reports." },
    
    { id: 116, title: "AWS Cloud Fundamentals", category: "Cloud", level: "Beginner", duration: "8 Weeks", description: "Core AWS services, EC2, S3, and architecture." },
    { id: 117, title: "Cloud Computing Basics", category: "Cloud", level: "Beginner", duration: "4 Weeks", description: "Introduction to cloud concepts and platforms." },
    { id: 118, title: "DevOps on Cloud", category: "Cloud", level: "Intermediate", duration: "10 Weeks", description: "CI/CD pipelines, Docker, and infrastructure as code." },
    
    { id: 119, title: "Cyber Security Fundamentals", category: "Cyber Security", level: "Beginner", duration: "8 Weeks", description: "Network security, cryptography, and threat mitigation." },
    { id: 120, title: "Zero Trust Cloud Security", category: "Cyber Security", level: "Intermediate", duration: "6 Weeks", description: "Implementing zero trust in cloud environments." },
    { id: 121, title: "Web Security Basics", category: "Cyber Security", level: "Beginner", duration: "5 Weeks", description: "OWASP top 10, XSS, CSRF, and secure coding." },
    
    { id: 122, title: "DSA with Java", category: "DSA", level: "Intermediate", duration: "12 Weeks", description: "Data structures and algorithms implementation." },
    { id: 123, title: "Array Problems Practice", category: "DSA", level: "Beginner", duration: "4 Weeks", description: "Master array manipulation and two-pointer techniques." },
    { id: 124, title: "Coding Interview Patterns", category: "DSA", level: "Advanced", duration: "8 Weeks", description: "Sliding window, fast/slow pointers, and more." },
    
    { id: 125, title: "UI/UX Portfolio Mastery", category: "UI/UX", level: "Intermediate", duration: "6 Weeks", description: "Build a standout design portfolio for top jobs." },
    { id: 126, title: "Figma for Beginners", category: "UI/UX", level: "Beginner", duration: "4 Weeks", description: "Learn UI design and prototyping in Figma." },
    { id: 127, title: "Design Systems Basics", category: "UI/UX", level: "Intermediate", duration: "5 Weeks", description: "Create scalable and consistent design systems." },
    
    { id: 128, title: "Communication Skills", category: "Soft Skills", level: "Beginner", duration: "4 Weeks", description: "Improve verbal and written professional communication." },
    { id: 129, title: "HR Interview Preparation", category: "Soft Skills", level: "Beginner", duration: "3 Weeks", description: "Common behavioral questions and STAR method." },
    { id: 130, title: "Group Discussion Practice", category: "Soft Skills", level: "Beginner", duration: "3 Weeks", description: "Techniques to excel in competitive group discussions." }
  ];

  const filteredRecommendedCourses = recommendedCoursesData.filter(course => {
    const matchesInterest = activeInterest === 'All' || course.category === activeInterest;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesInterest && matchesSearch;
  });

  return (
    <div className="font-sans pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full animate-in fade-in zoom-in-95 duration-500">
      
      {/* TOP STATUS BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-6 mb-8 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-border">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 dark:bg-orange-900/20 text-orange-600 rounded-xl font-bold text-sm sm:text-base">
            <Flame className="w-5 h-5 text-orange-500" /> 107 Days Streak
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-xl font-bold text-sm sm:text-base">
            <Award className="w-5 h-5 text-green-500" /> Complete Profile 100%
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-text hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
            PM
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-4">My Courses</h1>
        
        {/* NO ENROLLED COURSES MESSAGE */}
        <div className="mb-8">
          <p className="text-gray-500 text-sm font-medium bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-dashed border-border inline-block">
            You have not started any courses yet. Explore recommended courses below.
          </p>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="mb-2">
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search courses by title or category"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-4 rounded-2xl border border-border bg-white dark:bg-gray-800 text-text outline-none focus:ring-2 focus:ring-purple-500/50 shadow-sm transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {interests.map(interest => (
              <button
                key={interest}
                onClick={() => setActiveInterest(interest)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  activeInterest === interest 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-transparent shadow-md' 
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-border hover:border-purple-400 hover:text-purple-600 shadow-sm'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RECOMMENDED COURSES */}
      {filteredRecommendedCourses.length > 0 ? (
        <div>
          <h2 className="text-2xl font-bold text-text mb-6">Recommended Courses For You</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecommendedCourses.map(course => (
              <div key={course.id} className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-border flex flex-col h-full relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-blue-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-purple-100 dark:border-purple-800">{course.category}</span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md">{course.level}</span>
                </div>
                <h3 className="font-bold text-lg text-text mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">{course.title}</h3>
                <p className="text-sm text-gray-500 mb-6 flex-1 line-clamp-3">{course.description}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-500" /> {course.duration}
                  </span>
                  <button 
                    onClick={() => alert('Course opened successfully')}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all text-sm whitespace-nowrap transform group-hover:-translate-y-0.5"
                  >
                    Start Learning
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="py-16 text-center">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-text mb-2">No courses found</h3>
          <p className="text-gray-500">Try adjusting your filters or search query to find what you're looking for.</p>
          <button 
            onClick={() => {
              setSearchQuery('');
              setActiveInterest('All');
            }}
            className="mt-6 px-6 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-text font-bold rounded-xl transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

    </div>
  );
}
