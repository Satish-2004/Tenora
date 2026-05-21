'use client';

import React from 'react';
import { useAuth } from '../../store/AuthContext';
import { SkeletonLoader } from '../../components/SkeletonLoader';
import { 
  User, Mail, Phone, Calendar, Landmark, LogOut, ShieldCheck, 
  DoorOpen, IndianRupee, Snowflake, Info
} from 'lucide-react';

export default function ProfilePage() {
  const { user, isDashboardLoading, logout } = useAuth();

  if (isDashboardLoading || !user) {
    return <SkeletonLoader type="profile" />;
  }

  // Generate name initials
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* 1. Header Section */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-100 tracking-tight">
          My Accommodation & Profile
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Review your official hosteller records and allocation details.
        </p>
      </div>

      {/* 2. Primary layout grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Side: Summary Card */}
        <div className="md:col-span-1 space-y-6">
          {/* Tenant Quick info */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col items-center text-center">
            <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
            
            {/* Initials Circle instead of Image Avatar */}
            <div className="w-20 h-20 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl font-black text-cyan-400 mb-4 shadow-inner">
              {initials}
            </div>

            <h2 className="text-lg font-extrabold text-slate-100 tracking-wide mb-2">{user.name}</h2>

            <div className="w-full border-t border-white/5 my-5 pt-4 space-y-3.5 text-left">
              {/* Room details */}
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold">Room Number</span>
                <span className="text-slate-200 font-bold flex items-center gap-1.5">
                  <DoorOpen className="w-3.5 h-3.5 text-cyan-400" />
                  {user.roomNo}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold">Room Category</span>
                <span className="text-slate-200 font-bold flex items-center gap-1.5">
                  <Snowflake className="w-3.5 h-3.5 text-purple-400" />
                  {user.roomType} Suite
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold">Monthly Rent</span>
                <span className="text-slate-200 font-bold flex items-center gap-1">
                  <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
                  ₹{user.monthlyFee.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button
              onClick={logout}
              className="w-full py-2.5 px-4 rounded-xl border border-rose-500/10 hover:border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 text-rose-400 hover:text-rose-300 font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout Session</span>
            </button>
          </div>
        </div>

        {/* Right Side: Detailed Stay & Contact Info */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Read Only Contact Details */}
          <section className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-purple-400/20 to-transparent" />
            
            <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-widest mb-6 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-purple-400 rounded-full"></span>
              Official Registration Details
            </h3>

            {/* Read-Only Grid Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Full Name */}
              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
                  <User className="w-4 h-4 text-purple-400" />
                  <span>Full Name</span>
                </div>
                <div className="text-sm font-bold text-slate-200 pl-6">{user.name}</div>
              </div>

              {/* Email Address */}
              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>Email Address</span>
                </div>
                <div className="text-sm font-bold text-slate-200 pl-6 truncate">{user.email}</div>
              </div>

              {/* Phone Number */}
              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Contact Number</span>
                </div>
                <div className="text-sm font-bold text-slate-200 pl-6">{user.phone}</div>
              </div>

              {/* Joined Date */}
              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
                  <Calendar className="w-4 h-4 text-orange-400" />
                  <span>Allocation Date</span>
                </div>
                <div className="text-sm font-bold text-slate-200 pl-6">{user.joinDate}</div>
              </div>

              {/* Hostel / Building Name */}
              <div className="sm:col-span-2 p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
                  <Landmark className="w-4 h-4 text-cyan-400" />
                  <span>Hostel / PG Building</span>
                </div>
                <div className="text-sm font-bold text-slate-200 pl-6 flex items-center gap-2">
                  <span>{user.hostelName}</span>
                  <span className="text-[10px] px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 font-extrabold flex items-center gap-1 uppercase tracking-wider">
                    <ShieldCheck className="w-3 h-3" /> Verified Residency
                  </span>
                </div>
              </div>

            </div>

            {/* Crucial Info Message - explaining read-only profile */}
            <div className="mt-6 p-4 rounded-xl bg-[#0f172a]/80 border border-white/5 flex items-start gap-3">
              <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-300">Profile lock in place</h4>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                  Your registered details are locked to secure active residency records. They are manageable strictly by the hostel owner within the SOSA Management Portal. For corrections regarding your name, room number, or email contact, please consult the hostel administration staff directly.
                </p>
              </div>
            </div>

          </section>

        </div>

      </div>
    </div>
  );
}
