import { useState, useEffect, useRef } from 'react';
import {
  Menu,
  Home,
  Compass,
  FolderOpen,
  Zap,
  Lightbulb,
  Users,
  TrendingUp,
  Clock,
  Bookmark,
  Star,
  Settings,
  LogOut,
  X,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import './App.css';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    return localStorage.getItem("sidebar") !== "collapsed";
  });
  const [activeNav, setActiveNav] = useState('home');
  const [activeCategory, setActiveCategory] = useState('student');
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "auto");
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const profileMenuRef = useRef(null);
  const themeMenuRef = useRef(null);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home, tooltip: 'Home' },
    { id: 'workspace', label: 'Workspace', icon: Compass, tooltip: 'Workspace' },
  ];

  const categories = [
    { id: 'student', label: 'Student', icon: FolderOpen, tooltip: 'Student' },
    { id: 'creator', label: 'Creator', icon: FolderOpen, tooltip: 'Creator' },
    { id: 'business', label: 'Business', icon: FolderOpen, tooltip: 'Business' },
    { id: 'marketing', label: 'Marketing', icon: FolderOpen, tooltip: 'Marketing' },
  ];

  const generalItems = [
    { id: 'history', label: 'History', icon: Clock, tooltip: 'History' },
    { id: 'saved', label: 'Saved', icon: Bookmark, tooltip: 'Saved' },
  ];

  // Theme Logic
  useEffect(() => {
    const applyTheme = (themeName) => {
      if (themeName === "auto") {
        const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
      } else {
        document.documentElement.setAttribute("data-theme", themeName);
      }
    };
    applyTheme(theme);
  }, [theme]);

  // Handle Sidebar Collapse
  const handleSidebarToggle = () => {
    const newState = !sidebarOpen;
    setSidebarOpen(newState);
    localStorage.setItem("sidebar", newState ? "expanded" : "collapsed");
  };

  // Handle Theme Change
  const handleThemeChange = (themeName) => {
    setTheme(themeName);
    localStorage.setItem("theme", themeName);
    setThemeMenuOpen(false);
  };

  // Outside Click Handler
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const features = [
    {
      id: 1,
      title: 'Create something amazing',
      icon: Lightbulb,
      emoji: '✨',
      color: 'from-purple-500 to-pink-500',
      description: 'Build awesome tools and templates'
    },
    {
      id: 2,
      title: 'Manage tools',
      icon: Settings,
      emoji: '⚙️',
      color: 'from-blue-500 to-cyan-500',
      description: 'Organize your workspace'
    },
    {
      id: 3,
      title: 'Boost productivity',
      icon: Zap,
      emoji: '🚀',
      color: 'from-orange-500 to-red-500',
      description: 'Accelerate your workflow'
    },
  ];

  const trendingTools = [
    { id: 1, name: 'AI Writer', icon: '📝', users: '2.3K', trend: '+15%', color: 'from-purple-500 to-pink-500' },
    { id: 2, name: 'Image Creator', icon: '🎨', users: '1.8K', trend: '+28%', color: 'from-blue-500 to-cyan-500' },
    { id: 3, name: 'Code Assistant', icon: '💻', users: '3.1K', trend: '+42%', color: 'from-green-500 to-emerald-500' },
    { id: 4, name: 'Data Analyzer', icon: '📊', users: '1.2K', trend: '+9%', color: 'from-orange-500 to-yellow-500' },
    { id: 5, name: 'Market Analysis', icon: '📈', users: '2.8K', trend: '+35%', color: 'from-indigo-500 to-blue-500' },
    { id: 6, name: 'AI Humanizer', icon: '👤', users: '1.5K', trend: '+22%', color: 'from-rose-500 to-pink-500' },
    { id: 7, name: 'Document Converter', icon: '📄', users: '2.1K', trend: '+18%', color: 'from-amber-500 to-orange-500' },
    { id: 8, name: 'SEO Optimizer', icon: '🔍', users: '1.9K', trend: '+31%', color: 'from-teal-500 to-green-500' },
    { id: 9, name: 'Social Media Manager', icon: '📱', users: '2.5K', trend: '+25%', color: 'from-pink-500 to-red-500' },
    { id: 10, name: 'Content Summarizer', icon: '📋', users: '1.7K', trend: '+19%', color: 'from-violet-500 to-purple-500' },
    { id: 11, name: 'Speech to Text', icon: '🎤', users: '1.4K', trend: '+12%', color: 'from-cyan-500 to-blue-500' },
    { id: 12, name: 'Translation Tool', icon: '🌍', users: '2.2K', trend: '+26%', color: 'from-lime-500 to-green-500' },
  ];

  // Category-based tools
  const categoryTools = {
    student: [
      { id: 1, name: 'AI Writer', icon: '📝', users: '2.3K', trend: '+15%', color: 'from-purple-500 to-pink-500' },
      { id: 6, name: 'AI Humanizer', icon: '👤', users: '1.5K', trend: '+22%', color: 'from-rose-500 to-pink-500' },
      { id: 3, name: 'Code Assistant', icon: '💻', users: '3.1K', trend: '+42%', color: 'from-green-500 to-emerald-500' },
      { id: 10, name: 'Content Summarizer', icon: '📋', users: '1.7K', trend: '+19%', color: 'from-violet-500 to-purple-500' },
      { id: 11, name: 'Speech to Text', icon: '🎤', users: '1.4K', trend: '+12%', color: 'from-cyan-500 to-blue-500' },
      { id: 12, name: 'Translation Tool', icon: '🌍', users: '2.2K', trend: '+26%', color: 'from-lime-500 to-green-500' },
    ],
    creator: [
      { id: 1, name: 'AI Writer', icon: '📝', users: '2.3K', trend: '+15%', color: 'from-purple-500 to-pink-500' },
      { id: 2, name: 'Image Creator', icon: '🎨', users: '1.8K', trend: '+28%', color: 'from-blue-500 to-cyan-500' },
      { id: 6, name: 'AI Humanizer', icon: '👤', users: '1.5K', trend: '+22%', color: 'from-rose-500 to-pink-500' },
      { id: 9, name: 'Social Media Manager', icon: '📱', users: '2.5K', trend: '+25%', color: 'from-pink-500 to-red-500' },
      { id: 10, name: 'Content Summarizer', icon: '📋', users: '1.7K', trend: '+19%', color: 'from-violet-500 to-purple-500' },
    ],
    business: [
      { id: 5, name: 'Market Analysis', icon: '📈', users: '2.8K', trend: '+35%', color: 'from-indigo-500 to-blue-500' },
      { id: 4, name: 'Data Analyzer', icon: '📊', users: '1.2K', trend: '+9%', color: 'from-orange-500 to-yellow-500' },
      { id: 8, name: 'SEO Optimizer', icon: '🔍', users: '1.9K', trend: '+31%', color: 'from-teal-500 to-green-500' },
      { id: 7, name: 'Document Converter', icon: '📄', users: '2.1K', trend: '+18%', color: 'from-amber-500 to-orange-500' },
      { id: 3, name: 'Code Assistant', icon: '💻', users: '3.1K', trend: '+42%', color: 'from-green-500 to-emerald-500' },
    ],
    marketing: [
      { id: 5, name: 'Market Analysis', icon: '📈', users: '2.8K', trend: '+35%', color: 'from-indigo-500 to-blue-500' },
      { id: 8, name: 'SEO Optimizer', icon: '🔍', users: '1.9K', trend: '+31%', color: 'from-teal-500 to-green-500' },
      { id: 9, name: 'Social Media Manager', icon: '📱', users: '2.5K', trend: '+25%', color: 'from-pink-500 to-red-500' },
      { id: 1, name: 'AI Writer', icon: '📝', users: '2.3K', trend: '+15%', color: 'from-purple-500 to-pink-500' },
      { id: 10, name: 'Content Summarizer', icon: '📋', users: '1.7K', trend: '+19%', color: 'from-violet-500 to-purple-500' },
    ],
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <span className="tooler">Tooler</span>
            <span className="ai">AI</span>
          </div>
          <button
            className="sidebar-toggle"
            onClick={handleSidebarToggle}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="nav-section">
          {sidebarOpen && <div className="section-label">Menu</div>}
          <div className="nav-items">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="nav-item-wrapper">
                  <button
                    className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
                    onClick={() => setActiveNav(item.id)}
                    title={item.tooltip}
                    data-tooltip={item.tooltip}
                  >
                    <Icon size={20} />
                    {sidebarOpen && <span>{item.label}</span>}
                  </button>
                  {!sidebarOpen && <div className="tooltip">{item.tooltip}</div>}
                </div>
              );
            })}
          </div>
        </nav>

        {/* Categories */}
        <nav className="nav-section">
          {sidebarOpen && <div className="section-label">Categories</div>}
          <div className="nav-items">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.id} className="nav-item-wrapper">
                  <button
                    className={`nav-item ${activeCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                    title={cat.tooltip}
                    data-tooltip={cat.tooltip}
                  >
                    <Icon size={20} />
                    {sidebarOpen && <span>{cat.label}</span>}
                  </button>
                  {!sidebarOpen && <div className="tooltip">{cat.tooltip}</div>}
                </div>
              );
            })}
          </div>
        </nav>

        {/* General */}
        <nav className="nav-section">
          {sidebarOpen && <div className="section-label">General</div>}
          <div className="nav-items">
            {generalItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="nav-item-wrapper">
                  <button
                    className="nav-item"
                    title={item.tooltip}
                    data-tooltip={item.tooltip}
                  >
                    <Icon size={20} />
                    {sidebarOpen && <span>{item.label}</span>}
                  </button>
                  {!sidebarOpen && <div className="tooltip">{item.tooltip}</div>}
                </div>
              );
            })}
          </div>
        </nav>

        {/* Account Section */}
        <div className="sidebar-footer">
          <div className="nav-item-wrapper">
            <button className="nav-item upgrade-btn" title="Upgrade" data-tooltip="Upgrade">
              <Star size={20} />
              {sidebarOpen && <span>Upgrade</span>}
            </button>
            {!sidebarOpen && <div className="tooltip">Upgrade</div>}
          </div>
          <div className="nav-item-wrapper">
            <button className="nav-item settings-btn" title="Settings" data-tooltip="Settings">
              <Settings size={20} />
              {sidebarOpen && <span>Settings</span>}
            </button>
            {!sidebarOpen && <div className="tooltip">Settings</div>}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="top-header">
          <div className="header-left">
            <button className="menu-toggle" onClick={handleSidebarToggle}>
              ☰
            </button>
            <div className="logo-small">
              <span className="tooler">Tooler</span>
              <span className="ai">AI</span>
            </div>
          </div>

          <div className="header-right">
            {/* Theme Selector */}
            <div className="theme-dropdown" ref={themeMenuRef}>
              <button
                className="icon-btn theme-btn"
                onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                title="Theme"
              >
                🌗
              </button>
              {themeMenuOpen && (
                <div className="theme-menu active">
                  <div
                    className="theme-item"
                    onClick={() => handleThemeChange("auto")}
                    data-theme="auto"
                  >
                    Auto
                  </div>
                  <div
                    className="theme-item"
                    onClick={() => handleThemeChange("light")}
                    data-theme="light"
                  >
                    Light
                  </div>
                  <div
                    className="theme-item"
                    onClick={() => handleThemeChange("dark")}
                    data-theme="dark"
                  >
                    Dark
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="profile-wrapper" ref={profileMenuRef}>
              <button
                className="profile-btn"
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                title="Profile"
              >
                👤
              </button>
              {profileMenuOpen && (
                <div className="profile-menu active">
                  <div className="profile-info">
                    <strong>User Name</strong>
                    <span>Free Plan</span>
                  </div>

                  <div className="divider"></div>

                  <div className="menu-item">💳 Credits: 120 left</div>
                  <div className="menu-item">🚀 Upgrade Plan</div>
                  <div className="menu-item">⚙️ Settings</div>

                  <div className="divider"></div>

                  <div className="menu-item logout">🚪 Logout</div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Welcome to the future of productivity</span>
            </div>
            <h1>Create Amazing with ToolerAI</h1>
            <p>Your all-in-one AI workspace for work, creativity, and innovation</p>
            <div className="hero-buttons">
              <button className="hero-btn primary">
                <span>Get Started</span>
                <ArrowRight size={18} />
              </button>
              <button className="hero-btn secondary">Explore Features</button>
            </div>
          </div>
        </section>

        {/* Featured Tools */}
        <section className="featured-section">
          <h2>Featured Tools</h2>
          <div className="featured-grid">
            {features.map((feature) => (
              <div
                key={feature.id}
                className={`featured-card bg-gradient-to-br ${feature.color}`}
                onMouseEnter={() => setHoveredCard(feature.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="featured-card-inner">
                  <div className="card-glow"></div>
                  <div className="card-content">
                    <div className="card-icon">
                      <span className="icon-badge">{feature.emoji}</span>
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                    <button className="card-action">
                      Explore <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trending Tools */}
        <section className="trending-section">
          <div className="trending-header">
            <h2>Available Tools</h2>
            <span className="category-badge">{categories.find(c => c.id === activeCategory)?.label}</span>
          </div>
          <div className="trending-grid">
            {categoryTools[activeCategory].map((tool) => (
              <div
                key={tool.id}
                className={`tool-card bg-gradient-to-br ${tool.color}`}
                onMouseEnter={() => setHoveredCard(`tool-${tool.id}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="tool-card-inner">
                  <div className="tool-header">
                    <div className="tool-icon">{tool.icon}</div>
                    <div className="tool-trend positive">{tool.trend}</div>
                  </div>
                  <h4>{tool.name}</h4>
                  <p className="tool-users">👥 {tool.users} using</p>
                  <button className="tool-action">Try Now →</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="quick-actions-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions-grid">
            <div className="quick-action-card">
              <div className="qa-icon">📚</div>
              <h4>Documentation</h4>
              <p>Learn how to use ToolerAI</p>
            </div>
            <div className="quick-action-card">
              <div className="qa-icon">🎓</div>
              <h4>Tutorials</h4>
              <p>Step-by-step guides</p>
            </div>
            <div className="quick-action-card">
              <div className="qa-icon">💬</div>
              <h4>Community</h4>
              <p>Join our community</p>
            </div>
            <div className="quick-action-card">
              <div className="qa-icon">🆘</div>
              <h4>Support</h4>
              <p>Get help when you need it</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div>
            <span className="tooler">Tooler</span>
            <span className="ai">AI</span>
          </div>
          <div className="footer-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Docs</a>
            <a href="#">Support</a>
          </div>
        </footer>
      </main>
    </div>
  );
}