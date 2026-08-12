import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { chromium } from "playwright";
import XLSX from "xlsx";

const ROOT = process.cwd();
const OUTPUT_DIR = path.join(ROOT, "image-audit");
const SCREENSHOT_DIR = path.join(OUTPUT_DIR, "screenshots");
const BASE_URL = "http://127.0.0.1:4173";
const API_URL = "http://127.0.0.1:4000";

const VIEWPORTS = {
  desktop: { width: 1440, height: 1400 },
  tablet: { width: 834, height: 1112 },
  mobile: { width: 390, height: 844 }
};

const IMPLEMENTED_CATEGORY_ROUTES = [
  "/engagement-rings",
  "/wedding-rings",
  "/rings",
  "/earrings",
  "/bracelets",
  "/necklaces",
  "/diamonds",
  "/gemstones",
  "/gifts"
];

const STATIC_ROUTES = [
  "/about-us",
  "/craftsmanship",
  "/authenticity-certification",
  "/diamond-buying-guide",
  "/faqs",
  "/shipping-returns",
  "/terms-conditions",
  "/privacy-policy",
  "/contact-us",
  "/book-appointment"
];

const COVERAGE_NOT_IMPLEMENTED = [
  { page: "New Arrivals", route: "Not implemented", category: "Collection Banner" },
  { page: "Collections", route: "Not implemented", category: "Collection Banner" },
  { page: "Shop by Category", route: "Not implemented", category: "Category Card" },
  { page: "Shop by Metal", route: "Not implemented", category: "Collection Banner" },
  { page: "Shop by Occasion", route: "Not implemented", category: "Collection Banner" },
  { page: "Pendants", route: "Not implemented", category: "Jewellery Product Image" },
  { page: "Best Sellers", route: "Not implemented", category: "Collection Banner" },
  { page: "Search", route: "Not implemented", category: "Promotional Banner" },
  { page: "Login", route: "Not implemented", category: "CTA Graphic" },
  { page: "Register", route: "Not implemented", category: "CTA Graphic" },
  { page: "My Account", route: "Not implemented", category: "CTA Graphic" },
  { page: "Blogs", route: "Not implemented", category: "Blog Thumbnail" },
  { page: "Mobile Menu", route: "Not implemented", category: "Feature Icon" }
];

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function aspectRatio(width, height) {
  if (!width || !height) return "";
  const divisor = gcd(Math.round(width), Math.round(height));
  return `${Math.round(width) / divisor}:${Math.round(height) / divisor}`;
}

function dimensionsString(size) {
  if (!size?.width || !size?.height) return "";
  return `${size.width}x${size.height}`;
}

function recommendedUploadSize(size, format, retinaRequired) {
  if (!size?.width || !size?.height) return "";
  if (format === "SVG") return "Vector";
  const multiplier = retinaRequired === "Yes" ? 2 : 1.5;
  const width = Math.ceil(size.width * multiplier);
  const height = Math.ceil(size.height * multiplier);
  return `${width}x${height}`;
}

