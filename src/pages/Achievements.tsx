import MagicBento from "@/components/MagicBento";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";

const Achievements: React.FC = () => {
  useScrollAnimations();

  return (
    <section className="section-container" data-testid="achievements-page">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-5xl font-bold text-white mb-4">Your Achievements</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Track your learning journey and celebrate your milestones
          </p>
        </div>

        {/* Achievement Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 fade-in-up">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">6</div>
            <div className="text-gray-300">Achievement Categories</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">850</div>
            <div className="text-gray-300">Total Points</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">12</div>
            <div className="text-gray-300">Skills Mastered</div>
          </div>
        </div>

        {/* MagicBento Achievements Grid */}
        <div className="flex justify-center mb-12 fade-in-up">
          <MagicBento 
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="132, 0, 255"
          />
        </div>

        {/* Progress Section */}
        <div className="mt-12 bg-gray-900/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8 fade-in-up">
          <h2 className="text-2xl font-bold mb-6 text-center text-white">Learning Progress</h2>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2 text-gray-300">
                <span>JavaScript Mastery</span>
                <span>85%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-400 to-pink-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2 text-gray-300">
                <span>React Development</span>
                <span>70%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full" style={{ width: '70%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2 text-gray-300">
                <span>Backend Development</span>
                <span>60%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2 text-gray-300">
                <span>Database Management</span>
                <span>55%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full" style={{ width: '55%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
