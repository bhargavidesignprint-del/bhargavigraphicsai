/**
 * Buying guidance for the six approved service category hubs.
 * Keeps each hub useful beyond a list of links without inventing MOQs,
 * prices, turnaround promises or in-house production claims.
 */

export type CategoryGuidance = {
  intro: string;
  tips: string[];
  guideSlugs: string[];
  portfolioLabel: string;
};

export const CATEGORY_GUIDANCE: Record<string, CategoryGuidance> = {
  "packaging-labels": {
    intro:
      "Packaging and label jobs are usually specified around the product first: what it weighs, how it will be stored or shipped, and how it will be displayed. Share the product type, dimensions and quantity so a suitable board, material and print method can be confirmed with the production partner.",
    tips: [
      "Measure the product and any existing box, pouch or label before requesting a quote.",
      "Prepare a dieline, barcode placement and mandatory label copy where applicable.",
      "Confirm board grade, material or finish before approving the proof.",
      "State the delivery city and required date so dispatch can be planned.",
    ],
    guideSlugs: [
      "bulk-cardboard-box-printing-guide-hyderabad",
      "label-sticker-printing-product-packaging-hyderabad",
    ],
    portfolioLabel: "packaging and label design samples",
  },
  "commercial-printing": {
    intro:
      "For brochures, catalogues, flyers and other marketing print, start with how the piece will be used, the finished size and the page count. Quantity, paper, colour and finishing determine whether offset or digital is suitable, and the specification is confirmed in the quotation.",
    tips: [
      "Decide the finished size, folded format and page count before designing.",
      "Share print-ready PDFs with fonts outlined or embedded and images at adequate resolution.",
      "Confirm paper or GSM, lamination and binding preferences where relevant.",
      "List multiple designs or versions separately with quantities per version.",
    ],
    guideSlugs: [
      "offset-vs-digital-printing-which-is-right-for-bulk-orders",
      "brochure-catalogue-printing-for-business-hyderabad",
      "printing-moq-turnaround-hyderabad-bulk-orders",
    ],
    portfolioLabel: "brochure, flyer and campaign design samples",
  },
  "business-stationery": {
    intro:
      "Business stationery works best when letterheads, visiting cards, bill books and ID cards share consistent branding. Share logo files, text, numbering or variable details and how each item will be used so the layout and paper can be matched to the job.",
    tips: [
      "Send vector logos and final contact details before proofing.",
      "For bill books, list the fields, copies per set and numbering sequence.",
      "For visiting cards and ID cards, confirm which details change per person.",
      "Ask for matching paper or colour across stationery items where consistency matters.",
    ],
    guideSlugs: [
      "printing-moq-turnaround-hyderabad-bulk-orders",
      "offset-vs-digital-printing-which-is-right-for-bulk-orders",
    ],
    portfolioLabel: "stationery and branding design samples",
  },
  "healthcare-printing": {
    intro:
      "OP files, X-ray covers and report covers need to fit the documents or films they hold and stand up to daily handling in hospitals, clinics and diagnostic centres. Share the exact size, material or GSM preference, print colours and any department or patient fields required.",
    tips: [
      "Measure the document, film or folder the cover must hold.",
      "List department or location versions with quantities for each.",
      "Share any required fields, logos or instructions before proofing.",
      "Confirm material or GSM preference and delivery location in your enquiry.",
    ],
    guideSlugs: ["printing-moq-turnaround-hyderabad-bulk-orders"],
    portfolioLabel: "healthcare and office print design samples",
  },
  "signage-displays": {
    intro:
      "Flex banners, vinyl prints, hoardings, stall graphics and standees are planned around the site: finished size, indoor or outdoor placement, fixing method and viewing distance. Measure the space, share site photos or a layout sketch where possible, and include the event or installation date.",
    tips: [
      "Measure the exact width and height and note the fixing or mounting method.",
      "Tell us whether the display is for indoor or outdoor use.",
      "Keep important text and logos inside safe margins for eyelets, hems or frames.",
      "Share site photos or a sketch for stalls, hoardings and standees.",
    ],
    guideSlugs: [
      "flex-banner-vinyl-printing-outdoor-branding-hyderabad",
      "printing-moq-turnaround-hyderabad-bulk-orders",
    ],
    portfolioLabel: "signage and outdoor branding design samples",
  },
  "apparel-bags-promotional": {
    intro:
      "T-shirts, cloth flags, screen-printed garments, jute carry bags, gift items and key chains are usually ordered around an event or campaign. Share the item, size breakdown, fabric or material preference, print area, number of colours, artwork and required delivery date.",
    tips: [
      "List the size and colour breakdown for garments and bags.",
      "Provide vector artwork or the highest-resolution logo files available.",
      "Keep print colours simple where possible and confirm placement and size.",
      "State the event date and delivery location so timelines can be checked.",
    ],
    guideSlugs: ["printing-moq-turnaround-hyderabad-bulk-orders"],
    portfolioLabel: "apparel, bag and promotional design samples",
  },
};

export function getCategoryGuidance(slug: string): CategoryGuidance | undefined {
  return CATEGORY_GUIDANCE[slug];
}
