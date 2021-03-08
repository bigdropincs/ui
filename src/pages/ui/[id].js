import React from "react";
import Head from "next/head";
import DashboardFullLayout from "components/DashboardFullLayout";
import UIDetailsSection from "components/UIDetailsSection";
import { requireAuth } from "util/auth.js";

const UIPage = ({ title }) => (
  <>
    <Head>
      <title>UI | {title || "Untitled UI"}</title>
    </Head>
    <UIDetailsSection />
  </>
);

UIPage.Layout = DashboardFullLayout;

export default requireAuth(UIPage);
