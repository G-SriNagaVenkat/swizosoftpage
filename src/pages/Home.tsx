import { ArrowRight, BookOpen, Users, Award, Globe } from "lucide-react";
import { Link } from "wouter";
import AnimatedCounter from "@/components/AnimatedCounter";
import ParallaxElement from "@/components/ParallaxElement";
import SpotlightCard from "@/components/SpotlightCard";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";

const Home: React.FC = () => {
  useScrollAnimations();

  return (
    <>
      {/* Hero Section */}
      <section className="section-container" data-testid="hero-section">
        <ParallaxElement speed={0.3}>
          <div className="max-w-6xl mx-auto text-center">
            <div className="fade-in-up">
              <h1 className="text-6xl md:text-8xl font-bold gradient-text mb-8 floating">
                SwizoSoft
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
                Illuminate your learning journey with cutting-edge courses designed for the future
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/courses">
                  <button 
                    className="pill-button text-lg px-8 py-3 text-white font-semibold"
                    data-testid="cta-button"
                  >
                    Start Learning Today
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                </Link>
                <Link href="/courses">
                  <button 
                    className="pill-button text-lg px-8 py-3 text-white font-semibold bg-transparent border border-electric hover:bg-electric/20"
                    data-testid="browse-courses-button"
                  >
                    Browse Courses
                    <BookOpen className="ml-2 w-5 h-5" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </ParallaxElement>
      </section>

      {/* About Us Section */}
      <section className="section-container">
        <ParallaxElement speed={0.2}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">About EduBeam</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Empowering learners worldwide with cutting-edge education and innovative teaching methods
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <SpotlightCard className="p-6 text-center fade-in-up">
                <BookOpen className="w-12 h-12 text-electric mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Expert Curriculum</h3>
                <p className="text-gray-300">Industry-crafted courses designed by leading professionals</p>
              </SpotlightCard>
              
              <SpotlightCard className="p-6 text-center fade-in-up" style={{ animationDelay: '0.2s' }}>
                <Users className="w-12 h-12 text-electric mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Global Community</h3>
                <p className="text-gray-300">Connect with learners from around the world</p>
              </SpotlightCard>
              
              <SpotlightCard className="p-6 text-center fade-in-up" style={{ animationDelay: '0.4s' }}>
                <Award className="w-12 h-12 text-electric mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Certified Learning</h3>
                <p className="text-gray-300">Earn recognized certificates upon course completion</p>
              </SpotlightCard>
              
              <SpotlightCard className="p-6 text-center fade-in-up" style={{ animationDelay: '0.6s' }}>
                <Globe className="w-12 h-12 text-electric mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">24/7 Access</h3>
                <p className="text-gray-300">Learn anywhere, anytime at your own pace</p>
              </SpotlightCard>
            </div>

            <div className="text-center fade-in-up">
              <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
                Since our founding, EduBeam has been dedicated to making high-quality education accessible to everyone. 
                Our platform combines innovative technology with proven teaching methodologies to create an immersive 
                learning experience that adapts to your needs and helps you achieve your goals.
              </p>
              <Link href="/courses">
                <button className="pill-button text-lg px-8 py-3 text-white font-semibold">
                  Explore Our Courses
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        </ParallaxElement>
      </section>

      {/* Statistics Section */}
      <section className="py-16 relative">
        <div className="max-w-6xl mx-auto px-8">
          <div className="bg-gray-900/30 backdrop-blur-md border border-purple-500/20 rounded-2xl p-8">
            <div className="text-center mb-8 fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Impact</h2>
              <p className="text-xl text-gray-300">Making education accessible worldwide</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="fade-in-up" data-testid="stat-students">
                <div className="text-4xl font-bold text-electric mb-2">
                  <AnimatedCounter end={10000} suffix="+" />
                </div>
                <p className="text-gray-300">Students</p>
              </div>
              <div className="fade-in-up" data-testid="stat-courses">
                <div className="text-4xl font-bold text-electric mb-2">
                  <AnimatedCounter end={250} suffix="+" />
                </div>
                <p className="text-gray-300">Courses</p>
              </div>
              <div className="fade-in-up" data-testid="stat-success">
                <div className="text-4xl font-bold text-electric mb-2">
                  <AnimatedCounter end={98} suffix="%" />
                </div>
                <p className="text-gray-300">Success Rate</p>
              </div>
              <div className="fade-in-up" data-testid="stat-countries">
                <div className="text-4xl font-bold text-electric mb-2">
                  <AnimatedCounter end={50} suffix="+" />
                </div>
                <p className="text-gray-300">Countries</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
