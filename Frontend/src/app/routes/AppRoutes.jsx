import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import PageWrapper from "../../Common/Components/PageWrapper/PageWrapper";
import AuthPage from "../../Features/Auth/Components/AuthPage";
import LoadingScreen from "../../Common/Components/LoadingScreen/LoadingScreen";

const LandingPage = React.lazy(() => import("../../Pages/Landing/landingPage"));
const LibraryPage = React.lazy(() => import("../../Pages/Library/LibraryPage"));
const ProfilePage = React.lazy(() => import("../../Pages/Profile/ProfilePage"));
const DashboardPage = React.lazy(() => import("../../Pages/Dashboard/DashboardPage"));
const PrivacyPolicyPage = React.lazy(() => import("../../Pages/Legal/PrivacyPolicyPage"));
const TermsOfServicePage = React.lazy(() => import("../../Pages/Legal/TermsOfServicePage"));
const ContactPage = React.lazy(() => import("../../Pages/Legal/ContactPage"));
const HelpCenterPage = React.lazy(() => import("../../Pages/Legal/HelpCenterPage"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
        <Route path="/library" element={<PageWrapper><LibraryPage /></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><DashboardPage /></PageWrapper>} />
        {/* <Route path="/activity" element={<ActivityPage />} /> */}
        <Route path="/profile" element={<PageWrapper><ProfilePage /></PageWrapper >} />
        <Route path="/auth" element={<PageWrapper><AuthPage /></PageWrapper >} />
        <Route path="/privacy" element={<PageWrapper><PrivacyPolicyPage /></PageWrapper>} />
        <Route path="/terms" element={<PageWrapper><TermsOfServicePage /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
        <Route path="/help" element={<PageWrapper><HelpCenterPage /></PageWrapper>} />
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Suspense>
  );
}
