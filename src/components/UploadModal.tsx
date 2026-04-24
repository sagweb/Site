import React, { useState, useRef } from 'react';
import { X, Upload, Send, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { generateCaption } from '../lib/gemini';

interface UploadModalProps {
  onClose: () => void;
  user: any;
}

export default function UploadModal({ onClose, user }: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      const url = URL.createObjectURL(selected);
      setPreview(url);
    }
  };

  const handleGenerateAI = async () => {
    if (!preview) return;
    setIsGenerating(true);
    const type = file?.type.includes('video') ? 'video' : 'photo';
    const aiCaption = await generateCaption(preview, type as any);
    setCaption(aiCaption || '');
    setIsGenerating(false);
  };

  const handleUpload = async () => {
    if (!preview || !file) return;
    setIsUploading(true);

    try {
      // In a real app, we'd upload to Firebase Storage
      // For this demo, we'll use the local preview URL or a placeholder
      // since we don't have a backend to process permanent uploads
      
      const type = file.type.includes('video') ? 'video' : 'photo';
      
      await addDoc(collection(db, 'posts'), {
        userId: user.uid,
        userDisplayName: user.displayName,
        userPhotoURL: user.photoURL,
        type,
        contentUrl: preview, // Using blob URL temporarily 
        caption,
        createdAt: serverTimestamp(),
        likesCount: 0
      });
      
      onClose();
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-xl bg-[#121212] rounded-3xl border border-white/10 overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <h2 className="text-xl font-bold tracking-tight">Create New Post</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {!preview ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-orange-500/50 hover:bg-orange-500/5 transition-all group"
            >
              <div className="p-6 bg-white/5 rounded-full group-hover:bg-orange-500/10 transition-colors">
                <Upload className="w-10 h-10 text-gray-400 group-hover:text-orange-500" />
              </div>
              <div className="text-center">
                <p className="font-bold text-lg">Click to upload photo or video</p>
                <p className="text-sm text-gray-500">MP4, JPG, PNG or WEBP</p>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*,video/*"
                onChange={handleFileChange}
              />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-black ring-1 ring-white/10">
                {file?.type.includes('video') ? (
                  <video src={preview} className="w-full h-full object-cover" controls />
                ) : (
                  <img src={preview} className="w-full h-full object-cover" />
                )}
                <button
                  onClick={() => { setFile(null); setPreview(null); }}
                  className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <textarea
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Write a caption..."
                    className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 resize-none transition-all"
                  />
                  <button
                    onClick={handleGenerateAI}
                    disabled={isGenerating}
                    className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-orange-500 text-black text-xs font-bold rounded-full hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                    AI Caption
                  </button>
                </div>

                <button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className="w-full flex items-center justify-center gap-3 py-5 bg-white text-black font-black text-lg rounded-2xl hover:bg-purple-500 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl shadow-white/5 active:scale-95"
                >
                  {isUploading ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-6 h-6" />
                      SHARE THE VIBE
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
