import type { ReactElement } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Header } from "./components/Header.js";
import { Footer } from "./components/Footer.js";
import { StaticPage } from "./routes/StaticPage.js";
import { CatalogPage } from "./routes/CatalogPage.js";
import { ProductPage } from "./routes/ProductPage.js";
import { CartPage } from "./routes/CartPage.js";
import { WishlistPage } from "./routes/WishlistPage.js";
import { CheckoutPage } from "./routes/CheckoutPage.js";
import { OrderConfirmationPage } from "./routes/OrderConfirmationPage.js";
import { HomePage } from "./routes/HomePage.js";
import { ProposalHubPage } from "./routes/internal/ProposalHubPage.js";
import { EngagementRingsPage } from "./routes/internal/EngagementRingsPage.js";
import { CustomSolitairePage } from "./routes/internal/CustomSolitairePage.js";
import { ProposalRingsPage } from "./routes/internal/ProposalRingsPage.js";
import { SecretProposalPage } from "./routes/internal/SecretProposalPage.js";
import { VowPage } from "./routes/internal/VowPage.js";
import { ChaptersPage } from "./routes/internal/ChaptersPage.js";
import { PrivateCommissionPage } from "./routes/internal/PrivateCommissionPage.js";
import { WhyNaturalPage } from "./routes/internal/WhyNaturalPage.js";
import { OurHousePage } from "./routes/internal/OurHousePage.js";
import { StartYourRingPage } from "./routes/internal/StartYourRingPage.js";
import { InsideTheProposalPage } from "./routes/internal/InsideTheProposalPage.js";
import { STATIC_PAGE_LINKS } from "./lib/staticPageLinks.js";
import { CartProvider } from "./contexts/CartContext.js";
import { WishlistProvider } from "./contexts/WishlistContext.js";

function AppShell(): ReactElement {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <>
      {!isHomePage && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        {STATIC_PAGE_LINKS.map((page) => (
          <Route key={page.slug} path={`/${page.slug}`} element={<StaticPage slug={page.slug} />} />
        ))}
        <Route path="/proposal" element={<ProposalHubPage />} />
        <Route path="/proposal/engagement-rings" element={<EngagementRingsPage />} />
        <Route path="/proposal/custom-solitaires" element={<CustomSolitairePage />} />
        <Route path="/proposal/proposal-rings" element={<ProposalRingsPage />} />
        <Route path="/proposal/secret-proposal" element={<SecretProposalPage />} />
        <Route path="/vow" element={<VowPage />} />
        <Route path="/chapters" element={<ChaptersPage />} />
        <Route path="/private-commission" element={<PrivateCommissionPage />} />
        <Route path="/why-natural" element={<WhyNaturalPage />} />
        <Route path="/our-house" element={<OurHousePage />} />
        <Route path="/start-your-ring" element={<StartYourRingPage />} />
        <Route path="/inside-the-proposal" element={<InsideTheProposalPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
        <Route path="/:category" element={<CatalogPage />} />
        <Route path="/:category/:slugAndId" element={<ProductPage />} />
      </Routes>
      {!isHomePage && <Footer />}
    </>
  );
}

export function App(): ReactElement {
  return (
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppShell />
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  );
}
