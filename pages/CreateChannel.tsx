
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Camera } from 'lucide-react';

const CreateChannel: React.FC = () => {
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [description, setDescription] = useState('');
  const { createChannel, currentUser } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !handle) return;
    const channelId = createChannel(name, description, '');
    navigate(`/channel/${channelId}`);
  };

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Please Sign In</h2>
        <p className="text-zinc-400 mb-6">You need to be logged in to create a channel.</p>
        <button onClick={() => navigate('/auth')} className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold">Sign In</button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-8">How you'll appear</h1>
        
        <div className="flex flex-col items-center mb-8">
          <div className="relative group cursor-pointer">
            <div className="w-32 h-32 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 border border-zinc-700">
              <img src={currentUser.avatar} className="w-full h-full rounded-full opacity-50" alt="" />
              <Camera size={32} className="absolute z-10" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-xs font-bold">Change</span>
            </div>
          </div>
          <button className="mt-4 text-blue-400 font-medium text-sm">Select picture</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setHandle('@' + e.target.value.replace(/\s+/g, '').toLowerCase());
              }}
              placeholder="Enter your channel name"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Handle</label>
            <input 
              type="text" 
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@handle"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2">Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell viewers about your channel"
              rows={4}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="pt-4 flex justify-end space-x-3">
            <button type="button" onClick={() => navigate('/')} className="px-6 py-2 font-bold hover:bg-zinc-800 rounded-full transition-colors">Cancel</button>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 font-bold rounded-full transition-colors">Create channel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateChannel;
