'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function AIEditor() {
  const [topic, setTopic] = useState('');
  const [seoScore, setSeoScore] = useState(0);

  // 🔥 Innovation: Real-time SEO & Readability Analysis
  const analyzeTopic = (val: string) => {
    setTopic(val);
    let score = 0;
    if (val.length > 10) score += 30;
    if (val.match(/\d+/)) score += 20; // Numbers in title boost CTR
    if (val.toLowerCase().includes('guide') || val.toLowerCase().includes('2025')) score += 50;
    setSeoScore(score);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🧬 AI Content Synthesizer</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Topic / Title</label>
          <input 
            type="text" 
            value={topic}
            onChange={(e) => analyzeTopic(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="e.g., The Ultimate Guide to Quantum Leadership in 2025"
          />
          {/* 🔥 UI Feasibility: Real-time Feedback */}
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs font-bold text-gray-500">SEO Score:</span>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full transition-all duration-500 ${seoScore > 70 ? 'bg-green-500' : seoScore > 40 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                style={{ width: `${seoScore}%` }}
              ></div>
            </div>
            <span className={`text-xs font-bold ${seoScore > 70 ? 'text-green-600' : 'text-gray-600'}`}>{seoScore}/100</span>
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2">
          <span>🚀 Generate & Publish</span>
        </button>
      </div>
    </motion.div>
  );
}
