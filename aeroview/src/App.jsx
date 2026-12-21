import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import Header from "./components/SiteHeader";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import AircraftPage from './pages/aircraftPage';
import StartPage from "./pages/startPage";
import ProfilePage from "./pages/profilePage";
import AuthContextProvider from "./contexts/authContext";
import ProtectedRoutes from "./protectedRoutes";
import { ThemeProvider } from '@mui/material/styles';
import myTheme from './theme';
import CssBaseline from '@mui/material/CssBaseline';
import AddAircraftPage from "./pages/addAircraftPage";
import EditAircraftPage from "./pages/editAircraftPage";
import FavouritesContextProvider from "./contexts/favouritesContext";
import FavouriteAircraftPage from "./pages/favouriteAircraftPage";
import './App.css';

const App = () => {
  return (
    <ThemeProvider theme={myTheme}>
      <CssBaseline />
      <BrowserRouter>
        <AuthContextProvider>
          <FavouritesContextProvider>
            <Header />
            <Routes>
              <Route path="/" element={< StartPage />} />
              <Route path="/login" element={< LoginPage />} />
              <Route path="/signup" element={< SignupPage />} />
              <Route path="/profile" element={< ProfilePage />} />
              <Route element={<ProtectedRoutes />}>
                <Route path="/aircraft" element={< AircraftPage />} />
                <Route path="/aircraft/favourites" element={< FavouriteAircraftPage />} />
                <Route path="/aircraft/add" element={< AddAircraftPage />} />
                <Route path="/aircraft/edit/:id" element={< EditAircraftPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </FavouritesContextProvider>
        </AuthContextProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;