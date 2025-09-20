import { Navigate, Route, Routes } from "react-router-dom";
import React from "react";
import DrawerLayout from "./layouts/DrawerLayout";

const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const Question = React.lazy(() => import("./pages/Question"));
const LeaderBoard = React.lazy(() => import("./pages/Leaderboard"));
const FinalScore = React.lazy(() => import("./pages/Final-score"));

function App() {
  return (
    <>
      <React.Suspense>
        <Routes>
          <Route path="" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<DrawerLayout><Dashboard/></DrawerLayout>} />
          <Route path="/question" element={<DrawerLayout><Question/></DrawerLayout>} />
          <Route path="/leader-board" element={<DrawerLayout><LeaderBoard/></DrawerLayout>} />
          <Route path="/final-score" element={<DrawerLayout><FinalScore/></DrawerLayout>} />
        </Routes>
      </React.Suspense>
    </>
  );
}

export default App;
