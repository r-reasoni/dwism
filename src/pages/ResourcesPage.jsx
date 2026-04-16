import { Users, RefreshCw, ChevronDown, ChevronUp, Flame, HeartPulse, ShieldAlert, Activity, MapPin, Clock, AlertTriangle, User, ArrowDownRight, Circle } from 'lucide-react';
import React, { useState } from 'react';

const staffList = [
  { initials: 'AO', color: 'var(--color-accent-red)', name: 'Aisha Okonkwo', role: 'Security', dest: '→ Ballroom A', status: 'Responding', statusColor: 'var(--color-accent-red)' },
  { initials: 'RP', color: 'var(--color-status-green)', name: 'Raj Patel', role: 'Security', dest: 'Ballroom A', status: 'On Site', statusColor: 'var(--color-status-green)' },
  { initials: 'EV', color: 'var(--color-status-amber)', name: 'Elena Vasquez', role: 'Medical', dest: '→ Fitness Center', status: 'En Route', statusColor: 'var(--color-status-amber)' },
  { initials: 'JO', color: 'var(--color-status-amber)', name: 'James Osei', role: 'Security', dest: '→ Main Lobby', status: 'En Route', statusColor: 'var(--color-status-amber)' },
  { initials: 'YT', color: 'var(--color-status-amber)', name: 'Yuki Tanaka', role: 'Security', dest: '→ Room 512', status: 'En Route', statusColor: 'var(--color-status-amber)' },
  { initials: 'MD', color: 'var(--color-text-secondary)', name: 'Marcus Diallo', role: 'Security', dest: 'Staff Room A', status: 'Standby', statusColor: 'var(--color-text-secondary)' },
  { initials: 'KM', color: 'var(--color-accent-red)', name: 'Kofi Mensah', role: 'Security', dest: '→ Ballroom A', status: 'Responding', statusColor: 'var(--color-accent-red)' },
  { initials: 'PN', color: 'var(--color-status-green)', name: 'Priya Nair', role: 'Concierge', dest: 'Main Lobby', status: 'On Site', statusColor: 'var(--color-status-green)' },
  { initials: 'DK', color: 'var(--color-status-green)', name: 'Darius Kim', role: 'Medical', dest: 'Fitness Center', status: 'On Site', statusColor: 'var(--color-status-green)' },
  { initials: 'FA', color: 'var(--color-status-green)', name: 'Fatima Al-Hassan', role: 'Security', dest: 'Floor 3 Corridor', status: 'Patrolling', statusColor: 'var(--color-status-green)' },
  { initials: 'OF', color: 'var(--color-text-secondary)', name: 'Owen Fitzgerald', role: 'Maintenance', dest: 'Staff Canteen', status: 'On Break', statusColor: 'var(--color-text-secondary)' },
  { initials: 'NA', color: 'var(--color-bg-base)', name: 'Nia Adeyemi', role: 'Security', dest: 'Off Property', status: 'Off Duty', statusColor: 'var(--color-border)' },
];

