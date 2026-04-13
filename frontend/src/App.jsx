import { useState } from 'react';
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
} from 'lucide-react';
import './App.css';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState('home');

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'workspace', label: 'Workspace', icon: Compass },
  ];

  const categories = [
    { id: 'student', label: 'Student', icon: Lightbulb },
    { id: 'creator', label: 'Creator', icon: Star },
    { id: 'business', label: 'Business', icon: Users },
    { id: 'marketing', label: 'Marketing', icon: TrendingUp },
  ];

  const generalItems = [
    { id: 'history', label: 'History', icon: Clock },
    { id: 'saved', label: 'Saved', icon: Bookmark },
  ];

  const features = [
    {
      id: 1,
      title: 'Create something amazing',
      description: 'Build awesome tools and templates',
      icon: Lightbulb,
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 2,
      title: 'Manage your tools',
      description: 'Organize and customize your workspace',
      icon: Settings,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 3,
      title: 'Boost productivity',
      description: 'Accelerate your workflow with AI',
      icon: Zap,
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-icon">🚀</span>
            {sidebarOpen && <h1 className="logo-text">ToolerAI</h1>}
          </div>
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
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
                <button
                  key={item.id}
                  className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
                  onClick={() => setActiveNav(item.id)}
                  title={item.label}
                >
                  <Icon size={20} />
                  {sidebarOpen && <span>{item.label}</span>}
                </button>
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
                <button
                  key={cat.id}
                  className="nav-item"
                  title={cat.label}
                >
                  <Icon size={20} />
                  {sidebarOpen && <span>{cat.label}</span>}
                </button>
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
                <button
                  key={item.id}
                  className="nav-item"
                  title={item.label}
                >
                  <Icon size={20} />
                  {sidebarOpen && <span>{item.label}</span>}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Account Section */}
        <div className="sidebar-footer">
          <button className="upgrade-btn">
            <Star size={18} />
            {sidebarOpen && <span>Upgrade</span>}
          </button>
          <button className="settings-btn" title="Settings">
            <Settings size={20} />
            {sidebarOpen && <span>Settings</span>}
          </button>
          <button className="logout-btn" title="Logout">
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="top-header">
          <div className="header-left">
            <h2>ToolerAI</h2>
          </div>
          <div className="header-right">
            <select className="theme-selector" defaultValue="auto">
              <option value="light">☀️ Light</option>
              <option value="dark">🌙 Dark</option>
              <option value="auto">⚙️ Auto</option>
            </select>
            <button className="profile-btn">👤</button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to ToolerAI</h1>
            <p className="hero-subtitle">Your all-in-one AI tool workspace.</p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="features-section">
          <div className="features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.id} className={`feature-card bg-gradient-${feature.color}`}>
                  <div className="feature-header">
                    <div className={`feature-icon-wrapper gradient-${feature.color}`}>
                      <Icon size={32} />
                    </div>
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  <button className="feature-btn">
                    Get Started →
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quick Links Section */}
        <section className="quick-links-section">
          <div className="quick-links-content">
            <div className="quick-link-group">
              <h4 className="quick-link-title">📚 Documentation</h4>
              <p className="quick-link-desc">Learn how to use ToolerAI to its fullest potential</p>
              <div className="link-buttons">
                <a href="#" className="link-btn">Read Docs</a>
                <a href="#" className="link-btn">View Tutorials</a>
              </div>
            </div>
            <div className="quick-link-group">
              <h4 className="quick-link-title">🔗 Resources</h4>
              <p className="quick-link-desc">Access helpful resources and community support</p>
              <div className="link-buttons">
                <a href="#" className="link-btn">Help Center</a>
                <a href="#" className="link-btn">Community</a>
                <a href="#" className="link-btn">API Docs</a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="app-footer">
          <div className="footer-content">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms</a>
            <a href="#" className="footer-link">Docs</a>
            <a href="#" className="footer-link">Support</a>
          </div>
        </footer>
      </main>
    </div>
  );
}