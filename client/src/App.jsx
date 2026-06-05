import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetCurrentUserQuery } from "./services/api";
import { setUser, logout } from "./slices/authSlice";
import Header from "./components/Header";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import SurveyCreator from "./pages/SurveyCreator";
import SurveyView from "./pages/SurveyView";
import SurveyResponse from "./pages/SurveyResponse";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const dispatch = useDispatch();
  const { data: user, isLoading, isError } = useGetCurrentUserQuery();

  useEffect(() => {
    if (user && user !== false) {
      dispatch(setUser(user));
    } else if (isError) {
      dispatch(logout());
    }
  }, [user, isError, dispatch]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/surveys"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/surveys/new"
            element={
              <ProtectedRoute>
                <SurveyCreator />
              </ProtectedRoute>
            }
          />
          <Route
            path="/surveys/:id"
            element={
              <ProtectedRoute>
                <SurveyView />
              </ProtectedRoute>
            }
          />
          <Route path="/survey/:shareLink" element={<SurveyResponse />} />
        </Routes>
      </main>
      <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Seamless Feedback. Built by iXluda-Tech.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
