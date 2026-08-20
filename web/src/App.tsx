import type { ReactElement } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from "react-router-dom";
import { Header } from "./components/Header.js";
import { Footer } from "./components/Footer.js";
import { StaticPage } from "./routes/StaticPage.js";
import { CatalogPage } from "./routes/CatalogPage.js";
import { ProductPage } from "./routes/ProductPage.js";
import { CartPage } from "./routes/CartPage.js";
import { ShortlistPage } from "./routes/ShortlistPage.js";
import { CheckoutPage } from "./routes/CheckoutPage.js";
import { ConfirmSelectionPage } from "./routes/ConfirmSelectionPage.js";
import { OrderStatusPage } from "./routes/OrderStatusPage.js";
import { OrderRecordPage } from "./routes/OrderRecordPage.js";
import { HomePage } from "./routes/HomePage.js";
import { ChatGatewayPage } from "./routes/ChatGatewayPage.js";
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
import { FounderNotePage } from "./routes/internal/FounderNotePage.js";
import { InsideTheProposalPage } from "./routes/internal/InsideTheProposalPage.js";
import { HowItWorksPage } from "./routes/internal/HowItWorksPage.js";
import { CraftsmanshipPage } from "./routes/internal/CraftsmanshipPage.js";
import { TheRecordPage } from "./routes/internal/TheRecordPage.js";
import { DiamondGuidePage } from "./routes/internal/DiamondGuidePage.js";
import { FaqsPage } from "./routes/internal/FaqsPage.js";
import { ShippingDeliveryPage } from "./routes/internal/ShippingDeliveryPage.js";
import { TalkToUsPage } from "./routes/internal/TalkToUsPage.js";
import { BookConsultationPage } from "./routes/internal/BookConsultationPage.js";
import { AftercarePage } from "./routes/internal/AftercarePage.js";
import { BuybackExchangePage } from "./routes/internal/BuybackExchangePage.js";
import { ReturnsPage } from "./routes/internal/ReturnsPage.js";
import { WarrantyResizingPage } from "./routes/internal/WarrantyResizingPage.js";
import { PrivacyPage } from "./routes/internal/PrivacyPage.js";
import { TermsPage } from "./routes/internal/TermsPage.js";
import { ClientCarePage } from "./routes/internal/ClientCarePage.js";
import { STATIC_PAGE_LINKS } from "./lib/staticPageLinks.js";
import { CartProvider } from "./contexts/CartContext.js";
import { ShortlistProvider } from "./contexts/ShortlistContext.js";

// Engagement ring product URLs moved under /the-proposal/engagement-rings; this keeps
// any old flat /engagement-rings/:slugAndId link (or bookmark) resolving correctly.
function RedirectEngagementRingProduct(): ReactElement {
  const { slugAndId } = useParams<{ slugAndId: string }>();
  return <Navigate to={`/the-proposal/engagement-rings/${slugAndId ?? ""}`} replace />;
}

// /order-confirmation/:orderId is superseded by the guided /orders/:orderId status
// page — this keeps any old link/bookmark resolving correctly.
function RedirectOrderConfirmation(): ReactElement {
  const { orderId } = useParams<{ orderId: string }>();
  return <Navigate to={`/orders/${orderId ?? ""}`} replace />;
}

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

        {/* /chat is the v1 conversation gateway — replaces the engineered Bare Brief in this phase. */}
        <Route path="/chat" element={<ChatGatewayPage />} />

        {/* House architecture, routed exactly as specified. */}
        <Route path="/the-proposal" element={<ProposalHubPage />} />
        <Route path="/the-proposal/engagement-rings" element={<EngagementRingsPage />} />
        <Route
          path="/the-proposal/engagement-rings/:slugAndId"
          element={<ProductPage categorySlugOverride="engagement-rings" />}
        />
        <Route path="/engagement-rings/:slugAndId" element={<RedirectEngagementRingProduct />} />
        <Route path="/engagement-rings" element={<Navigate to="/the-proposal/engagement-rings" replace />} />
        <Route path="/the-proposal/custom-rings" element={<CustomSolitairePage />} />
        <Route path="/the-proposal/proposal-rings" element={<ProposalRingsPage />} />
        <Route path="/the-proposal/secret-guidance" element={<SecretProposalPage />} />
        <Route path="/the-vow" element={<VowPage />} />
        <Route path="/the-chapters" element={<ChaptersPage />} />
        <Route path="/private-commission" element={<PrivateCommissionPage />} />
        <Route path="/why-natural" element={<WhyNaturalPage />} />
        <Route path="/our-house" element={<OurHousePage />} />
        <Route path="/founder-note" element={<FounderNotePage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
        <Route path="/the-record" element={<TheRecordPage />} />
        <Route path="/diamond-guide" element={<DiamondGuidePage />} />
        <Route path="/faqs" element={<FaqsPage />} />
        <Route path="/shipping-delivery" element={<ShippingDeliveryPage />} />
        <Route path="/talk-to-us" element={<TalkToUsPage />} />
        <Route path="/book-consultation" element={<BookConsultationPage />} />
        <Route path="/aftercare" element={<AftercarePage />} />
        <Route path="/buyback-exchange" element={<BuybackExchangePage />} />
        <Route path="/returns" element={<ReturnsPage />} />
        <Route path="/warranty-resizing" element={<WarrantyResizingPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/client-care" element={<ClientCarePage />} />

        {/* Superseded by the dedicated pages above — kept so old links still resolve. */}
        <Route path="/diamond-buying-guide" element={<Navigate to="/diamond-guide" replace />} />
        <Route path="/authenticity-certification" element={<Navigate to="/the-record" replace />} />
        <Route path="/shipping-returns" element={<Navigate to="/shipping-delivery" replace />} />
        <Route path="/contact-us" element={<Navigate to="/talk-to-us" replace />} />
        <Route path="/book-appointment" element={<Navigate to="/book-consultation" replace />} />
        <Route path="/terms-conditions" element={<Navigate to="/terms" replace />} />
        <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />

        {/* Not part of the PDF site architecture — kept reachable, unlinked from nav. */}
        <Route path="/inside-the-proposal" element={<InsideTheProposalPage />} />

        {/* Legacy routes redirected so no existing link 404s after the rename. */}
        <Route path="/proposal" element={<Navigate to="/the-proposal" replace />} />
        <Route path="/proposal/engagement-rings" element={<Navigate to="/the-proposal/engagement-rings" replace />} />
        <Route path="/proposal/custom-solitaires" element={<Navigate to="/the-proposal/custom-rings" replace />} />
        <Route path="/proposal/proposal-rings" element={<Navigate to="/the-proposal/proposal-rings" replace />} />
        <Route path="/proposal/secret-proposal" element={<Navigate to="/the-proposal/secret-guidance" replace />} />
        <Route path="/vow" element={<Navigate to="/the-vow" replace />} />
        <Route path="/chapters" element={<Navigate to="/the-chapters" replace />} />
        <Route path="/start-your-ring" element={<Navigate to="/chat?intent=proposal&source=global-nav" replace />} />
        <Route path="/wishlist" element={<Navigate to="/shortlist" replace />} />

        <Route path="/cart" element={<CartPage />} />
        <Route path="/shortlist" element={<ShortlistPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        {/* Conversion: confirm a design + natural-diamond selection, then track its creation. */}
        <Route path="/confirm-selection/:draftId" element={<ConfirmSelectionPage />} />
        <Route path="/orders/:orderId" element={<OrderStatusPage />} />
        <Route path="/orders/:orderId/record" element={<OrderRecordPage />} />
        <Route path="/order-confirmation/:orderId" element={<RedirectOrderConfirmation />} />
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
      <ShortlistProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppShell />
        </BrowserRouter>
      </ShortlistProvider>
    </CartProvider>
  );
}
