"use client";

import { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  CheckCircle2, 
  XCircle,
  Menu,
  X,
  Clock
} from "lucide-react";
import Link from "next/link";

type Appointment = {
  id: number;
  parent: string;
  child: string;
  date: string;
  time: string;
  status: string;
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Mock data for UI
  const stats = [
    { label: "Total Appointments", value: "1,248", increase: "+12%" },
    { label: "New Patients", value: "84", increase: "+5%" },
    { label: "Pending Inquiries", value: "12", increase: "-2%" },
  ];

  const [recentAppointments, setRecentAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const loadAppointments = () => {
      const saved = localStorage.getItem('appointments');
      if (saved && JSON.parse(saved).length > 0) {
        setRecentAppointments(JSON.parse(saved));
      } else {
        setRecentAppointments([]);
      }
    };

    loadAppointments();
    
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'appointments') {
        loadAppointments();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleApprove = (id: number) => {
    setRecentAppointments(prev => {
      const updated = prev.map(apt => apt.id === id ? { ...apt, status: "Confirmed" } : apt);
      localStorage.setItem('appointments', JSON.stringify(updated));
      return updated;
    });
  };

  const handleCancel = (id: number) => {
    setRecentAppointments(prev => {
      const updated = prev.filter(apt => apt.id !== id);
      localStorage.setItem('appointments', JSON.stringify(updated));
      return updated;
    });
  };

  const sidebarLinks = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "appointments", label: "Appointments", icon: CalendarDays },
    { id: "patients", label: "Patients", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#0f766e] text-white p-4 flex items-center justify-between shadow-md z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-bold text-lg">V</div>
          <span className="font-bold">Admin Portal</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`
          fixed md:sticky top-0 left-0 z-10 h-screen w-64 bg-[#0f766e] text-white flex flex-col shadow-xl transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
            <div className="p-6 hidden md:flex items-center gap-3 border-b border-white/10">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center font-bold text-xl">V</div>
              <div>
                <h1 className="font-bold leading-tight">Vasupujya</h1>
                <p className="text-xs text-[#ccfbf1] font-medium uppercase tracking-wider">Admin Portal</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4">
              <nav className="space-y-2">
                {sidebarLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.id}
                      onClick={() => {
                        setActiveTab(link.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                        activeTab === link.id
                          ? "bg-white text-[#0f766e] font-bold shadow-sm"
                          : "text-slate-300 hover:bg-white/10 hover:text-white font-medium"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {link.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="p-4 border-t border-white/10">
              <Link
                href="/"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-[#ccfbf1] hover:text-white hover:bg-white/10 rounded-xl transition-colors font-medium"
              >
                <LogOut className="w-5 h-5" />
                Back to Website
              </Link>
            </div>
          </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 py-4 px-6 md:px-10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-slate-800">
            <h2 className="text-xl font-bold capitalize">{activeTab}</h2>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-[#14b8a6] outline-none w-64"
              />
            </div>
            <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
              <div className="w-9 h-9 rounded-full bg-[#ccfbf1] text-[#0f766e] flex items-center justify-center font-bold shadow-inner">
                Dr
              </div>
              <div className="hidden md:block text-sm">
                <p className="font-bold text-slate-800">Dr. Vasupujya</p>
                <p className="text-slate-500 text-xs">Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
                    <p className="text-sm font-semibold text-slate-500 mb-2">{stat.label}</p>
                    <div className="flex items-end justify-between">
                      <h3 className="text-3xl font-display font-bold text-slate-800">{stat.value}</h3>
                      <span className={`text-sm font-bold px-2.5 py-1 rounded-full ${
                        stat.increase.startsWith('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {stat.increase}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Appointments Table */}
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-800">Recent Appointments</h3>
                  <button onClick={() => setActiveTab("appointments")} className="text-sm font-semibold text-[#14b8a6] hover:text-[#0f766e] transition-colors">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                        <th className="px-6 py-4 font-semibold">Patient (Age)</th>
                        <th className="px-6 py-4 font-semibold">Parent Name</th>
                        <th className="px-6 py-4 font-semibold">Date & Time</th>
                        <th className="px-6 py-4 font-semibold">Status</th>
                        <th className="px-6 py-4 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {recentAppointments.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                            No recent appointments found.
                          </td>
                        </tr>
                      ) : (
                        recentAppointments.slice(0, 3).map((apt) => (
                          <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-800">{apt.child}</td>
                            <td className="px-6 py-4 text-slate-600">{apt.parent}</td>
                            <td className="px-6 py-4">
                              <span className="block text-slate-800 font-medium">{apt.date}</span>
                              <span className="text-slate-500 text-xs">{apt.time}</span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                                apt.status === 'Confirmed' 
                                  ? 'bg-emerald-100 text-emerald-700' 
                                  : 'bg-amber-100 text-amber-700'
                              }`}>
                                {apt.status === 'Confirmed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                                {apt.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                {apt.status === 'Pending' && (
                                  <button onClick={() => handleApprove(apt.id)} className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg transition-colors" title="Approve">
                                    <CheckCircle2 className="w-4 h-4" />
                                  </button>
                                )}
                                <button onClick={() => handleCancel(apt.id)} className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors" title="Cancel">
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "appointments" && (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-800">All Appointments</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="px-6 py-4 font-semibold">Patient (Age)</th>
                      <th className="px-6 py-4 font-semibold">Parent Name</th>
                      <th className="px-6 py-4 font-semibold">Date & Time</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {recentAppointments.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                          No appointments found.
                        </td>
                      </tr>
                    ) : (
                      recentAppointments.map((apt) => (
                        <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-800">{apt.child}</td>
                          <td className="px-6 py-4 text-slate-600">{apt.parent}</td>
                          <td className="px-6 py-4">
                            <span className="block text-slate-800 font-medium">{apt.date}</span>
                            <span className="text-slate-500 text-xs">{apt.time}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                              apt.status === 'Confirmed' 
                                ? 'bg-emerald-100 text-emerald-700' 
                                : 'bg-amber-100 text-amber-700'
                            }`}>
                              {apt.status === 'Confirmed' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                              {apt.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {apt.status === 'Pending' && (
                                <button onClick={() => handleApprove(apt.id)} className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-lg transition-colors" title="Approve">
                                  <CheckCircle2 className="w-4 h-4" />
                                </button>
                              )}
                              <button onClick={() => handleCancel(apt.id)} className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors" title="Cancel">
                                <XCircle className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab !== "dashboard" && activeTab !== "appointments" && (
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Settings className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Module Under Development</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                The {activeTab} module is currently being built. It will be available in the next system update.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

