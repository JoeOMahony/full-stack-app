import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import Header from "./components/SiteHeader";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
// import TasksPage from "./pages/tasksPage";
import StartPage from "./pages/startPage";
import ProfilePage from "./pages/profilePage";
import AuthContextProvider from "./contexts/authContext";
import ProtectedRoutes from "./protectedRoutes";
import { ThemeProvider } from '@mui/material/styles';
import myTheme from './theme';
import CssBaseline from '@mui/material/CssBaseline';

import './App.css';

const App = () => {
  return (
    <ThemeProvider theme={myTheme}>
      <CssBaseline />
      <BrowserRouter>
        <AuthContextProvider>
          <Header />
          <Routes>
            <Route path="/" element={< StartPage />} />
          <Route path="/login" element={< LoginPage />} />
          <Route path="/signup" element={< SignupPage />} />
          <Route path="/profile" element={< ProfilePage />} />
          <Route element={<ProtectedRoutes />}>
            {/* <Route path="/tasks" element={< TasksPage />} /> */}
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthContextProvider>
    </BrowserRouter>
  </ThemeProvider>
);
};

export default App;