export default function ResourcesPage() {
  const [expandedCard, setExpandedCard] = useState(1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
      
      {/* Header */}
      <div className="top-bar" style={{ padding: '24px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(33, 150, 243, 0.1)', color: 'var(--color-status-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(33, 150, 243, 0.3)' }}>
            <Users size={20} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Resource Allocation</h2>
            <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>DPAA algorithm output · Greedy nearest-staff assignment</div>
          </div>
        </div>
        <button className="btn" style={{ background: 'rgba(33, 150, 243, 0.1)', color: 'var(--color-status-blue)', borderColor: 'rgba(33, 150, 243, 0.3)' }}>
          <RefreshCw size={14} /> Re-Optimize DPAA
        </button>
      </div>

      <div style={{ padding: '24px 32px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
         
         {/* Top Stats Row */}
         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {/* Zone Coverage */}
            <div className="dashboard-card" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px' }}>
               <div style={{ position: 'relative', width: '56px', height: '56px', borderRadius: '50%', background: `conic-gradient(var(--color-status-yellow) 87%, var(--color-bg-base) 0)` }}>
                  <div style={{ position: 'absolute', inset: '4px', background: 'var(--color-bg-panel)', borderRadius: '50%' }}></div>
               </div>
               <div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' }}>Zone Coverage</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                     <span style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-status-yellow)', lineHeight: 1 }}>87%</span>
                     <span style={{ fontSize: '11px', color: 'var(--color-accent-red)' }}><ArrowDownRight size={10} style={{ display: 'inline' }}/> -4% vs 1h ago</span>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>Target: 95%</div>
               </div>
            </div>

            {/* Avg Response */}
            <div className="dashboard-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Avg Response</div>
                  <Clock size={16} color="var(--color-status-teal)" />
               </div>
               <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-status-teal)', lineHeight: 1, marginBottom: '8px' }}>2m 34s</div>
               <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>SLA: {'<3m 00s'} &nbsp;<span style={{ color: 'var(--color-status-green)' }}>&#10003;</span></div>
            </div>

            {/* Staff Active */}
            <div className="dashboard-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Staff Active</div>
                  <Users size={16} color="var(--color-status-blue)" />
               </div>
               <div style={{ fontSize: '24px', fontWeight: 700, color: 'white', lineHeight: 1, marginBottom: '8px' }}>7 <span style={{ fontSize: '14px', color: 'var(--color-text-tertiary)' }}>/ 12</span></div>
               <div style={{ width: '100%', height: '4px', background: 'var(--color-bg-base)', borderRadius: '2px' }}>
                  <div style={{ width: '58%', height: '100%', background: 'var(--color-status-blue)', borderRadius: '2px' }}></div>
               </div>
            </div>

            {/* Unassigned */}
            <div className="dashboard-card" style={{ background: 'var(--color-accent-red-dark)', border: '1px solid rgba(229,57,53,0.3)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div style={{ fontSize: '11px', color: '#ff4a4a', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Unassigned</div>
                  <AlertTriangle size={16} color="var(--color-accent-red)" />
               </div>
               <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-accent-red)', lineHeight: 1, marginBottom: '8px' }}>1</div>
               <div style={{ fontSize: '11px', color: '#ff4a4a', fontWeight: 600 }}>&#9888; Requires assignment</div>
               <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>Last opti: 13:19:02</div>
            </div>
         </div>

         {/* Layout Split */}
         <div style={{ display: 'flex', gap: '24px', flex: 1, overflow: 'hidden' }}>
            
            {/* Main Area (75%) */}
            <div style={{ flex: '3', display: 'flex', flexDirection: 'column', gap: '20px', overflowY: 'auto', paddingRight: '4px' }}>
               
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
                  <div>
                     <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Active Assignments</h3>
                     <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>DPAA · Greedy nearest-staff</div>
                  </div>
                  <button className="badge" style={{ background: 'var(--color-bg-panel)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)', padding: '6px 12px', cursor: 'pointer' }}>
                     4 events | 8 staff deployed
                  </button>
               </div>

               {/* CARD 1 (EXPANDED) */}
               <div className="dashboard-card" style={{ padding: '0', border: '1px solid var(--color-border)', overflow: 'hidden', borderLeft: '3px solid var(--color-accent-red)' }}>
                  {/* Header Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', cursor: 'pointer', background: expandedCard === 1 ? 'var(--color-bg-panel-hover)' : 'var(--color-bg-panel)' }} onClick={() => setExpandedCard(expandedCard === 1 ? 0 : 1)}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <Flame size={18} color="var(--color-accent-red)" />
                        <div>
                           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                              <span style={{ fontSize: '15px', fontWeight: 600 }}>Fire — Ballroom A · Floor 1</span>
                              <span className="badge badge-high" style={{ fontSize: '9px' }}>HIGH</span>
                           </div>
                        </div>
                     </div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                           <Clock size={12} color="var(--color-text-secondary)" /> ETA: <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>1m 22s</span>
                        </div>
                        <div style={{ color: 'var(--color-text-secondary)' }}>3 staff</div>
                        <div style={{ color: 'var(--color-status-green)', fontWeight: 600 }}>Coverage: 94%</div>
                        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-status-purple)', fontWeight: 600 }}>DPAA: 87</div>
                        <div style={{ display: 'flex', gap: '4px' }}>
                           <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-bg-base)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700 }}>RP</div>
                           <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-bg-base)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700 }}>AO</div>
                           <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-bg-base)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700 }}>KM</div>
                        </div>
                        <ChevronUp size={16} color="var(--color-text-secondary)" />
                     </div>
                  </div>

                  {/* Expanded Content */}
                  {expandedCard === 1 && (
                     <div style={{ padding: '0', borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-base)' }}>
                        {/* DPAA Breakdown */}
                        <div style={{ padding: '16px 20px', borderBottom: '1px dashed var(--color-border)' }}>
                           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                              <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>DPAA Score Breakdown</span>
                              <span style={{ fontSize: '16px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-status-purple)' }}>87/100</span>
                           </div>
                           <div style={{ width: '100%', height: '8px', borderRadius: '4px', display: 'flex', overflow: 'hidden', marginBottom: '8px' }}>
                              <div style={{ width: '26%', background: 'var(--color-accent-red)' }} title="Severity: 26"></div>
                              <div style={{ width: '22%', background: 'var(--color-status-amber)' }} title="People: 22"></div>
                              <div style={{ width: '17%', background: 'var(--color-status-blue)' }} title="Distance: 17"></div>
                              <div style={{ width: '13%', background: 'var(--color-status-purple)' }} title="Density: 13"></div>
                              <div style={{ width: '9%', background: 'var(--color-status-green)' }} title="Risk Spread: 9"></div>
                           </div>
                           <div style={{ display: 'flex', gap: '16px', fontSize: '10px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                              <span style={{ color: 'var(--color-accent-red)' }}>Severity (26)</span>
                              <span style={{ color: 'var(--color-status-amber)' }}>People (22)</span>
                              <span style={{ color: 'var(--color-status-blue)' }}>Distance (17)</span>
                              <span style={{ color: 'var(--color-status-purple)' }}>Density (13)</span>
                              <span style={{ color: 'var(--color-status-green)' }}>Risk (9)</span>
                           </div>
                        </div>

                        {/* Staff Rows */}
                        <div>
                           {/* Row: RP */}
                           <div style={{ display: 'flex', alignItems: 'center', padding: '12px 20px', borderBottom: '1px solid var(--color-border)' }}>
                              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--color-bg-panel)', border: '1px solid var(--color-status-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: 'var(--color-text-primary)' }}>RP</div>
                              <div style={{ width: '140px', fontSize: '13px', fontWeight: 600, marginLeft: '12px' }}>Raj Patel</div>
                              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                                 <MapPin size={12} /> E-Wing Corridor &rarr; Ballroom A
                              </div>
                              <div style={{ width: '60px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-text-secondary)' }}>42m</div>
                              <div style={{ width: '80px', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600 }}>0m 48s</div>
                              <div style={{ width: '100px', display: 'flex', justifyContent: 'flex-end' }}>
                                 <span className="badge badge-low" style={{ background: 'rgba(76,175,80,0.1)', color: 'var(--color-status-green)', border: '1px solid rgba(76,175,80,0.3)' }}>On Site</span>
                              </div>
                           </div>
                           
                           {/* Row: AO */}
                           <div style={{ display: 'flex', alignItems: 'center', padding: '12px 20px', borderBottom: '1px solid var(--color-border)' }}>
                              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--color-bg-panel)', border: '1px solid var(--color-status-amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: 'var(--color-text-primary)' }}>AO</div>
                              <div style={{ width: '140px', fontSize: '13px', fontWeight: 600, marginLeft: '12px' }}>Aisha Okonkwo</div>
                              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                                 <MapPin size={12} /> Main Lobby &rarr; Ballroom A
                              </div>
                              <div style={{ width: '60px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-text-secondary)' }}>78m</div>
                              <div style={{ width: '80px', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600 }}>1m 22s</div>
                              <div style={{ width: '100px', display: 'flex', justifyContent: 'flex-end' }}>
                                 <span className="badge badge-med" style={{ border: '1px solid rgba(251,140,0,0.3)' }}>En Route</span>
                              </div>
                           </div>

                           {/* Row: KM */}
                           <div style={{ display: 'flex', alignItems: 'center', padding: '12px 20px' }}>
                              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--color-bg-panel)', border: '1px solid var(--color-status-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: 'var(--color-text-primary)' }}>KM</div>
                              <div style={{ width: '140px', fontSize: '13px', fontWeight: 600, marginLeft: '12px' }}>Kofi Mensah</div>
                              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                                 <MapPin size={12} /> Staff Room B &rarr; Ballroom A
                              </div>
                              <div style={{ width: '60px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-text-secondary)' }}>110m</div>
                              <div style={{ width: '80px', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600 }}>2m 05s</div>
                              <div style={{ width: '100px', display: 'flex', justifyContent: 'flex-end' }}>
                                 <span className="badge" style={{ background: 'rgba(33,150,243,0.1)', color: 'var(--color-status-blue)', border: '1px solid rgba(33,150,243,0.3)' }}>Dispatched</span>
                              </div>
                           </div>
                        </div>
                     </div>
                  )}
               </div>

               {/* CARD 2 (COLLAPSED) */}
               <div className="dashboard-card" style={{ padding: '16px 20px', borderLeft: '3px solid var(--color-status-amber)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }} onClick={() => setExpandedCard(2)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                     <Users size={18} color="var(--color-status-amber)" />
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 600 }}>Crowd — Main Lobby · Floor 1</span>
                        <span className="badge badge-med" style={{ fontSize: '9px' }}>MED</span>
                     </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '12px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-text-secondary)' }}>ETA: <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-text-primary)' }}>2m 10s</span></div>
                     <div style={{ color: 'var(--color-text-secondary)' }}>2 staff</div>
                     <div style={{ color: 'var(--color-status-green)', fontWeight: 600 }}>Coverage: 78%</div>
                     <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-tertiary)' }}>DPAA: 61</div>
                     <div style={{ display: 'flex', gap: '4px' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-bg-base)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700 }}>JO</div>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-bg-base)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700 }}>PN</div>
                     </div>
                     <ChevronDown size={16} color="var(--color-text-secondary)" />
                  </div>
               </div>

               {/* CARD 3 (COLLAPSED) */}
               <div className="dashboard-card" style={{ padding: '16px 20px', borderLeft: '3px solid var(--color-status-blue)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }} onClick={() => setExpandedCard(3)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                     <HeartPulse size={18} color="var(--color-status-blue)" />
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 600 }}>Medical — Room 512 · Floor 5</span>
                        <span className="badge badge-low" style={{ background: 'rgba(33,150,243,0.1)', color: 'var(--color-status-blue)' }}>LOW</span>
                     </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '12px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-text-secondary)' }}>ETA: <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-text-primary)' }}>3m 45s</span></div>
                     <div style={{ color: 'var(--color-text-secondary)' }}>1 staff</div>
                     <div style={{ color: 'var(--color-status-amber)', fontWeight: 600 }}>Coverage: 62%</div>
                     <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-tertiary)' }}>DPAA: 34</div>
                     <div style={{ display: 'flex', gap: '4px' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-bg-base)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700 }}>YT</div>
                     </div>
                     <ChevronDown size={16} color="var(--color-text-secondary)" />
                  </div>
               </div>

               {/* CARD 4 (COLLAPSED) */}
               <div className="dashboard-card" style={{ padding: '16px 20px', borderLeft: '3px solid var(--color-status-amber)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }} onClick={() => setExpandedCard(4)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                     <HeartPulse size={18} color="var(--color-status-amber)" />
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 600 }}>Medical — Fitness Center · Floor 2</span>
                        <span className="badge badge-med">MED</span>
                     </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '12px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-text-secondary)' }}>ETA: <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-text-primary)' }}>1m 55s</span></div>
                     <div style={{ color: 'var(--color-text-secondary)' }}>2 staff</div>
                     <div style={{ color: 'var(--color-status-green)', fontWeight: 600 }}>Coverage: 81%</div>
                     <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-tertiary)' }}>DPAA: 67</div>
                     <div style={{ display: 'flex', gap: '4px' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-bg-base)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700 }}>EV</div>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-bg-base)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 700 }}>DK</div>
                     </div>
                     <ChevronDown size={16} color="var(--color-text-secondary)" />
                  </div>
               </div>

               {/* UNASSIGNED ALERTS SECTION */}
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '16px', marginBottom: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-accent-red)' }}></div>
                  <h3 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-accent-red)', letterSpacing: '1px', textTransform: 'uppercase' }}>Unassigned Alerts — Requires Immediate Action</h3>
               </div>
               
               <div className="dashboard-card" style={{ padding: '16px 20px', borderLeft: '3px solid var(--color-accent-red)', background: 'var(--color-accent-red-dark)', borderTop: '1px solid rgba(229,57,53,0.3)', borderRight: '1px solid rgba(229,57,53,0.3)', borderBottom: '1px solid rgba(229,57,53,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                     < Flame size={18} color="var(--color-accent-red)" />
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Fire — Parking Level · Floor 0</span>
                        <div style={{ fontSize: '12px', color: '#ff4a4a', fontFamily: 'var(--font-mono)' }}>DPAA: 58 · MED priority · <span style={{ fontWeight: 700 }}>No staff assigned</span></div>
                     </div>
                  </div>
                  <button className="btn" style={{ background: 'var(--color-accent-red)', color: 'white', border: 'none', padding: '8px 20px' }}>Assign</button>
               </div>

            </div>

            {/* Right Panel (25%) */}
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', background: 'var(--color-bg-panel)', border: '1px solid var(--color-border)', borderRadius: '12px', overflow: 'hidden' }}>
               
               <div style={{ padding: '20px', borderBottom: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                     <h3 style={{ fontSize: '16px', fontWeight: 600 }}>Staff Availability</h3>
                     <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>12 total · <span style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>2 available</span></span>
                  </div>

                  {/* Filter Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                     <button className="badge" style={{ background: 'var(--color-text-primary)', color: 'var(--color-bg-base)', border: 'none' }}>All 12</button>
                     <button className="badge" style={{ background: 'rgba(229,57,53,0.1)', color: 'var(--color-accent-red)', border: '1px solid rgba(229,57,53,0.3)' }}>Responding 2</button>
                     <button className="badge" style={{ background: 'rgba(76,175,80,0.1)', color: 'var(--color-status-green)', border: '1px solid rgba(76,175,80,0.3)' }}>On Site 3</button>
                     <button className="badge" style={{ background: 'rgba(251,140,0,0.1)', color: 'var(--color-status-amber)', border: '1px solid rgba(251,140,0,0.3)' }}>En Route 3</button>
                     <button className="badge" style={{ background: 'transparent', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)' }}>Standby 1</button>
                     <button className="badge" style={{ background: 'rgba(76,175,80,0.05)', color: 'var(--color-status-green)', border: '1px solid rgba(76,175,80,0.2)' }}>Patrolling 1</button>
                     <button className="badge" style={{ background: 'transparent', color: 'var(--color-text-tertiary)', border: '1px solid var(--color-border)' }}>On Break 1</button>
                     <button className="badge" style={{ background: 'var(--color-bg-base)', color: 'var(--color-text-tertiary)', border: '1px dotted var(--color-border)' }}>Off Duty 1</button>
                  </div>
               </div>

               {/* Staff List */}
               <div style={{ flex: 1, overflowY: 'auto' }}>
                  {staffList.map((staff, i) => (
                     <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '16px', borderBottom: '1px solid var(--color-border)', gap: '12px' }}>
                        <div style={{ position: 'relative' }}>
                           <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--color-bg-base)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                              {staff.initials}
                           </div>
                           <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', width: '12px', height: '12px', borderRadius: '50%', background: staff.color, border: '2px solid var(--color-bg-panel)' }}></div>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>{staff.name}</span>
                              <span style={{ fontSize: '9px', background: 'var(--color-bg-base)', padding: '2px 4px', borderRadius: '4px', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>{staff.role}</span>
                           </div>
                           <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {staff.dest}
                           </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                           <span style={{ fontSize: '10px', fontWeight: 600, color: staff.statusColor }}>{staff.status}</span>
                           <ChevronDown size={14} color="var(--color-text-tertiary)" style={{ cursor: 'pointer' }} />
                        </div>
                     </div>
                  ))}
               </div>

               <div style={{ padding: '16px', background: 'var(--color-bg-base)', borderTop: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', gap: '8px', fontSize: '12px', justifyContent: 'center' }}>
                     <span style={{ color: 'var(--color-status-amber)', fontWeight: 600 }}>8 Deployed</span>
                     <span style={{ color: 'var(--color-border)' }}>|</span>
                     <span style={{ color: 'var(--color-status-blue)', fontWeight: 600 }}>2 Available</span>
                     <span style={{ color: 'var(--color-border)' }}>|</span>
                     <span style={{ color: 'var(--color-text-tertiary)' }}>2 Off/break</span>
                  </div>
               </div>

            </div>

         </div>

      </div>
    </div>
  );
}
