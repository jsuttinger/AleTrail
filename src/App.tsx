import { HashRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { AppStateProvider } from "./hooks/AppState";
import TabBar from "./components/TabBar";
import ListPage from "./pages/ListPage";
import MapPage from "./pages/MapPage";
import PassportPage from "./pages/PassportPage";
import RoutePage from "./pages/RoutePage";
import BreweryDetailPage from "./pages/BreweryDetailPage";

function App() {
  return (
    <AppStateProvider>
      <HashRouter>
        <div className="app-shell">
          <main className="app-content">
            <Routes>
              <Route path="/" element={<ListPage />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/passport" element={<PassportPage />} />
              <Route path="/route" element={<RoutePage />} />
              <Route path="/brewery/:id" element={<BreweryDetailPage />} />
            </Routes>
          </main>
          <TabBar />
        </div>
      </HashRouter>
    </AppStateProvider>
  );
}

export default App;
