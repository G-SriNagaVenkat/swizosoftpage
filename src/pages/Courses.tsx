import { Link } from "wouter";
import SpotlightCard from "@/components/SpotlightCard";
import { courses } from "@/data/courses";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";

const Courses: React.FC = () => {
  useScrollAnimations();

  return (
    <section className="section-container" data-testid="courses-page">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-5xl font-bold text-white mb-4">Featured Courses</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore our most popular courses designed by industry experts
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <Link key={course.id} href={`/course/${course.id}`}>
              <SpotlightCard 
                className="p-6 fade-in-up h-full"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm px-3 py-1 bg-electric rounded-full text-white">
                    {course.level}
                  </span>
                  <span className="text-sm text-gray-400">{course.duration}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{course.title}</h3>
                <p className="text-gray-300 mb-4">{course.description}</p>
                <button 
                  className="w-full py-2 bg-gradient-to-r from-electric to-purple-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                  data-testid={`enroll-course-${course.id}`}
                >
                  Enroll Now
                </button>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
