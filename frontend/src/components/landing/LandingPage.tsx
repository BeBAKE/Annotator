import React from 'react';
import LandingNavbar from './LandingNavbar';
import LandingIntroCard from './LandingIntroCard';
import LandingFooterCard from './LandingFooterCard';
import LandingFeatureCard from './LandingFeatureCard';
import LandingWorkCard from './LandingWorkCard';

const LandingPage: React.FC = () => {

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <LandingNavbar/>
      <LandingIntroCard/>
      <LandingFeatureCard/>
      <LandingWorkCard/>
      <LandingFooterCard/>
    </div>
  );
};

export default LandingPage;
