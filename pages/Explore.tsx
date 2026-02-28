
import React, { useState, useEffect } from 'react';

interface SharedPost {
  id: string;
  userName: string;
  type: string;
  title: string;
  content: string;
  date: string;
  category: string;
}

const Explore: React.FC = () => {
  const [posts, setPosts] = useState<SharedPost[]>([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const savedPosts = localStorage.getItem('zatlan_public_feed');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      // Mock initial data
      const mockPosts: SharedPost[] = [
        {
          id: 'm1',
          userName: 'ZatLan AI',
          type: 'Script',
          title: 'The Forest Ghost',
          content: 'တောနက်ထဲက ခြောက်ခြားဖွယ်ရာ ပုံပြင်တစ်ပုဒ်...\n\nတစ်ခါက ရွာလေးတစ်ရွာမှာ...',
          date: '1 hour ago',
          category: 'Story'
        },
        {
          id: 'm2',
          userName: 'Creator X',
          type: 'Recap',
          title: 'Inception Recap',
          content: 'အိပ်မက်ထဲက အိပ်မက်တွေအကြောင်းကို ရှင်းပြထားတဲ့ ရုပ်ရှင်အကျဉ်းချုပ်...',
          date: '3 hours ago',
          category: 'Movie'
        }
      ];
      setPosts(mockPosts);
      localStorage.setItem('zatlan_public_feed', JSON.stringify(mockPosts));
    }
  }, []);

  const categories = ['All', 'Story', 'Movie', 'Dialogue', 'Script'];

  const filteredPosts = filter === 'All' 
    ? posts 
    : posts.filter(p => p.category === filter || p.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl font-extrabold myanmar-text text-gray-900">Explore ZatLan Gallery</h1>
        <p className="text-gray-500 myanmar-text text-lg">အခြားအသုံးပြုသူများ ဖန်တီးထားသော စိတ်ဝင်စားဖွယ်ရာများကို ကြည့်ရှုပါ</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest border-2 transition-all ${
              filter === cat 
                ? 'bg-black text-white border-black' 
                : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <div key={post.id} className="bg-white border border-gray-100 rounded-[2.5rem] shadow-xl overflow-hidden hover:shadow-2xl transition-all flex flex-col group">
            <div className="p-8 space-y-4 flex-grow">
              <div className="flex justify-between items-start">
                <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[9px] font-black uppercase tracking-widest">
                  {post.type}
                </span>
                <span className="text-[10px] text-gray-400 font-bold">{post.date}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 myanmar-text group-hover:text-blue-600 transition-colors">{post.title}</h3>
              <p className="text-gray-500 text-sm myanmar-text line-clamp-4 leading-relaxed italic">
                "{post.content}"
              </p>
            </div>
            <div className="px-8 py-5 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xs uppercase shadow-sm">
                  {post.userName[0]}
                </div>
                <span className="text-xs font-bold text-gray-600">{post.userName}</span>
              </div>
              <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Read More</button>
            </div>
          </div>
        ))}

        {filteredPosts.length === 0 && (
          <div className="col-span-full py-20 text-center space-y-4 opacity-30">
            <div className="text-8xl">🌫️</div>
            <p className="font-bold myanmar-text uppercase tracking-widest">ဘာမှမရှိသေးပါ</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
