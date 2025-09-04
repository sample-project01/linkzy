"use client"
import React, { useState } from 'react';
import { 
  Link, BarChart3, LogOut, Zap, Menu, X, Copy, Check, 
  ExternalLink, Calendar, TrendingUp, Users, Globe, 
  Plus, Search, Filter
} from 'lucide-react';

export default function LinkzyDashboard() {
  const [activeTab, setActiveTab] = useState('urls');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');

  // Sample data
  const [shortenedUrls, setShortenedUrls] = useState([
    {
      id: 1,
      originalUrl: 'https://www.example.com/very-long-url-that-needs-shortening',
      shortUrl: 'linkzy.co/abc123',
      clicks: 1247,
      createdAt: '2024-01-15',
      status: 'active'
    },
    {
      id: 2,
      originalUrl: 'https://github.com/username/repository-name',
      shortUrl: 'linkzy.co/gh456',
      clicks: 892,
      createdAt: '2024-01-14',
      status: 'active'
    },
    {
      id: 3,
      originalUrl: 'https://docs.google.com/document/very-long-document-id',
      shortUrl: 'linkzy.co/doc789',
      clicks: 456,
      createdAt: '2024-01-13',
      status: 'active'
    }
  ]);

  const analyticsData = {
    totalClicks: 2595,
    totalUrls: 24,
    clicksToday: 127,
    topCountries: ['United States', 'United Kingdom', 'Canada', 'Germany'],
    recentActivity: [
      { url: 'linkzy.co/abc123', clicks: 15, time: '2 minutes ago' },
      { url: 'linkzy.co/gh456', clicks: 8, time: '5 minutes ago' },
      { url: 'linkzy.co/doc789', clicks: 12, time: '10 minutes ago' }
    ]
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLink(text);
      setTimeout(() => setCopiedLink(''), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleCreateShortUrl = () => {
    if (newUrl.trim()) {
      const randomId = customAlias || Math.random().toString(36).substring(2, 8);
      const newShortUrl = {
        id: shortenedUrls.length + 1,
        originalUrl: newUrl,
        shortUrl: `linkzy.co/${randomId}`,
        clicks: 0,
        createdAt: new Date().toISOString().split('T')[0],
        status: 'active'
      };
      setShortenedUrls([newShortUrl, ...shortenedUrls]);
      setNewUrl('');
      setCustomAlias('');
    }
  };

  const sidebarItems = [
    { id: 'urls', icon: <Link className="w-5 h-5" />, label: 'Your Shortened URLs' },
    { id: 'shorten', icon: <Zap className="w-5 h-5" />, label: 'Shorten' },
    { id: 'analytics', icon: <BarChart3 className="w-5 h-5" />, label: 'Analytics' },
    { id: 'signout', icon: <LogOut className="w-5 h-5" />, label: 'Sign Out' }
  ];

  const handleSignOut = () => {
    console.log('Sign out clicked');
    // Integrate with next-auth: signOut()
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'urls':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Your Shortened URLs</h2>
                <p className="text-gray-300">Manage and track your shortened links</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all">
                  <Search className="w-5 h-5" />
                </button>
                <button className="p-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white transition-all">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid gap-4">
              {shortenedUrls.map((url, index) => (
                <div
                  key={url.id}
                  className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-[1.02]"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-white truncate">
                          {url.shortUrl}
                        </h3>
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                          {url.status}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm mb-3 truncate">{url.originalUrl}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          {url.clicks} clicks
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {url.createdAt}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(url.shortUrl)}
                        className="p-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-all"
                      >
                        {copiedLink === url.shortUrl ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                      <button className="p-2 bg-white/10 hover:bg-white/20 text-gray-400 rounded-lg transition-all">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'shorten':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Shorten New URL</h2>
              <p className="text-gray-300">Create a new shortened link</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="space-y-6">
                <div>
                  <label className="block text-white font-medium mb-2">Original URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com/your-long-url"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-2">
                    Custom Alias (Optional)
                  </label>
                  <div className="flex">
                    <span className="px-4 py-3 bg-white/5 border border-white/20 border-r-0 rounded-l-lg text-gray-300 text-sm">
                      linkzy.co/
                    </span>
                    <input
                      type="text"
                      placeholder="custom-alias"
                      value={customAlias}
                      onChange={(e) => setCustomAlias(e.target.value)}
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-r-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <button
                  onClick={handleCreateShortUrl}
                  disabled={!newUrl.trim()}
                  className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center justify-center space-x-2 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <Plus className="w-5 h-5" />
                  <span>Create Short URL</span>
                </button>
              </div>
            </div>

            {shortenedUrls.length > 0 && (
              <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-4">Recent URLs</h3>
                <div className="space-y-3">
                  {shortenedUrls.slice(0, 3).map((url) => (
                    <div key={url.id} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                      <span className="text-white font-mono text-sm">{url.shortUrl}</span>
                      <button
                        onClick={() => handleCopy(url.shortUrl)}
                        className="p-1 hover:bg-white/10 rounded transition-all"
                      >
                        {copiedLink === url.shortUrl ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Analytics</h2>
              <p className="text-gray-300">Track your link performance</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Total Clicks', value: analyticsData.totalClicks, icon: <TrendingUp className="w-6 h-6" />, color: 'from-blue-500 to-purple-500' },
                { title: 'Total URLs', value: analyticsData.totalUrls, icon: <Link className="w-6 h-6" />, color: 'from-purple-500 to-pink-500' },
                { title: 'Clicks Today', value: analyticsData.clicksToday, icon: <BarChart3 className="w-6 h-6" />, color: 'from-pink-500 to-red-500' },
                { title: 'Active Links', value: shortenedUrls.length, icon: <Globe className="w-6 h-6" />, color: 'from-green-500 to-blue-500' }
              ].map((stat, index) => (
                <div
                  key={stat.title}
                  className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
                    {stat.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{stat.value.toLocaleString()}</h3>
                  <p className="text-gray-300 text-sm">{stat.title}</p>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {analyticsData.recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-white font-mono text-sm">{activity.url}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold">{activity.clicks} clicks</div>
                      <div className="text-gray-400 text-xs">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Countries */}
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Top Countries
              </h3>
              <div className="space-y-3">
                {analyticsData.topCountries.map((country, index) => (
                  <div key={country} className="flex items-center gap-3">
                    <div className="w-8 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${100 - index * 20}%` }}></div>
                    <span className="text-white">{country}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/10 backdrop-blur-lg border-r border-white/20 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:relative lg:inset-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-3 p-6 border-b border-white/20">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Link className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Linkzy</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
              <ul className="space-y-2">
                {sidebarItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        if (item.id === 'signout') {
                          handleSignOut();
                        } else {
                          setActiveTab(item.id);
                          setIsSidebarOpen(false);
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        activeTab === item.id
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                          : 'text-gray-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {item.icon}
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* User Info */}
            <div className="p-4 border-t border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-medium">John Doe</div>
                  <div className="text-gray-400 text-sm">john@example.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between p-4 bg-white/10 backdrop-blur-lg border-b border-white/20">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-all"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Link className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Linkzy</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 relative z-10">
            {renderContent()}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}