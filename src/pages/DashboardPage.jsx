import { AlertTriangle, Map as MapIcon, Users, Clock, Wifi, ChevronRight, Volume2, Flame, HeartPulse, Layers, Square, Circle } from 'lucide-react';
import React from 'react';

export default function DashboardPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
      {/* Top Status Bar */}
      <div className="top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-accent-red)', fontWeight: 700, letterSpacing: '1px' }}>
             <div className="status-dot"></div>
             LIVE
           </div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-status-amber)' }}>
             <AlertTriangle size={14} /> 3 Active Alerts
           </div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-status-green)' }}>
             <Wifi size={14} /> 247/247 sensors online
           </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
          <Clock size={14} /> 19:18:23 Wed, 15 Apr 2026
        </div>
      </div>

      {/* Main Content Area Split */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* LEFT PANEL (75%) */}
        <div style={{ flex: '3', display: 'flex', flexDirection: 'column', overflowY: 'hidden', borderRight: '1px solid var(--color-border)' }}>
          
          {/* Header & Controls */}
          <div style={{ padding: '24px 32px 16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Layers size={20} color="var(--color-text-secondary)" />
              <h2 style={{ fontSize: '18px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Floor Map <span style={{ color: 'var(--color-text-tertiary)', fontWeight: 400 }}>· Grand Meridian Hotel</span></h2>
            </div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
               <div style={{ display: 'flex', gap: '4px' }}>
                 {[1,2,3,4,5,6,7,8].map(f => (
                   <button key={f} style={{ width: '28px', height: '28px', borderRadius: '4px', backgroundColor: f === 1 ? 'var(--color-accent-red)' : 'var(--color-bg-base)', border: '1px solid var(--color-border)', color: f === 1 ? 'white' : 'var(--color-text-secondary)', fontSize: '12px', fontWeight: f === 1 ? 700 : 400 }}>{f}</button>
                 ))}
               </div>
               <div style={{ display: 'flex', gap: '8px' }}>
                 <button className="badge badge-med" style={{ padding: '8px 12px', fontSize: '12px', border: '1px solid rgba(251,140,0,0.3)', cursor: 'pointer' }}><Flame size={14} style={{ marginRight: 4 }}/> Heatmap</button>
                 <button className="badge badge-low" style={{ padding: '8px 12px', fontSize: '12px', border: '1px solid rgba(33,150,243,0.3)', cursor: 'pointer', background: 'var(--color-status-blue)', color: 'white' }}><Users size={14} style={{ marginRight: 4 }}/> Staff</button>
               </div>
            </div>
          </div>

          {/* Interactive Floor Plan Grid */}
          <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', padding: '20px 32px 40px 32px', overflowY: 'auto' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.1, zIndex: 0 }}></div>
            
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '24px', flex: 1, justifyContent: 'center' }}>
                
                {/* Row 1 */}
                <div style={{ display: 'flex', width: '100%', gap: '20px', height: '180px', position: 'relative' }}>
                   {/* Lobby */}
                   <div style={{ flex: 1, border: '2px solid var(--color-status-amber)', background: 'rgba(251,140,0,0.1)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-10px', background: 'var(--color-status-amber)', color: '#000', fontSize: '10px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px', letterSpacing: '1px' }}>CROWD</div>
                     <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-bg-base)', border: '2px solid var(--color-status-green)', color: 'var(--color-status-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, marginBottom: '8px', zIndex: 2 }}>AO</div>
                     <span style={{ fontSize: '16px', fontWeight: 600 }}>Main Lobby</span>
                     <span style={{ fontSize: '14px', color: 'var(--color-accent-red)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>142/120</span>
                     
                     <div style={{ position: 'absolute', right: '-35px', top: '50%', transform: 'translateY(-50%)', background: 'var(--color-status-green)', color: '#000', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '0.5px' }}>EXIT A &rarr;</div>
                   </div>

                   {/* Ballroom A */}
                   <div style={{ flex: 1.2, border: '2px solid var(--color-accent-red)', background: 'rgba(229,57,53,0.15)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', boxShadow: '0 0 30px rgba(229,57,53,0.15)' }}>
                     <div style={{ position: 'absolute', top: '-10px', background: 'var(--color-accent-red)', color: 'white', fontSize: '10px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px', letterSpacing: '1px' }}>DANGER</div>
                     <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-bg-base)', border: '2px dashed var(--color-accent-red)', color: 'var(--color-accent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, marginBottom: '8px', zIndex: 2 }}>RP</div>
                     <span style={{ fontSize: '18px', fontWeight: 600 }}>Ballroom A</span>
                     <span style={{ fontSize: '14px', color: '#ff4a4a', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>89/200</span>

                     <div style={{ position: 'absolute', right: '-35px', top: '50%', transform: 'translateY(-50%)', background: 'var(--color-status-green)', color: '#000', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '0.5px' }}>&rarr; EXIT B</div>
                   </div>

                   {/* Restaurant */}
                   <div style={{ flex: 1, border: '1px solid rgba(76,175,80,0.4)', background: 'rgba(76,175,80,0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-10px', background: 'rgba(76,175,80,0.8)', color: '#000', fontSize: '10px', fontWeight: 800, padding: '2px 8px', borderRadius: '4px', letterSpacing: '1px' }}>SAFE</div>
                     <span style={{ fontSize: '16px', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Restaurant</span>
                     <span style={{ fontSize: '13px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>34/80</span>
                   </div>
                </div>

                {/* Row 2 */}
                <div style={{ display: 'flex', width: '100%', gap: '20px', height: '140px' }}>
                   {/* E-Wing */}
                   <div style={{ flex: 1, border: '1px solid rgba(76,175,80,0.4)', background: 'rgba(76,175,80,0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-8px', left: '16px', background: 'rgba(76,175,80,0.8)', color: '#000', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '1px' }}>SAFE</div>
                     <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-secondary)' }}>E-Wing Corridor</span>
                     <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>12/40</span>
                   </div>
                   
                   {/* Pool Deck */}
                   <div style={{ flex: 1.2, border: '1px solid rgba(33,150,243,0.5)', background: 'rgba(33,150,243,0.1)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-8px', left: '16px', background: 'var(--color-status-blue)', color: 'white', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '1px' }}>MONITOR</div>
                     <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: 'var(--color-bg-base)', border: '2px solid var(--color-status-blue)', color: 'var(--color-status-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, marginBottom: '4px', zIndex: 2 }}>JO</div>
                     <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)' }}>Pool Deck</span>
                     <span style={{ fontSize: '12px', color: 'var(--color-status-blue)', fontFamily: 'var(--font-mono)' }}>28/60</span>
                   </div>
                   
                   {/* Fitness Center */}
                   <div style={{ flex: 1, border: '1px solid rgba(76,175,80,0.4)', background: 'rgba(76,175,80,0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-8px', left: '16px', background: 'rgba(76,175,80,0.8)', color: '#000', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '1px' }}>SAFE</div>
                     <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Fitness Center</span>
                     <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>8/30</span>
                   </div>

                   {/* Spa */}
                   <div style={{ flex: 1, border: '1px solid rgba(76,175,80,0.4)', background: 'rgba(76,175,80,0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-8px', left: '16px', background: 'rgba(76,175,80,0.8)', color: '#000', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '1px' }}>SAFE</div>
                     <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: 'var(--color-bg-base)', border: '2px solid var(--color-status-green)', color: 'var(--color-status-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, marginBottom: '4px', zIndex: 2 }}>EV</div>
                     <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Spa & Wellness</span>
                     <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>5/20</span>
                   </div>
                </div>

                {/* Row 3 */}
                <div style={{ display: 'flex', width: '100%', gap: '20px', height: '140px', position: 'relative' }}>
                   {/* Conf 1 */}
                   <div style={{ flex: 1, border: '1px solid rgba(76,175,80,0.4)', background: 'rgba(76,175,80,0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-8px', left: '16px', background: 'rgba(76,175,80,0.8)', color: '#000', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '1px' }}>SAFE</div>
                     <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: 'var(--color-bg-base)', border: '2px solid var(--color-text-secondary)', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, marginBottom: '4px', zIndex: 2 }}>YT</div>
                     <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Conf. Room 1</span>
                     <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>10/25</span>
                   </div>

                   {/* Conf 2 */}
                   <div style={{ flex: 1, border: '1px solid rgba(76,175,80,0.4)', background: 'rgba(76,175,80,0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-8px', left: '16px', background: 'rgba(76,175,80,0.8)', color: '#000', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '1px' }}>SAFE</div>
                     <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Conf. Room 2</span>
                     <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>0/25</span>
                   </div>

                   {/* Kitchen */}
                   <div style={{ flex: 1.2, border: '1px solid rgba(33,150,243,0.5)', background: 'rgba(33,150,243,0.1)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-8px', left: '16px', background: 'var(--color-status-blue)', color: 'white', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '1px' }}>MONITOR</div>
                     <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: 'var(--color-bg-base)', border: '2px solid var(--color-status-blue)', color: 'var(--color-status-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, marginBottom: '4px', zIndex: 2 }}>ME</div>
                     <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-primary)' }}>Kitchen</span>
                     <span style={{ fontSize: '12px', color: 'var(--color-status-blue)', fontFamily: 'var(--font-mono)' }}>14/20</span>
                     
                     <div style={{ position: 'absolute', bottom: '-26px', left: '50%', transform: 'translateX(-50%)', background: 'var(--color-status-green)', color: '#000', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '0.5px' }}>EXIT C &darr;</div>
                   </div>

                   {/* Parking */}
                   <div style={{ flex: 1, border: '1px solid rgba(76,175,80,0.4)', background: 'rgba(76,175,80,0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                     <div style={{ position: 'absolute', top: '-8px', left: '16px', background: 'rgba(76,175,80,0.8)', color: '#000', fontSize: '9px', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', letterSpacing: '1px' }}>SAFE</div>
                     <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Parking Level</span>
                     <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>45/120</span>
                   </div>
                </div>

            </div>

             {/* Legend */}
             <div style={{ marginTop: '32px', alignSelf: 'center', background: 'var(--color-bg-panel)', padding: '8px 24px', borderRadius: '24px', border: '1px solid var(--color-border)', display: 'flex', gap: '24px', fontSize: '12px', fontWeight: 600, zIndex: 2 }}>
               <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Square fill="var(--color-status-green)" stroke="none" size={12}/> SAFE</span>
               <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Square fill="var(--color-status-danger)" stroke="none" size={12}/> DANGER</span>
               <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Square fill="var(--color-status-amber)" stroke="none" size={12}/> CROWD</span>
               <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Square fill="var(--color-status-blue)" stroke="none" size={12}/> MONITOR</span>
               <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-text-secondary)' }}><Circle stroke="var(--color-text-secondary)" size={12}/> Staff</span>
             </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
             {/* Bottom Strip: Staff on property */}
             <div style={{ padding: '16px 32px', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontWeight: 700, letterSpacing: '1px' }}>STAFF ON PROPERTY — 6 TRACKED</span>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, background: 'var(--color-bg-panel)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--color-border)' }}>
                     <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-status-danger)' }}></div> Aisha Okonkwo <span style={{ fontSize: '10px', color: 'var(--color-status-danger)', marginLeft: '4px' }}>RESPONDING</span>
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, background: 'var(--color-bg-panel)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--color-border)' }}>
                     <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-status-danger)' }}></div> Raj Patel <span style={{ fontSize: '10px', color: 'var(--color-status-danger)', marginLeft: '4px' }}>RESPONDING</span>
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, background: 'var(--color-bg-panel)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--color-border)' }}>
                     <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-status-green)' }}></div> Elena Vasquez <span style={{ fontSize: '10px', color: 'var(--color-status-green)', marginLeft: '4px' }}>PATROLLING</span>
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, background: 'var(--color-bg-panel)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--color-border)' }}>
                     <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-status-blue)' }}></div> James Osei <span style={{ fontSize: '10px', color: 'var(--color-status-blue)', marginLeft: '4px' }}>STANDBY</span>
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, background: 'var(--color-bg-panel)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--color-border)' }}>
                     <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-status-green)' }}></div> Yuki Tanaka <span style={{ fontSize: '10px', color: 'var(--color-status-green)', marginLeft: '4px' }}>PATROLLING</span>
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, background: 'var(--color-bg-panel)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--color-border)' }}>
                     <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-status-blue)' }}></div> Marcus Diallo <span style={{ fontSize: '10px', color: 'var(--color-status-blue)', marginLeft: '4px' }}>STANDBY</span>
                   </div>
                </div>
             </div>

             {/* Voice System Strip */}
             <div style={{ background: '#0a0d11', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, marginRight: '24px' }}>
                   <div style={{ color: 'var(--color-status-blue)', background: 'rgba(33,150,243,0.1)', padding: '10px', borderRadius: '50%' }}>
                     <Volume2 size={24} />
                   </div>
                   <div style={{ flex: 1 }}>
                     <div style={{ fontSize: '14px', fontWeight: 600 }}>Voice System · PA · <span style={{ color: 'var(--color-status-green)' }}>All Zones Active</span></div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-status-blue)' }}></div>
                        <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', fontStyle: 'italic', flex: 1, overflow: 'hidden' }}>
                           <marquee scrollamount="5" style={{ display: 'block', width: '100%' }}>"Attention all guests: A routine safety check is being conducted in Ballroom A. Please follow staff instructions. Elevators remain operational..."</marquee>
                        </div>
                     </div>
                   </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                   <button className="badge badge-high" style={{ padding: '8px 16px', fontSize: '13px', border: '1px solid rgba(229,57,53,0.3)', cursor: 'pointer' }}>Live</button>
                   <button className="btn" style={{ fontSize: '13px', padding: '8px 16px' }}>Manual Override</button>
                </div>
             </div>
          </div>
        </div>

        {/* RIGHT PANEL (25%) */}
        <div style={{ flex: '1', backgroundColor: 'var(--color-bg-panel)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>Active Alerts <span className="badge badge-high" style={{ fontSize: '11px', padding: '2px 6px' }}>3</span></h3>
              <a href="#" style={{ fontSize: '12px', color: 'var(--color-text-secondary)', textDecoration: 'none' }}>View all &rarr;</a>
           </div>

           {/* Stacked Alert Cards */}
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              
              {/* Alert 1 */}
              <div className="dashboard-card" style={{ padding: '16px', borderLeft: '3px solid var(--color-status-danger)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                 <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ color: 'var(--color-status-danger)' }}><Flame size={16}/></div>
                    <div style={{ flex: 1 }}>
                       <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: 600 }}>Fire Detected</span>
                          <span className="badge badge-high" style={{ fontSize: '9px' }}>HIGH</span>
                       </div>
                       <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Ballroom A · Floor 1</div>
                       <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                         <span>4m 12s</span>
                         <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-status-danger)' }}><div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'var(--color-status-danger)' }}></div> Responding</span>
                       </div>
                    </div>
                 </div>
                 
                 <div style={{ background: 'var(--color-bg-base)', padding: '12px', borderRadius: '6px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                       <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>FAFS Confidence</span>
                       <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>0.91</span>
                    </div>
                    <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--color-bg-panel)', borderRadius: '2px' }}>
                       <div style={{ width: '91%', height: '100%', backgroundColor: 'var(--color-status-green)', borderRadius: '2px' }}></div>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                       <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>DPAA Score</span>
                       <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>87/100</span>
                    </div>

                    <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--color-text-secondary)' }}>Staff assigned: <span style={{ color: '#fff' }}>3 responding</span></div>
                 </div>

                 <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn" style={{ flex: 1, backgroundColor: 'var(--color-accent-red)', color: 'white', border: 'none', padding: '6px' }}>Escalate</button>
                    <button className="btn" style={{ flex: 1, padding: '6px' }}>Resolve</button>
                 </div>
              </div>

              {/* Alert 2 */}
              <div className="dashboard-card" style={{ padding: '16px', borderLeft: '3px solid var(--color-status-amber)', display: 'flex', gap: '12px' }}>
                 <div style={{ color: 'var(--color-status-amber)' }}><Users size={16}/></div>
                 <div>
                     <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: 600 }}>Crowd Detected</span>
                        <span className="badge badge-med" style={{ fontSize: '9px' }}>MED</span>
                     </div>
                     <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Main Lobby · Floor 1</div>
                     <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                       <span>11m 05s</span>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-status-blue)' }}><div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'var(--color-status-blue)' }}></div> Monitoring</span>
                     </div>
                 </div>
              </div>

              {/* Alert 3 */}
              <div className="dashboard-card" style={{ padding: '16px', borderLeft: '3px solid var(--color-status-purple)', display: 'flex', gap: '12px' }}>
                 <div style={{ color: 'var(--color-status-purple)' }}><HeartPulse size={16}/></div>
                 <div>
                     <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: 600 }}>Medical Detected</span>
                        <span className="badge badge-low" style={{ fontSize: '9px' }}>LOW</span>
                     </div>
                     <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>Room 512 · Floor 5</div>
                     <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                       <span>1m 48s</span>
                       <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-status-amber)' }}><div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'var(--color-status-amber)' }}></div> Validating</span>
                     </div>
                 </div>
              </div>

           </div>

           {/* Bottom Actions */}
           <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button className="btn" style={{ width: '100%', justifyContent: 'center' }}>Resources</button>
              <button className="btn" style={{ width: '100%', justifyContent: 'center', backgroundColor: 'rgba(229, 57, 53, 0.1)', color: 'var(--color-accent-red)', border: '1px solid rgba(229, 57, 53, 0.3)' }}>All Alerts</button>
           </div>
        </div>

      </div>
    </div>
  );
}