function csvEscape(value) {
  const stringValue = value == null ? "" : String(value);
  return /[",\n]/.test(stringValue) ? `"${stringValue.replace(/"/g, "\"\"")}"` : stringValue;
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${url}`);
  }
  return response.json();
}

async function getSampleProductRoutes() {
  const routes = {};
  for (const categoryRoute of IMPLEMENTED_CATEGORY_ROUTES) {
    const categorySlug = categoryRoute.slice(1);
    const payload = await fetchJson(`${API_URL}/api/categories/${categorySlug}/products?pageSize=1`);
    const item = payload.items?.[0];
    if (!item) continue;
    routes[categorySlug] = `/${categorySlug}/${item.slug}-item-${item.itemId}`;
  }
  return routes;
}

function buildMissingRow({ page, route, category }, order) {
  return {
    order,
    pageName: page,
    route,
    sectionName: "Route Gap",
    componentName: "Route not implemented in current storefront",
    imagePurpose: "Future image requirements cannot be audited until this route exists in code",
    imageCategory: category,
    currentStatus: "Missing",
    exactRenderedWidth: "",
    exactRenderedHeight: "",
    recommendedUploadSize: "",
    aspectRatio: "",
    desktopSize: "",
    tabletSize: "",
    mobileSize: "",
    fileFormatRecommendation: "WebP",
    retinaVersionRequired: "Yes",
    transparentBackgroundRequired: "No",
    lazyLoaded: "No",
    seoAltTextRecommendation: `${page} visual to be defined when page is implemented`,
    suggestedFileName: `${slugify(page)}-tbd`,
    priority: "Medium",
    notesForGraphicTeam:
      "Requested in the audit brief, but no route or component exists in the current codebase. Treat as a planning gap, not a rendered asset."
  };
}

function buildStaticNoImageSummary(route) {
  return `No dedicated image slots were rendered on ${route}; current content is text-only placeholder CMS HTML.`;
}

async function measureLocator(context, route, rowDef, state = {}) {
  const result = {
    desktop: null,
    tablet: null,
    mobile: null,
    tagName: "",
    src: "",
    lazyLoaded: "No",
    screenshotPath: ""
  };

  for (const [viewportName, viewport] of Object.entries(VIEWPORTS)) {
    const page = await context.newPage();
    await page.setViewportSize(viewport);
    await page.goto(`${BASE_URL}${route}`, { waitUntil: "domcontentloaded" });
    await page.locator("main").waitFor({ state: "visible", timeout: 15000 });
    if (rowDef.beforeEachVisit) {
      await rowDef.beforeEachVisit(page, state);
    }

    const locator = rowDef.locator(page);
    await locator.waitFor({ state: "visible", timeout: 15000 });

    if (rowDef.beforeMeasure) {
      await rowDef.beforeMeasure(page, locator, state);
    }

    const handle = await locator.elementHandle();
    if (!handle) {
      throw new Error(`Could not resolve element handle for ${rowDef.componentName}`);
    }

    const descriptor = await handle.evaluate((element) => {
      const htmlElement = element;
      const rect = htmlElement.getBoundingClientRect();
      return {
        x: Math.round(rect.x),
        y: Math.round(rect.y),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        tagName: htmlElement.tagName.toLowerCase(),
        src:
          htmlElement.tagName.toLowerCase() === "img"
            ? htmlElement.getAttribute("src") || ""
            : htmlElement.tagName.toLowerCase() === "video"
              ? htmlElement.getAttribute("poster") || ""
              : "",
        lazyLoaded:
          htmlElement.tagName.toLowerCase() === "img" ? htmlElement.getAttribute("loading") === "lazy" : false
      };
    });

    result[viewportName] = { width: descriptor.width, height: descriptor.height };

    result.tagName = descriptor.tagName;
    result.src = descriptor.src;
    result.lazyLoaded = descriptor.lazyLoaded ? "Yes" : "No";

    if (viewportName === "desktop" && rowDef.screenshotName) {
      const screenshotPath = path.join(SCREENSHOT_DIR, `${rowDef.screenshotName}.png`);
      let clipRect = {
        x: descriptor.x,
        y: descriptor.y,
        width: descriptor.width,
        height: descriptor.height
      };
      const isAlreadyInViewport =
        clipRect.y >= 0 &&
        clipRect.x >= 0 &&
        clipRect.y < viewport.height &&
        clipRect.x < viewport.width;
      if (!rowDef.skipScrollForScreenshot && !isAlreadyInViewport) {
        await locator.scrollIntoViewIfNeeded();
        const scrolledHandle = await locator.elementHandle();
        if (!scrolledHandle) {
          throw new Error(`Could not resolve scrolled handle for ${rowDef.componentName}`);
        }
        clipRect = await scrolledHandle.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return {
            x: Math.round(rect.x),
            y: Math.round(rect.y),
            width: Math.round(rect.width),
            height: Math.round(rect.height)
          };
        });
      }
      const clip = {
        x: Math.max(0, clipRect.x),
        y: Math.max(0, clipRect.y),
        width: Math.min(viewport.width - Math.max(0, clipRect.x), clipRect.width),
        height: Math.min(viewport.height - Math.max(0, clipRect.y), clipRect.height)
      };
      await page.screenshot({ path: screenshotPath, clip, animations: "disabled", timeout: 0 });
      result.screenshotPath = screenshotPath;
    }

    await page.close();
  }

  return result;
}

function deriveCurrentStatus(rowDef, measurement) {
  if (rowDef.forceStatus) return rowDef.forceStatus;
  const src = measurement.src || "";
  if (src.includes("placeholder-product.svg")) return "Placeholder";
  if (src.includes("images.unsplash.com")) return "Placeholder";
  return "Existing";
}

function imageFormatForRow(rowDef) {
  if (rowDef.fileFormatRecommendation) return rowDef.fileFormatRecommendation;
  if (rowDef.imageCategory === "Feature Icon" || rowDef.imageCategory === "Brand Logo") return "SVG";
  if (rowDef.transparentBackgroundRequired === "Yes") return "PNG";
  return "WebP";
}

function expandNotes(rowDef, measurement) {
  const notes = [];
  if (rowDef.notes) notes.push(rowDef.notes);
  if (measurement.screenshotPath) {
    notes.push(`Screenshot: screenshots/${path.basename(measurement.screenshotPath)}`);
  }
  if (measurement.src.includes("placeholder-product.svg")) {
    notes.push("Current render uses the shared storefront placeholder SVG instead of production jewellery photography.");
  } else if (measurement.src.includes("images.unsplash.com")) {
    notes.push("Current render uses Unsplash stock imagery, so this should be treated as placeholder creative.");
  }
  return notes.join(" ");
}

function toRow(rowDef, measurement, order) {
  const desktop = measurement.desktop;
  const tablet = measurement.tablet;
  const mobile = measurement.mobile;
  const fileFormatRecommendation = imageFormatForRow(rowDef);
  const retinaRequired = rowDef.retinaVersionRequired ?? (fileFormatRecommendation === "SVG" ? "No" : "Yes");
  return {
    order,
    pageName: rowDef.pageName,
    route: rowDef.route,
    sectionName: rowDef.sectionName,
    componentName: rowDef.componentName,
    imagePurpose: rowDef.imagePurpose,
    imageCategory: rowDef.imageCategory,
    currentStatus: deriveCurrentStatus(rowDef, measurement),
    exactRenderedWidth: desktop?.width ?? "",
    exactRenderedHeight: desktop?.height ?? "",
    recommendedUploadSize: recommendedUploadSize(desktop, fileFormatRecommendation, retinaRequired),
    aspectRatio: aspectRatio(desktop?.width ?? 0, desktop?.height ?? 0),
    desktopSize: dimensionsString(desktop),
    tabletSize: dimensionsString(tablet),
    mobileSize: dimensionsString(mobile),
    fileFormatRecommendation,
    retinaVersionRequired: retinaRequired,
    transparentBackgroundRequired: rowDef.transparentBackgroundRequired ?? "No",
    lazyLoaded: rowDef.lazyLoaded ?? measurement.lazyLoaded,
    seoAltTextRecommendation: rowDef.seoAltTextRecommendation,
    suggestedFileName: rowDef.suggestedFileName,
    priority: rowDef.priority,
    notesForGraphicTeam: expandNotes(rowDef, measurement)
  };
}

async function createAuditRows() {
  await ensureDir(OUTPUT_DIR);
  await ensureDir(SCREENSHOT_DIR);

  const sampleProductRoutes = await getSampleProductRoutes();
  const ringsSampleRoute = sampleProductRoutes.rings;
  if (!ringsSampleRoute) {
    throw new Error("Could not resolve a sample rings product route");
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: VIEWPORTS.desktop });
  const ringCategorySlug = "rings";
  const ringCatalogPayload = await fetchJson(`${API_URL}/api/categories/${ringCategorySlug}/products?pageSize=1`);
  const ringItemId = ringCatalogPayload.items[0]?.itemId;
  if (!ringItemId) {
    throw new Error("Could not resolve a sample ring item id");
  }

  const seedPage = await context.newPage();
  await seedPage.goto(BASE_URL, { waitUntil: "networkidle" });
  await seedPage.evaluate(async (itemId) => {
    await fetch("/api/cart/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, quantity: 1 })
    });
    await fetch("/api/wishlist/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId })
    });
  }, ringItemId);
  await seedPage.close();

  const sharedCatalogRouteList = IMPLEMENTED_CATEGORY_ROUTES.join(", ");
  const sharedPdpRouteList = Object.values(sampleProductRoutes).join(", ");

  const rowDefs = [
    {
      pageName: "Home",
      route: "/",
      sectionName: "Hero",
      componentName: "HomeHeroScene",
      imagePurpose: "Primary homepage campaign visual occupying the full first viewport",
      imageCategory: "Hero Banner",
      locator: (targetPage) => targetPage.locator("main > section").first(),
      screenshotName: "home-hero-banner",
      skipScrollForScreenshot: true,
      fileFormatRecommendation: "JPG",
      transparentBackgroundRequired: "No",
      lazyLoaded: "No",
      seoAltTextRecommendation: "Bare Brilliant homepage hero with immersive jewellery campaign visual",
      suggestedFileName: "home-hero-campaign",
      priority: "High",
      notes: "Rendered as a live WebGL canvas with overlay UI instead of a static upload asset."
    },
    {
      pageName: "Home",
      route: "/",
      sectionName: "Collections",
      componentName: "Collection Card",
      imagePurpose: "Collection discovery tile image for the homepage category grid",
      imageCategory: "Collection Card",
      locator: (targetPage) => targetPage.locator("#collections a img").first(),
      screenshotName: "home-collection-card",
      transparentBackgroundRequired: "No",
      seoAltTextRecommendation: "Bare Brilliant collection card featuring jewellery category imagery",
      suggestedFileName: "home-collections-card-rings",
      priority: "High"
    },
    {
      pageName: "Home",
      route: "/",
      sectionName: "Our Story",
      componentName: "About Image",
      imagePurpose: "Lifestyle storytelling image supporting the brand narrative",
      imageCategory: "Lifestyle Image",
      locator: (targetPage) => targetPage.locator("#about img"),
      screenshotName: "home-about-image",
      transparentBackgroundRequired: "No",
      seoAltTextRecommendation: "Model wearing Bare Brilliant necklace for brand story section",
      suggestedFileName: "home-about-lifestyle",
      priority: "High"
    },
    {
      pageName: "Home",
      route: "/",
      sectionName: "Featured Pieces",
      componentName: "Featured Product Card",
      imagePurpose: "Homepage featured jewellery image driving users into key categories",
      imageCategory: "Jewellery Product Image",
      locator: (targetPage) => targetPage.locator("main > section").nth(3).locator("a img").first(),
      screenshotName: "home-featured-product-card",
      transparentBackgroundRequired: "Yes",
      seoAltTextRecommendation: "Featured Bare Brilliant jewellery product image",
      suggestedFileName: "home-featured-product-solitaire",
      priority: "High"
    },
    {
      pageName: "Home",
      route: "/",
      sectionName: "Footer Social",
      componentName: "Social Icon",
      imagePurpose: "Footer social media iconography",
      imageCategory: "Feature Icon",
      locator: (targetPage) => targetPage.locator("footer a[aria-label='Instagram'] svg"),
      screenshotName: "home-footer-social-icon",
      fileFormatRecommendation: "SVG",
      transparentBackgroundRequired: "Yes",
      lazyLoaded: "No",
      seoAltTextRecommendation: "Instagram icon",
      suggestedFileName: "footer-instagram-icon",
      priority: "Low"
    },
    {
      pageName: "Product Listing Pages (Shared)",
      route: "/rings",
      sectionName: "Catalog Grid",
      componentName: "Product Card Main Image",
      imagePurpose: `Primary product thumbnail used across all category routes: ${sharedCatalogRouteList}`,
      imageCategory: "Product Thumbnail",
      locator: (targetPage) => targetPage.locator("main article img").first(),
      screenshotName: "catalog-product-card",
      transparentBackgroundRequired: "Yes",
      seoAltTextRecommendation: "Front-on jewellery product thumbnail for catalog card",
      suggestedFileName: "catalog-product-thumbnail-front",
      priority: "High"
    },
    {
      pageName: "Product Listing Pages (Shared)",
      route: "/rings",
      sectionName: "Catalog Grid",
      componentName: "Product Hover Image",
      imagePurpose: "Alternate hover-state catalogue image for product discovery",
      imageCategory: "Hover Image",
      locator: (targetPage) => targetPage.locator("main article a").first(),
      beforeMeasure: async (_targetPage, locator) => {
        await locator.hover();
      },
      screenshotName: "catalog-hover-image",
      transparentBackgroundRequired: "No",
      lazyLoaded: "No",
      seoAltTextRecommendation: "Alternate hover image of jewellery product for catalog card",
      suggestedFileName: "catalog-product-hover",
      priority: "High",
      notes: "Current hover media is a remote external image; replace with Bare Brilliant-owned alternate product photography."
    },
    {
      pageName: "Product Listing Pages (Shared)",
      route: "/rings",
      sectionName: "Catalog Grid",
      componentName: "Wishlist Button Icon",
      imagePurpose: "Quick-save icon overlay on catalog product cards",
      imageCategory: "Feature Icon",
      locator: (targetPage) => targetPage.locator("main article button svg").first(),
      screenshotName: "catalog-wishlist-icon",
      fileFormatRecommendation: "SVG",
      transparentBackgroundRequired: "Yes",
      lazyLoaded: "No",
      seoAltTextRecommendation: "Wishlist heart icon",
      suggestedFileName: "catalog-wishlist-heart-icon",
      priority: "Medium"
    },
    {
      pageName: "Product Detail Pages (Shared)",
      route: ringsSampleRoute,
      sectionName: "Product Gallery",
      componentName: "Main Gallery Image",
      imagePurpose: `Primary PDP product image slot used across dynamic PDP routes: ${sharedPdpRouteList}`,
      imageCategory: "Jewellery Product Image",
      locator: (targetPage) => targetPage.locator("main img").first(),
      screenshotName: "pdp-main-gallery",
      transparentBackgroundRequired: "Yes",
      seoAltTextRecommendation: "Primary Bare Brilliant jewellery product image on product detail page",
      suggestedFileName: "pdp-product-main-front",
      priority: "High"
    },
    {
      pageName: "Product Detail Pages (Shared)",
      route: ringsSampleRoute,
      sectionName: "Product Gallery",
      componentName: "Secondary Gallery Image",
      imagePurpose: "Secondary gallery image for alternate product angle or detail shot",
      imageCategory: "Jewellery Product Image",
      locator: (targetPage) => targetPage.locator("main img").nth(1),
      screenshotName: "pdp-secondary-gallery",
      transparentBackgroundRequired: "No",
      seoAltTextRecommendation: "Secondary jewellery gallery image showing alternate angle",
      suggestedFileName: "pdp-product-secondary-angle",
      priority: "High"
    },
    {
      pageName: "Product Detail Pages (Shared)",
      route: ringsSampleRoute,
      sectionName: "Product Gallery",
      componentName: "Zoom Image",
      imagePurpose: "High-resolution source required for hover zoom interaction",
      imageCategory: "Jewellery Product Image",
      locator: (targetPage) => targetPage.locator("main img").first(),
      screenshotName: "pdp-zoom-image",
      transparentBackgroundRequired: "Yes",
      seoAltTextRecommendation: "Zoomable high-resolution jewellery product image",
      suggestedFileName: "pdp-product-zoom",
      priority: "High",
      notes: "This slot should receive a source image materially larger than the rendered tile because the UI scales to 2x on hover."
    },
    {
      pageName: "Product Detail Pages (Shared)",
      route: ringsSampleRoute,
      sectionName: "Product Details",
      componentName: "PDP Wishlist Icon",
      imagePurpose: "Save-to-wishlist icon in the PDP title row",
      imageCategory: "Feature Icon",
      locator: (targetPage) => targetPage.locator("main button[title='Add to Wishlist'] svg").first(),
      screenshotName: "pdp-wishlist-icon",
      fileFormatRecommendation: "SVG",
      transparentBackgroundRequired: "Yes",
      lazyLoaded: "No",
      seoAltTextRecommendation: "Wishlist heart icon on product detail page",
      suggestedFileName: "pdp-wishlist-heart-icon",
      priority: "Medium"
    },
    {
     pageName: "Product Detail Pages (Shared)",
     route: ringsSampleRoute,
     sectionName: "Related Products",
     componentName: "Similar Items Thumbnail",
      imagePurpose: "Related product thumbnail below the PDP",
      imageCategory: "Product Thumbnail",
      locator: (targetPage) => targetPage.locator("main section img").last(),
      screenshotName: "pdp-related-product-thumbnail",
      transparentBackgroundRequired: "Yes",
      seoAltTextRecommendation: "Related jewellery product thumbnail",
      suggestedFileName: "pdp-related-product-thumbnail",
      priority: "Medium"
    },
    {
      pageName: "Cart",
      route: "/cart",
      sectionName: "Cart Items",
      componentName: "Line Item Product Image",
      imagePurpose: "Cart thumbnail that confirms the selected jewellery item",
      imageCategory: "Product Thumbnail",
      locator: (targetPage) => targetPage.locator("main ul img").first(),
      screenshotName: "cart-line-item-image",
      transparentBackgroundRequired: "Yes",
      seoAltTextRecommendation: "Cart thumbnail for selected Bare Brilliant jewellery product",
      suggestedFileName: "cart-product-thumbnail",
      priority: "High"
    },
    {
      pageName: "Wishlist",
      route: "/wishlist",
      sectionName: "Wishlist Grid",
      componentName: "Wishlist Product Image",
      imagePurpose: "Wishlist card thumbnail used for saved products",
      imageCategory: "Product Thumbnail",
      locator: (targetPage) => targetPage.locator("main article img").first(),
      screenshotName: "wishlist-product-card",
      transparentBackgroundRequired: "Yes",
      seoAltTextRecommendation: "Wishlist thumbnail for saved Bare Brilliant jewellery product",
      suggestedFileName: "wishlist-product-thumbnail",
      priority: "High"
    }
  ];

  const rows = [];
  let order = 1;

  for (const rowDef of rowDefs) {
    console.log(`Measuring ${rowDef.pageName} :: ${rowDef.componentName}`);
    const measurement = await measureLocator(context, rowDef.route, rowDef);
    rows.push(toRow(rowDef, measurement, order++));
  }

  await browser.close();

  rows.push({
    order: order++,
    pageName: "Header",
    route: "Global",
    sectionName: "Header",
    componentName: "Brand Logo Asset",
    imagePurpose: "Global brand mark for the header experience",
    imageCategory: "Brand Logo",
    currentStatus: "Missing",
    exactRenderedWidth: "",
    exactRenderedHeight: "",
    recommendedUploadSize: "Vector",
    aspectRatio: "",
    desktopSize: "",
    tabletSize: "",
    mobileSize: "",
    fileFormatRecommendation: "SVG",
    retinaVersionRequired: "No",
    transparentBackgroundRequired: "Yes",
    lazyLoaded: "No",
    seoAltTextRecommendation: "Bare Brilliant logo",
    suggestedFileName: "bare-brilliant-logo",
    priority: "High",
    notesForGraphicTeam: "The current header renders a text wordmark only. No logo artwork asset is present in the storefront."
  });

  rows.push({
    order: order++,
    pageName: "Footer",
    route: "Global",
    sectionName: "Footer",
    componentName: "Payment Icons",
    imagePurpose: "Accepted payment method reassurance graphic set",
    imageCategory: "Payment Icon",
    currentStatus: "Missing",
    exactRenderedWidth: "",
    exactRenderedHeight: "",
    recommendedUploadSize: "Vector",
    aspectRatio: "",
    desktopSize: "",
    tabletSize: "",
    mobileSize: "",
    fileFormatRecommendation: "SVG",
    retinaVersionRequired: "No",
    transparentBackgroundRequired: "Yes",
    lazyLoaded: "No",
    seoAltTextRecommendation: "Accepted payment method icons",
    suggestedFileName: "footer-payment-icons",
    priority: "Medium",
    notesForGraphicTeam: "No payment icon strip is currently rendered in the footer."
  });

  rows.push({
    order: order++,
    pageName: "Product Listing Pages (Shared)",
    route: "/:category",
    sectionName: "Catalog Header",
    componentName: "Collection Banner",
    imagePurpose: "Category hero/banner area above the product grid",
    imageCategory: "Collection Banner",
    currentStatus: "Missing",
    exactRenderedWidth: "",
    exactRenderedHeight: "",
    recommendedUploadSize: "",
    aspectRatio: "",
    desktopSize: "",
    tabletSize: "",
    mobileSize: "",
    fileFormatRecommendation: "WebP",
    retinaVersionRequired: "Yes",
    transparentBackgroundRequired: "No",
    lazyLoaded: "No",
    seoAltTextRecommendation: "Collection banner for jewellery category page",
    suggestedFileName: "catalog-collection-banner",
    priority: "High",
    notesForGraphicTeam: "The implemented catalog template has copy only; no collection banner image slot is currently present."
  });

  rows.push({
    order: order++,
    pageName: "Product Listing Pages (Shared)",
    route: "/:category",
    sectionName: "Empty State",
    componentName: "No Results Illustration",
    imagePurpose: "Empty-state artwork when filters return no products",
    imageCategory: "CTA Graphic",
    currentStatus: "Missing",
    exactRenderedWidth: "",
    exactRenderedHeight: "",
    recommendedUploadSize: "",
    aspectRatio: "",
    desktopSize: "",
    tabletSize: "",
    mobileSize: "",
    fileFormatRecommendation: "SVG",
    retinaVersionRequired: "No",
    transparentBackgroundRequired: "Yes",
    lazyLoaded: "No",
    seoAltTextRecommendation: "No products found illustration",
    suggestedFileName: "catalog-empty-state-illustration",
    priority: "Medium",
    notesForGraphicTeam: "The current empty state is text-only."
  });

  const pdpMissingRows = [
    {
      componentName: "360 View Placeholder",
      imagePurpose: "Dedicated 360-degree product view trigger or placeholder",
      imageCategory: "CTA Graphic",
      suggestedFileName: "pdp-360-view-placeholder"
    },
    {
      componentName: "Video Thumbnail",
      imagePurpose: "Still thumbnail for PDP product video entry point",
      imageCategory: "Product Thumbnail",
      suggestedFileName: "pdp-video-thumbnail"
    },
    {
      componentName: "Certification Image",
      imagePurpose: "Certification, authenticity, or appraisal support image",
      imageCategory: "Campaign Image",
      suggestedFileName: "pdp-certification-image"
    },
    {
      componentName: "Packaging Image",
      imagePurpose: "Packaging and unboxing support image",
      imageCategory: "Lifestyle Image",
      suggestedFileName: "pdp-packaging-image"
    },
    {
      componentName: "Lifestyle Image",
      imagePurpose: "On-model or contextual lifestyle photography supporting the PDP",
      imageCategory: "Lifestyle Image",
      suggestedFileName: "pdp-lifestyle-image"
    },
    {
      componentName: "Recently Viewed Thumbnail",
      imagePurpose: "Thumbnail for a recently viewed products rail",
      imageCategory: "Product Thumbnail",
      suggestedFileName: "pdp-recently-viewed-thumbnail"
    }
  ];

  for (const item of pdpMissingRows) {
    rows.push({
      order: order++,
      pageName: "Product Detail Pages (Shared)",
      route: "/:category/:slugAndId",
      sectionName: "Extended Product Media",
      componentName: item.componentName,
      imagePurpose: item.imagePurpose,
      imageCategory: item.imageCategory,
      currentStatus: "Missing",
      exactRenderedWidth: "",
      exactRenderedHeight: "",
      recommendedUploadSize: "",
      aspectRatio: "",
      desktopSize: "",
      tabletSize: "",
      mobileSize: "",
      fileFormatRecommendation: item.imageCategory === "CTA Graphic" ? "SVG" : "WebP",
      retinaVersionRequired: "Yes",
      transparentBackgroundRequired: item.imageCategory === "Product Thumbnail" ? "Yes" : "No",
      lazyLoaded: "No",
      seoAltTextRecommendation: `${item.componentName} for Bare Brilliant product detail page`,
      suggestedFileName: item.suggestedFileName,
      priority: "Medium",
      notesForGraphicTeam: "Explicitly requested in the audit brief, but the current PDP template does not render this asset."
    });
  }

  for (const missing of COVERAGE_NOT_IMPLEMENTED) {
    rows.push(buildMissingRow(missing, order++));
  }

  const md = [];
  md.push("# Bare Brilliant Image Requirement Audit");
  md.push("");
  md.push("Audit date: August 4, 2026");
  md.push("");
  md.push("## Scope");
  md.push("");
  md.push("- Rendered and measured the implemented storefront locally at desktop, tablet, and mobile breakpoints.");
  md.push(`- Implemented catalog routes audited: ${IMPLEMENTED_CATEGORY_ROUTES.join(", ")}`);
  md.push(`- Implemented CMS routes checked: ${STATIC_ROUTES.join(", ")}`);
  md.push("- Report rows include both rendered assets and important missing asset gaps in implemented templates.");
  md.push("");
  md.push("## Key Findings");
  md.push("");
  md.push("- The storefront is heavily placeholder-driven today: homepage photography uses Unsplash stock, many product slots use `/placeholder-product.svg`, and hover media pulls from an external Blue Nile asset.");
  md.push("- The implemented site currently has no dedicated collection banners, footer payment icons, header logo asset, mobile menu, search flow, authentication pages, blog, or account area.");
  md.push("- Static CMS pages are text-only placeholders with no rendered image slots.");
  md.push("- PDP support media requested in the brief, including 360 view, video thumbnail, certification, packaging, lifestyle, and recently viewed, are not implemented in the current codebase.");
  md.push("");
  md.push("## Pages With No Current Image Slots");
  md.push("");
  for (const route of STATIC_ROUTES) {
    md.push(`- ${buildStaticNoImageSummary(route)}`);
  }
  md.push("- `/checkout` and `/order-confirmation/:orderId` currently render text-only layouts with no image-bearing components.");
  md.push("");
  md.push("## Deliverables");
  md.push("");
  md.push("- `Image_Audit_Report.csv`");
  md.push("- `Image_Audit_Report.xlsx`");
  md.push("- `screenshots/`");
  md.push("");
  md.push("## Column Guide");
  md.push("");
  md.push("- `Exact Rendered Width/Height` uses the desktop breakpoint.");
  md.push("- `Desktop Size`, `Tablet Size`, and `Mobile Size` are captured from the live rendered DOM.");
  md.push("- `Current Status` distinguishes production assets from placeholders and missing UI slots.");

  const headers = [
    "Page Name",
    "Route",
    "Section Name",
    "Component Name",
    "Image Purpose",
    "Image Category",
    "Current Status",
    "Exact Rendered Width",
    "Exact Rendered Height",
    "Recommended Upload Size",
    "Aspect Ratio",
    "Desktop Size",
    "Tablet Size",
    "Mobile Size",
    "File Format Recommendation",
    "Retina Version Required",
    "Transparent Background Required",
    "Lazy Loaded",
    "SEO Alt Text Recommendation",
    "Suggested File Name",
    "Priority",
    "Notes for Graphic Team"
  ];

  const csvLines = [headers.map(csvEscape).join(",")];
  for (const row of rows) {
    csvLines.push(
      [
        row.pageName,
        row.route,
        row.sectionName,
        row.componentName,
        row.imagePurpose,
        row.imageCategory,
        row.currentStatus,
        row.exactRenderedWidth,
        row.exactRenderedHeight,
        row.recommendedUploadSize,
        row.aspectRatio,
        row.desktopSize,
        row.tabletSize,
        row.mobileSize,
        row.fileFormatRecommendation,
        row.retinaVersionRequired,
        row.transparentBackgroundRequired,
        row.lazyLoaded,
        row.seoAltTextRecommendation,
        row.suggestedFileName,
        row.priority,
        row.notesForGraphicTeam
      ]
        .map(csvEscape)
        .join(",")
    );
  }

  await fs.writeFile(path.join(OUTPUT_DIR, "Image_Audit_Report.csv"), `${csvLines.join("\n")}\n`, "utf8");
  await fs.writeFile(path.join(OUTPUT_DIR, "Image_Audit_Report.md"), `${md.join("\n")}\n`, "utf8");

  const worksheetData = [
    headers,
    ...rows.map((row) => [
      row.pageName,
      row.route,
      row.sectionName,
      row.componentName,
      row.imagePurpose,
      row.imageCategory,
      row.currentStatus,
      row.exactRenderedWidth,
      row.exactRenderedHeight,
      row.recommendedUploadSize,
      row.aspectRatio,
      row.desktopSize,
      row.tabletSize,
      row.mobileSize,
      row.fileFormatRecommendation,
      row.retinaVersionRequired,
      row.transparentBackgroundRequired,
      row.lazyLoaded,
      row.seoAltTextRecommendation,
      row.suggestedFileName,
      row.priority,
      row.notesForGraphicTeam
    ])
  ];

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  worksheet["!cols"] = headers.map((header) => ({ wch: Math.max(18, header.length + 2) }));
  XLSX.utils.book_append_sheet(workbook, worksheet, "Image Audit");
  XLSX.writeFile(workbook, path.join(OUTPUT_DIR, "Image_Audit_Report.xlsx"));
}

createAuditRows().catch((error) => {
  console.error(error);
  process.exit(1);
});
