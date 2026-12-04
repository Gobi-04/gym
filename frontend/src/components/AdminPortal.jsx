import React, { useState, useEffect } from "react";
import AdminSignIn from "./admin/AdminSignIn";
import AdminSidebar from "./admin/AdminSidebar";
import AdminOverview from "./admin/AdminOverview";
import AdminMembers from "./admin/AdminMembers";
import AdminPayments from "./admin/AdminPayments";
import AdminEnquiries from "./admin/AdminEnquiries";
import AdminWorkouts from "./admin/AdminWorkouts";
import AdminDiet from "./admin/AdminDiet";
import AdminSettings from "./admin/AdminSettings";
import { api } from "../services/api";
import "../styles/AdminPortal.css";

const ADMIN_SECTIONS = [
  "Dashboard",
  "Member Management",
  "Membership & Payments",
  "Customer Enquiries",
  "Workout Management",
  "Diet Plan Management",
  "Profile & Settings",
];

function AdminPortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () =>
      Boolean(
        localStorage.getItem("fitguideAdminToken") ||
          sessionStorage.getItem("fitguideAdminToken")
      )
  );

  // Admin Profile State
  const [adminProfile, setAdminProfile] = useState(() => {
    const saved = localStorage.getItem("fitguideAdminProfile");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // use fallback
      }
    }
    return {
      name: "Marcus Vance",
      email: "admin@fitguide.club",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    };
  });

  const handleUpdateProfile = (newProfile) => {
    setAdminProfile(newProfile);
    localStorage.setItem("fitguideAdminProfile", JSON.stringify(newProfile));
  };

  // Active Menu: "Dashboard" | "Member Management" | "Membership & Payments" | "Workout Management" | "Diet Plan Management" | "Profile & Settings"
  const [activeMenu, setActiveMenu] = useState(() => {
    const savedMenu = localStorage.getItem("fitguideAdminActiveMenu");
    return ADMIN_SECTIONS.includes(savedMenu) ? savedMenu : "Dashboard";
  });

  const handleSelectMenu = (menu) => {
    if (!ADMIN_SECTIONS.includes(menu)) return;
    setActiveMenu(menu);
    localStorage.setItem("fitguideAdminActiveMenu", menu);
  };

  // Dynamic Members & Payments List
  const [members, setMembers] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, activeMenu]);

  const loadData = async () => {
    try {
      const res = await api.getAdminMembers();
      if (Array.isArray(res)) {
        setMembers(res);
      } else {
        setMembers([]);
      }
    } catch {
      const localUsers = JSON.parse(localStorage.getItem("fitguideUsers") || "[]");
      setMembers(
        localUsers.map((u, i) => ({
          id: u.id || i + 1,
          name: u.name,
          email: u.email,
          phone: u.phone,
          plan_name: u.plan || "Monthly - 1 Month",
          membership_status: "active",
          created_at: new Date().toISOString(),
        }))
      );
    }

    try {
      const payRes = await api.getAdminPayments();
      if (Array.isArray(payRes)) {
        setPayments(payRes);
      } else {
        setPayments([]);
      }
    } catch {
      setPayments([]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("fitguideAdminToken");
    sessionStorage.removeItem("fitguideAdminToken");
    localStorage.removeItem("fitguideAdminActiveMenu");
    setIsAuthenticated(false);
    setActiveMenu("Dashboard");
  };

  // If not authenticated, render Sign In View
  if (!isAuthenticated) {
    return <AdminSignIn onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  // Authenticated Admin Dashboard Layout
  return (
    <div className="admin-dashboard-container">
      {/* 1. LEFT SIDEBAR */}
      <AdminSidebar
        activeMenu={activeMenu}
        onSelectMenu={handleSelectMenu}
        onLogout={handleLogout}
      />

      {/* 2. MAIN VIEWPORT */}
      <main className="admin-main-viewport">
        {/* TOP APP BAR */}
        <header className="admin-app-bar">
          <div className="admin-breadcrumb">Admin Portal / {activeMenu}</div>

          <div className="admin-top-profile">
            <div className="admin-profile-info">
              <div className="admin-profile-name">{adminProfile.name}</div>
              <div className="admin-profile-email">{adminProfile.email}</div>
            </div>
            <img
              src={adminProfile.avatar}
              alt={adminProfile.name}
              className="admin-profile-thumb"
            />
          </div>
        </header>

        {/* CONTENT CANVAS */}
        <div className="admin-canvas">
          {activeMenu === "Dashboard" && (
            <AdminOverview
              members={members}
              payments={payments}
              onNavigateMenu={handleSelectMenu}
            />
          )}

          {activeMenu === "Member Management" && (
            <AdminMembers members={members} />
          )}

          {activeMenu === "Membership & Payments" && (
            <AdminPayments members={members} payments={payments} />
          )}

          {activeMenu === "Customer Enquiries" && <AdminEnquiries />}

          {activeMenu === "Workout Management" && <AdminWorkouts />}

          {activeMenu === "Diet Plan Management" && <AdminDiet />}

          {activeMenu === "Profile & Settings" && (
            <AdminSettings
              profile={adminProfile}
              onUpdateProfile={handleUpdateProfile}
              onLogout={handleLogout}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminPortal;