"use client"
import React, { useState } from 'react';
import { 
  LayoutDashboard, Sparkles, BookOpen, Calendar, 
  BarChart2, Settings, Megaphone, LogOut, CheckCircle2,
  ChevronRight, Plus, Search, Edit2, Trash2, X, MessageCircle
} from 'lucide-react';

// Pastikan GlassCard kamu support light mode, atau ganti component ini dengan div biasa di bawah
import GlassCard from '@/components/GlassCard'; 
import { DashboardView, BrandProfile, ContentItem, KnowledgeItem, Campaign } from '@/types/types';
import { analyzeBrandVoice, generateWeeklyContent, refineCaption, generateCampaign } from '@/services/geminiservices';

// --- Sub Components (Refactored for Light Mode) ---

const BrandSetupView = ({ brand, onUpdate }: { brand: BrandProfile, onUpdate: (b: BrandProfile) => void }) => {
  const [form, setForm] = useState({
    name: brand.name,
    category: brand.category,
    description: brand.description,
    samples: brand.samples || ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    // Mock result for UI demo
    setTimeout(() => {
        onUpdate({ ...brand, ...form, voiceSummary: "Professional, confident, and direct.", keywords: ["Efficient", "Bold", "Trust"] });
        setIsAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">Brand Identity</h2>
        <div className="space-y-4">
          <input 
            className="w-full bg-white border border-slate-200 rounded-lg p-3 text-slate-800 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" 
            placeholder="Brand Name" 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})}
          />
          <div className="grid grid-cols-2 gap-4">
            <select 
              className="bg-white border border-slate-200 rounded-lg p-3 text-slate-800 focus:ring-2 focus:ring-red-500 outline-none"
              value={form.category}
              onChange={e => setForm({...form, category: e.target.value})}
            >
              <option value="SaaS">SaaS</option>
              <option value="Fashion">Fashion</option>
              <option value="F&B">Food & Beverage</option>
              <option value="Skincare">Skincare</option>
              <option value="Personal Brand">Personal Brand</option>
            </select>
          </div>
          <textarea 
            className="w-full bg-white border border-slate-200 rounded-lg p-3 text-slate-800 h-24 focus:ring-2 focus:ring-red-500 outline-none resize-none" 
            placeholder="Describe your brand in 2-3 sentences..."
            value={form.description}
            onChange={e => setForm({...form, description: e.target.value})}
          />
          <textarea 
            className="w-full bg-white border border-slate-200 rounded-lg p-3 text-slate-800 h-24 focus:ring-2 focus:ring-red-500 outline-none resize-none" 
            placeholder="Paste 2-3 example captions to learn tone..."
            value={form.samples}
            onChange={e => setForm({...form, samples: e.target.value})}
          />
          <button 
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition w-full flex justify-center shadow-lg shadow-red-600/20"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Brand Voice'}
          </button>
        </div>
      </div>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">AI Analysis</h2>
        {/* Menggunakan div biasa dengan shadow untuk Light Mode */}
        <div className="bg-white p-6 min-h-[400px] rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/50">
          <h3 className="text-lg font-semibold mb-2 text-red-600">Brand Voice Summary</h3>
          <p className="text-slate-600 leading-relaxed mb-6">{brand.voiceSummary || 'No analysis yet. Fill the form and click Analyze.'}</p>
          
          <h3 className="text-lg font-semibold mb-2 text-slate-800">Core Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {brand.keywords?.map((k, i) => (
              <span key={i} className="bg-red-50 px-3 py-1 rounded-full text-sm border border-red-100 text-red-700 font-medium">{k}</span>
            )) || <span className="text-slate-400 italic">Keywords will appear here</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

const WeeklyGeneratorView = ({ brand, knowledge }: { brand: BrandProfile, knowledge: KnowledgeItem[] }) => {
  const [config, setConfig] = useState({ days: 5, platform: 'Instagram', objective: 'Awareness' });
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [refinePrompt, setRefinePrompt] = useState('');

  const generate = async () => {
    setLoading(true);
    // Mock generate
    setTimeout(() => {
        setContent([
            { id: '1', title: 'Product Showcase', caption: 'Experience the future of productivity. #Lumina', type: 'Reels', visualPrompt: 'Futuristic workspace', day: "1", status: 'Draft' },
            { id: '2', title: 'Client Testimonial', caption: '"Lumina changed how we work." - CEO of Tech', type: 'Post', visualPrompt: 'Smiling professional', day: "2", status: 'Draft' }
        ]);
        setLoading(false);
    }, 2000);
  };

  const handleRefine = async (id: string) => {
    // Logic placeholder
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-xs text-slate-500 mb-1 font-medium">Posts</label>
            <select 
              className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-700 w-24 outline-none focus:border-red-500"
              value={config.days} onChange={e => setConfig({...config, days: Number(e.target.value)})}
            >
              <option value="3">3 Days</option>
              <option value="5">5 Days</option>
              <option value="7">7 Days</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1 font-medium">Platform</label>
            <select 
              className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-700 w-32 outline-none focus:border-red-500"
              value={config.platform} onChange={e => setConfig({...config, platform: e.target.value})}
            >
              <option>Instagram</option>
              <option>TikTok</option>
              <option>LinkedIn</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1 font-medium">Objective</label>
            <select 
              className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-700 w-32 outline-none focus:border-red-500"
              value={config.objective} onChange={e => setConfig({...config, objective: e.target.value})}
            >
              <option>Awareness</option>
              <option>Sales</option>
              <option>Education</option>
            </select>
          </div>
          <button 
            onClick={generate} 
            disabled={loading}
            className="bg-slate-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-slate-800 transition ml-auto flex items-center gap-2 shadow-lg shadow-slate-900/20"
          >
            {loading ? <Sparkles className="animate-spin" size={18} /> : <Sparkles size={18} />}
            Generate Pack
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {content.map((item, idx) => (
          <div key={item.id} className="bg-white p-5 flex gap-6 hover:shadow-md transition group rounded-2xl border border-slate-100">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-xl flex flex-col items-center justify-center text-center shrink-0 border border-red-100">
              <span className="text-xs font-semibold uppercase opacity-70">Day</span>
              <span className="text-xl font-bold">{idx + 1}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded border border-slate-200 font-medium">{item.type}</span>
                <h4 className="font-bold text-slate-800 truncate">{item.title}</h4>
              </div>
              <p className="text-sm text-slate-600 line-clamp-2 mb-3">{item.caption}</p>
              
              <div className="text-xs text-slate-400 italic flex gap-2 items-center">
                 <Search size={12} /> Visual Idea: {item.visualPrompt.substring(0, 50)}...
              </div>

              <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => setEditingId(item.id)}
                  className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded text-slate-700 transition border border-slate-200 font-medium"
                >
                  Refine Caption
                </button>
              </div>
            </div>

            {/* Modal for refinement */}
            {editingId === item.id && (
              <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm z-20 flex items-center justify-center p-4 rounded-2xl">
                <div className="w-full max-w-lg space-y-4 bg-white p-6 rounded-2xl shadow-2xl">
                  <h4 className="font-bold text-slate-800">Refine Content</h4>
                  <p className="text-sm text-slate-500">Tell AI how to improve this caption.</p>
                  <input 
                    autoFocus
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800"
                    placeholder="Make it shorter, add emojis, make it funnier..."
                    value={refinePrompt}
                    onChange={e => setRefinePrompt(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setEditingId(null)} className="px-4 py-2 text-sm hover:text-red-600 text-slate-500 font-medium">Cancel</button>
                    <button onClick={() => handleRefine(item.id)} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">Update</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
        {content.length === 0 && !loading && (
          <div className="text-center py-20 text-slate-400">
            <Sparkles className="mx-auto mb-4 opacity-50 text-red-300" size={48} />
            <p>Ready to generate content for <span className="text-red-600 font-medium">{brand.name}</span></p>
          </div>
        )}
      </div>
    </div>
  );
};

const KnowledgeBaseView = ({ knowledge, setKnowledge }: { knowledge: KnowledgeItem[], setKnowledge: React.Dispatch<React.SetStateAction<KnowledgeItem[]>> }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', type: 'Note' as any, content: '' });

  const add = () => {
    if(!newItem.title) return;
    setKnowledge([...knowledge, { ...newItem, id: Date.now().toString(), date: new Date().toISOString().split('T')[0] }]);
    setIsOpen(false);
    setNewItem({ title: '', type: 'Note', content: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Knowledge Base</h2>
        <button onClick={() => setIsOpen(true)} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition shadow-lg shadow-red-600/20 font-medium">
          <Plus size={18} /> Add New
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {knowledge.map(k => (
          <div key={k.id} className="bg-white p-5 hover:shadow-md cursor-pointer group rounded-2xl border border-slate-100 transition-all">
            <div className="flex justify-between items-start mb-3">
              <span className={`text-xs px-2 py-1 rounded border font-medium ${k.type === 'FAQ' ? 'bg-blue-50 border-blue-100 text-blue-600' : 'bg-red-50 border-red-100 text-red-600'}`}>
                {k.type}
              </span>
              <button onClick={() => setKnowledge(knowledge.filter(x => x.id !== k.id))} className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"><Trash2 size={14} /></button>
            </div>
            <h4 className="font-bold mb-2 text-slate-800">{k.title}</h4>
            <p className="text-sm text-slate-500 line-clamp-3">{k.content}</p>
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg p-6 bg-white rounded-2xl shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-800">Add Knowledge</h3>
              <button onClick={() => setIsOpen(false)}><X size={20} className="text-slate-400 hover:text-slate-600" /></button>
            </div>
            <div className="space-y-4">
              <input 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="Title (e.g., Return Policy)"
                value={newItem.title} onChange={e => setNewItem({...newItem, title: e.target.value})}
              />
              <select 
                 className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 focus:ring-2 focus:ring-red-500 outline-none"
                 value={newItem.type} onChange={e => setNewItem({...newItem, type: e.target.value as any})}
              >
                <option value="Note">General Note</option>
                <option value="FAQ">FAQ</option>
                <option value="Product">Product Info</option>
              </select>
              <textarea 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 h-32 text-slate-800 focus:ring-2 focus:ring-red-500 outline-none resize-none"
                placeholder="Content details..."
                value={newItem.content} onChange={e => setNewItem({...newItem, content: e.target.value})}
              />
              <button onClick={add} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 shadow-lg shadow-red-600/20">Add to Knowledge Base</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main Dashboard Shell ---

interface DashboardProps {
  onLogout: () => void;
}

const mockBrandInitial: BrandProfile = {
  id: '1',
  name: 'Lumina Tech',
  category: 'SaaS',
  tone: 'Professional & Innovative',
  targetAudience: 'Tech startups, Founders',
  description: 'AI-driven productivity tools for remote teams.',
  voiceSummary: 'Confident, forward-thinking, and minimal. Uses short sentences.',
  keywords: ['Efficient', 'Smart', 'Future', 'Clean']
};

const WHATSAPP_URL = "https://wa.me/6281234567890?text=Hello%20METIC%20Team,%20I%20need%20operational%20support.";

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState<DashboardView>(DashboardView.OVERVIEW);
  const [brand, setBrand] = useState<BrandProfile>(mockBrandInitial);
  const [knowledge, setKnowledge] = useState<KnowledgeItem[]>([
    { id: '1', title: 'Pricing 2024', type: 'Note', content: '$29/mo Starter, $99/mo Pro', date: '2023-12-01' },
    { id: '2', title: 'Refund Policy', type: 'FAQ', content: '30-day money back guarantee', date: '2023-11-15' }
  ]);

  const SidebarItem = ({ icon: Icon, label, view }: { icon: any, label: string, view: DashboardView }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all mb-1
        ${currentView === view 
          ? 'bg-red-50 text-red-600 font-semibold shadow-sm' 
          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 font-medium'}
      `}
    >
      <Icon size={18} className={currentView === view ? "text-red-600" : "text-slate-400"} />
      <span className="text-sm">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-800 font-sans">
      {/* Sidebar - White Background */}
      <aside className="w-64 border-r border-slate-200 bg-white flex flex-col p-4 hidden md:flex shadow-sm z-10">
        <div className="mb-8 px-4 flex items-center gap-3">
          <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-red-600/30">M</div>
          <span className="font-extrabold text-xl tracking-tight text-slate-900"><a href="/">METIC AI</a></span>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-6">
          <div>
            <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Agent</p>
            <SidebarItem icon={LayoutDashboard} label="Overview" view={DashboardView.OVERVIEW} />
            <SidebarItem icon={Edit2} label="Brand Voice" view={DashboardView.BRAND} />
            <SidebarItem icon={BookOpen} label="Knowledge Base" view={DashboardView.KNOWLEDGE} />
          </div>
          <div>
            <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Create</p>
            <SidebarItem icon={Sparkles} label="Weekly Generator" view={DashboardView.WEEKLY} />
            <SidebarItem icon={Megaphone} label="Campaigns" view={DashboardView.CAMPAIGN} />
            <SidebarItem icon={Calendar} label="Content Calendar" view={DashboardView.CALENDAR} />
          </div>
          <div>
             <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Insights</p>
             <SidebarItem icon={BarChart2} label="Analytics" view={DashboardView.ANALYTICS} />
             <SidebarItem icon={Settings} label="Settings" view={DashboardView.SETTINGS} />
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all mb-1 group">
            <MessageCircle size={18} className="group-hover:text-green-600 text-slate-400" />
            <span className="font-medium text-sm">Get in Touch</span>
          </a>
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all group">
            <LogOut size={18} className="group-hover:text-red-600 text-slate-400" />
            <span className="font-medium text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
         {/* Mobile Header */}
         <header className="md:hidden h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white sticky top-0 z-40">
            <span className="font-bold text-slate-900">METIC AI</span>
            <button onClick={onLogout}><LogOut size={18} className="text-slate-600" /></button>
         </header>

         <div className="p-6 max-w-7xl mx-auto min-h-full pb-20">
           {currentView === DashboardView.OVERVIEW && (
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
               <div className="col-span-2 space-y-6">
                 <div className="flex justify-between items-center">
                   <h1 className="text-3xl font-bold text-slate-900">Good morning, Agent.</h1>
                   <span className="text-sm text-slate-400 font-medium">{new Date().toLocaleDateString()}</span>
                 </div>
                 
                 {/* Main Stats Card - Red Accent */}
                 <div className="bg-white p-8 relative overflow-hidden rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60">
                   <div className="absolute top-0 right-0 p-32 bg-red-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
                   <div className="flex items-start justify-between relative z-10">
                     <div className="flex gap-5 items-center">
                       <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-500 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-red-500/30">
                         {brand.name.substring(0,1)}
                       </div>
                       <div>
                         <h2 className="text-2xl font-bold mb-1 text-slate-900">{brand.name}</h2>
                         <p className="text-slate-500 text-sm flex items-center gap-2 font-medium">
                           <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" /> System Active
                         </p>
                       </div>
                     </div>
                     <button onClick={() => setCurrentView(DashboardView.WEEKLY)} className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-slate-800 transition shadow-lg shadow-slate-900/20">
                       New Generation
                     </button>
                   </div>
                   <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                     <div>
                       <div className="text-xs text-slate-400 font-bold uppercase mb-1">Brand Voice</div>
                       <div className="font-semibold text-slate-800">{brand.tone}</div>
                     </div>
                     <div>
                       <div className="text-xs text-slate-400 font-bold uppercase mb-1">Knowledge Items</div>
                       <div className="font-semibold text-slate-800">{knowledge.length} items</div>
                     </div>
                     <div>
                       <div className="text-xs text-slate-400 font-bold uppercase mb-1">Next Scheduled</div>
                       <div className="font-semibold text-red-600">Monday</div>
                     </div>
                   </div>
                 </div>

                 <h3 className="text-lg font-bold text-slate-800">Quick Actions</h3>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   {[
                     { icon: Sparkles, label: 'Generate', view: DashboardView.WEEKLY, color: 'text-red-600', bg: 'bg-red-50 border-red-100' },
                     { icon: Plus, label: 'Add Knowledge', view: DashboardView.KNOWLEDGE, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100' },
                     { icon: Megaphone, label: 'Campaigns', view: DashboardView.CAMPAIGN, color: 'text-orange-600', bg: 'bg-orange-50 border-orange-100' },
                     { icon: Settings, label: 'Settings', view: DashboardView.SETTINGS, color: 'text-slate-600', bg: 'bg-slate-100 border-slate-200' },
                   ].map((action, i) => (
                     <button key={i} onClick={() => setCurrentView(action.view)} className={`p-4 rounded-2xl text-left transition group border hover:shadow-md ${action.bg}`}>
                       <action.icon className={`mb-3 ${action.color} group-hover:scale-110 transition-transform`} size={24} />
                       <span className="block text-sm font-bold text-slate-700">{action.label}</span>
                     </button>
                   ))}
                 </div>
               </div>
               
               <div className="space-y-6">
                 <h3 className="text-lg font-bold text-slate-800">System Activity</h3>
                 <div className="space-y-3">
                   {[1,2,3].map(i => (
                     <div key={i} className="bg-white p-4 flex gap-4 items-center rounded-2xl border border-slate-100 shadow-sm">
                       <div className="w-2 h-2 rounded-full bg-red-500" />
                       <div className="flex-1">
                         <p className="text-sm font-semibold text-slate-800">Generated 5 posts</p>
                         <p className="text-xs text-slate-400 font-medium">2 hours ago</p>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             </div>
           )}

           {currentView === DashboardView.BRAND && <BrandSetupView brand={brand} onUpdate={setBrand} />}
           {currentView === DashboardView.WEEKLY && <WeeklyGeneratorView brand={brand} knowledge={knowledge} />}
           {currentView === DashboardView.KNOWLEDGE && <KnowledgeBaseView knowledge={knowledge} setKnowledge={setKnowledge} />}
           
           {currentView === DashboardView.CAMPAIGN && (
             <div className="text-center py-20">
               <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Megaphone className="text-red-600" size={32} />
               </div>
               <h2 className="text-2xl font-bold mb-2 text-slate-900">Campaign Builder</h2>
               <p className="text-slate-500 max-w-md mx-auto">Define a product launch or seasonal event, and AI will map out a narrative arc for you.</p>
               <button className="mt-8 bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/30 px-8 py-3 rounded-xl font-bold text-white transition">Create New Campaign</button>
             </div>
           )}

           {(currentView === DashboardView.ANALYTICS || currentView === DashboardView.SETTINGS || currentView === DashboardView.CALENDAR) && (
              <div className="flex flex-col items-center justify-center h-[50vh] text-slate-400">
                <div className="p-6 bg-slate-100 rounded-full mb-4">
                  {currentView === DashboardView.ANALYTICS ? <BarChart2 size={32} className="text-slate-500"/> : 
                   currentView === DashboardView.CALENDAR ? <Calendar size={32} className="text-slate-500" /> : <Settings size={32} className="text-slate-500" />}
                </div>
                <p className="font-medium">This module is under development.</p>
              </div>
           )}
         </div>
      </main>
    </div>
  );
};

export default Dashboard;