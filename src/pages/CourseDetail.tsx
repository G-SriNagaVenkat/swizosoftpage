import { useRoute } from "wouter";
import { ArrowLeft, Clock, Users, Star } from "lucide-react";
import { Link } from "wouter";
import { courses } from "@/data/courses";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";

const CourseDetail: React.FC = () => {
  const [, params] = useRoute("/course/:id");
  const courseId = params?.id ? parseInt(params.id) : null;
  const course = courses.find(c => c.id === courseId);
  
  useScrollAnimations();

  if (!course) {
    return (
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Course Not Found</h1>
          <p className="text-gray-300 mb-8">The course you're looking for doesn't exist.</p>
          <Link href="/courses">
            <button className="pill-button text-white font-medium">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Courses
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="section-container" data-testid="course-detail">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 fade-in-up">
          <Link href="/courses">
            <button 
              className="flex items-center text-gray-300 hover:text-white transition-colors mb-6"
              data-testid="back-to-courses"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Courses
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="fade-in-up">
            <img 
              src={course.image}
              alt={course.title}
              className="w-full h-64 lg:h-96 object-cover rounded-lg mb-6"
            />
          </div>

          <div className="fade-in-up">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-sm px-3 py-1 bg-electric rounded-full text-white">
                {course.level}
              </span>
              <div className="flex items-center text-gray-300">
                <Clock className="w-4 h-4 mr-1" />
                <span className="text-sm">{course.duration}</span>
              </div>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              {course.title}
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {course.description}
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-electric mb-1">4.8</div>
                <div className="flex justify-center mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="text-sm text-gray-400">Rating</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-electric mb-1">1,234</div>
                <Users className="w-5 h-5 mx-auto mb-1 text-gray-400" />
                <div className="text-sm text-gray-400">Students</div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-electric mb-1">12</div>
                <Clock className="w-5 h-5 mx-auto mb-1 text-gray-400" />
                <div className="text-sm text-gray-400">Lessons</div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="text-xl font-semibold text-white">What you'll learn:</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start">
                  <span className="text-electric mr-2">•</span>
                  Master advanced concepts and best practices
                </li>
                <li className="flex items-start">
                  <span className="text-electric mr-2">•</span>
                  Build real-world projects from scratch
                </li>
                <li className="flex items-start">
                  <span className="text-electric mr-2">•</span>
                  Get hands-on experience with modern tools
                </li>
                <li className="flex items-start">
                  <span className="text-electric mr-2">•</span>
                  Receive expert guidance and support
                </li>
              </ul>
            </div>

            <button 
              className="w-full py-4 bg-gradient-to-r from-electric to-purple-500 text-white rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity"
              data-testid="enroll-now-detail"
            >
              Enroll Now - $99
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseDetail;
