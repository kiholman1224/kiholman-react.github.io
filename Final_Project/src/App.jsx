import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import HomePage from "./pages/HomePage.jsx";
import ExploreLayout from "./pages/ExploreLayout.jsx";
import CategoriesPage from "./pages/CategoriesPage.jsx";
import WorldsPage from "./pages/WorldsPage.jsx";
import WorldDetailPage from "./pages/WorldDetailPage.jsx";
import DataPage from "./pages/DataPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import AccountPage from "./pages/AccountPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";


export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="explore" element={<ExploreLayout />}>
            <Route index element={<CategoriesPage />} />
            <Route path=":categoryId" element={<WorldsPage />} />
            <Route path=":categoryId/:worldId" element={<WorldDetailPage />} />
          </Route>
          <Route path="data" element={<DataPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="account" element={<AccountPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
