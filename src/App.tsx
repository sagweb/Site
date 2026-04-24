import { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, LogIn, Sparkles, TrendingUp, Users, Compass } from 'lucide-react';
import { auth, db, signInWithGoogle } from './lib/firebase';
import Navigation from './components/Navigation';
import PostCard from './components/PostCard';
import UploadModal from './components/UploadModal';

export default function App() {
  const [user, loading] = useAuthState(auth);
  const [activeTab, setActiveTab] = useState('feed');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'posts'),
      orderBy('createdAt', 'desc'),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedPosts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(fetchedPosts);
      setIsInitialLoad(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-16 h-16 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(147,51,234,0.3)]"
        >
          <div className="font-black text-black text-2xl">VS</div>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-500 selection:text-black overflow-hidden relative">
        {/* Background Glow */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600 rounded-full blur-[200px] opacity-10 pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-pink-600 rounded-full blur-[200px] opacity-10 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-center gap-16 min-h-screen relative z-10">
          <div className="flex-1 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-sm font-bold tracking-[0.2em] uppercase">
                <Sparkles className="w-4 h-4" />
                Immersive Creators
              </div>
              <h1 className="text-8xl md:text-9xl font-black tracking-tighter leading-[0.8] text-white">
                VIBE<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">SHARE</span>
              </h1>
              <p className="text-xl text-white/50 max-w-md font-medium leading-relaxed">
                Step into a world of cinematic storytelling. Share your moments with crystal clarity and AI-powered flair.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <button
                onClick={signInWithGoogle}
                className="group flex items-center gap-4 px-10 py-6 bg-white text-black font-black text-2xl rounded-3xl hover:bg-purple-500 hover:text-white transition-all duration-500 shadow-2xl shadow-white/10"
              >
                <LogIn className="w-7 h-7 group-hover:translate-x-1 transition-transform" />
                Start Vibeing
              </button>
            </motion.div>
          </div>

          <div className="flex-1 relative hidden lg:block">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative grid grid-cols-2 gap-6"
            >
              <div className="space-y-6 pt-16">
                <div className="aspect-[4/5] bg-surface rounded-[40px] border border-white/5 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
                   <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-square bg-surface rounded-[40px] border border-white/5 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
                   <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-6">
                <div className="aspect-square bg-surface rounded-[40px] border border-white/5 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
                   <img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-[4/5] bg-surface rounded-[40px] border border-white/5 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
                   <img src="https://images.unsplash.com/photo-1581067720543-98846944e830?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onUploadClick={() => setIsUploadOpen(true)}
        user={user}
      />

      <main className="flex-1 md:ml-20 min-h-screen">
        {/* Top Header Stories bar feel */}
        <header className="h-32 px-4 md:px-10 flex items-center gap-6 border-b border-white/5 overflow-x-auto no-scrollbar bg-black/20 backdrop-blur-md sticky top-0 z-40">
          <div className="flex flex-col items-center gap-2 shrink-0 group cursor-pointer" onClick={() => setIsUploadOpen(true)}>
            <div className="w-16 h-16 rounded-full p-1 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 transition-transform group-hover:scale-105">
              <div className="w-full h-full rounded-full border-2 border-black flex items-center justify-center bg-[#111]">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
            <span className="text-[10px] text-white/70 uppercase tracking-tighter font-bold">Your Story</span>
          </div>
          
          {['Marcus', 'Elena', 'David', 'Julianna', 'Sven', 'Tanya'].map((name, i) => (
            <div key={name} className="flex flex-col items-center gap-2 shrink-0 opacity-80 hover:opacity-100 transition-opacity cursor-pointer group">
              <div className="w-16 h-16 rounded-full p-[2px] border-2 border-purple-500 transition-transform group-hover:scale-105">
                <img 
                  src={`https://i.pravatar.cc/150?u=${name}`} 
                  className="w-full h-full rounded-full object-cover" 
                  alt={name}
                />
              </div>
              <span className="text-[10px] text-white/70 uppercase tracking-tighter font-bold">{name}</span>
            </div>
          ))}
        </header>

        <div className="flex gap-8 p-4 md:p-10 max-w-[1600px] mx-auto">
          {/* Feed Column */}
          <div className="flex-1 space-y-12">
            {activeTab === 'feed' && (
              <>
                {posts.length === 0 && !isInitialLoad ? (
                  <div className="flex flex-col items-center justify-center py-40 text-center space-y-8">
                    <div className="w-32 h-32 bg-white/5 rounded-[40px] flex items-center justify-center">
                      <Camera className="w-12 h-12 text-white/20" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-3xl font-black italic tracking-tighter uppercase">Silence in the Studio</h3>
                      <p className="text-white/40 font-medium text-lg">Be the pioneer. Set the vibe.</p>
                    </div>
                    <button
                      onClick={() => setIsUploadOpen(true)}
                      className="px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-purple-500 hover:text-white transition-all transform hover:scale-105 active:scale-95"
                    >
                      POST NOW
                    </button>
                  </div>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {posts.map((post) => (
                      <PostCard key={post.id} post={post} currentUser={user} />
                    ))}
                  </AnimatePresence>
                )}
              </>
            )}

            {(activeTab === 'search' || activeTab === 'discover') && (
              <div className="py-10 space-y-12">
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="DISCOVER THE UNKNOWN..."
                    className="w-full bg-white/5 border border-white/5 rounded-3xl py-8 px-10 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-2xl font-black italic tracking-tighter uppercase placeholder:text-white/10"
                  />
                  <Sparkles className="absolute right-10 top-1/2 -translate-y-1/2 w-8 h-8 text-purple-500 animate-pulse" />
                </div>
                
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  {posts.map(post => (
                    <motion.div
                       key={post.id}
                       whileHover={{ y: -10 }}
                       className="aspect-[3/4] bg-surface rounded-3xl overflow-hidden cursor-pointer border border-white/5"
                    >
                      <img src={post.contentUrl} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="" />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-12">
                <div className="flex flex-col md:flex-row items-center gap-12 p-10 bg-surface rounded-[40px] border border-white/5">
                  <div className="relative">
                    <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-40 h-40 rounded-full border-[6px] border-white/5 shadow-2xl" />
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center border-4 border-[#0a0a0a]">
                       <Sparkles className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="text-center md:text-left space-y-6">
                    <div>
                      <h2 className="text-6xl font-black tracking-tighter italic uppercase">{user.displayName}</h2>
                      <p className="text-purple-400 font-bold tracking-widest text-sm uppercase">@{user.email?.split('@')[0]} • Creator Pro</p>
                    </div>
                    <div className="flex gap-12 font-black italic text-2xl">
                      <div className="flex flex-col"><span className="text-white">{posts.filter(p => p.userId === user.uid).length}</span><span className="text-[10px] uppercase tracking-widest text-white/30 not-italic">Posts</span></div>
                      <div className="flex flex-col"><span className="text-white">1.2k</span><span className="text-[10px] uppercase tracking-widest text-white/30 not-italic">Following</span></div>
                      <div className="flex flex-col"><span className="text-white">45k</span><span className="text-[10px] uppercase tracking-widest text-white/30 not-italic">Followers</span></div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {posts.filter(p => p.userId === user.uid).map(post => (
                    <motion.div 
                       key={post.id}
                       whileHover={{ scale: 0.98 }}
                       className="aspect-square relative group cursor-pointer overflow-hidden rounded-[32px] border border-white/5"
                    >
                      {post.type === 'photo' ? (
                        <img src={post.contentUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                      ) : (
                        <video src={post.contentUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      )}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-2xl font-black italic">
                        ❤️ {post.likesCount}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar - Trending & Suggestions */}
          <aside className="w-80 shrink-0 hidden xl:flex flex-col gap-8 sticky top-32 h-fit">
            <div className="bg-[#121212] rounded-[32px] p-8 border border-white/5 space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-purple-500" />
                <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Trending Now</h4>
              </div>
              <div className="space-y-4">
                {['#CINEVIBE', '#AFTERDARK', '#NEONSOUL', '#GLITCHTECH'].map(tag => (
                   <div key={tag} className="flex items-center justify-between group cursor-pointer">
                      <span className="text-sm font-bold text-white/70 group-hover:text-purple-400 transition-colors tracking-tight">{tag}</span>
                      <span className="text-[10px] font-black text-white/20">{(Math.random() * 10).toFixed(1)}K</span>
                   </div>
                ))}
              </div>
            </div>

            <div className="bg-[#121212] rounded-[32px] p-8 border border-white/5 space-y-8">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-pink-500" />
                <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Top Creators</h4>
              </div>
              <div className="space-y-6">
                {['Rivett', 'Sarah J.', 'Mike T.'].map((name, i) => (
                  <div key={name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 rounded-full" alt="" />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold tracking-tight">{name}</span>
                        <span className="text-[10px] text-white/30 font-bold uppercase tracking-tighter">Followed by you</span>
                      </div>
                    </div>
                    <button className="text-[10px] bg-white text-black font-black px-4 py-1.5 rounded-full hover:bg-purple-500 hover:text-white transition-colors">FOLLOW</button>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/20 space-y-4">
                 <p className="text-[10px] font-black text-purple-300 uppercase tracking-widest">Premium Unlock</p>
                 <p className="text-xs text-white/70 font-medium leading-relaxed">Access 4K streaming and AI cinematic tools.</p>
                 <button className="w-full py-4 bg-purple-600 rounded-2xl text-xs font-black shadow-lg shadow-purple-900/50 hover:bg-purple-500 transition-all tracking-widest uppercase">Upgrade Now</button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <AnimatePresence>
        {isUploadOpen && (
          <UploadModal
            onClose={() => setIsUploadOpen(false)}
            user={user}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
