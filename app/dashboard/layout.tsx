import React from 'react';
import { Home, Users, MessageSquare, Briefcase, FileText, CreditCard, Send, Settings, LogOut } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row text-text-main font-sans selection:bg-primary/30">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-border bg-surface p-6 flex flex-col shrink-0 overflow-y-auto">
        <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-10">Narang Automated Agency Admin</div>
        
        <nav className="flex-1 space-y-2">
          {[
            { icon: Home, label: 'Overview', active: true },
            { icon: Users, label: 'Client CRM' },
            { icon: Briefcase, label: 'Projects' },
            { icon: MessageSquare, label: 'Lead Tracker' },
            { icon: CreditCard, label: 'Revenue' },
            { icon: Send, label: 'Cold Outreach' },
            { icon: FileText, label: 'Proposals & Invoices' },
            { icon: Settings, label: 'Settings' }
          ].map((item, i) => (
             <a key={i} href="#" className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${item.active ? 'bg-primary/10 text-primary font-medium' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}>
               <item.icon className="h-5 w-5" />
               <span>{item.label}</span>
             </a>
          ))}
        </nav>
        
        <div className="mt-8 border-t border-white/10 pt-6">
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-lg text-text-muted hover:bg-white/5 hover:text-red-400 transition-colors cursor-pointer">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto w-full h-screen">
        {children}
      </main>
    </div>
  );
}
