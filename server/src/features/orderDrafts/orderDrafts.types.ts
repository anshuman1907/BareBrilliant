export interface OrderDraftPriceBreakupDTO {
  centreDiamond: number;
  accentDiamonds: number;
  metal: number;
  making: number;
  gst: number;
  total: number;
}

export interface OrderDraftDTO {
  draftId: number;
  status: "pending" | "confirmed";
  designName: string;
  designSlug: string | null;
  designImageUrl: string | null;
  metal: string;
  ringSize: string | null;
  centreDiamondDescription: string;
  giaReportNumber: string | null;
  centreStoneDimensions: string | null;
  accentDiamondsDescription: string | null;
  engraving: string | null;
  creationTargetDays: number;
  priceBreakup: OrderDraftPriceBreakupDTO;
  orderId: number | null;
  createdAt: string;
}

export interface OrderDraftInput {
  designName: string;
  designSlug?: string;
  designImageUrl?: string;
  metal: string;
  ringSize?: string;
  centreDiamondDescription: string;
  giaReportNumber?: string;
  centreStoneDimensions?: string;
  accentDiamondsDescription?: string;
  engraving?: string;
  creationTargetDays?: number;
  priceCentreDiamond: number;
  priceAccentDiamonds?: number;
  priceMetal: number;
  priceMaking: number;
  priceGst: number;
}
