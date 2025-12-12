// src/components/Dashboard/Dashboard.jsx
import React from "react";
import { getCurrentUser } from "../../utils/auth";
import DashboardSidebar from "./DashboardSidebar";
import MyVirtusMods from "./MyVirtusMods";
import MyStats from "./MyStats";
import CommunityFeed from "./CommunityFeed";
import EventsRides from "./EventsRides";
import ContestsChallenges from "./ContestsChallenges";
import ShopMerchandise from "./ShopMerchandise";
import "./Dashboard.css";

const Dashboard = () => {
  const [activeModule, setActiveModule] = React.useState("feed");
  const user = getCurrentUser();

  if (!user) {
    window.location.href = "/login";
    return null;
  }

  const renderModule = () => {
    switch (activeModule) {
      case "virtus":
        return <MyVirtusMods />;
      case "stats":
        return <MyStats />;
      case "feed":
        return <CommunityFeed />;
      case "events":
        return <EventsRides />;
      case "contests":
        return <ContestsChallenges />;
      case "shop":
        return <ShopMerchandise />;
      default:
        return <CommunityFeed />;
    }
  };

  return (
    <div className="dashboard-container">
      <DashboardSidebar 
        activeModule={activeModule} 
        setActiveModule={setActiveModule}
        user={user}
      />
      <div className="dashboard-main">
        <div className="dashboard-header">
          <h1 className="dashboard-title">
            {activeModule === "virtus" && "My Virtus & Mods"}
            {activeModule === "stats" && "My Stats"}
            {activeModule === "feed" && "Community Feed"}
            {activeModule === "events" && "Events & Rides"}
            {activeModule === "contests" && "Contests & Challenges"}
            {activeModule === "shop" && "Shop & Merchandise"}
          </h1>
          <div className="dashboard-user-info">
            <span>Welcome, {user.name}</span>
          </div>
        </div>
        <div className="dashboard-content">
          {renderModule()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

