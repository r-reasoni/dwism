import { BellRing, Filter, Flame, HeartPulse, Users, AlertTriangle, RefreshCw, MoreHorizontal, Activity, Camera, Check, Clock, Maximize2, Search, SlidersHorizontal, ChevronDown, MonitorStop, CircleAlert, MonitorDot } from 'lucide-react';
import React, { useState } from 'react';

const fullAlertsData = [
  { id: 'alert-003', type: 'Medical', typeIcon: HeartPulse, typeColor: 'var(--color-status-purple)', location: 'Room 512', floor: 'Floor 5', priority: 'LOW', fafs: 0.58, fafsLabel: 'VRFY', dpaa: 34, sources: [{icon: Activity, label: 'pb-512', color: 'var(--color-status-amber)'}], status: 'Validating', statusColor: 'var(--color-status-yellow)', time: '13:20:14' },
  { id: 'alert-001', type: 'Fire', typeIcon: Flame, typeColor: 'var(--color-accent-red)', location: 'Ballroom A', floor: 'Floor 1', priority: 'HIGH', fafs: 0.91, fafsLabel: 'CONF', dpaa: 87, sources: [{icon: Camera, label: 'cam-12', color: 'var(--color-status-teal)'}, {icon: Activity, label: 'smk-04', color: 'var(--color-status-green)'}, {icon: Volume2, label: 'va-01', color: 'var(--color-status-yellow)'}], status: 'Responding', statusColor: 'var(--color-accent-red)', time: '13:18:44' },
  { id: 'alert-002', type: 'Crowd', typeIcon: Users, typeColor: 'var(--color-status-amber)', location: 'Main Lobby', floor: 'Floor 1', priority: 'MED', fafs: 0.76, fafsLabel: 'VRFY', dpaa: 61, sources: [{icon: Camera, label: 'cam-01', color: 'var(--color-status-teal)'}, {icon: Activity, label: 'occ-02', color: 'var(--color-status-green)'}], status: 'Monitoring', statusColor: 'var(--color-status-blue)', time: '13:11:17' },
  { id: 'alert-007', type: 'Medical', typeIcon: HeartPulse, typeColor: 'var(--color-status-purple)', location: 'Fitness Center', floor: 'Floor 2', priority: 'MED', fafs: 0.82, fafsLabel: 'CONF', dpaa: 67, sources: [{icon: Activity, label: 'pb-gym1', color: 'var(--color-status-amber)'}, {icon: Activity, label: 'bio-01', color: 'var(--color-status-purple)'}], status: 'Responding', statusColor: 'var(--color-accent-red)', time: '13:05:22' },
  { id: 'alert-005', type: 'Panic', typeIcon: CircleAlert, typeColor: 'var(--color-accent-red)', location: 'Spa & Wellness', floor: 'Floor 2', priority: 'MED', fafs: 0.65, fafsLabel: 'VRFY', dpaa: 52, sources: [{icon: Activity, label: 'pb-spa1', color: 'var(--color-status-amber)'}, {icon: Volume2, label: 'va-03', color: 'var(--color-status-yellow)'}], status: 'Confirmed', statusColor: 'var(--color-status-purple)', time: '12:55:31' },
  { id: 'alert-010', type: 'Crowd', typeIcon: Users, typeColor: 'var(--color-status-amber)', location: 'Restaurant', floor: 'Floor 1', priority: 'LOW', fafs: 0.52, fafsLabel: 'VRFY', dpaa: 31, sources: [{icon: Camera, label: 'cam-05', color: 'var(--color-status-teal)'}, {icon: Activity, label: 'occ-05', color: 'var(--color-status-green)'}], status: 'Monitoring', statusColor: 'var(--color-status-blue)', time: '12:38:47' },
  { id: 'alert-012', type: 'Fire', typeIcon: Flame, typeColor: 'var(--color-accent-red)', location: 'Parking Level', floor: 'Floor 0', priority: 'MED', fafs: 0.71, fafsLabel: 'VRFY', dpaa: 58, sources: [{icon: Activity, label: 'smk-p1', color: 'var(--color-status-green)'}, {icon: Activity, label: 'smk-p2', color: 'var(--color-status-green)'}], status: 'Confirmed', statusColor: 'var(--color-status-purple)', time: '12:02:39' },
  { id: 'alert-004', type: 'Fire', typeIcon: Flame, typeColor: 'var(--color-accent-red)', location: 'Kitchen', floor: 'Floor 1', priority: 'HIGH', fafs: 0.88, fafsLabel: 'CONF', dpaa: 79, sources: [{icon: Activity, label: 'smk-07', color: 'var(--color-status-green)'}, {icon: Camera, label: 'cam-19', color: 'var(--color-status-teal)'}], status: 'Resolved', statusColor: 'var(--color-status-green)', time: '11:44:02\n11:51:18' },
];

function Volume2(props) { return <MonitorStop {...props}/>; }

