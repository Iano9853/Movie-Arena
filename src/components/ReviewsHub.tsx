import React, { useState, useEffect } from "react";
import { Star, Send, MessageSquare, Trash, ThumbsUp, AlertTriangle } from "lucide-react";
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  where, 
  orderBy, 
  limit, 
  deleteDoc, 
  doc,
  updateDoc,
  increment
} from "firebase/firestore";
import { db, auth } from "../lib/firebase";
import { logFirestoreError, OperationType } from "../lib/firebaseErrors";
import { safeGetStorage, safeSetStorage, safeGetStorageArray } from "../lib/safeWeb";

interface Review {
  id: string;
  movieId: string;
  movieTitle: string;
  userName: string;
  userId?: string;
  userUid?: string;
  rating: number;
  reviewText: string;
  createdAt: string;
  likes?: number;
  isFlagged?: boolean;
}

interface ReviewsHubProps {
  movieId: string;
  movieTitle: string;
  currentUserProfile?: any; // Pass custom active profile from Hub
}

export default function ReviewsHub({ movieId, movieTitle, currentUserProfile }: ReviewsHubProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState("");
  const [nickname, setNickname] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [likedReviews, setLikedReviews] = useState<string[]>([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // 1. Fetch reviews in real-time (only attach Firestore listener when signed in)
  useEffect(() => {
    if (!movieId) return;

    const loadCachedReviews = () => {
      const list = safeGetStorageArray<Review>(
        `reviews-${movieId}`,
        (r) => Boolean(r && typeof r === "object" && typeof (r as any).reviewText === "string")
      );
      if (list.length > 0) setReviews(list);
    };

    if (!auth.currentUser) {
      loadCachedReviews();
      return;
    }

    // Load from Firestore (single-field filter + client sort avoids missing composite index errors)
    const q = query(
      collection(db, "movie_reviews"),
      where("movieId", "==", String(movieId)),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: Review[] = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() } as Review);
      });
      list.sort((a, b) => {
        const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return tb - ta;
      });
      setReviews(list);
    }, (err) => {
      logFirestoreError(err, OperationType.LIST, "movie_reviews");
      loadCachedReviews();
    });

    return () => unsubscribe();
  }, [movieId]);

  // Load liked reviews from storage
  useEffect(() => {
    const cachedLikes = safeGetStorageArray<string>("liked-reviews", (id) => typeof id === "string");
    if (cachedLikes.length > 0) setLikedReviews(cachedLikes);
  }, []);

  // 2. Submit Review
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    // Determine author signature
    let authorName = "Anonymous Guest";
    let authorUid = auth.currentUser?.uid || currentUserProfile?.uid || "";

    if (currentUserProfile) {
      authorName = currentUserProfile.fullName || authorName;
    } else if (auth.currentUser) {
      authorName = auth.currentUser.displayName || auth.currentUser.email?.split("@")[0] || "Active Member";
    } else if (nickname.trim()) {
      authorName = nickname.trim();
    }

    if (!auth.currentUser) {
      setErrorMsg("Please sign in to post a verified review.");
      setIsSubmitting(false);
      return;
    }

    const newReview = {
      movieId: String(movieId),
      movieTitle: movieTitle,
      userName: authorName,
      userId: authorUid,
      rating: Number(rating),
      reviewText: reviewText.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
      isFlagged: false
    };

    try {
      // Add to Firestore
      await addDoc(collection(db, "movie_reviews"), newReview);
      
      // Reset State
      setReviewText("");
      setRating(5);
    } catch (err: any) {
      logFirestoreError(err, OperationType.CREATE, "movie_reviews");
      setErrorMsg("Could not submit review to cloud right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Upvote/Like Review
  const handleLikeReview = async (reviewId: string) => {
    if (likedReviews.includes(reviewId)) return; // already liked

    try {
      const docRef = doc(db, "movie_reviews", reviewId);
      await updateDoc(docRef, {
        likes: increment(1)
      });
      
      const newLikes = [...likedReviews, reviewId];
      setLikedReviews(newLikes);
      safeSetStorage("liked-reviews", JSON.stringify(newLikes));
    } catch (err) {
      logFirestoreError(err, OperationType.UPDATE, `movie_reviews/${reviewId}`);
      // Fallback local update
      setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, likes: (r.likes || 0) + 1 } : r));
    }
  };

  // 4. Delete own/Admin review
  const handleDeleteReview = async (reviewId: string) => {
    try {
      await deleteDoc(doc(db, "movie_reviews", reviewId));
      setConfirmDeleteId(null);
    } catch (err) {
      logFirestoreError(err, OperationType.DELETE, `movie_reviews/${reviewId}`);
      // Fallback local list update
      const filtered = reviews.filter(r => r.id !== reviewId);
      setReviews(filtered);
      safeSetStorage(`reviews-${movieId}`, JSON.stringify(filtered));
      setConfirmDeleteId(null);
    }
  };

  // Calculate Average rating
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <div className="space-y-5 bg-neutral-900/50 rounded-xl p-4 md:p-5 border border-white/5 text-left">
      {/* Review Box Title */}
      <div className="flex justify-between items-center border-b border-white/10 pb-3">
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-5 h-5 text-amber-400" />
          <h4 className="font-display font-bold text-sm text-white tracking-widest uppercase">Viewer Feedback & reviews</h4>
        </div>
        {averageRating && (
          <div className="flex items-center space-x-1.5 bg-neutral-900/40 border border-amber-500/20 px-2.5 py-1 rounded-full text-xs font-mono text-amber-300">
            <span>Average:</span>
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <strong className="font-bold">{averageRating}</strong>
            <span className="text-zinc-500">({reviews.length})</span>
          </div>
        )}
      </div>

      {/* Review Form */}
      <form onSubmit={handleSubmitReview} className="space-y-3">
        {/* Star Selection Row */}
        <div className="flex items-center justify-between bg-black/30 p-2.5 rounded-xl border border-white/5">
          <span className="text-xs font-bold text-gray-300">Your Rating:</span>
          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform active:scale-125 duration-100"
              >
                <Star 
                  className={`w-5 h-5 cursor-pointer ${
                    star <= rating 
                      ? "text-amber-400 fill-amber-400" 
                      : "text-zinc-600 hover:text-amber-500"
                  }`} 
                />
              </button>
            ))}
          </div>
        </div>

        {/* Input fields */}
        <div className="space-y-2">
          {/* Guest Nickname Input (if not logged in) */}
          {!currentUserProfile && !auth.currentUser && (
            <input
              type="text"
              placeholder="Enter your nickname (e.g. MovieBuff99) *"
              required
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 placeholder-zinc-500"
            />
          )}

          <textarea
            placeholder={`Share your review on "${movieTitle}"... What did you like? Is it recommended?`}
            required
            rows={2}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 placeholder-zinc-500 resize-none font-sans"
          />
        </div>

        {errorMsg && <p className="text-xs text-rose-400 font-mono">{errorMsg}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 bg-gradient-to-r from-amber-500 to-amber-500 hover:from-amber-500 hover:to-amber-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer flex items-center justify-center space-x-1.5"
        >
          {isSubmitting ? (
            <span>Posting Review...</span>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Post Review on Movie Arena</span>
            </>
          )}
        </button>
      </form>

      {/* Reviews list scroll panel */}
      <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
        {reviews.length === 0 ? (
          <div className="text-center py-8 bg-black/10 border border-dashed border-white/5 rounded-xl text-zinc-500 text-xs">
            <p>🍃 No reviews posted yet for this title.</p>
            <p className="text-[10px] text-zinc-600 mt-1">Be the very first viewer to write a review!</p>
          </div>
        ) : (
          reviews.map((r) => {
            const ownerUid = r.userId || r.userUid;
            const isOwnReview = Boolean(ownerUid && (
              ownerUid === currentUserProfile?.uid || 
              ownerUid === auth.currentUser?.uid
            ));

            const isLiked = likedReviews.includes(r.id);

            return (
              <div 
                key={r.id} 
                className="bg-black/30 border border-white/5 hover:border-white/10 p-3.5 rounded-xl space-y-2.5 transition-all text-xs"
              >
                {/* Author Star Header */}
                <div className="flex justify-between items-start gap-2">
                  <div className="space-y-0.5">
                    <h6 className="font-bold text-white tracking-wide">{r.userName}</h6>
                    <span className="text-[9px] font-mono text-zinc-500">
                      {new Date(r.createdAt).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  </div>

                  <div className="flex items-center space-x-0.5">
                    {[1, 2, 3, 4, 5].map((starIdx) => (
                      <Star 
                        key={starIdx} 
                        className={`w-3.5 h-3.5 ${
                          starIdx <= r.rating 
                            ? "text-amber-400 fill-amber-400" 
                            : "text-zinc-700"
                        }`} 
                      />
                    ))}
                  </div>
                </div>

                {/* Review Message Text */}
                <p className="text-zinc-300 font-sans leading-relaxed text-[11.5px] whitespace-pre-wrap break-all">
                  {r.reviewText}
                </p>

                {/* Action footer inside review */}
                <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[10px]">
                  <div className="flex items-center space-x-3.5">
                    {/* Upvote likes */}
                    <button
                      onClick={() => handleLikeReview(r.id)}
                      className={`flex items-center space-x-1.5 transition-all cursor-pointer ${
                        isLiked ? "text-amber-400 scale-105" : "text-zinc-500 hover:text-white"
                      }`}
                    >
                      <ThumbsUp className={`w-3 h-3 ${isLiked ? "fill-amber-400" : ""}`} />
                      <span>{r.likes || 0} Helpful</span>
                    </button>
                  </div>

                  {/* Delete Option if own review */}
                  {isOwnReview && (
                    confirmDeleteId === r.id ? (
                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => handleDeleteReview(r.id)}
                          className="text-red-400 hover:text-red-300 font-bold cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-zinc-400 hover:text-white cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(r.id)}
                        className="text-[#ef4444] hover:text-[#f87171] hover:underline cursor-pointer flex items-center space-x-1 transition-all"
                      >
                        <Trash className="w-3 h-3 text-[#ef4444]" />
                        <span>Delete</span>
                      </button>
                    )
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
