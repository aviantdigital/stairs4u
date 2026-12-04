import { Route, Routes } from "react-router"
import { SiteFrame } from "./components/layout/SiteFrame"
import { CartPage } from "./pages/CartPage"
import { CheckoutPage } from "./pages/CheckoutPage"
import { DesignPage } from "./pages/DesignPage"
import { HomePage } from "./pages/HomePage"
import { NotFoundPage } from "./pages/NotFoundPage"
import { ProductPage } from "./pages/ProductPage"
import { StairsPage } from "./pages/StairsPage"
import { TreadsPage } from "./pages/TreadsPage"
import { PortfolioPage } from "./pages/PortfolioPage"
import { AboutPage } from "./pages/AboutPage"
import { ContactPage } from "./pages/ContactPage"
import { BlogPage } from "./pages/BlogPage"
import { BlogPostPage } from "./pages/BlogPostPage"
import { LocationsPage } from "./pages/LocationsPage"

export const App = () => (
  <Routes>
    <Route element={<SiteFrame />}>
      <Route index element={<HomePage />} />
      <Route path="stairs" element={<StairsPage />} />
      <Route path="stairs/:designId" element={<DesignPage />} />
      <Route path="treads" element={<TreadsPage />} />
      <Route path="treads/:speciesId/:thickness" element={<ProductPage />} />
      <Route path="treads/:speciesId" element={<TreadsPage />} />
      <Route path="portfolio" element={<PortfolioPage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="locations" element={<LocationsPage />} />
      <Route path="blog" element={<BlogPage />} />
      <Route path="blog/:slug" element={<BlogPostPage />} />
      <Route path="cart" element={<CartPage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
)
