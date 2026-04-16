import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BellRing, 
  Users, 
  MapPin, 
  BarChart2, 
  Volume2, 
  Settings, 
  ShieldAlert
} from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { section: 'CONTROL', items: [
      { id: 'dashboard', label: 'Live Dashboard', icon: LayoutDashboard, path: '/' },
      { id: 'alerts', label: 'Alerts', icon: BellRing, path: '/alerts', badge: 3 },
      { id: 'resources', label: 'Resources', icon: Users, path: '/resources' },
    ]},
    { section: 'OPERATIONS', items: [
      { id: 'evacuation', label: 'Evacuation', icon: MapPin, path: '/evacuation' },
      { id: 'analytics', label: 'Analytics', icon: BarChart2, path: '/analytics' },
    ]},
    { section: 'SYSTEM', items: [
      { id: 'voice', label: 'Voice System', icon: Volume2, path: '/voice' },
      { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
    ]}
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">
          <ShieldAlert size={20} />
        </div>
        <div className="logo-text">
          <h1>CrisisSync</h1>
          <span>AI 360° Control</span>
        </div>
      </div>
      
      <div className="system-status">
        <div className="status-dot"></div>
        SYSTEM ONLINE
      </div>

      <nav className="sidebar-nav">
        {navItems.map((group) => (
          <div key={group.section} className="nav-section">
            <div className="nav-label">{group.section}</div>
            {group.items.map((item) => {
              const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
              const Icon = item.icon;
              return (
                <Link 
                  to={item.path} 
                  key={item.id} 
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                  <span>{item.label}</span>
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-avatar">
          <div className="avatar-img">MW</div>
          <div className="avatar-status">
            <ShieldAlert size={8} />
          </div>
        </div>
        <div className="user-info">
          <span className="user-name">Marcus Webb</span>
          <span className="user-role">Safety Director</span>
        </div>
      </div>
    </aside>
  );
}
