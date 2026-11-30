import React from 'react';
import { Routes, Route } from 'react-router-dom';

export default (
  <Routes>
    {/* Main Pages */}
    <Route path="/" />
    <Route path="/home" />
    <Route path="/about" />
    <Route path="/news" />
    <Route path="/journey-to-geneva" />
    <Route path="/membershipform" />
    <Route path="/programs" />
    <Route path="/programs/spike-prime-bootcamp" />
    <Route path="/programs/intro-robotics-workshop" />
    <Route path="/programs/robotics-ai-bootcamp" />
    <Route path="/projects" />
    
    {/* Support Pages */}
    <Route path="/support" />
    
    {/* Project Showcase Pages */}
    <Route path="/projects/gypul" />
    
    {/* Team/Partner Pages */}
    <Route path="/team/technicbots" />
    <Route path="/team/david" />
    
    {/* Hash/Section Navigation (for SEO) */}
    <Route path="/home#partners" />
    <Route path="/home#david" />
    <Route path="/home#team" />
  </Routes>
);