import { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../lib/firebase';
import { doc, updateDoc, increment, setDoc, deleteDoc } from 'firebase/firestore';
import { formatDate } from '../lib/utils';

interface PostCardProps {
  post: any;
  currentUser: any;
  key?: string | number;
}

export default function PostCard({ post, currentUser }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);

  const handleLike = async () => {
    const likeRef = doc(db, 'posts', post.id, 'likes', currentUser.uid);
    const postRef = doc(db, 'posts', post.id);

    if (isLiked) {
      setIsLiked(false);
      await deleteDoc(likeRef);
      await updateDoc(postRef, { likesCount: increment(-1) });
    } else {
      setIsLiked(true);
      setShowHeartOverlay(true);
      setTimeout(() => setShowHeartOverlay(false), 800);
      await setDoc(likeRef, { userId: currentUser.uid });
      await updateDoc(postRef, { likesCount: increment(1) });
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-full max-w-4xl mx-auto mb-12 bg-[#121212] rounded-[32px] overflow-hidden group shadow-2xl border border-white/5"
    >
      {/* Media Content */}
      <div className="relative aspect-[4/5] bg-black flex items-center justify-center overflow-hidden" onDoubleClick={handleLike}>
        <AnimatePresence>
          {showHeartOverlay && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 1 }}
              exit={{ scale: 2, opacity: 0 }}
              className="absolute z-20 pointer-events-none"
            >
              <Heart className="w-32 h-32 text-pink-500 fill-pink-500 drop-shadow-[0_0_30px_rgba(236,72,153,0.6)]" />
            </motion.div>
          )}
        </AnimatePresence>

        {post.type === 'photo' ? (
          <img
            src={post.contentUrl}
            alt={post.caption}
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        ) : (
          <video
            src={post.contentUrl}
            controls
            loop
            muted
            autoPlay
            className="w-full h-full object-cover"
          />
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 opacity-80" />

        {/* Top Info Overlay */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="p-[2px] rounded-full bg-gradient-to-tr from-purple-500 to-pink-500">
              <img
                src={post.userPhotoURL}
                alt={post.userDisplayName}
                className="w-10 h-10 rounded-full border-2 border-black"
              />
            </div>
            <div>
              <h3 className="text-base font-bold leading-none">{post.userDisplayName}</h3>
              <span className="text-[10px] text-white/60 uppercase tracking-tighter">{formatDate(post.createdAt)}</span>
            </div>
          </div>
          <button className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white/60 hover:text-white transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom Content Overlay */}
        <div className="absolute bottom-10 left-8 right-8 flex items-end justify-between gap-6 z-10">
          <div className="max-w-xl">
            <p className="text-white/90 leading-relaxed text-base font-medium drop-shadow-sm">
              <span className="font-bold mr-2 text-purple-400">@{post.userDisplayName.toLowerCase().replace(/\s/g, '')}</span>
              {post.caption}
            </p>
          </div>

          <div className="flex flex-col items-center gap-6 bg-white/5 backdrop-blur-xl p-4 rounded-3xl border border-white/10 shadow-2xl">
            <button
              onClick={handleLike}
              className="flex flex-col items-center gap-1 group/btn"
            >
              <Heart className={`w-7 h-7 transition-all duration-300 ${isLiked ? 'text-pink-500 fill-pink-500 scale-110' : 'text-white group-hover/btn:text-pink-500'}`} />
              <span className="text-[10px] font-black">{post.likesCount || 0}</span>
            </button>
            
            <button className="flex flex-col items-center gap-1 group/btn">
              <MessageCircle className="w-7 h-7 text-white group-hover/btn:text-purple-400 transition-colors" />
              <span className="text-[10px] font-black">128</span>
            </button>

            <button className="text-white hover:text-purple-400 transition-colors">
              <Share2 className="w-7 h-7" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
