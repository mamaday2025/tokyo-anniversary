import React, { useState, useMemo } from 'react';
import { ITINERARY_DATA, TRIP_TITLE, TRIP_DATES } from './constants';
import { getEventIcon, getEventColor } from './components/IconMap';
import { MapPin, Calendar, Clock, ExternalLink, PieChart as PieIcon, List, ChevronRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { EventType } from './types';

const App: React.FC = () => {
  const [activeDayId, setActiveDayId] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'timeline' | 'stats'>('timeline');

  const activeDay = ITINERARY_DATA.find(d => d.id === activeDayId) || ITINERARY_DATA[0];

  // Translation map for Event Types
  const EVENT_TYPE_LABELS: Record<string, string> = {
    [EventType.TRANSPORT]: '交通',
    [EventType.FLIGHT]: '飛行',
    [EventType.STAY]: '住宿',
    [EventType.FOOD]: '餐飲',
    [EventType.SIGHTSEEING]: '觀光',
    [EventType.SHOPPING]: '購物',
    [EventType.ACTIVITY]: '活動',
  };

  // Calculate Stats for the Chart
  const tripStats = useMemo(() => {
    const counts: Record<string, number> = {};
    ITINERARY_DATA.forEach(day => {
      day.events.forEach(event => {
        counts[event.type] = (counts[event.type] || 0) + 1;
      });
    });
    
    return Object.keys(counts).map(key => ({
      name: EVENT_TYPE_LABELS[key] || key,
      value: counts[key],
      type: key as EventType
    }));
  }, []);

  const COLORS = {
    [EventType.TRANSPORT]: '#60A5FA', // blue-400
    [EventType.FLIGHT]: '#3B82F6', // blue-500
    [EventType.STAY]: '#818CF8', // indigo-400
    [EventType.FOOD]: '#FB923C', // orange-400
    [EventType.SIGHTSEEING]: '#34D399', // emerald-400
    [EventType.SHOPPING]: '#F472B6', // pink-400
    [EventType.ACTIVITY]: '#FBBF24', // yellow-400
  };

  return (
    <div className="min-h-screen pb-safe-area-bottom">
      {/* Header */}
      <header className="bg-gradient-to-br from-[#4a4238] to-[#2f2a24] text-[#f4f1ea] sticky top-0 z-50 shadow-lg border-b border-[#3d342b]">
        <div className="max-w-md mx-auto px-4 pt-6 pb-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h1 className="text-xl font-bold leading-tight text-[#f9f7f2]">{TRIP_TITLE}</h1>
              <div className="flex items-center text-[#d6d3d1] text-sm mt-1">
                <Calendar className="w-3 h-3 mr-1" />
                <span>{TRIP_DATES}</span>
              </div>
            </div>
            <button 
              onClick={() => setViewMode(viewMode === 'timeline' ? 'stats' : 'timeline')}
              className="p-2 bg-[#f4f1ea]/10 rounded-full hover:bg-[#f4f1ea]/20 transition-colors backdrop-blur-sm text-[#f4f1ea]"
              aria-label="切換視圖"
            >
              {viewMode === 'timeline' ? <PieIcon className="w-5 h-5" /> : <List className="w-5 h-5" />}
            </button>
          </div>

          {/* Day Selector Scroll */}
          {viewMode === 'timeline' && (
            <div className="flex space-x-3 overflow-x-auto no-scrollbar mt-4 pb-1 -mx-4 px-4 snap-x">
              {ITINERARY_DATA.map((day) => (
                <button
                  key={day.id}
                  onClick={() => setActiveDayId(day.id)}
                  className={`flex flex-col items-center min-w-[4.5rem] p-2 rounded-xl border transition-all snap-start ${
                    activeDayId === day.id
                      ? 'bg-[#b08968] border-[#b08968] text-white shadow-md transform scale-105' // Active: Camel/Earth Tone
                      : 'bg-[#3d342b]/40 border-[#554b42] text-[#d6d3d1] hover:bg-[#3d342b]/60' // Inactive: Dark Warm Grey Translucent
                  }`}
                >
                  <span className="text-xs font-medium tracking-wider opacity-80">{day.dayOfWeek}</span>
                  <span className="text-lg font-bold">{day.date.split('/')[1]}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <main className="max-w-md mx-auto p-4">
        
        {viewMode === 'stats' ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm p-6 animate-fade-in mt-4 border border-[#e6e2d8]">
            <h2 className="text-lg font-bold text-[#433831] mb-2">行程統計</h2>
            <p className="text-[#8c8378] text-sm mb-6">六天行程活動分佈</p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tripStats}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {tripStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.type] || '#ccc'} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        ) : (
          /* Timeline View */
          <div className="animate-fade-in">
            {/* Day Summary Card */}
            <div className="mb-6 bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-[#e6e2d8]">
              <h2 className="text-2xl font-bold text-[#433831] mb-1">第 {activeDay.id} 天</h2>
              <h3 className="text-lg font-medium text-[#b08968] mb-2">{activeDay.title}</h3>
              <p className="text-[#6b625b] text-sm leading-relaxed">{activeDay.summary}</p>
            </div>

            {/* Timeline Events */}
            <div className="relative border-l-2 border-[#d6d3d1] ml-3 space-y-8 pb-8">
              {activeDay.events.map((event, idx) => {
                const iconColorClass = getEventColor(event.type);
                
                return (
                  <div key={idx} className="relative pl-8 group">
                    {/* Time Bubble */}
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-[#f4f1ea] bg-[#d6d3d1] group-hover:bg-[#b08968] transition-colors z-10"></div>
                    
                    {/* Time Label */}
                    <div className="flex items-center text-xs font-semibold text-[#8c8378] mb-1 font-mono tracking-wide">
                      <Clock className="w-3 h-3 mr-1" />
                      {event.time}
                    </div>

                    {/* Card */}
                    <div className="bg-white rounded-xl shadow-sm border border-[#e6e2d8] p-4 transition-shadow hover:shadow-md">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 pr-2">
                          <h4 className="font-bold text-[#433831] text-base mb-1">{event.title}</h4>
                          
                          {/* Tags */}
                          {event.tags && (
                            <div className="flex flex-wrap gap-1 mb-2">
                              {event.tags.map(tag => (
                                <span key={tag} className="px-1.5 py-0.5 rounded-md bg-[#f4f1ea] text-[#8c8378] text-[10px] font-medium uppercase tracking-wider border border-[#e6e2d8]">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Description */}
                          {event.description && event.description.length > 0 && (
                            <ul className="text-sm text-[#6b625b] space-y-0.5 mb-3">
                              {event.description.map((line, i) => (
                                <li key={i} className="flex items-start">
                                  <span className="mr-1.5 mt-1.5 w-1 h-1 bg-[#b08968] rounded-full flex-shrink-0"></span>
                                  {line}
                                </li>
                              ))}
                            </ul>
                          )}

                          {/* Location / Links */}
                          <div className="flex flex-wrap gap-2 mt-2">
                            {event.location && (
                              <div className="flex items-center text-xs text-[#8c8378]">
                                <MapPin className="w-3 h-3 mr-1" />
                                <span className="truncate max-w-[150px]">{event.location}</span>
                              </div>
                            )}
                            
                            {event.links && event.links.map((link, lIdx) => (
                              <a 
                                key={lIdx} 
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center px-2 py-1 rounded bg-[#f0f9ff] text-blue-600 text-xs font-medium hover:bg-blue-50 transition-colors border border-blue-100"
                              >
                                {link.label}
                                <ExternalLink className="w-3 h-3 ml-1" />
                              </a>
                            ))}
                          </div>
                        </div>

                        {/* Icon Box */}
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border ${iconColorClass}`}>
                          {getEventIcon(event.type)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {/* End of Day Dot */}
              <div className="relative pl-8">
                 <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-[#d6d3d1]"></div>
                 <p className="text-xs text-[#8c8378] italic">今日行程結束</p>
              </div>
            </div>
            
            {/* Quick Next Day Button */}
            {activeDay.id < ITINERARY_DATA.length && (
               <button 
                onClick={() => {
                  setActiveDayId(activeDay.id + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full mt-4 py-3 bg-[#4a4238] text-[#f4f1ea] rounded-xl flex items-center justify-center space-x-2 text-sm font-medium hover:bg-[#3d3630] transition-colors shadow-sm"
               >
                 <span>下一頁：第 {activeDay.id + 1} 天</span>
                 <ChevronRight className="w-4 h-4" />
               </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;