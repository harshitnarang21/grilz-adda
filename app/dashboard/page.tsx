"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Plus, IndianRupee, Users, TrendingUp, CheckCircle, Clock, FilePlus, Download } from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('crm');

  const MOCK_CLIENTS = [
    { id: 1, name: 'Rahul Sharma', business: 'Spice Valley', type: 'Restaurant', status: 'Active', paid: '₹18,000' },
    { id: 2, name: 'Anita Desai', business: 'EduTech Academy', type: 'Coaching', status: 'Proposal', paid: '—' },
    { id: 3, name: 'Priya Patel', business: 'Patel Realty', type: 'Real Estate', status: 'Demo Sent', paid: '—' },
  ];

  const MOCK_LEADS = [
    { id: 1, bot: 'Spice Valley Web', name: 'John Doe', phone: '+91 9876543210', status: 'New', time: '10m ago' },
    { id: 2, bot: 'Spice Valley WA', name: 'Alia Bhatt', phone: '+91 9876543211', status: 'Contacted', time: '1h ago' },
  ];

  return (
    <div className="space-y-8 pb-10">
      
      {/* Top Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-medium mb-1">Total Revenue</p>
              <h3 className="text-2xl font-bold flex items-center"><IndianRupee className="h-5 w-5 mr-1 text-text-muted" />45,000</h3>
            </div>
            <div className="h-12 w-12 bg-primary/20 rounded-full flex items-center justify-center text-primary"><TrendingUp className="h-6 w-6"/></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-medium mb-1">Active Clients</p>
              <h3 className="text-2xl font-bold">12</h3>
            </div>
            <div className="h-12 w-12 bg-accent/20 rounded-full flex items-center justify-center text-accent"><Users className="h-6 w-6"/></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-medium mb-1">Pending Proposals</p>
              <h3 className="text-2xl font-bold">4</h3>
            </div>
            <div className="h-12 w-12 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-400"><Clock className="h-6 w-6"/></div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-medium mb-1">Leads Captured</p>
              <h3 className="text-2xl font-bold">148</h3>
            </div>
            <div className="h-12 w-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400"><CheckCircle className="h-6 w-6"/></div>
          </CardContent>
        </Card>
      </div>

      {/* Main Sections Tab Controller */}
      <div className="flex space-x-4 border-b border-border pb-1">
        {[
          { id: 'crm', label: 'Client CRM' },
          { id: 'leads', label: 'Lead Tracker' },
          { id: 'proposals', label: 'Proposals & Invoices' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 font-medium transition-colors border-b-2 ${activeTab === tab.id ? 'border-primary text-text-main' : 'border-transparent text-text-muted hover:text-white'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tabs Content */}
      <div className="mt-6">
        
        {/* CRM */}
        {activeTab === 'crm' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
              <CardTitle>Client Pipeline</CardTitle>
              <Button size="sm" variant="gradient"><Plus className="h-4 w-4 mr-2"/> Add Client</Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-text-muted">
                  <thead className="bg-surface border-b border-border text-xs uppercase text-text-main/70">
                    <tr>
                      <th className="px-6 py-4">Client Name</th>
                      <th className="px-6 py-4">Business</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Price Paid</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_CLIENTS.map((client) => (
                      <tr key={client.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-medium text-text-main">{client.name}</td>
                        <td className="px-6 py-4">{client.business} <span className="text-xs ml-2 px-2 py-0.5 rounded bg-surface/80">{client.type}</span></td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${client.status === 'Active' ? 'bg-primary/10 text-primary border-primary/20' : client.status === 'Demo Sent' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' : 'bg-surface text-text-muted border-border'}`}>
                            {client.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono">{client.paid}</td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="ghost" size="sm">Manage Bot</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Lead Tracker */}
        {activeTab === 'leads' && (
          <Card>
            <CardHeader className="border-b border-border pb-4">
              <CardTitle className="flex items-center gap-2">Live Leads <span className="flex h-2.5 w-2.5 bg-accent rounded-full animate-pulse ml-2"></span></CardTitle>
            </CardHeader>
            <CardContent className="p-0">
               <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-text-muted">
                  <thead className="bg-surface border-b border-border text-xs uppercase text-text-main/70">
                    <tr>
                      <th className="px-6 py-4">Lead Name</th>
                      <th className="px-6 py-4">Phone</th>
                      <th className="px-6 py-4">Source Bot</th>
                      <th className="px-6 py-4">Time</th>
                      <th className="px-6 py-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_LEADS.map((lead) => (
                      <tr key={lead.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-medium text-text-main">{lead.name}</td>
                        <td className="px-6 py-4 font-mono text-white tracking-wider">{lead.phone}</td>
                        <td className="px-6 py-4"><span className="text-xs px-2 py-1 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">{lead.bot}</span></td>
                        <td className="px-6 py-4 text-xs">{lead.time}</td>
                        <td className="px-6 py-4 text-right">
                          <select className="bg-surface border border-border rounded px-2 py-1 outline-none focus:border-primary">
                            <option>New</option>
                            <option>Contacted</option>
                            <option>Converted</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Proposals & Invoices */}
        {activeTab === 'proposals' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             <Card>
               <CardHeader>
                 <CardTitle className="flex items-center gap-2"><FilePlus className="h-5 w-5 text-accent"/> AI Proposal Generator</CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                  <p className="text-sm text-text-muted">Generate a hyper-personalized pitch using LLaMA-3.</p>
                  <div>
                    <label className="text-sm font-medium text-text-muted mb-1 block">Client Business Name</label>
                    <Input placeholder="e.g. Skyline Dentists" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-muted mb-1 block">Pain Points / Context</label>
                    <textarea 
                      className="flex min-h-[100px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      placeholder="e.g. missing out of hours bookings, reception too busy..."
                    ></textarea>
                  </div>
                  <Button className="w-full" variant="gradient"><FilePlus className="h-4 w-4 mr-2"/> Generate Proposal PDF</Button>
               </CardContent>
             </Card>

             <Card>
               <CardHeader>
                 <CardTitle className="flex items-center gap-2"><Download className="h-5 w-5 text-primary"/> Invoice Generator</CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                  <p className="text-sm text-text-muted">Create GST-compliant PDF invoice instantly.</p>
                  <div>
                    <label className="text-sm font-medium text-text-muted mb-1 block">Select Client</label>
                    <select className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      <option>Spice Valley - Rahul Sharma</option>
                      <option>EduTech Academy - Anita Desai</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-muted mb-1 block">Amount (INR)</label>
                    <Input type="number" placeholder="18000" />
                  </div>
                  <Button className="w-full" variant="outline"><Download className="h-4 w-4 mr-2"/> Download Invoice PDF</Button>
               </CardContent>
             </Card>
          </div>
        )}
      </div>

    </div>
  );
}
