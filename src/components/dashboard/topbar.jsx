"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, Bell, Settings, X } from "lucide-react"


export function TopBar({ onMenuClick }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <>
      <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
     
        <button
          onClick={onMenuClick}
          className="md:hidden h-9 w-9 flex items-center justify-center hover:bg-muted rounded-lg"
        >
          <Menu className="w-5 h-5" />
        </button>

   
        <div className="hidden md:flex" />

  
        <div className="flex items-center gap-2">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="h-9 w-9 flex items-center justify-center hover:bg-muted rounded-lg relative"
          >
            <Bell className="w-5 h-5 text-blue-800" />
          </button>
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="h-9 w-9 flex items-center justify-center hover:bg-muted rounded-lg relative"
          >
            <Settings className="w-5 h-5 text-blue-800" />
          </button>
        </div>
      </header>

      <AnimatePresence>
     
        {notificationsOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-blue-800/20 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setNotificationsOpen(false)}
          >
            <motion.div
              className="bg-card rounded-lg shadow-lg p-6 w-96 max-w-[calc(100%-2rem)]"
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Bell className="w-5 h-5 text-green-600" />
                  Notifications
                </h2>
                <button
                  onClick={() => setNotificationsOpen(false)}
                  className="h-8 w-8 flex items-center justify-center hover:bg-muted rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-primary/10 rounded-lg border border-blue-800/20">
                  <p className="text-sm font-medium text-primary">New Grade Submission</p>
                  <p className="text-xs text-primary/70 mt-1">3 students submitted their assignments</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                  <p className="text-sm font-medium text-primary">Course Update</p>
                  <p className="text-xs text-primary/70 mt-1">You have 5 pending course approvals</p>
                </div>
                <p className="text-xs text-muted-foreground text-center py-2">All caught up!</p>
              </div>
            </motion.div>
          </motion.div>
        )}

        {settingsOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSettingsOpen(false)}
          >
            <motion.div
              className="bg-card rounded-lg shadow-lg p-6 w-96 max-w-[calc(100%-2rem)]"
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Settings className="w-5 h-5 text-primary" />
                  Settings
                </h2>
                <button
                  onClick={() => setSettingsOpen(false)}
                  className="h-8 w-8 flex items-center justify-center hover:bg-muted rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                <div className="pb-3 border-b border-border">
                  <p className="text-sm font-medium text-foreground mb-1">Profile</p>
                  <p className="text-xs text-muted-foreground">Manage your account and profile</p>
                </div>
                <div className="pb-3 border-b border-border">
                  <p className="text-sm font-medium text-foreground mb-1">Preferences</p>
                  <p className="text-xs text-muted-foreground">Customize your dashboard experience</p>
                </div>
                <div className="pb-3">
                  <p className="text-sm font-medium text-foreground mb-1">Help & Support</p>
                  <p className="text-xs text-muted-foreground">Get help with your account</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