export default function AlertsPage() {
  const [filterType, setFilterType] = useState('All Types');

  const alertsData = filterType === 'Fire' 
    ? fullAlertsData.filter(a => a.type === 'Fire') 
    : fullAlertsData;

  const getPriorityClass = (priority) => {
    switch(priority) {
      case 'HIGH': return 'badge-high';
      case 'MED': return 'badge-med';
      case 'LOW': return 'badge-low';
      default: return 'badge-low';
    }
  };

  const getFafsBadgeColor = (label) => {
    switch(label) {
      case 'CONF': return 'var(--color-status-green)';
      case 'VRFY': return 'var(--color-status-amber)';
      case 'LOW': return 'var(--color-accent-red)';
      default: return 'var(--color-text-tertiary)';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: 'var(--color-bg-base)' }}>
      {/* Top Bar (Header) */}
      <div className="top-bar" style={{ padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--color-accent-red-dark)', color: 'var(--color-accent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(229, 57, 53, 0.3)' }}>
            <BellRing size={20} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Alerts — <span style={{ color: 'var(--color-text-secondary)' }}>Event Log</span></h2>
            <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>All detected events · FAFS validated · DPAA scored</div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div style={{ padding: '24px 32px', flex: 1, overflowY: 'auto' }}>
        
        {/* Filters */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '20px', background: 'var(--color-bg-panel)', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
          <div style={{ position: 'relative', width: '320px' }}>
             <Search size={16} color="var(--color-text-secondary)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
             <input type="text" placeholder="Search location, type, ID..." 
                style={{ width: '100%', backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', borderRadius: '6px', padding: '8px 16px 8px 36px', color: 'var(--color-text-primary)', fontSize: '13px', outline: 'none' }} />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', fontSize: '13px', marginLeft: '16px' }}>
            <Filter size={16} /> Filter:
          </div>
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            style={{ backgroundColor: 'var(--color-bg-base)', border: filterType === 'Fire' ? '1px solid var(--color-accent-red)' : '1px solid var(--color-border)', color: filterType === 'Fire' ? 'var(--color-accent-red)' : 'var(--color-text-primary)', padding: '8px 12px', borderRadius: '6px', fontSize: '13px', outline: 'none', appearance: 'none', cursor: 'pointer', paddingRight: '32px', position: 'relative', backgroundImage: 'url("data:image/svg+xml;utf8,<svg fill=\'none\' stroke=\'%238B949E\' viewBox=\'0 0 24 24\' xmlns=\'http://www.w3.org/2000/svg\'><path stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'></path></svg>")', backgroundRepeat: 'no-repeat', backgroundPositionX: 'calc(100% - 8px)', backgroundPositionY: 'center', backgroundSize: '16px' }}>
            <option value="All Types">All Types</option>
            <option value="Fire">Fire</option>
            <option value="Medical">Medical</option>
            <option value="Crowd">Crowd</option>
            <option value="Panic">Panic</option>
          </select>
          <select style={{ backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)', padding: '8px 12px', borderRadius: '6px', fontSize: '13px', outline: 'none', appearance: 'none', cursor: 'pointer', paddingRight: '32px', backgroundImage: 'url("data:image/svg+xml;utf8,<svg fill=\'none\' stroke=\'%238B949E\' viewBox=\'0 0 24 24\' xmlns=\'http://www.w3.org/2000/svg\'><path stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'></path></svg>")', backgroundRepeat: 'no-repeat', backgroundPositionX: 'calc(100% - 8px)', backgroundPositionY: 'center', backgroundSize: '16px' }}>
            <option>All Priorities</option>
            <option>HIGH</option>
            <option>MED</option>
          </select>
          <select style={{ backgroundColor: 'var(--color-bg-base)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)', padding: '8px 12px', borderRadius: '6px', fontSize: '13px', outline: 'none', appearance: 'none', cursor: 'pointer', paddingRight: '32px', backgroundImage: 'url("data:image/svg+xml;utf8,<svg fill=\'none\' stroke=\'%238B949E\' viewBox=\'0 0 24 24\' xmlns=\'http://www.w3.org/2000/svg\'><path stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'></path></svg>")', backgroundRepeat: 'no-repeat', backgroundPositionX: 'calc(100% - 8px)', backgroundPositionY: 'center', backgroundSize: '16px' }}>
            <option>All Statuses</option>
          </select>
          <button className="btn" style={{ gap: '6px', padding: '8px 16px', background: 'transparent', borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
            <RefreshCw size={14} /> Reset
          </button>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '16px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
            <span>{filterType === 'Fire' ? 4 : 12} events</span>
            <SlidersHorizontal size={14} style={{ cursor: 'pointer' }} />
            <select style={{ backgroundColor: 'transparent', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)', padding: '4px 8px', borderRadius: '4px', outline: 'none', cursor: 'pointer' }}>
              <option>10 / page</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="dashboard-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table">
            <thead style={{ backgroundColor: 'var(--color-bg-panel)', borderBottom: '2px solid var(--color-border)' }}>
              <tr>
                <th style={{ width: '40px', paddingLeft: '24px' }}><input type="checkbox" style={{ accentColor: 'var(--color-accent-red)' }} /></th>
                <th>ID</th>
                <th>TYPE</th>
                <th>LOCATION <ChevronDown size={12} style={{ display: 'inline', opacity: 0.5 }}/></th>
                <th>PRIORITY <ChevronDown size={12} style={{ display: 'inline', opacity: 0.5 }}/></th>
                <th>FAFS SCORE <ChevronDown size={12} style={{ display: 'inline', opacity: 0.5 }}/></th>
                <th>DPAA <ChevronDown size={12} style={{ display: 'inline', opacity: 0.5 }}/></th>
                <th>SOURCES</th>
                <th>STATUS</th>
                <th>TIME <ChevronDown size={12} style={{ display: 'inline', opacity: 0.5 }}/></th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {alertsData.map((alert, i) => {
                const TypeIcon = alert.typeIcon;
                return (
                  <tr key={i}>
                    <td style={{ paddingLeft: '24px' }}><input type="checkbox" style={{ accentColor: 'var(--color-accent-red)' }} /></td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{alert.id}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: alert.typeColor, fontSize: '11px', fontWeight: 600, background: `color-mix(in srgb, ${alert.typeColor} 15%, transparent)`, padding: '4px 8px', borderRadius: '9999px', width: 'fit-content', border: `1px solid color-mix(in srgb, ${alert.typeColor} 30%, transparent)` }}>
                        <TypeIcon size={12} /> {alert.type}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{alert.location}</span>
                        <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{alert.floor}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${getPriorityClass(alert.priority)}`}>{alert.priority}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, color: 'var(--color-text-primary)' }}>{alert.fafs.toFixed(2)}</span>
                        <div style={{ width: '40px', height: '4px', backgroundColor: 'var(--color-bg-base)', borderRadius: '2px', overflow: 'hidden' }}>
                          <div style={{ width: `${alert.fafs * 100}%`, height: '100%', backgroundColor: alert.fafsLabel === 'CONF' ? 'var(--color-status-green)' : alert.fafsLabel === 'VRFY' ? 'var(--color-status-amber)' : 'var(--color-accent-red)' }}></div>
                        </div>
                        <span style={{ fontSize: '9px', color: getFafsBadgeColor(alert.fafsLabel), fontFamily: 'var(--font-mono)', fontWeight: 700, paddingTop: '1px' }}>{alert.fafsLabel}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '12px', color: 'var(--color-text-primary)' }}>{alert.dpaa}</span>
                        <div style={{ width: '24px', height: '4px', backgroundColor: 'var(--color-bg-base)', borderRadius: '2px', overflow: 'hidden' }}>
                          <div style={{ width: `${alert.dpaa}%`, height: '100%', backgroundColor: 'var(--color-status-purple)' }}></div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {alert.sources.map((src, idx) => {
                          const SrcIcon = src.icon;
                          const bgColor = `color-mix(in srgb, ${src.color} 15%, transparent)`;
                          return (
                            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '2px 6px', borderRadius: '4px', border: `1px solid color-mix(in srgb, ${src.color} 25%, transparent)`, fontSize: '10px', backgroundColor: bgColor, color: src.color, fontWeight: 600 }}>
                              <SrcIcon size={10} style={{ strokeWidth: 3 }}/> {src.label}
                            </div>
                          )
                        })}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', padding: '4px 8px', borderRadius: '6px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-base)', width: 'fit-content', fontSize: '11px', fontWeight: 600, color: 'var(--color-text-primary)', cursor: 'pointer' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: alert.statusColor }}></div>
                          {alert.status}
                        </div>
                        <ChevronDown size={12} color="var(--color-text-secondary)" />
                      </div>
                    </td>
                    <td>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                        {alert.time.split('\n').map((l, lIdx) => <div key={lIdx}>{l}</div>)}
                      </div>
                    </td>
                    <td>
                       <button style={{ color: 'var(--color-text-secondary)' }}>
                          <MoreHorizontal size={16} />
                       </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          
          <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)' }}>
             <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                Showing 1-{filterType === 'Fire' ? 4 : 8} of {filterType === 'Fire' ? 4 : 8} events
             </div>
             <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-border)', borderRadius: '6px', background: 'var(--color-bg-base)', color: 'var(--color-text-tertiary)', cursor: 'not-allowed' }}>&lt;</button>
                <button style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-accent-red)', borderRadius: '6px', background: 'var(--color-accent-red)', color: 'white', fontWeight: 600, fontSize: '12px' }}>1</button>
                <button style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-border)', borderRadius: '6px', background: 'var(--color-bg-base)', color: 'var(--color-text-tertiary)' }}>&gt;</button>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
