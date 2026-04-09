import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Users, HelpCircle, TrendingUp, Clock, ThumbsUp, Reply, Search, Plus, Filter, User, Award, BookOpen, FlaskConical, Send, X } from 'lucide-react';
import { auth, db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, doc, getDoc, updateDoc, arrayUnion } from 'firebase/firestore';

interface User {
  id: string;
  name: string;
  avatar: string;
  level: string;
  points: number;
  badges: string[];
}

interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: Date;
  likes: number;
  replies: Comment[];
  isLiked?: boolean;
}

interface Discussion {
  id: string;
  title: string;
  content: string;
  category: 'general' | 'doubts' | 'elements' | 'experiments' | 'homework';
  author: User;
  timestamp: Date;
  views: number;
  likes: number;
  comments: Comment[];
  tags: string[];
  isSolved?: boolean;
  isPinned?: boolean;
}

interface Doubt {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
  author: User;
  timestamp: Date;
  answers: Comment[];
  upvotes: number;
  isSolved: boolean;
  bestAnswer?: string;
}

const Community: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'discussions' | 'doubts' | 'comments'>('discussions');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [selectedDiscussion, setSelectedDiscussion] = useState<Discussion | null>(null);
  const [selectedDoubt, setSelectedDoubt] = useState<Doubt | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<'general' | 'doubts' | 'elements' | 'experiments' | 'homework'>('general');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [commentInputs, setCommentInputs] = useState<{[key: string]: string}>({});
  const [isSubmittingComment, setIsSubmittingComment] = useState<{[key: string]: boolean}>({});

  // Real-time posts from Firebase
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [doubts, setDoubts] = useState<Doubt[]>([]);

  // Get current user
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
    });
    return unsubscribe;
  }, []);

  // Real-time listener for discussions
  useEffect(() => {
    const discussionsQuery = query(
      collection(db, 'discussions'),
      orderBy('timestamp', 'desc')
    );
    
    const unsubscribe = onSnapshot(discussionsQuery, (snapshot) => {
      const discussionsData = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title,
          content: data.content,
          category: data.category,
          author: data.author,
          timestamp: data.timestamp || new Date(),
          views: data.views || 0,
          likes: data.likes || 0,
          comments: data.comments || [],
          tags: data.tags || [],
          isPinned: data.isPinned || false
        } as Discussion;
      });
      setDiscussions(discussionsData);
    });

    return unsubscribe;
  }, []);

  // Real-time listener for doubts
  useEffect(() => {
    const doubtsQuery = query(
      collection(db, 'doubts'),
      orderBy('timestamp', 'desc')
    );
    
    const unsubscribe = onSnapshot(doubtsQuery, (snapshot) => {
      const doubtsData = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title,
          description: data.description,
          subject: data.subject,
          difficulty: data.difficulty,
          author: data.author,
          timestamp: data.timestamp || new Date(),
          answers: data.answers || [],
          upvotes: data.upvotes || 0,
          isSolved: data.isSolved || false,
          bestAnswer: data.bestAnswer
        } as Doubt;
      });
      setDoubts(doubtsData);
    });

    return unsubscribe;
  }, []);

  const categories = [
    { id: 'all', name: 'All Topics', icon: MessageCircle, color: 'blue' },
    { id: 'general', name: 'General', icon: MessageCircle, color: 'gray' },
    { id: 'doubts', name: 'Doubts', icon: HelpCircle, color: 'red' },
    { id: 'elements', name: 'Elements', icon: FlaskConical, color: 'green' },
    { id: 'experiments', name: 'Experiments', icon: BookOpen, color: 'purple' },
    { id: 'homework', name: 'Homework', icon: Award, color: 'yellow' }
  ];

  const filteredDiscussions = discussions.filter(discussion => {
    const matchesSearch = discussion.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         discussion.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         discussion.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || discussion.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredDoubts = doubts.filter(doubt => {
    const matchesSearch = doubt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doubt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doubt.subject.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleLikeDiscussion = async (discussionId: string) => {
    if (!currentUser) {
      alert('Please sign in to like posts');
      return;
    }

    try {
      const discussionRef = doc(db, 'discussions', discussionId);
      const discussionDoc = await getDoc(discussionRef);
      const discussionData = discussionDoc.data();
      
      if (discussionData && discussionData.likes) {
        if (Array.isArray(discussionData.likes)) {
          // Likes is already an array, use arrayUnion
          await updateDoc(discussionRef, {
            likes: arrayUnion(currentUser.uid)
          });
        } else {
          // Likes is a number, convert to array
          await updateDoc(discussionRef, {
            likes: [currentUser.uid]
          });
        }
      } else {
        // Likes field doesn't exist, create it as array
        await updateDoc(discussionRef, {
          likes: [currentUser.uid]
        });
      }
    } catch (error) {
      console.error('Error liking discussion:', error);
    }
  };

  const handleLikeDoubt = async (doubtId: string) => {
    if (!currentUser) {
      alert('Please sign in to like posts');
      return;
    }

    try {
      const doubtRef = doc(db, 'doubts', doubtId);
      const doubtDoc = await getDoc(doubtRef);
      const doubtData = doubtDoc.data();
      
      if (doubtData && doubtData.upvotes) {
        if (Array.isArray(doubtData.upvotes)) {
          // Upvotes is already an array, use arrayUnion
          await updateDoc(doubtRef, {
            upvotes: arrayUnion(currentUser.uid)
          });
        } else {
          // Upvotes is a number, convert to array
          await updateDoc(doubtRef, {
            upvotes: [currentUser.uid]
          });
        }
      } else {
        // Upvotes field doesn't exist, create it as array
        await updateDoc(doubtRef, {
          upvotes: [currentUser.uid]
        });
      }
    } catch (error) {
      console.error('Error liking doubt:', error);
    }
  };

  const handleLikeComment = async (discussionId: string, commentId: string) => {
    if (!currentUser) {
      alert('Please sign in to like comments');
      return;
    }

    try {
      const discussionRef = doc(db, 'discussions', discussionId);
      await updateDoc(discussionRef, {
        [`comments.${commentId}.likes`]: arrayUnion(currentUser.uid)
      });
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const handleAddComment = async (postId: string, postType: 'discussion' | 'doubt') => {
    if (!currentUser) {
      alert('Please sign in to comment');
      return;
    }

    const commentText = commentInputs[postId];
    if (!commentText?.trim()) {
      alert('Please enter a comment');
      return;
    }

    setIsSubmittingComment(prev => ({ ...prev, [postId]: true }));

    try {
      console.log('Adding comment:', { postId, postType, commentText, currentUser: currentUser.uid });
      
      const commentData = {
        id: `comment-${Date.now()}-${Math.random()}`,
        userId: currentUser.uid,
        userName: currentUser.displayName || currentUser.email?.split('@')[0] || 'Anonymous',
        userAvatar: currentUser.displayName?.substring(0, 2).toUpperCase() || 'AN',
        content: commentText.trim(),
        timestamp: new Date(),
        likes: [],
        replies: []
      };

      const collectionName = postType === 'discussion' ? 'discussions' : 'doubts';
      const postRef = doc(db, collectionName, postId);
      
      console.log('Post reference:', postRef.path);
      console.log('Comment data:', commentData);
      
      // First get the current document to see if the field exists
      const postDoc = await getDoc(postRef);
      console.log('Post doc exists:', postDoc.exists());
      
      if (!postDoc.exists()) {
        console.error('Post document does not exist:', postId);
        alert('This post no longer exists.');
        return;
      }
      
      const postData = postDoc.data();
      console.log('Post data:', postData);
      
      const fieldName = postType === 'discussion' ? 'comments' : 'answers';
      console.log('Field name:', fieldName);
      console.log('Field exists:', !!postData[fieldName]);
      console.log('Field type:', typeof postData[fieldName]);
      console.log('Field value:', postData[fieldName]);
      
      try {
        if (postData && postData[fieldName]) {
          // Field exists, use arrayUnion
          console.log('Using arrayUnion to add comment');
          await updateDoc(postRef, {
            [fieldName]: arrayUnion(commentData)
          });
        } else {
          // Field doesn't exist, create it
          console.log('Creating new comments field');
          await updateDoc(postRef, {
            [fieldName]: [commentData]
          });
        }
      } catch (updateError) {
        console.error('Update failed, trying alternative approach:', updateError);
        // Alternative approach: get current data, merge, and set
        const currentData = postData[fieldName] || [];
        const updatedData = Array.isArray(currentData) ? [...currentData, commentData] : [commentData];
        
        await updateDoc(postRef, {
          [fieldName]: updatedData
        });
        console.log('Alternative approach successful');
      }

      console.log('Comment added successfully');
      // Clear comment input
      setCommentInputs(prev => ({ ...prev, [postId]: '' }));
      
    } catch (error) {
      console.error('Detailed error adding comment:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
      alert(`Failed to add comment: ${error.message}`);
    } finally {
      setIsSubmittingComment(prev => ({ ...prev, [postId]: false }));
    }
  };

  const handleUpvoteDoubt = (doubtId: string) => {
    setDoubts(prev => prev.map(d => 
      d.id === doubtId ? { ...d, upvotes: d.upvotes + 1 } : d
    ));
  };

  const handleSubmitNewPost = async () => {
    if (!currentUser) {
      alert('Please sign in to create a post');
      return;
    }

    if (!newPostTitle.trim() || !newPostContent.trim()) {
      alert('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    try {
      // Create user data for the post
      const authorData = {
        id: currentUser.uid,
        name: currentUser.displayName || currentUser.email?.split('@')[0] || 'Anonymous',
        avatar: currentUser.displayName?.substring(0, 2).toUpperCase() || 'AN',
        level: 'Beginner',
        points: 0,
        badges: ['Newcomer']
      };

      if (activeTab === 'discussions') {
        // Create new discussion
        const discussionData = {
          title: newPostTitle,
          content: newPostContent,
          category: newPostCategory,
          author: authorData,
          timestamp: new Date(),
          views: 0,
          likes: 0,
          comments: [],
          tags: newPostContent.toLowerCase().split(' ').filter((word, index, self) => 
            word.length > 3 && self.indexOf(word) === index
          ).slice(0, 5),
          isPinned: false
        };

        await addDoc(collection(db, 'discussions'), discussionData);
      } else if (activeTab === 'doubts') {
        // Create new doubt
        const doubtData = {
          title: newPostTitle,
          description: newPostContent,
          subject: newPostCategory === 'general' ? 'General Chemistry' : 
                   newPostCategory === 'elements' ? 'Inorganic Chemistry' :
                   newPostCategory === 'experiments' ? 'Organic Chemistry' :
                   newPostCategory === 'homework' ? 'Physical Chemistry' : 'General Chemistry',
          difficulty: 'medium' as const,
          author: authorData,
          timestamp: new Date(),
          answers: [],
          upvotes: 0,
          isSolved: false
        };

        await addDoc(collection(db, 'doubts'), doubtData);
      }

      // Reset form and close modal
      setNewPostTitle('');
      setNewPostContent('');
      setNewPostCategory('general');
      setShowNewPostModal(false);
      
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const DiscussionCard: React.FC<{ discussion: Discussion }> = ({ discussion }) => {
  const likesCount = Array.isArray(discussion.likes) ? discussion.likes.length : discussion.likes;
  const isLiked = currentUser && Array.isArray(discussion.likes) ? discussion.likes.includes(currentUser.uid) : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {discussion.isPinned && <div className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Pinned</div>}
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {discussion.category.toUpperCase()}
            </span>
          </div>
          <h3 
            className="text-lg font-semibold text-gray-900 dark:text-white mb-2 cursor-pointer hover:text-blue-600"
            onClick={() => setSelectedDiscussion(discussion)}
          >
            {discussion.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
            {discussion.content}
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {discussion.tags.map(tag => (
              <span key={tag} className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {discussion.author.avatar}
            </div>
            <span>{discussion.author.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{formatTime(discussion.timestamp)}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4" />
            <span>{Array.isArray(discussion.comments) ? discussion.comments.length : 0}</span>
          </div>
          <button
            onClick={() => handleLikeDiscussion(discussion.id)}
            className={`flex items-center gap-1 transition-colors ${
              isLiked ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'
            }`}
          >
            <ThumbsUp className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            <span>{likesCount}</span>
          </button>
        </div>
      </div>

      {/* Comments Section */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <div className="space-y-3 mb-4">
          {(Array.isArray(discussion.comments) ? discussion.comments : []).slice(0, 3).map(comment => (
            <div key={comment.id} className="flex gap-3 text-sm">
              <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {comment.userAvatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-gray-900 dark:text-white">{comment.userName}</span>
                  <span className="text-xs text-gray-500">{formatTime(comment.timestamp)}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">{comment.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Add Comment */}
        <div className="flex gap-2">
          <input
            type="text"
            value={commentInputs[discussion.id] || ''}
            onChange={(e) => setCommentInputs(prev => ({ ...prev, [discussion.id]: e.target.value }))}
            placeholder="Add a comment..."
            className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => e.key === 'Enter' && handleAddComment(discussion.id, 'discussion')}
          />
          <button
            onClick={() => handleAddComment(discussion.id, 'discussion')}
            disabled={!currentUser || isSubmittingComment[discussion.id]}
            className="px-3 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1"
          >
            {isSubmittingComment[discussion.id] ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

  const DoubtCard: React.FC<{ doubt: Doubt }> = ({ doubt }) => {
  const upvotesCount = Array.isArray(doubt.upvotes) ? doubt.upvotes.length : doubt.upvotes;
  const isUpvoted = currentUser && Array.isArray(doubt.upvotes) ? doubt.upvotes.includes(currentUser.uid) : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs px-2 py-1 rounded-full ${
              doubt.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
              doubt.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {doubt.difficulty.toUpperCase()}
            </span>
            {doubt.isSolved && <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Solved</div>}
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {doubt.subject}
            </span>
          </div>
          <h3 
            className="text-lg font-semibold text-gray-900 dark:text-white mb-2 cursor-pointer hover:text-blue-600"
            onClick={() => setSelectedDoubt(doubt)}
          >
            {doubt.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
            {doubt.description}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {doubt.author.avatar}
            </div>
            <span>{doubt.author.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{formatTime(doubt.timestamp)}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleLikeDoubt(doubt.id)}
            className={`flex items-center gap-1 transition-colors ${
              isUpvoted ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'
            }`}
          >
            <TrendingUp className={`w-4 h-4 ${isUpvoted ? 'fill-current' : ''}`} />
            <span>{upvotesCount}</span>
          </button>
          <div className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4" />
            <span>{Array.isArray(doubt.answers) ? doubt.answers.length : 0}</span>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <div className="space-y-3 mb-4">
          {(Array.isArray(doubt.answers) ? doubt.answers : []).slice(0, 3).map(answer => (
            <div key={answer.id} className="flex gap-3 text-sm">
              <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {answer.userAvatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-gray-900 dark:text-white">{answer.userName}</span>
                  <span className="text-xs text-gray-500">{formatTime(answer.timestamp)}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">{answer.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Add Comment */}
        <div className="flex gap-2">
          <input
            type="text"
            value={commentInputs[doubt.id] || ''}
            onChange={(e) => setCommentInputs(prev => ({ ...prev, [doubt.id]: e.target.value }))}
            placeholder="Add an answer..."
            className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            onKeyPress={(e) => e.key === 'Enter' && handleAddComment(doubt.id, 'doubt')}
          />
          <button
            onClick={() => handleAddComment(doubt.id, 'doubt')}
            disabled={!currentUser || isSubmittingComment[doubt.id]}
            className="px-3 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1"
          >
            {isSubmittingComment[doubt.id] ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

  const formatTime = (date: any) => {
    const now = new Date();
    let dateObj: Date;
    
    // Handle Firestore timestamp objects
    if (date && typeof date === 'object' && date.toDate) {
      dateObj = date.toDate();
    } else if (date instanceof Date) {
      dateObj = date;
    } else if (typeof date === 'string' || typeof date === 'number') {
      dateObj = new Date(date);
    } else {
      return 'Just now';
    }
    
    const diff = now.getTime() - dateObj.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Chemistry Community
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Connect, learn, and share knowledge with fellow chemistry enthusiasts
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
            <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white">1,234</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Active Members</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
            <MessageCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white">456</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Discussions</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
            <HelpCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white">89</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Doubts Solved</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center">
            <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900 dark:text-white">12.5k</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Points Earned</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md mb-6">
          <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('discussions')}
              className={`flex-1 px-4 py-3 text-center font-medium transition-colors ${
                activeTab === 'discussions'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <MessageCircle className="w-5 h-5 inline mr-2" />
              Discussions
            </button>
            <button
              onClick={() => setActiveTab('doubts')}
              className={`flex-1 px-4 py-3 text-center font-medium transition-colors ${
                activeTab === 'doubts'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <HelpCircle className="w-5 h-5 inline mr-2" />
              Doubt Solving
            </button>
            <button
              onClick={() => setActiveTab('comments')}
              className={`flex-1 px-4 py-3 text-center font-medium transition-colors ${
                activeTab === 'comments'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Users className="w-5 h-5 inline mr-2" />
              Comments
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search discussions, doubts, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              <button
                onClick={() => setShowNewPostModal(true)}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                New Post
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'discussions' && (
            <motion.div
              key="discussions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {filteredDiscussions.map(discussion => (
                <DiscussionCard key={discussion.id} discussion={discussion} />
              ))}
            </motion.div>
          )}

          {activeTab === 'doubts' && (
            <motion.div
              key="doubts"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {filteredDoubts.map(doubt => (
                <DoubtCard key={doubt.id} doubt={doubt} />
              ))}
            </motion.div>
          )}

          {activeTab === 'comments' && (
            <motion.div
              key="comments"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Recent Comments & Activity
              </h3>
              <div className="space-y-4">
                {discussions.flatMap(d => d.comments).slice(0, 10).map(comment => (
                  <div key={comment.id} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {comment.userAvatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900 dark:text-white">{comment.userName}</span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{formatTime(comment.timestamp)}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">{comment.content}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <button className="text-gray-500 hover:text-blue-600 text-sm flex items-center gap-1">
                            <ThumbsUp className="w-4 h-4" />
                            {comment.likes}
                          </button>
                          <button className="text-gray-500 hover:text-blue-600 text-sm flex items-center gap-1">
                            <Reply className="w-4 h-4" />
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Discussion Detail Modal */}
      <AnimatePresence>
        {selectedDiscussion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedDiscussion(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedDiscussion.title}
                  </h2>
                  <button
                    onClick={() => setSelectedDiscussion(null)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    ×
                  </button>
                </div>
                
                <div className="mb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {selectedDiscussion.author.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{selectedDiscussion.author.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {formatTime(selectedDiscussion.timestamp)} · {selectedDiscussion.views} views
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">{selectedDiscussion.content}</p>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLikeDiscussion(selectedDiscussion.id)}
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600"
                    >
                      <ThumbsUp className="w-5 h-5" />
                      {selectedDiscussion.likes}
                    </button>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <MessageCircle className="w-5 h-5" />
                      {selectedDiscussion.comments.length} comments
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Comments</h3>
                  <div className="space-y-4">
                    {selectedDiscussion.comments.map(comment => (
                      <div key={comment.id} className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {comment.userAvatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-gray-900 dark:text-white">{comment.userName}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">{formatTime(comment.timestamp)}</span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <button
                              onClick={() => handleLikeComment(selectedDiscussion.id, comment.id)}
                              className="text-gray-500 hover:text-blue-600 text-sm flex items-center gap-1"
                            >
                              <ThumbsUp className="w-4 h-4" />
                              {comment.likes}
                            </button>
                            <button className="text-gray-500 hover:text-blue-600 text-sm flex items-center gap-1">
                              <Reply className="w-4 h-4" />
                              Reply
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* New Post Modal */}
      <AnimatePresence>
        {showNewPostModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowNewPostModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Create New {activeTab === 'discussions' ? 'Discussion' : 'Doubt'}
                  </h2>
                  <button
                    onClick={() => setShowNewPostModal(false)}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {!currentUser && (
                  <div className="mb-6 p-4 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                    <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                      Please sign in to create a post. Click the "Sign In" button in the header.
                    </p>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {activeTab === 'discussions' ? 'Discussion Title' : 'Doubt Title'}
                    </label>
                    <input
                      type="text"
                      value={newPostTitle}
                      onChange={(e) => setNewPostTitle(e.target.value)}
                      placeholder="Enter a descriptive title..."
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      disabled={!currentUser || isSubmitting}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {activeTab === 'discussions' ? 'Discussion Content' : 'Doubt Description'}
                    </label>
                    <textarea
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      placeholder={activeTab === 'discussions' 
                        ? "Share your thoughts, questions, or knowledge..." 
                        : "Describe your doubt in detail..."
                      }
                      rows={6}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      disabled={!currentUser || isSubmitting}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      value={newPostCategory}
                      onChange={(e) => setNewPostCategory(e.target.value as any)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      disabled={!currentUser || isSubmitting}
                    >
                      <option value="general">General</option>
                      <option value="elements">Elements</option>
                      <option value="experiments">Experiments</option>
                      <option value="homework">Homework</option>
                    </select>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleSubmitNewPost}
                      disabled={!currentUser || isSubmitting}
                      className="flex-1 px-4 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                      {isSubmitting ? 'Posting...' : `Post ${activeTab === 'discussions' ? 'Discussion' : 'Doubt'}`}
                    </button>
                    <button
                      onClick={() => setShowNewPostModal(false)}
                      disabled={isSubmitting}
                      className="px-4 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-lg font-medium transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Community;
