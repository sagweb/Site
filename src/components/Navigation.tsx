import { Home, Search, PlusSquare, User, LogOut, Compass } from 'lucide-react';
import { logout } from '../lib/firebase';
import { motion } from 'motion/react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onUploadClick: () => void;
  user: any;
}

export default function Navigation({ activeTab, setActiveTab, onUploadClick, user }: NavigationProps) {
  const tabs = [
    { id: 'feed', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'discover', icon: Compass, label: 'Discover' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="fixed left-0 top-0 bottom-0 w-20 bg-[#0a0a0a] border-r border-white/10 hidden md:flex flex-col items-center py-8 space-y-10 z-50">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-12 h-12 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)] cursor-pointer"
          onClick={() => setActiveTab('feed')}
        >
          <div className="font-black text-black">VS</div>
        </motion.div>

        <div className="flex-1 flex flex-col items-center space-y-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`p-3 rounded-xl transition-all duration-300 relative group ${
                activeTab === tab.id ? 'text-purple-400 bg-purple-500/10' : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-7 h-7" />
              <span className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                {tab.label}
              </span>
            </button>
          ))}
          
          <button
            onClick={onUploadClick}
            className="p-3 rounded-xl text-white/40 hover:text-purple-400 hover:bg-purple-500/10 transition-all group relative"
          >
            <PlusSquare className="w-7 h-7" />
            <span className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
              Create
            </span>
          </button>
        </div>

        <div className="mt-auto space-y-6 flex flex-col items-center">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-10 h-10 rounded-full border-2 transition-all ${
              activeTab === 'profile' ? 'border-purple-500' : 'border-white/10 hover:border-white/30'
            } overflow-hidden`}
          >
            <img src={user.photoURL} alt={user.displayName} className="w-full h-full object-cover" />
          </button>
          <button
            onClick={logout}
            className="text-white/20 hover:text-white transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Bar */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-black/80 backdrop-blur-xl border-t border-white/10 flex md:hidden items-center justify-around px-4 z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`p-2 transition-colors ${
              activeTab === tab.id ? 'text-purple-500' : 'text-white/40'
            }`}
          >
            <tab.icon className="w-6 h-6" />
          </button>
        ))}
        <button
          onClick={onUploadClick}
          className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20"
        >
          <PlusSquare className="w-6 h-6 text-black" />
        </button>
      </nav>
    </>
  );
}
