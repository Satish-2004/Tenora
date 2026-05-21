'use client';

import React, { useEffect } from 'react';
import { useAuth } from '../store/AuthContext';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { 
  DoorOpen, IndianRupee, Snowflake, AlertCircle, CheckCircle2, 
  Wifi, Coffee, Ticket, PhoneCall, LogOut, ArrowUpRight, Clock, ShieldCheck
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { 
    user, 
    dashboardData, 
    fetchDashboard, 
    isDashboardLoading, 
    logout 
  } = useAuth();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // Format today's date: "Monday, May 18, 2026"
  const getTodayDateString = () => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date().toLocaleDateString('en-US', options);
  };

  if (isDashboardLoading || !dashboardData || !user) {
    return <SkeletonLoader type="dashboard" />;
  }

  // Determine Payment Status styles
  const isPaid = user.paymentStatus === 'Paid';
  const isOverdue = user.paymentStatus === 'Overdue';
  
  const statusBadgeStyle = isPaid 
    ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' 
    : isOverdue 
    ? 'text-rose-400 border-rose-500/20 bg-rose-500/5' 
    : 'text-amber-400 border-amber-500/20 bg-amber-500/5';

  // Facilities to icon mapping helper
  const getFacilityIcon = (facility: string) => {
    switch (facility.toLowerCase()) {
      case 'wifi':
        return <Wifi className="w-4 h-4 text-cyan-400" />;
      case 'ac':
        return <Snowflake className="w-4 h-4 text-purple-400" />;
      case 'attached bathroom':
        return <DoorOpen className="w-4 h-4 text-emerald-400" />;
      case 'food included':
        return <Coffee className="w-4 h-4 text-orange-400" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-8 pb-12 max-w-6xl mx-auto">
      {/* 1. Welcoming Top Header */}
      <div className="space-y-3 pb-6 border-b border-white/5">
        <div>
          <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest bg-emerald-950/40 border border-emerald-800/30 px-3 py-1 rounded-full flex items-center gap-1.5 w-fit mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {user.hostelName}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
            Welcome back, {user.name.split(' ')[0]}
          </h1>
          <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>{getTodayDateString()}</span>
          </p>
        </div>
      </div>

      {/* 2. Key Metrics Grid - Sleek & High-contrast SaaS metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* Card 1: Room Details */}
        <div className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col gap-2.5 hover:border-slate-800 transition-colors">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stay Allocation</span>
            <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950/40 border border-cyan-800/30 px-2 py-0.5 rounded-md uppercase">
              Room
            </span>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-100 tracking-tight">
              Room - {user.roomNo.replace('A-', '')}
            </div>
            <div className="flex items-center gap-1.5 mt-0.5 text-xs text-slate-400">
              <DoorOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>3rd Floor Allocation</span>
            </div>
          </div>
        </div>

        {/* Card 2: Financial Details */}
        <div className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col gap-2.5 hover:border-slate-800 transition-colors">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Monthly Rent</span>
            <span className="text-[10px] font-bold text-purple-400 bg-purple-950/40 border border-purple-800/30 px-2 py-0.5 rounded-md uppercase">
              Rent
            </span>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-100 tracking-tight">
              ₹{user.monthlyFee.toLocaleString('en-IN')} <span className="text-xs text-slate-500 font-semibold">/ month</span>
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Due on 1st of every month
            </div>
          </div>
        </div>

        {/* Card 3: Due Amount & Status */}
        <div className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col gap-2.5 hover:border-slate-800 transition-colors">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Outstanding Dues</span>
            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md border ${statusBadgeStyle}`}>
              {user.paymentStatus}
            </span>
          </div>
          <div>
            <div className={`text-2xl font-black tracking-tight ${user.dueAmount > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
              ₹{user.dueAmount.toLocaleString('en-IN')}
            </div>
            <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
              {user.dueAmount > 0 ? (
                <>
                  <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                  <span>Immediate settlement required</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>All payments up to date</span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dynamic Quick Actions Grid - Clean SaaS Panel */}
      <section className="space-y-4">
        <h2 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">
          Quick Actions & Operations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Action 1: Raise Complaint */}
          <Link 
            href="/tickets/raise" 
            className="glass-panel p-5 rounded-xl border border-white/5 hover:border-purple-500/20 bg-slate-900/30 hover:bg-slate-900/60 transition-all flex flex-col justify-between h-40 group relative overflow-hidden"
          >
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Ticket className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-purple-400 transition-colors" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-200 text-sm">Raise Complaint Ticket</h3>
              <p className="text-xs text-slate-500 mt-1">
                Report a maintenance problem, electrical fault, or request cleaning inside your room.
              </p>
            </div>
          </Link>

          {/* Action 2: View Ticket Status */}
          <Link 
            href="/tickets/history" 
            className="glass-panel p-5 rounded-xl border border-white/5 hover:border-cyan-500/20 bg-slate-900/30 hover:bg-slate-900/60 transition-all flex flex-col justify-between h-40 group relative overflow-hidden"
          >
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Clock className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-200 text-sm">Ticket History & Status</h3>
              <p className="text-xs text-slate-500 mt-1">
                Check details, status tags, and real-time updates of all raised support tickets.
              </p>
            </div>
          </Link>

          {/* Action 3: Contact Management */}
          <a 
            href={`tel:${user.phone}`}
            className="glass-panel p-5 rounded-xl border border-white/5 hover:border-emerald-500/20 bg-slate-900/30 hover:bg-slate-900/60 transition-all flex flex-col justify-between h-40 group relative overflow-hidden"
          >
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <PhoneCall className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-200 text-sm">Contact Hostel Manager</h3>
              <p className="text-xs text-slate-500 mt-1">
                Dial the management desk immediately for check-out enquiries, issues or security matters.
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* 4. Full Width Included Room Facilities */}
      <section className="glass-panel p-6 rounded-xl border border-white/5 space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-4 bg-cyan-400 rounded-full" />
          <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-wider">
            Included Room Facilities & Amenities
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {dashboardData.facilities.map((facility, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/40 border border-white/5 text-xs text-slate-300 font-semibold hover:border-slate-800 transition-colors"
            >
              <span className="p-1 rounded-md bg-slate-800 border border-white/5">
                {getFacilityIcon(facility)}
              </span>
              <span>{facility}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
