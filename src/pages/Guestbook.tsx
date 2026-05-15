import { useState, useEffect } from "react";
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp, 
  deleteDoc, 
  doc 
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "@/src/lib/firebase";
import { MessageSquare, Send, Trash2, User, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

interface Review {
  id: string;
  nickname: string;
  content: string;
  createdAt: any;
}

export default function Guestbook() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Review[];
      setReviews(data);
    }, (error) => {
      console.error("Firestore Error:", error);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim() || !content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "reviews"), {
        nickname: nickname.trim(),
        content: content.trim(),
        createdAt: serverTimestamp()
      });
      setNickname("");
      setContent("");
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, "reviews");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("정말 이 글을 삭제하시겠습니까? 누구나 삭제할 수 있습니다.")) return;

    try {
      await deleteDoc(doc(db, "reviews", id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `reviews/${id}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-zinc-900 tracking-tight mb-4 flex items-center gap-3">
          <MessageSquare className="w-8 h-8 text-primary" />
          Guestbook
        </h1>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest font-bold">
          Free to post, free to delete. Please leave your thoughts.
        </p>
      </div>

      {/* Write Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 border border-outline-variant shadow-sm mb-12"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest ml-1">Nickname</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input 
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="익명"
                  maxLength={20}
                  className="w-full pl-12 pr-4 py-3 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest ml-1">Message</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="방명록을 남겨주세요!"
              maxLength={500}
              rows={4}
              className="w-full px-4 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
              required
            />
          </div>

          <div className="flex justify-end">
            <button 
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-xl text-sm font-bold shadow-md hover:bg-primary-container transition-all active:scale-95 disabled:opacity-50 disabled:scale-100",
                isSubmitting && "animate-pulse"
              )}
            >
              <Send className="w-4 h-4" />
              {isSubmitting ? "Posting..." : "Post Message"}
            </button>
          </div>
        </form>
      </motion.div>

      {/* Reviews List */}
      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {reviews.map((review) => (
            <motion.div 
              key={review.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm relative hover:border-primary/20 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900">{review.nickname}</h3>
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-mono mt-0.5">
                      <Clock className="w-3 h-3" />
                      {review.createdAt?.toDate().toLocaleString() || "Just now"}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleDelete(review.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed whitespace-pre-wrap">
                {review.content}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>

        {reviews.length === 0 && (
          <div className="text-center py-12 bg-zinc-50 rounded-3xl border border-dashed border-zinc-200">
            <p className="text-zinc-400 text-sm font-mono tracking-tight uppercase">No messages yet. Be the first!</p>
          </div>
        )}
      </div>
    </div>
  );
}
