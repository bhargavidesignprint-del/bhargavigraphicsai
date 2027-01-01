/**
 * Service-page buying guidance for the 20 approved services.
 *
 * Kept separate from the core catalogue mirror in `mcp-server/src/services.ts`
 * so the public MCP tool schema stays stable while service pages can carry
 * richer, unique content. Every service slug in `lib/products.ts` must have an
 * entry here (checked by `scripts/test-seo.ts`).
 *
 * Content rules:
 * - Printing is arranged through production partners; never claim in-house
 *   presses, factories, certifications or guarantees.
 * - Never invent MOQ, prices or turnaround promises.
 * - Keep artwork/portfolio references honest: they are design samples.
 */

export type ServiceSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ServiceContent = {
  sections: ServiceSection[];
  quoteChecklist: string[];
  buyerFaqs: [string, string][];
  /** Related guide slug from `app/blog/data.ts` when one exists. */
  guideSlug?: string;
  /** Context label for the portfolio link. */
  portfolioLabel: string;
};

export const SERVICE_CONTENT: Record<string, ServiceContent> = {
  "packaging-cardboard-bulk-printing": {
    sections: [
      {
        heading: "Packaging and cardboard printing for businesses",
        paragraphs: [
          "Businesses across Hyderabad, Andhra Pradesh and Telangana use custom printed packaging to present products consistently, protect goods in transit and support retail or e-commerce despatch. We coordinate the job with production partners to your box dimensions, board choice, print colours and finishing requirements.",
          "Packaging is planned around the product first: its dimensions, weight, how it will be stacked or shipped, and whether it will be displayed on a shelf. Share those details early so the box style and board can be matched to the job instead of choosing a stock size that does not fit.",
        ],
        bullets: [
          "Folding cartons for retail products",
          "Corrugated shipping boxes and outer cartons",
          "Retail display boxes, sleeves and inserts",
          "Bulk orders with repeated artwork",
        ],
      },
      {
        heading: "Dielines, artwork and proofing",
        paragraphs: [
          "Send an existing dieline if you have one, or share the product dimensions so a suitable box structure can be proposed. Artwork should account for bleed, safe margins, folds, barcodes and any statutory or ingredient space. We coordinate proofing before production so the layout and copy are approved.",
        ],
        bullets: [
          "Clear dimensions (length x width x height)",
          "Product weight and transit expectations",
          "Number of print colours and finishing",
          "Barcode placement and label requirements",
        ],
      },
    ],
    quoteChecklist: [
      "Box type and dimensions (L x W x H)",
      "Board or GSM preference, if known",
      "Print colours and finishing requirements",
      "Quantity needed and delivery city",
      "Dieline, artwork or a reference image",
      "Any barcode or statutory label details",
    ],
    buyerFaqs: [
      [
        "Do you print custom box sizes and shapes?",
        "Yes. Share the product dimensions or a dieline and we will confirm a suitable box style, board and print specification in the quotation. Custom sizes, inserts and sleeves can be discussed as part of the same enquiry.",
      ],
      [
        "Can food-contact or specialised packaging be arranged?",
        "Tell us the product and any food-contact requirement upfront. Suitable material options are confirmed with the production partner in your quotation, so nothing is assumed before you approve the specification.",
      ],
    ],
    guideSlug: "bulk-cardboard-box-printing-guide-hyderabad",
    portfolioLabel: "packaging design samples",
  },

  "flute-board-printing": {
    sections: [
      {
        heading: "Printed flute board for shipping and display",
        paragraphs: [
          "Flute board and corrugated board are often used where a printed box or display needs added rigidity and cushioning. We coordinate flute board printing through production partners for cartons, display units and product boards, matching the board construction and print layout to how the item will be used.",
        ],
        bullets: [
          "Shipping cartons and outer boxes",
          "Retail display boards and counter units",
          "Product presentation boards and trays",
          "Printed corrugated packaging",
        ],
      },
      {
        heading: "Planning board grade and artwork",
        paragraphs: [
          "The right flute board depends on product weight, stacking, transit distance and whether the piece will be reused as a display. Share the finished size, approximate load, print colours and quantity. For display work, confirm how the board will be assembled or supported so the artwork allows for folds, slots and visible faces.",
        ],
        bullets: [
          "Board grade or ply preference, if known",
          "Finished dimensions and assembly method",
          "Single or multi-colour artwork",
          "Quantity and delivery city",
        ],
      },
    ],
    quoteChecklist: [
      "Finished size and box or display structure",
      "Approximate product weight or load",
      "Board grade or ply preference",
      "Print colours and finishing needs",
      "Quantity and delivery city",
      "Artwork or a reference sample",
    ],
    buyerFaqs: [
      [
        "What is the difference between flute board and standard carton board?",
        "Flute board has a fluted inner layer that adds rigidity and cushioning, while standard folding carton board is generally thinner and used for retail cartons. The right choice depends on product weight, transit needs and the packaging or display format.",
      ],
      [
        "Can flute board be printed for retail displays?",
        "Yes. Share the display size, how it will be assembled and the products it will hold. We will confirm the board construction, print layout and finishing options with the production partner in your quotation.",
      ],
    ],
    guideSlug: "bulk-cardboard-box-printing-guide-hyderabad",
    portfolioLabel: "packaging and display design samples",
  },

  "cloth-printing": {
    sections: [
      {
        heading: "T-shirt and cloth flag printing for teams and events",
        paragraphs: [
          "We coordinate cloth printing for corporate teams, events, retail promotions and institutional groups across Andhra Pradesh and Telangana. Print can be planned for T-shirts, cloth flags, fabric banners and other fabric items, with the fabric, print area and colour approach confirmed in the quotation.",
        ],
        bullets: [
          "T-shirt front and back prints",
          "Cloth flags and event banners",
          "Fabric promotional items",
          "Repeat orders for teams and events",
        ],
      },
      {
        heading: "Fabric and artwork preparation",
        paragraphs: [
          "Fabric type, garment colour and the number of colours in the design affect how the print is produced. Send your artwork as vector files where possible, or a high-resolution image with a clear reference. We coordinate a proof so you can check spelling, logo placement and colours before the production partner begins.",
        ],
        bullets: [
          "Garment or fabric type and size breakdown",
          "Print location and approximate print size",
          "Number of colours and preferred finish",
          "Vector or high-resolution artwork",
        ],
      },
    ],
    quoteChecklist: [
      "Item type (T-shirt, cloth flag or fabric item)",
      "Size breakdown and total quantity",
      "Print location and approximate size",
      "Number of colours and artwork files",
      "Fabric or garment colour preference",
      "Delivery city and required date",
    ],
    buyerFaqs: [
      [
        "Can I print different names or sizes on the same T-shirt order?",
        "Share the size and name breakdown with your enquiry. We will confirm whether individual personalisation can be accommodated for your quantity and fabric choice in the quotation.",
      ],
      [
        "What artwork format is best for cloth printing?",
        "Vector files such as AI, PDF, CDR or EPS are ideal for logos and text. If you only have a JPEG or PNG, send the highest resolution available and we will confirm whether it is suitable before proofing.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "branding and promotional design samples",
  },

  "brochure-printing": {
    sections: [
      {
        heading: "Brochure and catalogue printing for businesses",
        paragraphs: [
          "Brochures and catalogues are used for company profiles, product ranges, real-estate projects, admissions and campaign collateral. We coordinate brochure printing through production partners to your page count, folded size, paper stock, binding and finishing requirements.",
        ],
        bullets: [
          "Bi-fold and tri-fold brochures",
          "Multi-page brochures and profiles",
          "Product catalogues and sales collateral",
          "Campaign and event handouts",
        ],
      },
      {
        heading: "Formats, paper and binding choices",
        paragraphs: [
          "Start with how the piece will be used: a compact tri-fold for handouts, a multi-page catalogue for sales teams, or a heavier cover for corporate profiles. Paper weight, lamination, binding and page count are confirmed in the quotation because availability and pricing vary by specification. Share the final copy and images, or ask for design support to prepare print-ready artwork.",
        ],
        bullets: [
          "Folded size and page count",
          "Paper/GSM preference and cover stock",
          "Binding type and finishing",
          "Quantity and delivery city",
        ],
      },
    ],
    quoteChecklist: [
      "Brochure or catalogue format and size",
      "Total page count including cover",
      "Paper or GSM preference",
      "Binding and finishing requirements",
      "Quantity and delivery city",
      "Print-ready artwork or design support needed",
    ],
    buyerFaqs: [
      [
        "What is the difference between a brochure and a catalogue?",
        "A brochure is usually a short folded piece such as a bi-fold or tri-fold, while a catalogue is a multi-page document that presents a product range or detailed information. Either can be coordinated to your page count, paper and binding requirements.",
      ],
      [
        "Can you help design a brochure if we only have text and images?",
        "Yes. Share your content, brand guidelines and any images, and tell us the intended size and page count. Design assistance can be included in your enquiry and the scope is confirmed in the quotation.",
      ],
    ],
    guideSlug: "brochure-catalogue-printing-for-business-hyderabad",
    portfolioLabel: "brochure and catalogue design samples",
  },

  "flyers-pamphlets": {
    sections: [
      {
        heading: "Flyer and pamphlet printing for offers and events",
        paragraphs: [
          "Flyers and pamphlets are practical for local promotions, launches, event handouts and awareness campaigns. We coordinate the print run to your size, paper, colours and quantity so the piece is easy to read and distribute across Hyderabad, Andhra Pradesh and Telangana.",
        ],
        bullets: [
          "A4, A5 or A6 handouts",
          "Single or double-sided prints",
          "Folded leaflets",
          "Campaign and event inserts",
        ],
      },
      {
        heading: "Sizes, paper and distribution planning",
        paragraphs: [
          "Choose a size based on how the flyer will be used: A5 works for handouts, A4 for detailed offers and A6 for compact notices. Tell us the print colours, paper preference, lamination if needed and the delivery city. For multiple designs or versions, list each variant and quantity so the quotation can account for setup and finishing.",
        ],
        bullets: [
          "Finished size and folded format",
          "Paper/GSM and finish",
          "Single or double-sided printing",
          "Number of designs and quantity",
        ],
      },
    ],
    quoteChecklist: [
      "Finished size (A4, A5, A6 or custom)",
      "Single or double-sided printing",
      "Paper/GSM and finish preference",
      "Number of designs and quantity per design",
      "Artwork or design support needed",
      "Delivery city and required date",
    ],
    buyerFaqs: [
      [
        "Can I print more than one design in the same order?",
        "Yes. List each design, quantity and any colour or paper differences in your enquiry. The quotation will confirm how multiple artworks affect setup and production.",
      ],
      [
        "What size should I choose for a promotional flyer?",
        "A5 is common for handbills handed out at events, A4 suits detailed offers and A6 is compact. Tell us where and how you plan to distribute the flyer and we will confirm a suitable size and paper in the quotation.",
      ],
    ],
    guideSlug: "offset-vs-digital-printing-which-is-right-for-bulk-orders",
    portfolioLabel: "flyer and campaign design samples",
  },

  "offset-printing-hyderabad": {
    sections: [
      {
        heading: "Offset printing for larger and repeat runs",
        paragraphs: [
          "Offset printing is often considered for medium to larger quantities of brochures, catalogues, flyers and stationery where the same artwork is repeated. Bhargavi Graphics coordinates the process through production partners, including paper selection, plate preparation and finishing, based on your final specification.",
        ],
        bullets: [
          "Multi-page brochures and catalogues",
          "Bulk flyers and pamphlets",
          "Letterheads and business stationery",
          "Repeat runs from approved artwork",
        ],
      },
      {
        heading: "Offset vs digital: how to choose",
        paragraphs: [
          "Offset and digital are both options; the right choice depends on quantity, paper stock, finishing and how often the artwork changes. Offset can be economical when setup is spread across a larger run, while digital may suit shorter batches. Share your quantity, size, paper, colours and delivery location so we can confirm the suitable process in the quotation.",
        ],
        bullets: [
          "Quantity and whether artwork will repeat",
          "Paper/GSM and finished size",
          "Colour requirements and finishing",
          "Delivery city and required schedule",
        ],
      },
    ],
    quoteChecklist: [
      "Product type and finished size",
      "Approximate quantity and repeat frequency",
      "Paper/GSM and colour requirements",
      "Finishing or binding needs",
      "Print-ready artwork or design support",
      "Delivery city and required date",
    ],
    buyerFaqs: [
      [
        "Is offset printing cheaper than digital for large quantities?",
        "Unit cost depends on the full specification, including paper, colours, finishing and quantity. Offset can compare well when setup is spread over a larger repeat run, but the exact pricing is confirmed in your quotation.",
      ],
      [
        "Can offset printing use different paper stocks or finishes?",
        "Yes, paper and finishing options can be discussed for the job. Share the stock, GSM, lamination, binding or coating you have in mind and availability is confirmed with the production partner in the quotation.",
      ],
    ],
    guideSlug: "offset-vs-digital-printing-which-is-right-for-bulk-orders",
    portfolioLabel: "commercial print design samples",
  },

  "digital-printing-hyderabad": {
    sections: [
      {
        heading: "Digital printing for short runs and changing artwork",
        paragraphs: [
          "Digital printing suits shorter batches, quick updates and projects where ordering only what is needed makes sense. We coordinate digital printing through production partners for flyers, brochures, visiting cards, stationery and other business materials across Hyderabad, Andhra Pradesh and Telangana.",
        ],
        bullets: [
          "Short-run flyers and pamphlets",
          "Brochures in smaller batches",
          "Business cards and stationery",
          "Updated artwork versions",
        ],
      },
      {
        heading: "Digital vs offset and file preparation",
        paragraphs: [
          "Digital jobs do not need the same setup as offset, which can make smaller quantities practical, while larger repeat runs may suit offset. Share the final size, paper or material, colours, finishing and quantity. Send a print-ready PDF with fonts outlined or embedded, images at suitable resolution and bleed where required; we can also check your file before proofing.",
        ],
        bullets: [
          "Quantity and number of artwork versions",
          "Finished size and paper/GSM",
          "Colour and finishing requirements",
          "Print-ready PDF or design assistance",
        ],
      },
    ],
    quoteChecklist: [
      "Product type and finished size",
      "Quantity and any version changes",
      "Paper/GSM and colour requirements",
      "Finishing needs (lamination, cutting, folding, binding)",
      "Print-ready artwork or design support",
      "Delivery city and required date",
    ],
    buyerFaqs: [
      [
        "Can I order a small test batch before a larger print run?",
        "Yes, tell us the quantity you want to test and the final quantity you are planning. We will confirm what can be arranged for the trial and how it relates to the full run in the quotation.",
      ],
      [
        "Does digital printing support different names or numbers on each copy?",
        "Variable data can be discussed depending on the format and quantity. Share the list format and how the copies differ, and we will confirm feasibility and any data requirements before production.",
      ],
    ],
    guideSlug: "offset-vs-digital-printing-which-is-right-for-bulk-orders",
    portfolioLabel: "short-run print design samples",
  },

  "labels-stickers-printing": {
    sections: [
      {
        heading: "Product labels and stickers for packaging and promotions",
        paragraphs: [
          "Labels and stickers identify products, carry batch or statutory information and support promotions. We coordinate roll labels, sheet labels, die-cut stickers and packaging seals through production partners in shapes, sizes and materials suited to your product and application.",
        ],
        bullets: [
          "Product and packaging labels",
          "Roll labels for application",
          "Die-cut stickers in custom shapes",
          "Promotional stickers and seals",
        ],
      },
      {
        heading: "Choosing material, finish and artwork",
        paragraphs: [
          "Consider where the label will be applied: bottles, jars, pouches, cartons or flat surfaces, and whether it will be handled, chilled or exposed to moisture. Share the dimensions, surface material, print colours, finish and quantity. Artwork should include a dieline for custom shapes, clear barcode or ingredient space and bleed; we coordinate a proof before production.",
        ],
        bullets: [
          "Label size, shape and application surface",
          "Roll or sheet format",
          "Material and finish preference",
          "Print colours, quantity and barcode details",
        ],
      },
    ],
    quoteChecklist: [
      "Label dimensions and custom shape/dieline",
      "Roll or sheet format",
      "Application surface and handling conditions",
      "Material and finish preference",
      "Print colours and quantity",
      "Artwork, barcode or variable data details",
    ],
    buyerFaqs: [
      [
        "Should I order roll labels or sheet labels?",
        "Roll labels are generally used for applicator machines or larger runs, while sheet labels suit manual application and smaller batches. Tell us how you will apply the labels and the quantity so we can confirm the right format.",
      ],
      [
        "Can labels be custom shaped or water resistant?",
        "Custom die-cut shapes and different material options can be discussed. Share the application, storage or handling conditions and we will confirm suitable material and finish options with the production partner in your quotation.",
      ],
    ],
    guideSlug: "label-sticker-printing-product-packaging-hyderabad",
    portfolioLabel: "label and packaging design samples",
  },

  "visiting-card-printing": {
    sections: [
      {
        heading: "Visiting cards for businesses and professionals",
        paragraphs: [
          "Visiting cards give a business a portable introduction at meetings, events and customer visits. We coordinate single-sided and double-sided visiting cards in different paper stocks and finishes, printing the details and layout you approve.",
        ],
        bullets: [
          "Single and double-sided cards",
          "Team orders with multiple names or designations",
          "Paper and finish options",
          "Digital or offset production depending on quantity",
        ],
      },
      {
        heading: "Card design and ordering checklist",
        paragraphs: [
          "Keep text readable by leaving space around the logo and contact details. Send print-ready artwork with bleed and fonts outlined, or tell us if you need design assistance. Confirm the final card size, paper/GSM, lamination or special finish, number of designs and quantity; availability and pricing are confirmed in the quotation.",
        ],
        bullets: [
          "Standard or custom card size",
          "Paper/GSM and finish",
          "Number of designs and team members",
          "Artwork file or design assistance",
        ],
      },
    ],
    quoteChecklist: [
      "Card size and single/double-sided printing",
      "Paper/GSM and finish preference",
      "Quantity and number of designs",
      "Names, designations or variable details",
      "Print-ready artwork or design support",
      "Delivery city and required date",
    ],
    buyerFaqs: [
      [
        "Can each employee have a different visiting card?",
        "Yes. Share the number of employees, the details for each card and whether the design stays the same apart from names and designations. We will confirm how the quantity and any variable details affect the quotation.",
      ],
      [
        "What details should a business card include?",
        "Include the business name, your name and designation, phone/WhatsApp, email, website and address or service area as appropriate. A logo and a QR code can be added if useful; keep the layout clear and check all details carefully before approving the proof.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "business card and branding design samples",
  },

  "letterhead-printing": {
    sections: [
      {
        heading: "Corporate letterheads and stationery",
        paragraphs: [
          "Printed letterheads keep official letters, quotations and documents consistent with your brand. We coordinate letterhead printing through production partners for businesses across Hyderabad, Andhra Pradesh and Telangana, matching the paper, colour and layout to your existing stationery.",
        ],
        bullets: [
          "Standard A4 letterheads",
          "Continuation sheets",
          "Matching office stationery",
          "Repeat runs for regular use",
        ],
      },
      {
        heading: "Paper, consistency and artwork",
        paragraphs: [
          "State the paper size, GSM preference and whether you plan to print letters in-house on the same stock so the paper matches. Provide vector logo files where possible and a print-ready layout with margins. If you are ordering other stationery, we can help keep colours and logos consistent. Confirm quantity and delivery city, and we will coordinate proofing before production.",
        ],
        bullets: [
          "Paper size, GSM and colour",
          "Logo and contact details placement",
          "Print colours and quantity",
          "Print-ready artwork or design support",
        ],
      },
    ],
    quoteChecklist: [
      "Letterhead size and paper/GSM preference",
      "Print colours and any finish",
      "Quantity and delivery city",
      "Vector logo and contact details",
      "Print-ready artwork or design assistance",
      "Any matching stationery items required",
    ],
    buyerFaqs: [
      [
        "Which paper GSM should I choose for letterheads?",
        "The right GSM depends on how the letterhead will be used and whether it will be printed in-house or handwritten. Tell us your preference or ask for guidance, and the paper option and availability will be confirmed in your quotation.",
      ],
      [
        "Can you match our visiting cards and letterheads?",
        "Yes, if you share the logo, colours and specifications used for your other stationery. We can coordinate both items so the branding stays consistent; exact colour matching is confirmed during proofing.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "stationery and branding design samples",
  },

  "bill-books": {
    sections: [
      {
        heading: "Bill books and voucher books for daily billing",
        paragraphs: [
          "Printed bill books, voucher books and receipt books help retail shops, service businesses and offices keep consistent records. We coordinate the layout, page format, numbering and binding through production partners to suit how your team writes and files the books.",
        ],
        bullets: [
          "Bill books and invoice books",
          "Voucher and receipt books",
          "Duplicate or triplicate sets",
          "Custom page formats and numbering",
        ],
      },
      {
        heading: "Layout, numbering and binding details",
        paragraphs: [
          "Share the fields you need on each page, such as business details, item columns, tax fields, signature areas and numbering sequence. Tell us the book size, number of pages per book, number of copies per set, paper colour for copies if needed and binding preference. Page count, binding and quantity are confirmed in the quotation.",
        ],
        bullets: [
          "Book size and pages per book",
          "Copies per set and paper colour",
          "Numbering sequence and fields",
          "Binding and quantity",
        ],
      },
    ],
    quoteChecklist: [
      "Book size and pages per book",
      "Copies per set (one, two or three)",
      "Fields or format you need on each page",
      "Numbering sequence and starting number",
      "Binding and quantity",
      "Delivery city and required date",
    ],
    buyerFaqs: [
      [
        "Can bill books be printed in duplicate or triplicate sets?",
        "Yes. Duplicate and triplicate sets with different sheet colours can be discussed. Tell us how many copies per transaction you need and the details to appear on each copy so we can confirm the specification.",
      ],
      [
        "Can each book start with a different serial number?",
        "Numbering sequences can be discussed with your requirement. Share the starting number, the number of books and whether the sequence should continue across books or restart for each one; details are confirmed in the quotation.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "stationery and layout design samples",
  },

  "id-cards": {
    sections: [
      {
        heading: "ID cards for staff, students and events",
        paragraphs: [
          "ID cards help offices, schools, institutions and events identify people clearly. We coordinate custom ID card printing through production partners, including layout, card size, lamination and any variable details such as names, designations, photo areas or batch codes.",
        ],
        bullets: [
          "Staff and employee ID cards",
          "Student and institutional cards",
          "Event and pass cards",
          "Membership and visitor cards",
        ],
      },
      {
        heading: "Variable data and finishing options",
        paragraphs: [
          "Send a spreadsheet or list of names and details if each card is different, plus the photo area size and background or lamination preference. If you need accessories such as lanyards or holders, mention them separately so availability can be checked. Share quantity, delivery city and whether you need a proof of the layout; production details are confirmed in the quotation.",
        ],
        bullets: [
          "Card size and orientation",
          "Variable details and photo format",
          "Lamination and background preference",
          "Accessory requirements",
        ],
      },
    ],
    quoteChecklist: [
      "Card size and orientation",
      "Quantity and number of unique designs",
      "List of names, designations or IDs",
      "Photo area and image files",
      "Lamination or accessory needs",
      "Delivery city and required date",
    ],
    buyerFaqs: [
      [
        "Can each ID card carry a different name and photo?",
        "Variable details can be discussed. Share the list of names and any image files in the agreed format, and we will confirm how variable printing and matching are handled for your quantity.",
      ],
      [
        "Do you supply lanyards or card holders with the cards?",
        "Mention any accessory requirement with your enquiry. We can check availability with the production partner and confirm whether accessories can be included separately in the quotation.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "stationery and branding design samples",
  },

  "pouches-printing": {
    sections: [
      {
        heading: "Printed pouches for product packaging",
        paragraphs: [
          "Flexible pouches are used for snacks, powders, liquids, retail goods and samples. We coordinate printed stand-up pouches and other flexible packaging through production partners to your size, pouch style, material, colour and sealing requirements.",
        ],
        bullets: [
          "Stand-up pouches",
          "Flat and custom-shaped pouches",
          "Branded retail pouches",
          "Sample or trial quantities",
        ],
      },
      {
        heading: "Pouch specification and artwork",
        paragraphs: [
          "Pouch performance depends on the product, fill weight and storage conditions. Share the product type, fill quantity, pouch dimensions, material or finish preference and any barrier or food-contact requirement so the production partner can confirm a suitable option. Artwork should account for seals, zipper area, gussets and the print repeat; we coordinate proofing before production.",
        ],
        bullets: [
          "Product type and fill weight",
          "Pouch style and finished dimensions",
          "Material and barrier or food-contact needs",
          "Print colours and artwork",
        ],
      },
    ],
    quoteChecklist: [
      "Product type and fill weight",
      "Pouch style and dimensions",
      "Material or finish preference",
      "Any food-contact or barrier requirement",
      "Print colours and artwork",
      "Quantity and delivery city",
    ],
    buyerFaqs: [
      [
        "What information do you need to quote printed pouches?",
        "Share the product type, fill weight, pouch style and size, material or finish preference, print colours, quantity and delivery city. Attach artwork or a reference image if available, and the suitable specification will be confirmed in the quotation.",
      ],
      [
        "Can pouches be made with a zipper or a food-contact material?",
        "Pouch features such as zippers and suitable material options can be discussed for your product. Tell us the product and storage needs upfront so the production partner can confirm the exact construction and compliance details in the quotation.",
      ],
    ],
    guideSlug: "label-sticker-printing-product-packaging-hyderabad",
    portfolioLabel: "packaging design samples",
  },

  "flex-vinyl-printing": {
    sections: [
      {
        heading: "Flex and vinyl printing for indoor and outdoor promotion",
        paragraphs: [
          "Flex banners and vinyl prints are used for shop fronts, event backdrops, offers and directional signage. We coordinate sizes, print layout and finishing through production partners for indoor and outdoor use across Hyderabad, Andhra Pradesh and Telangana.",
        ],
        bullets: [
          "Shop banners and outdoor flex",
          "Vinyl prints and wall graphics",
          "Event backdrops and stage branding",
          "Hanging banners and display graphics",
        ],
      },
      {
        heading: "Sizing, finishing and artwork at scale",
        paragraphs: [
          "Measure the site or frame before ordering and decide whether the banner will be tied, eyeleted, pasted or mounted. Share the finished size, viewing distance, indoor or outdoor placement and any eyelet or finishing requirement. For large prints, use high-resolution images and vector text, and keep important content inside safe margins so nothing is lost at the edges.",
        ],
        bullets: [
          "Finished size and orientation",
          "Indoor or outdoor placement",
          "Eyelet, hem or mounting needs",
          "High-resolution or vector artwork",
        ],
      },
    ],
    quoteChecklist: [
      "Finished width and height",
      "Indoor or outdoor placement",
      "Eyelets, hems or mounting requirements",
      "Quantity and delivery or venue location",
      "High-resolution or vector artwork",
      "Required date for installation or event",
    ],
    buyerFaqs: [
      [
        "How do I choose between flex and vinyl for a banner?",
        "Flex is commonly used for larger temporary banners and vinyl for smoother, longer-lasting graphics or specific surfaces. Tell us the placement, size and expected use so the production partner can confirm a suitable material in your quotation.",
      ],
      [
        "What artwork resolution do I need for a large flex banner?",
        "Send vector files for text and logos where possible, and high-resolution images sized for the final display. Very large banners are usually viewed from a distance, but the artwork still needs to be sharp; we will check the file and advise before proofing.",
      ],
    ],
    guideSlug: "flex-banner-vinyl-printing-outdoor-branding-hyderabad",
    portfolioLabel: "signage and outdoor branding design samples",
  },

  "jute-carry-bags-printing": {
    sections: [
      {
        heading: "Printed jute and carry bags for retail and events",
        paragraphs: [
          "Custom printed carry bags help shops, exhibitors and event teams hand over purchases or giveaways in packaging that carries their brand. We coordinate jute bags and other carry bag styles through production partners, matching the bag size, material and print method to your use.",
        ],
        bullets: [
          "Retail carry bags",
          "Jute bags for branding and packaging",
          "Event tote bags",
          "Branded gift bags",
        ],
      },
      {
        heading: "Size, print method and artwork",
        paragraphs: [
          "Choose a bag size that fits the product or hand-out, and tell us the approximate load and whether the bag will be reused. Share the print area, number of colours, artwork and quantity. Natural jute and fabric surfaces can affect print appearance, so we coordinate a proof or sample where needed; exact material and finish are confirmed in the quotation.",
        ],
        bullets: [
          "Bag size and handle style",
          "Approximate load and reuse",
          "Print area and number of colours",
          "Artwork and quantity",
        ],
      },
    ],
    quoteChecklist: [
      "Bag size and style",
      "Approximate load or product type",
      "Print area and number of colours",
      "Artwork or logo files",
      "Quantity and delivery city",
      "Event date or required delivery date",
    ],
    buyerFaqs: [
      [
        "What print methods can be used on jute bags?",
        "The suitable print method depends on the bag material, artwork and quantity. Share your logo and colour requirements and we will confirm the options suggested by the production partner in the quotation.",
      ],
      [
        "Can carry bags be ordered for a one-time event?",
        "Yes, event quantities can be discussed. Tell us the event date, quantity, delivery city and artwork so the available options and timeline can be confirmed in the quotation.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "branding and bag design samples",
  },

  "screen-printing": {
    sections: [
      {
        heading: "Screen printing for garments and promotional items",
        paragraphs: [
          "Screen printing is used for bulk garments, tote bags, fabric items and promotional merchandise where a design is repeated across a run. We coordinate screen printing through production partners, taking into account the item, fabric, number of colours and print placement.",
        ],
        bullets: [
          "T-shirts and garments",
          "Promotional fabric items",
          "Bulk team or event orders",
          "Single and multi-colour designs",
        ],
      },
      {
        heading: "Colour planning and bulk order preparation",
        paragraphs: [
          "Each colour in the artwork may need a separate screen, so simplifying the design or reducing colours can change setup. Share the item type, size breakdown, print locations, approximate print size, number of colours, artwork and quantity. We coordinate a proof so placement and spelling are approved before production; setup and pricing are confirmed in the quotation.",
        ],
        bullets: [
          "Item type and fabric",
          "Size breakdown and quantity",
          "Number of colours and print locations",
          "Vector artwork or reference",
        ],
      },
    ],
    quoteChecklist: [
      "Item type and fabric/colour",
      "Size breakdown and total quantity",
      "Print locations and approximate size",
      "Number of colours",
      "Artwork files or reference",
      "Delivery city and required date",
    ],
    buyerFaqs: [
      [
        "Is screen printing suitable for small quantities?",
        "Setup requirements can make screen printing more practical for larger runs, but the right option depends on the item and colours. Share your quantity and artwork and we will confirm the suitable method in the quotation.",
      ],
      [
        "Can I mix sizes and colours in one screen printing order?",
        "Yes, list the size and colour breakdown you need. We will confirm how the mix affects the print setup and pricing for your order.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "apparel and promotional design samples",
  },

  "gift-items-printing": {
    sections: [
      {
        heading: "Custom printed gift items for corporate giving",
        paragraphs: [
          "Branded gift items are used for employee recognition, client gifting, conferences and event giveaways. We coordinate gift item printing through production partners around the item you choose, the branding method, quantity and delivery schedule.",
        ],
        bullets: [
          "Corporate gifts",
          "Promotional giveaways",
          "Event souvenirs",
          "Client and employee gifts",
        ],
      },
      {
        heading: "Branding, proofing and delivery planning",
        paragraphs: [
          "Share the item type, approximate size, material and the area where the logo will appear, along with your artwork and quantity. Branding options vary by item, so we confirm the suggested method and proof before production. If gifts need to reach multiple locations or must arrive by an event date, include those details in the enquiry; delivery feasibility is confirmed in the quotation.",
        ],
        bullets: [
          "Item type and quantity",
          "Branding area and colours",
          "Artwork files or reference",
          "Delivery location and event date",
        ],
      },
    ],
    quoteChecklist: [
      "Gift item type and approximate size",
      "Quantity required",
      "Logo or artwork files",
      "Branding area and colour preference",
      "Delivery location or multiple addresses",
      "Event date or required delivery date",
    ],
    buyerFaqs: [
      [
        "How do I choose a corporate gift item for an event?",
        "Start with the audience, budget range and how the gift will be handed over. Share those details and we will suggest suitable item and branding options to discuss; exact availability and pricing are confirmed in the quotation.",
      ],
      [
        "Can gift items be branded with our logo in specific colours?",
        "Yes, share vector artwork and any colour references. The production partner will confirm the achievable branding method and colour matching before proofing and production.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "branding and promotional design samples",
  },

  "hoarding-stalls-standees": {
    sections: [
      {
        heading: "Hoardings, stalls and standees for events and retail",
        paragraphs: [
          "Hoardings, exhibition stalls and standees help a brand stand out at shops, trade shows, showrooms and events. We coordinate the display structure and printing through production partners to your site dimensions, structure and artwork.",
        ],
        bullets: [
          "Outdoor hoardings and shop displays",
          "Exhibition stall branding and panels",
          "Standees and cut-out displays",
          "Event backdrops and entrance displays",
        ],
      },
      {
        heading: "Site measurements, materials and coordination",
        paragraphs: [
          "Share the finished dimensions, location (indoor or outdoor), how the display will be installed and whether it needs to be reused. If you have site photos, a rough sketch and access details, include them so the production partner can suggest a suitable structure and material. Installation or on-site coordination can be checked separately; availability and scope are confirmed in the quotation.",
        ],
        bullets: [
          "Finished dimensions and location",
          "Indoor or outdoor placement",
          "Installation and access details",
          "Artwork and required event date",
        ],
      },
    ],
    quoteChecklist: [
      "Display type (hoarding, stall, standee or backdrop)",
      "Approximate dimensions",
      "Indoor or outdoor location",
      "Site photos or layout sketch",
      "Artwork files and finish preference",
      "Installation needs, delivery city and event date",
    ],
    buyerFaqs: [
      [
        "What do you need to quote a hoarding or stall?",
        "Send the approximate size, indoor or outdoor location, site photos if available, the artwork or message, quantity and delivery city. If installation is needed, describe the site and access so the coordination scope can be confirmed in the quotation.",
      ],
      [
        "Can standees and stall graphics be reused at more than one event?",
        "Reusability depends on the material and structure selected, and how the display is handled and stored. Tell us how often it will be used so the production partner can suggest suitable options in the quotation.",
      ],
    ],
    guideSlug: "flex-banner-vinyl-printing-outdoor-branding-hyderabad",
    portfolioLabel: "signage and outdoor branding design samples",
  },

  "key-chains-printing": {
    sections: [
      {
        heading: "Custom key chains for giveaways and gifting",
        paragraphs: [
          "Printed key chains are a practical giveaway for conferences, shop openings, corporate events and customer gifts. We coordinate key chain printing through production partners in the shapes, materials and branding styles you choose.",
        ],
        bullets: [
          "Corporate giveaways",
          "Conference and event gifts",
          "Promotional merchandise",
          "Personalised gift key chains",
        ],
      },
      {
        heading: "Shape, artwork and quantity planning",
        paragraphs: [
          "Share the approximate size, preferred shape and material, the artwork or logo and the quantity needed. Keep the design simple enough to stay legible on a small item, and tell us whether you need individual names or varied designs. A proof is coordinated before production; available options, setup and pricing are confirmed in the quotation.",
        ],
        bullets: [
          "Preferred shape and approximate size",
          "Material and finish preference",
          "Logo or artwork files",
          "Individual name or design variations",
        ],
      },
    ],
    quoteChecklist: [
      "Preferred shape and approximate size",
      "Material or finish preference",
      "Quantity required",
      "Logo or artwork files",
      "Any individual names or variations",
      "Delivery city and event date",
    ],
    buyerFaqs: [
      [
        "Can key chains be made in custom shapes?",
        "Custom shapes can be discussed depending on the material and quantity. Send a sketch, logo or reference image with the approximate size and we will confirm what the production partner can offer in the quotation.",
      ],
      [
        "How many key chains should I order for an event?",
        "Estimate the expected attendees and add a small buffer if appropriate for your event. Share the quantity and event date so availability and the production timeline can be confirmed in the quotation.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "branding and promotional design samples",
  },

  "report-covers-files": {
    sections: [
      {
        heading: "OP files, X-ray covers and report covers for healthcare",
        paragraphs: [
          "Hospitals, clinics, diagnostic centres and offices use printed files and covers to organise patient records and reports. We coordinate OP files, X-ray covers and report covers through production partners to your required size, material, printing and branding.",
        ],
        bullets: [
          "OP files and patient folders",
          "X-ray covers and report jackets",
          "Report covers and office documents",
          "Custom branding and department details",
        ],
      },
      {
        heading: "Sizes, branding and bulk ordering",
        paragraphs: [
          "Share the exact size of the documents or films the cover must hold, the material and GSM preference, print colours and any fields or logos to include. If multiple departments or locations need separate versions, list the quantities for each. We coordinate a proof before production; MOQ, pricing and timelines are confirmed in your quotation.",
        ],
        bullets: [
          "Document or film size",
          "Material and GSM preference",
          "Print colours and fields",
          "Department or location versions",
        ],
      },
    ],
    quoteChecklist: [
      "Cover or file type",
      "Document or film size to fit",
      "Material and GSM preference",
      "Print colours and any form fields",
      "Department or location versions and quantities",
      "Delivery city and required date",
    ],
    buyerFaqs: [
      [
        "Can OP files and report covers carry different department names?",
        "Yes, department or location variations can be discussed. Share the list of versions and quantities so the layout and printing plan can be confirmed in the quotation.",
      ],
      [
        "What size X-ray cover do I need?",
        "Measure the film or document the cover will hold, or tell us the standard size you use. We will confirm the suitable finished size and material with the production partner before quoting.",
      ],
    ],
    guideSlug: "printing-moq-turnaround-hyderabad-bulk-orders",
    portfolioLabel: "healthcare and office print design samples",
  },
};

export function getServiceContent(slug: string): ServiceContent | undefined {
  return SERVICE_CONTENT[slug];
}
