"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User, Notification } from "@/types";
import { mockStore, initializeMockStore } from "@/lib/mockStore";
import { ROLE_INFO, roleReady } from "@/lib/account";
import { signOut as cloudSignOut } from "@/lib/cloud";

interface AppContextType {
  currentUser: User | null;
  /** False until the browser store has been read; until then currentUser is unknown, not signed out. */
  ready: boolean;
  setCurrentUser: (user: User | null) => void;
  /** Switch the active role. Returns the page to open next. */
  switchRole: (role: User["role"]) => string;
  signOut: () => Promise<void>;
  notifications: Notification[];
  unreadCount: number;
  markNotificationsRead: () => void;
  refreshData: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [tick, setTick] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initializeMockStore();
    const user = mockStore.getCurrentUser();
    setCurrentUser(user);
    setNotifications(user ? mockStore.getNotifications(user.id) : []);
    setReady(true);
  }, [tick]);

  const refreshData = () => {
    setTick((t) => t + 1);
    if (currentUser) {
      setNotifications(mockStore.getNotifications(currentUser.id));
    }
  };

  const switchRole = (role: User["role"]): string => {
    const dashboard = role === "admin" ? "/admin" : ROLE_INFO[role].dashboard;
    // A real account keeps one sign-in and switches which side of it is active.
    if (currentUser?.cloud) {
      if (role === "admin") return currentUser.role === "admin" ? "/admin" : "/";
      const updated: User = { ...currentUser, role };
      mockStore.updateUser(updated);
      setCurrentUser(updated);
      setNotifications(mockStore.getNotifications(updated.id));
      return roleReady(updated, role) ? dashboard : ROLE_INFO[role].setup;
    }
    // Demo: each role is a separate sample account.
    const users = mockStore.getUsers();
    let target = users.find((u) => u.role === role);
    if (!target) {
      target = users[0];
    }
    mockStore.setCurrentUser(target);
    setCurrentUser(target);
    setNotifications(mockStore.getNotifications(target.id));
    return dashboard;
  };

  const signOut = async () => {
    if (currentUser?.cloud) await cloudSignOut();
    mockStore.clearCurrentUser();
    setCurrentUser(null);
    setNotifications([]);
  };

  const markNotificationsRead = () => {
    if (!currentUser) return;
    mockStore.markNotificationsRead(currentUser.id);
    setNotifications(mockStore.getNotifications(currentUser.id));
  };

  const resetDemoData = () => {
    mockStore.resetStore();
    refreshData();
    window.location.reload();
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        ready,
        setCurrentUser: (u) => {
          if (u) mockStore.setCurrentUser(u);
          else mockStore.clearCurrentUser();
          setCurrentUser(u);
          refreshData();
        },
        switchRole,
        signOut,
        notifications,
        unreadCount,
        markNotificationsRead,
        refreshData,
        resetDemoData
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
