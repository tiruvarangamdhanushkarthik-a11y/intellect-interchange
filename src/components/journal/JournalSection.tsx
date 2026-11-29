import React, { useState, useMemo, useEffect } from 'react';
import { 
  BookOpen, 
  Video, 
  Bell, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  X, 
  ExternalLink, 
  Calendar, 
  Clock, 
  Tag, 
  Play, 
  Sparkles,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import type { 
  JournalEntry, 
  JournalEntryType 
} from '../../data/journalData';
import { 
  INITIAL_JOURNAL_ENTRIES, 
  getStoredJournalEntries, 
  saveJournalEntries 
} from '../../data/journalData';

// Helper to extract YouTube embed URL if valid video ID exists
const getYouTubeEmbedUrl = (url?: string): string | null => {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
};

export const JournalSection: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modal states
  const [activeReadingEntry, setActiveReadingEntry] = useState<JournalEntry | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);

  // Form states for adding/editing
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState<JournalEntryType>('article');
  const [formCategory, setFormCategory] = useState('Engineering');
  const [formTags, setFormTags] = useState('First Principles, Software');
  const [formReadTime, setFormReadTime] = useState('4 min read');
  const [formSummary, setFormSummary] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formYoutubeUrl, setFormYoutubeUrl] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);

  // Load from local storage
  useEffect(() => {
    setEntries(getStoredJournalEntries());
  }, []);

  // Filter categories dynamically
  const categories = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => set.add(e.category));
    return ['all', ...Array.from(set)];
  }, [entries]);

  // Filtered entries
  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesType = selectedType === 'all' || entry.type === selectedType;
      const matchesCat = selectedCategory === 'all' || entry.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q));

      return matchesType && matchesCat && matchesSearch;
    });
  }, [entries, selectedType, selectedCategory, searchQuery]);

  // Open editor for a new entry
  const handleOpenNewEntry = () => {
    setEditingEntry(null);
    setFormTitle('');
    setFormType('article');
    setFormCategory('Engineering');
    setFormTags('Software, Technology');
    setFormReadTime('4 min read');
    setFormSummary('');
    setFormContent('');
    setFormYoutubeUrl('');
    setFormFeatured(false);
    setIsEditorOpen(true);
  };

  // Open editor for an existing entry
  const handleOpenEditEntry = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setFormTitle(entry.title);
    setFormType(entry.type);
    setFormCategory(entry.category);
    setFormTags(entry.tags.join(', '));
    setFormReadTime(entry.readTime);
    setFormSummary(entry.summary);
    setFormContent(entry.content);
    setFormYoutubeUrl(entry.youtubeUrl || '');
    setFormFeatured(!!entry.featured);
    setIsEditorOpen(true);
  };

  // Save entry (create or update)
  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formSummary.trim()) {
      alert('Title and Summary are required.');
      return;
    }

    const tagsArray = formTags.split(',').map((t) => t.trim()).filter(Boolean);

    if (editingEntry) {
      // Update
      const updated = entries.map((item) =>
        item.id === editingEntry.id
          ? {
              ...item,
              title: formTitle,
              type: formType,
              category: formCategory,
              tags: tagsArray,
              readTime: formReadTime,
              summary: formSummary,
              content: formContent,
              youtubeUrl: formYoutubeUrl || undefined,
              featured: formFeatured,
            }
          : item
      );
      setEntries(updated);
      saveJournalEntries(updated);
    } else {
      // Create new
      const newEntry: JournalEntry = {
        id: `dispatch-${Date.now()}`,
        title: formTitle,
        slug: formTitle.toLowerCase().replace(/[^\w ]+/g, '').replace(/ +/g, '-'),
        type: formType,
        category: formCategory,
        tags: tagsArray,
        publishedAt: new Date().toISOString().split('T')[0],
        readTime: formReadTime,
        summary: formSummary,
        content: formContent || formSummary,
        youtubeUrl: formYoutubeUrl || undefined,
        featured: formFeatured,
        author: {
          name: 'T. Dhanush Karthik',
          role: 'Founder, 2ND COLLEGE',
        },
      };
      const updated = [newEntry, ...entries];
      setEntries(updated);
      saveJournalEntries(updated);
    }

    setIsEditorOpen(false);
  };

  // Delete an entry
  const handleDeleteEntry = (id: string) => {
    if (confirm('Are you sure you want to delete this journal entry?')) {
      const updated = entries.filter((e) => e.id !== id);
      setEntries(updated);
      saveJournalEntries(updated);
      if (activeReadingEntry?.id === id) {
        setActiveReadingEntry(null);
      }
      setIsEditorOpen(false);
    }
  };

  // Reset to initial default content
  const handleResetDefaults = () => {
    if (confirm('Reset journal entries to the official 2ND COLLEGE starter dispatches?')) {
      setEntries(INITIAL_JOURNAL_ENTRIES);
      saveJournalEntries(INITIAL_JOURNAL_ENTRIES);
    }
  };

  return (
    <section
      id="journal"
      className="relative w-full py-28 px-4 sm:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#A9C8DA]/40">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D66A36]" />
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#62666B] uppercase font-semibold">
              PUBLISHING PLATFORM & DISPATCHES
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-[#202124]">
            2ND COLLEGE JOURNAL.
          </h2>
          <p className="text-xs sm:text-sm font-mono text-[#62666B] tracking-wider mt-1.5">
            DAILY ARTICLES, VIDEO ESSAYS, ANNOUNCEMENTS & THOUGHT LEADERSHIP
          </p>
        </div>

        {/* Studio Content Management Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-[#62666B] hover:text-[#202124] border border-[#A9C8DA]/50 hover:bg-white/80 transition-all cursor-pointer shadow-xs bg-white/60 backdrop-blur-md"
            title="Reset to default dispatches"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Samples</span>
          </button>

          <button
            onClick={handleOpenNewEntry}
            className="btn-studio-primary text-xs px-4 py-2.5 flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Publish Entry</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar Container (iOS Glass Panel) */}
      <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-4 sm:p-5 border border-[#A9C8DA]/50 mb-10 shadow-[0_8px_30px_rgba(32,33,36,0.04)] space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#62666B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, videos, topics or keywords..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/80 border border-[#A9C8DA]/60 text-xs text-[#202124] placeholder-[#8E9297] focus:outline-none focus:border-[#D66A36] transition-colors"
            />
          </div>

          {/* Type Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All Dispatches' },
              { id: 'article', label: 'Articles', icon: BookOpen },
              { id: 'video', label: 'Videos', icon: Video },
              { id: 'announcement', label: 'Announcements', icon: Bell },
            ].map((t) => {
              const Icon = t.icon;
              const isSelected = selectedType === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#D66A36] text-white font-semibold shadow-xs'
                      : 'bg-[#A9C8DA]/20 text-[#62666B] hover:text-[#202124] hover:bg-[#A9C8DA]/35'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#A9C8DA]/30 text-xs">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#62666B] font-semibold">
            Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer capitalize ${
                selectedCategory === cat
                  ? 'bg-[#A9C8DA]/40 text-[#202124] font-bold border border-[#A9C8DA]/80'
                  : 'bg-white/60 text-[#62666B] hover:text-[#202124] border border-[#A9C8DA]/40'
              }`}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Journal Cards (iOS Glass Cards) */}
      {filteredEntries.length === 0 ? (
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-12 text-center border border-[#A9C8DA]/50 space-y-3">
          <p className="text-sm text-[#62666B] font-mono">
            No journal entries match your search criteria.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedType('all');
              setSelectedCategory('all');
            }}
            className="text-xs font-mono text-[#D66A36] hover:underline cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntries.map((entry) => {
            const isVideo = entry.type === 'video';
            const isAnnouncement = entry.type === 'announcement';

            return (
              <article
                key={entry.id}
                className={`bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-[#A9C8DA]/50 hover:border-[#D66A36]/70 hover:bg-white/85 transition-all duration-300 flex flex-col justify-between group shadow-[0_8px_30px_rgba(32,33,36,0.04)] hover:shadow-md relative overflow-hidden ${
                  entry.featured ? 'ring-1 ring-[#D66A36]/30' : ''
                }`}
              >
                {/* Top Metabar */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border ${
                        isAnnouncement
                          ? 'border-[#D66A36]/40 bg-[#D66A36]/10 text-[#D66A36]'
                          : isVideo
                          ? 'border-red-500/30 bg-red-500/10 text-red-600'
                          : 'border-[#A9C8DA]/70 bg-[#A9C8DA]/25 text-[#202124]'
                      }`}
                    >
                      {isAnnouncement && <Bell className="w-3 h-3" />}
                      {isVideo && <Play className="w-3 h-3 fill-current" />}
                      {!isAnnouncement && !isVideo && <BookOpen className="w-3 h-3" />}
                      <span>{entry.type}</span>
                    </span>

                    <span className="text-[10px] font-mono text-[#62666B] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{entry.readTime}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold tracking-tight text-[#202124] font-display mb-2 line-clamp-2 group-hover:text-[#D66A36] transition-colors">
                    {entry.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs text-[#62666B] leading-relaxed line-clamp-3 mb-4 font-normal">
                    {entry.summary}
                  </p>
                </div>

                {/* Footer Metadata & Action Buttons */}
                <div className="pt-4 border-t border-[#A9C8DA]/30 space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-[#A9C8DA]/15 text-[9px] font-mono text-[#62666B] flex items-center gap-1"
                      >
                        <Tag className="w-2.5 h-2.5 opacity-60" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-mono text-[#62666B] flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{entry.publishedAt}</span>
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenEditEntry(entry)}
                        className="p-1.5 rounded-lg text-[#62666B] hover:text-[#202124] hover:bg-[#A9C8DA]/20 transition-colors cursor-pointer"
                        title="Edit Dispatch"
                        aria-label="Edit Dispatch"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setActiveReadingEntry(entry)}
                        className="btn-studio-secondary text-[11px] px-3 py-1 flex items-center gap-1 cursor-pointer"
                      >
                        <span>{isVideo ? 'Watch' : 'Read'}</span>
                        <ChevronRight className="w-3 h-3 text-[#D66A36]" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Reader Modal (Full Article / Video Playback) */}
      {activeReadingEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white/90 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#A9C8DA]/70 shadow-2xl space-y-6 relative">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#A9C8DA]/40">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D66A36]/15 border border-[#D66A36]/30 text-[10px] font-mono text-[#D66A36] uppercase font-bold">
                    {activeReadingEntry.category}
                  </span>
                  <span className="text-xs font-mono text-[#62666B]">
                    {activeReadingEntry.publishedAt} • {activeReadingEntry.readTime}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#202124] font-display">
                  {activeReadingEntry.title}
                </h3>
                <p className="text-xs font-mono text-[#62666B]">
                  By {activeReadingEntry.author.name} ({activeReadingEntry.author.role})
                </p>
              </div>

              <button
                onClick={() => setActiveReadingEntry(null)}
                className="p-2 rounded-full bg-white/80 border border-[#A9C8DA]/60 hover:border-[#D66A36] text-[#202124] cursor-pointer"
                aria-label="Close reader"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Embedded Video Player if YouTube link is present */}
            {activeReadingEntry.type === 'video' && (
              <div className="space-y-3">
                {getYouTubeEmbedUrl(activeReadingEntry.youtubeUrl) ? (
                  <div className="aspect-video w-full rounded-2xl overflow-hidden border border-[#A9C8DA]/60 bg-black">
                    <iframe
                      src={getYouTubeEmbedUrl(activeReadingEntry.youtubeUrl)!}
                      title={activeReadingEntry.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-[#A9C8DA]/20 border border-[#A9C8DA]/50 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-mono text-[#202124] font-semibold">
                        Official YouTube Broadcast
                      </p>
                      <p className="text-[11px] text-[#62666B]">
                        Watch on the official 2ND COLLEGE channel: @dhanushkarthik-2ndcollege
                      </p>
                    </div>
                    {activeReadingEntry.youtubeUrl && (
                      <a
                        href={activeReadingEntry.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-studio-primary text-xs px-3.5 py-1.5 flex items-center gap-1.5"
                      >
                        <span>Open Video</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Article / Essay Content */}
            <div className="text-sm sm:text-base text-[#202124] leading-relaxed space-y-4 whitespace-pre-line font-normal">
              {activeReadingEntry.content}
            </div>

            {/* Tags & Footer */}
            <div className="pt-6 border-t border-[#A9C8DA]/40 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {activeReadingEntry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-[#A9C8DA]/20 border border-[#A9C8DA]/40 text-xs font-mono text-[#202124]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setActiveReadingEntry(null)}
                className="btn-studio-secondary text-xs px-4 py-2 cursor-pointer"
              >
                Close Dispatch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content Management Modal (Publish / Edit Dispatches) */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-[#A9C8DA]/70 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#A9C8DA]/40">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D66A36]" />
                <h3 className="text-lg font-bold text-[#202124] font-display">
                  {editingEntry ? 'Edit Dispatch' : 'Publish to 2ND COLLEGE Journal'}
                </h3>
              </div>
              <button
                onClick={() => setIsEditorOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-[#62666B] hover:text-[#202124]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEntry} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-[#62666B] mb-1 font-semibold uppercase">
                  Title
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Architecting Autonomous Agents with Natural Dialogue"
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#A9C8DA]/70 text-[#202124] focus:outline-none focus:border-[#D66A36]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#62666B] mb-1 font-semibold uppercase">
                    Type
                  </label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value as JournalEntryType)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#A9C8DA]/70 text-[#202124] focus:outline-none focus:border-[#D66A36]"
                  >
                    <option value="article">Article</option>
                    <option value="video">Video</option>
                    <option value="announcement">Announcement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#62666B] mb-1 font-semibold uppercase">
                    Category
                  </label>
                  <input
                    type="text"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    placeholder="e.g. Engineering"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#A9C8DA]/70 text-[#202124] focus:outline-none focus:border-[#D66A36]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#62666B] mb-1 font-semibold uppercase">
                    Read / Watch Time
                  </label>
                  <input
                    type="text"
                    value={formReadTime}
                    onChange={(e) => setFormReadTime(e.target.value)}
                    placeholder="e.g. 5 min read"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#A9C8DA]/70 text-[#202124] focus:outline-none focus:border-[#D66A36]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#62666B] mb-1 font-semibold uppercase">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  placeholder="e.g. First Principles, Systems, Personal AI"
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#A9C8DA]/70 text-[#202124] focus:outline-none focus:border-[#D66A36]"
                />
              </div>

              {formType === 'video' && (
                <div>
                  <label className="block text-[#62666B] mb-1 font-semibold uppercase">
                    YouTube URL or ID
                  </label>
                  <input
                    type="text"
                    value={formYoutubeUrl}
                    onChange={(e) => setFormYoutubeUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=... or @channel"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#A9C8DA]/70 text-[#202124] focus:outline-none focus:border-[#D66A36]"
                  />
                </div>
              )}

              <div>
                <label className="block text-[#62666B] mb-1 font-semibold uppercase">
                  Summary / Excerpt
                </label>
                <textarea
                  rows={2}
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  placeholder="Short introductory summary for card view..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#A9C8DA]/70 text-[#202124] focus:outline-none focus:border-[#D66A36]"
                  required
                />
              </div>

              <div>
                <label className="block text-[#62666B] mb-1 font-semibold uppercase">
                  Full Content / Article Body
                </label>
                <textarea
                  rows={6}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="Detailed article body, commentary, or video transcript..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#A9C8DA]/70 text-[#202124] focus:outline-none focus:border-[#D66A36]"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featuredToggle"
                  checked={formFeatured}
                  onChange={(e) => setFormFeatured(e.target.checked)}
                  className="rounded text-[#D66A36] focus:ring-[#D66A36]"
                />
                <label htmlFor="featuredToggle" className="text-xs text-[#202124] select-none">
                  Highlight as Featured Dispatch
                </label>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#A9C8DA]/40">
                {editingEntry ? (
                  <button
                    type="button"
                    onClick={() => handleDeleteEntry(editingEntry.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-500/10 text-red-600 hover:bg-red-500/20 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                ) : <div />}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditorOpen(false)}
                    className="px-4 py-2 rounded-xl border border-[#A9C8DA]/60 hover:bg-slate-100 text-[#62666B]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-studio-primary text-xs px-5 py-2"
                  >
                    {editingEntry ? 'Update Dispatch' : 'Publish Now'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
