"use client";

import { useState } from "react";
import { 
  Inbox, 
  Send, 
  File, 
  Star, 
  Trash2, 
  Search, 
  Menu, 
  Plus, 
  MoreVertical,
  ChevronRight,
  User,
  Settings,
  Bell,
  Archive,
  Circle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { MOCK_EMAILS } from "@/lib/mock";

export default function WebmailPage() {
  const [activeTab, setActiveTab] = useState("inbox");
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);

  const sidebarLinks = [
    { id: "inbox", label: "entrada", icon: Inbox, count: 12 },
    { id: "sent", label: "enviados", icon: Send },
    { id: "drafts", label: "rascunhos", icon: File, count: 2 },
    { id: "starred", label: "favoritos", icon: Star },
    { id: "trash", label: "lixeira", icon: Trash2 },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border/40 bg-muted/30 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Send className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">Santirine <span className="text-primary">Mail</span></span>
        </div>

        <div className="px-4 mb-6">
          <button className="w-full py-3 px-4 bg-primary text-white rounded-2xl font-medium flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95">
            <Plus className="w-5 h-5" />
            Novo E-mail
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {sidebarLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveTab(link.id)}
              className={cn(
                "w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-200",
                activeTab === link.id 
                  ? "bg-primary/10 text-primary font-semibold" 
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <link.icon className="w-4 h-4" />
                <span className="capitalize">{link.label}</span>
              </div>
              {link.count && (
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  activeTab === link.id ? "bg-primary/20" : "bg-muted/80"
                )}>{link.count}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border/40">
          <div className="flex items-center gap-3 px-2 py-2 bg-muted/50 rounded-2xl">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-indigo-400 p-0.5">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Samyra S.</p>
              <p className="text-[10px] text-muted-foreground truncate">Free Plan</p>
            </div>
            <Settings className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-background relative">
        {/* Header */}
        <header className="h-16 border-b border-border/40 flex items-center justify-between px-6 bg-background/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-4 flex-1 max-w-2xl px-4 py-2 bg-muted/40 rounded-2xl border border-border/5 focus-within:border-primary/30 transition-all">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Pesquisar e-mails..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-muted-foreground/60"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative p-2 hover:bg-muted/50 rounded-full cursor-pointer transition-colors group">
              <Bell className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background"></span>
            </div>
            <div className="md:hidden p-2 hover:bg-muted/50 rounded-full cursor-pointer">
              <Menu className="w-6 h-6" />
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Email List Column */}
          <section className={cn(
            "w-full md:w-[400px] border-r border-border/40 flex flex-col bg-muted/10",
            selectedEmail && "hidden md:flex"
          )}>
            <div className="p-4 flex items-center justify-between">
              <h2 className="font-bold text-lg">Entrada</h2>
              <button className="p-1.5 hover:bg-muted/50 rounded-lg text-muted-foreground">
                <Settings className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-2 space-y-1">
              {MOCK_EMAILS.map((email) => (
                <div
                  key={email.id}
                  onClick={() => setSelectedEmail(email.id)}
                  className={cn(
                    "p-4 rounded-2xl cursor-pointer transition-all active:scale-[0.98] group relative overflow-hidden",
                    selectedEmail === email.id 
                      ? "bg-primary/5 border border-primary/20 shadow-sm"
                      : "hover:bg-muted/50 border border-transparent"
                  )}
                >
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                       <Circle className={cn(
                         "w-2 h-2 fill-current",
                         email.read ? "text-transparent" : "text-primary"
                       )} />
                       <span className={cn(
                         "text-sm font-medium",
                         !email.read && "font-bold text-foreground"
                       )}>{email.sender}</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">{email.date}</span>
                  </div>
                  <h3 className={cn(
                    "text-sm truncate mb-1 pr-6",
                    !email.read ? "font-semibold text-foreground" : "text-foreground/80"
                  )}>{email.subject}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">{email.preview}</p>
                  
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Star className={cn(
                      "w-4 h-4 transition-colors",
                      email.starred ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground hover:fill-yellow-400"
                    )} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Email View Column */}
          <section className="flex-1 bg-background flex flex-col relative">
            <AnimatePresence mode="wait">
              {selectedEmail ? (
                <motion.div 
                  key="email-view"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex-1 flex flex-col"
                >
                  {/* Email Toolbar */}
                  <div className="h-14 border-b border-border/40 flex items-center justify-between px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-muted/50 rounded-xl transition-colors md:hidden" onClick={() => setSelectedEmail(null)}>
                        <ChevronRight className="w-5 h-5 rotate-180" />
                      </button>
                      <button className="p-2 hover:bg-muted/50 rounded-xl transition-colors">
                        <Archive className="w-5 h-5 text-muted-foreground" />
                      </button>
                      <button className="p-2 hover:bg-muted/50 rounded-xl transition-colors">
                        <Star className="w-5 h-5 text-muted-foreground" />
                      </button>
                      <button className="p-2 hover:bg-muted/50 rounded-xl transition-colors">
                        <Trash2 className="w-5 h-5 text-muted-foreground" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                       <button className="p-2 hover:bg-muted/50 rounded-xl transition-colors">
                         <MoreVertical className="w-5 h-5 text-muted-foreground" />
                       </button>
                    </div>
                  </div>

                  <div className="p-8 overflow-y-auto flex-1 max-w-4xl mx-auto w-full">
                    <h1 className="text-2xl font-bold mb-8">{MOCK_EMAILS.find(e => e.id === selectedEmail)?.subject}</h1>
                    
                    <div className="flex items-center gap-4 mb-8">
                       <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                         <User className="w-6 h-6 text-primary" />
                       </div>
                       <div className="flex-1">
                         <div className="flex justify-between items-center">
                            <h4 className="font-bold">{MOCK_EMAILS.find(e => e.id === selectedEmail)?.sender}</h4>
                            <span className="text-sm text-muted-foreground">{MOCK_EMAILS.find(e => e.id === selectedEmail)?.date}</span>
                         </div>
                         <p className="text-sm text-muted-foreground">Para: voce@santirine.me</p>
                       </div>
                    </div>

                    <div className="text-foreground/90 leading-relaxed space-y-4">
                      <p>Olá,</p>
                      <p>{MOCK_EMAILS.find(e => e.id === selectedEmail)?.preview}</p>
                      <p>Esse é um exemplo de visualização de e-mail com a interface premium do Santirine Mail. Tudo foi pensado para ser rápido, fluido e visualmente agradável.</p>
                      <p className="pt-8">Atenciosamente,<br /><strong>Samyra Santirine</strong></p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-1 flex flex-col items-center justify-center text-center p-8"
                >
                  <div className="w-20 h-20 bg-muted/40 rounded-3xl flex items-center justify-center mb-6">
                    <Inbox className="w-10 h-10 text-muted-foreground/40" />
                  </div>
                  <h2 className="text-xl font-bold mb-2">Nenhum e-mail selecionado</h2>
                  <p className="text-muted-foreground max-w-xs">Selecione uma mensagem da lista ao lado para ler seu conteúdo.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>
    </div>
  );
}
