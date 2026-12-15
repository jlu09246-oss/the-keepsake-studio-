/* ==========================================================================
   THE KEEPSAKE STUDIO - script.js
   One JavaScript file shared by all five HTML pages.

   HOW THIS FILE IS ORGANISED
   1.  Data ............ products, coupons, gift-box options
   2.  Helpers ......... small functions used everywhere
   3.  Storage ......... saving to and reading from localStorage
   4.  Toasts .......... short messages after an action
   5.  Dialogs ......... bag, wishlist, search, quick view, checkout
   6.  Product cards ... the HTML for one product, reused on every page
   7.  Wishlist
   8.  Shopping bag .... items, coupons and totals
   9.  Search
   10. Product options . quick view and the product detail page
   11. Checkout ........ a demo, no payment is taken
   12. Form validation
   13. Shop page ....... filters, search, sorting
   14. Collections page
   15. Gift builder
   16. Contact, newsletter, FAQ, mobile menu
   17. Click actions ... connects data-action="..." in the HTML to functions
   18. Start ........... runs when the page opens
   ========================================================================== */

"use strict";


/* ==========================================================================
   1. DATA
   To change a product, price or photo, edit it here. Every page updates.
   ========================================================================== */

const IMAGE_PATH = "assets/images/";
const FREE_SHIPPING_FROM = 999;
const SHIPPING_FEE = 79;
const NOTE_PRICE = 49;

/* Each product has:
   price / oldPrice ... in rupees. oldPrice is optional and shows a discount
   categories ......... used by the Category filter
   people ............. used by the "Who is it for?" filter
   collections ........ used by the Collections page
   popularity ......... higher = sells more (for the Bestselling sort)
   added .............. date added (for the Newest sort)
   options ............ personalisation fields the customer can fill in      */
const PRODUCTS = [
  {
    id: "photo-frame", name: "Personalised Photo Frame", type: "Frames", price: 899, oldPrice: 1099,
    image: "products/photo-frame.jpg", alt: "Silver photo frame beside pale pink peonies",
    description: "A slim silver frame with a line of your own engraved along the base. Fits a 5 × 7 inch photograph.",
    categories: ["anniversary", "couples", "thank-you"], people: ["mom", "dad", "her"], collections: ["memory", "love"],
    popularity: 98, added: "2026-06-02", bestseller: true,
    options: [
      { name: "Engraving", type: "text", max: 30, placeholder: "Asha & Dev, 2019" },
      { name: "Finish", type: "select", choices: ["Silver", "Antique gold"] }
    ]
  },
  {
    id: "name-mug", name: "Custom Name Mug", type: "Mugs", price: 449, oldPrice: 549,
    image: "products/name-mug.jpg", alt: "Rounded cream ceramic mug",
    description: "A rounded ceramic mug with a name printed by hand. Holds 350 ml and is safe in the dishwasher.",
    categories: ["birthday", "friends", "thank-you"], people: ["mom", "dad", "him", "her", "bestie", "little-ones"], collections: ["birthday-edit", "little-joys"],
    popularity: 96, added: "2026-05-18", bestseller: true,
    options: [
      { name: "Name on mug", type: "text", max: 14, placeholder: "Papa" },
      { name: "Lettering", type: "select", choices: ["Serif", "Handwritten"] }
    ]
  },
  {
    id: "memory-box", name: "Memory Box", type: "Keepsakes", price: 1299, oldPrice: 1499,
    image: "products/memory-box.jpg", alt: "Terracotta patterned keepsake box tied with a satin bow",
    description: "A lidded box for tickets, letters and photographs. The inside of the lid carries your message.",
    categories: ["anniversary", "couples", "friends"], people: ["her", "him", "bestie", "mom"], collections: ["memory", "love", "celebration"],
    popularity: 94, added: "2026-07-11", bestseller: true,
    options: [
      { name: "Message inside the lid", type: "text", max: 60, placeholder: "For everything we want to keep" },
      { name: "Date", type: "text", max: 20, placeholder: "14 February 2024" }
    ]
  },
  {
    id: "self-care-hamper", name: "Mini Self-Care Hamper", type: "Hampers", price: 1199,
    image: "products/self-care-hamper.jpg", alt: "Rolled towel, bath salts in a wooden bowl and a small candle",
    description: "Bath salts, a bath bomb, a soft towel and a small candle. Everything needed for one unhurried evening.",
    categories: ["self-care", "thank-you", "friends"], people: ["mom", "her", "bestie"], collections: ["self-care"],
    popularity: 92, added: "2026-08-21", bestseller: true,
    options: [
      { name: "Fragrance", type: "select", choices: ["Lavender", "Rose", "Unscented"] },
      { name: "Name on tag", type: "text", max: 20, placeholder: "Naina" }
    ]
  },
  {
    id: "scrapbook", name: "Personalised Scrapbook", type: "Stationery", price: 999, oldPrice: 1199,
    image: "products/scrapbook.jpg", alt: "Open scrapbook with photographs and a heart-shaped tag reading Love",
    description: "Sixty thick pages, a set of photo corners and a heart tag. Their name goes on the cover.",
    categories: ["birthday", "friends", "couples", "anniversary"], people: ["bestie", "her", "him", "little-ones"], collections: ["memory", "birthday-edit", "love"],
    popularity: 90, added: "2026-04-30", bestseller: true,
    options: [
      { name: "Title on cover", type: "text", max: 30, placeholder: "The Goa Years" },
      { name: "Page colour", type: "select", choices: ["Ivory", "Kraft"] }
    ]
  },
  {
    id: "scented-candle", name: "Scented Candle", type: "Candles", price: 399,
    image: "products/scented-candle.jpg", alt: "Lit candles in amber and cream glass jars",
    description: "Soy wax poured into an amber jar. Burns for about 35 hours, with a label you can write yourself.",
    categories: ["self-care", "thank-you", "birthday"], people: ["mom", "her", "bestie"], collections: ["self-care", "little-joys"],
    popularity: 88, added: "2026-08-02", bestseller: true,
    options: [
      { name: "Fragrance", type: "select", choices: ["Vanilla", "Sandalwood", "Jasmine"] },
      { name: "Words on label", type: "text", max: 24, placeholder: "Light me on bad days" }
    ]
  },
  {
    id: "jewellery-box", name: "Customised Jewellery Box", type: "Jewellery", price: 1599, oldPrice: 1899,
    image: "products/jewellery-box.jpg", alt: "Pearl necklace resting in an open jewellery box",
    description: "A lined box with a soft cushion for necklaces and rings. Initials are pressed into the lid. Jewellery shown is not included.",
    categories: ["anniversary", "birthday", "couples"], people: ["her", "mom"], collections: ["love", "celebration"],
    popularity: 80, added: "2026-06-25",
    options: [
      { name: "Initials", type: "text", max: 4, placeholder: "A.K." },
      { name: "Lining", type: "select", choices: ["Ivory", "Deep red"] }
    ]
  },
  {
    id: "tote-bag", name: "Personalised Tote Bag", type: "Accessories", price: 549,
    image: "products/tote-bag.jpg", alt: "Plain natural tote bag with long handles",
    description: "A sturdy natural tote with long handles. We print a name or a short line on the front.",
    categories: ["friends", "thank-you", "birthday"], people: ["bestie", "her"], collections: ["little-joys"],
    popularity: 72, added: "2026-07-29",
    options: [{ name: "Words on bag", type: "text", max: 24, placeholder: "Books and bad ideas" }]
  },
  {
    id: "photo-collage", name: "Photo Collage", type: "Frames", price: 1799, oldPrice: 1999,
    image: "products/photo-collage.jpg", alt: "Gallery wall of framed pictures on white shelves",
    description: "Nine of your photographs, printed and framed as a set. We will ask for the pictures by email after you order.",
    categories: ["anniversary", "couples", "friends"], people: ["mom", "dad", "her", "him"], collections: ["memory"],
    popularity: 70, added: "2026-03-15",
    options: [
      { name: "Caption", type: "text", max: 40, placeholder: "Home, in nine parts" },
      { name: "Frame colour", type: "select", choices: ["White", "Walnut", "Black"] }
    ]
  },
  {
    id: "morning-hamper", name: "Slow Morning Gift Hamper", type: "Hampers", price: 2199, oldPrice: 2499,
    image: "products/morning-hamper.jpg", alt: "Wooden tray with a cup of coffee and biscuits on a soft blanket",
    description: "Coffee, biscuits, a cup and saucer, and a wooden tray to carry them back to bed.",
    categories: ["birthday", "couples", "thank-you", "self-care"], people: ["mom", "dad", "him", "her"], collections: ["self-care", "celebration", "little-joys", "birthday-edit"],
    popularity: 85, added: "2026-09-10",
    options: [{ name: "Engraving on tray", type: "text", max: 30, placeholder: "Five more minutes" }]
  },
  {
    id: "notebook", name: "Personalised Notebook", type: "Stationery", price: 499,
    image: "products/notebook.jpg", alt: "Open lined notebook with a pen on a dark wooden desk",
    description: "Cream lined pages, a ribbon marker and a pen loop. A name is pressed into the cover.",
    categories: ["friends", "thank-you", "birthday"], people: ["dad", "him", "bestie"], collections: ["little-joys", "memory"],
    popularity: 78, added: "2026-05-05",
    options: [
      { name: "Name on cover", type: "text", max: 20, placeholder: "Rohan" },
      { name: "Cover colour", type: "select", choices: ["Chocolate", "Caramel", "Ivory"] }
    ]
  },
  {
    id: "keychain", name: "Customised Keychain", type: "Accessories", price: 299, oldPrice: 349,
    image: "products/keychain.jpg", alt: "Keys on a tan leather key strap",
    description: "A tan leather strap that softens with use. Stamp it with initials, a date or coordinates.",
    categories: ["friends", "couples", "birthday"], people: ["dad", "him", "bestie"], collections: ["little-joys", "love"],
    popularity: 83, added: "2026-06-14",
    options: [{ name: "Stamped text", type: "text", max: 12, placeholder: "23.28 N" }]
  },
  {
    id: "dried-bouquet", name: "Dried Flower Bouquet", type: "Flowers", price: 799,
    image: "products/dried-bouquet.jpg", alt: "Dried white flowers and cotton wrapped in brown paper",
    description: "Dried gypsophila and cotton wrapped in brown paper. No water needed, and it lasts for months.",
    categories: ["anniversary", "thank-you", "couples"], people: ["mom", "her"], collections: ["self-care", "love", "celebration"],
    popularity: 76, added: "2026-11-04", isNew: true,
    options: [{ name: "Name on tag", type: "text", max: 20, placeholder: "Ira" }]
  },
  {
    id: "chocolates", name: "Assorted Chocolate Box", type: "Treats", price: 649,
    image: "products/chocolates.jpg", alt: "Rows of assorted milk and dark chocolates",
    description: "Sixteen milk and dark chocolates in a box with your message on the sleeve.",
    categories: ["birthday", "couples", "thank-you", "friends"], people: ["mom", "dad", "him", "her", "bestie", "little-ones"], collections: ["celebration", "birthday-edit", "little-joys"],
    popularity: 82, added: "2026-11-22", isNew: true,
    options: [
      { name: "Message on sleeve", type: "text", max: 40, placeholder: "Not for sharing" },
      { name: "Selection", type: "select", choices: ["Mixed", "All milk", "All dark"] }
    ]
  },
  {
    id: "handmade-soap", name: "Handmade Soap Duo", type: "Bath", price: 349,
    image: "products/handmade-soap.jpg", alt: "Two handmade soap bars on white linen",
    description: "Two cold-pressed bars, cocoa butter and honey oat, wrapped in muslin.",
    categories: ["self-care", "thank-you"], people: ["mom", "her", "bestie"], collections: ["self-care"],
    popularity: 64, added: "2026-11-15", isNew: true,
    options: [{ name: "Name on tag", type: "text", max: 20, placeholder: "Tara" }]
  },
  {
    id: "teddy-bear", name: "Keepsake Teddy Bear", type: "Little ones", price: 999,
    image: "products/teddy-bear.jpg", alt: "Cream teddy bear sitting beside a knitted blanket",
    description: "A soft bear with a name stitched on the paw. A first friend for someone small.",
    categories: ["birthday"], people: ["little-ones"], collections: ["birthday-edit", "celebration"],
    popularity: 79, added: "2026-12-01", isNew: true,
    options: [{ name: "Name on paw", type: "text", max: 10, placeholder: "Vivaan" }]
  },
  {
    id: "bracelet", name: "Heirloom Bracelet", type: "Jewellery", price: 1499,
    image: "products/bracelet.jpg", alt: "Gold-toned bracelet with small stones",
    description: "A gold-toned bracelet with small clear stones. It arrives in a pouch with a card in your words.",
    categories: ["anniversary", "birthday", "couples"], people: ["her", "mom"], collections: ["love", "celebration"],
    popularity: 68, added: "2026-10-08",
    options: [{ name: "Words on card", type: "text", max: 60, placeholder: "Wear it when you miss me" }]
  },
  {
    id: "surprise-box", name: "Birthday Surprise Box", type: "Hampers", price: 1699, oldPrice: 1999,
    image: "products/surprise-box.jpg", alt: "Kraft paper gift box tied with ribbon and twine",
    description: "A candle, chocolates, a small notebook and a card, wrapped and ready to hand over.",
    categories: ["birthday", "friends"], people: ["her", "him", "bestie"], collections: ["birthday-edit", "celebration"],
    popularity: 87, added: "2026-09-28",
    options: [
      { name: "Name on card", type: "text", max: 20, placeholder: "Zoya" },
      { name: "Ribbon", type: "select", choices: ["Blush", "Ivory", "Chocolate"] }
    ]
  },
  {
    id: "letter-set", name: "Open When Letter Set", type: "Keepsakes", price: 599,
    image: "products/letter-set.jpg", alt: "Handwritten letter tied with twine beside a string of beads",
    description: "Ten envelopes to open on ten different days. Write them yourself, or send us the words.",
    categories: ["couples", "friends", "anniversary"], people: ["her", "him", "bestie"], collections: ["memory", "love"],
    popularity: 74, added: "2026-10-19",
    options: [{ name: "Name on envelopes", type: "text", max: 20, placeholder: "Sana" }]
  },
  {
    id: "stationery-set", name: "Thank You Stationery Set", type: "Stationery", price: 449,
    image: "products/stationery-set.jpg", alt: "White note cards tied with a grey ribbon beside a pencil and leaves",
    description: "Twelve cards, twelve envelopes and a pencil, tied with ribbon and printed with a name.",
    categories: ["thank-you", "friends"], people: ["mom", "dad", "her"], collections: ["little-joys"],
    popularity: 60, added: "2026-08-12",
    options: [{ name: "Name on cards", type: "text", max: 24, placeholder: "From the Mehtas" }]
  },
  {
    id: "rose-box", name: "Forever Rose Box", type: "Flowers", price: 1899, oldPrice: 2199,
    image: "products/rose-box.jpg", alt: "Box of terracotta and ivory roses",
    description: "Preserved roses in terracotta and ivory, arranged in a patterned box. They keep their colour for a year.",
    categories: ["anniversary", "couples", "birthday"], people: ["her", "mom"], collections: ["love", "celebration"],
    popularity: 81, added: "2026-10-30",
    options: [{ name: "Message on card", type: "text", max: 60, placeholder: "Still you" }]
  }
];

/* Text shown for each filter value */
const CATEGORY_NAMES = {
  "birthday": "Birthday gifts", "anniversary": "Anniversary gifts", "friends": "Gifts for friends",
  "couples": "Gifts for couples", "thank-you": "Thank you gifts", "self-care": "Self-care gifts"
};
const PEOPLE_NAMES = {
  "mom": "Mom", "dad": "Dad", "him": "him", "her": "her", "bestie": "your bestie", "little-ones": "little ones"
};

/* Coupons. Each getDiscount function returns { discount } in rupees,
   or { problem } with the reason the code can’t be used yet.
   "lines" is the list of items in the bag. */
const COUPONS = {
  FIRST10: {
    label: "10% off your order",
    getDiscount: (lines, subtotal) => ({ discount: subtotal * 0.10 })
  },
  BIRTHDAY15: {
    label: "15% off birthday gifts",
    getDiscount: (lines) => {
      const birthdayTotal = lines
        .filter((line) => line.product && line.product.categories.includes("birthday"))
        .reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
      return birthdayTotal ? { discount: birthdayTotal * 0.15 } : { problem: "Add a birthday gift to use BIRTHDAY15." };
    }
  },
  BESTIE200: {
    label: "₹200 off two gifts for friends",
    getDiscount: (lines) => {
      const count = lines
        .filter((line) => line.product && line.product.categories.includes("friends"))
        .reduce((sum, line) => sum + line.quantity, 0);
      return count >= 2 ? { discount: 200 } : { problem: "Add two gifts for friends to use BESTIE200." };
    }
  },
  FREENOTE: {
    label: "Free personalised note",
    getDiscount: (lines) => {
      const notes = lines.filter((line) => line.hasNote).reduce((sum, line) => sum + line.quantity, 0);
      return notes ? { discount: notes * NOTE_PRICE } : { problem: "Add a handwritten note to a gift to use FREENOTE." };
    }
  },
  FESTIVE20: {
    label: "20% off above ₹2,499",
    getDiscount: (lines, subtotal) =>
      subtotal >= 2499 ? { discount: subtotal * 0.20 } : { problem: `Add ${formatPrice(2499 - subtotal)} more to use FESTIVE20.` }
  }
};

/* Options for the Create Your Gift page */
const GIFT_BOXES = [
  { id: "small", name: "Small Box", price: 199, space: 3, image: "assets/icons/box-small.svg" },
  { id: "medium", name: "Medium Box", price: 349, space: 5, image: "assets/icons/box-medium.svg" },
  { id: "large", name: "Large Box", price: 499, space: 8, image: "assets/icons/box-large.svg" }
];

const GIFT_ITEMS = [
  { id: "candle", name: "Scented Candle", price: 299, image: "builder/candle.jpg" },
  { id: "chocolates", name: "Chocolates", price: 249, image: "builder/chocolates.jpg" },
  { id: "mug", name: "Personalised Mug", price: 349, image: "builder/mug.jpg" },
  { id: "mini-frame", name: "Mini Photo Frame", price: 329, image: "builder/mini-frame.jpg" },
  { id: "stationery", name: "Stationery", price: 199, image: "builder/stationery.jpg" },
  { id: "accessories", name: "Woven Bracelets", price: 279, image: "builder/accessories.jpg" },
  { id: "skincare", name: "Face Oil", price: 449, image: "builder/skincare.jpg" },
  { id: "keychain", name: "Leather Keychain", price: 199, image: "builder/keychain.jpg" },
  { id: "keepsake", name: "Glass Votive", price: 229, image: "builder/keepsake.jpg" },
  { id: "posy", name: "Dried Posy", price: 259, image: "builder/posy.jpg" },
  { id: "soap", name: "Handmade Soap", price: 179, image: "builder/soap.jpg" },
  { id: "teddy", name: "Mini Teddy", price: 399, image: "builder/teddy.jpg" }
];

const GIFT_WRAPS = [
  { id: "classic", name: "Classic Wrapping", price: 0, detail: "Patterned paper and a satin bow", image: "builder/wrap-classic.jpg" },
  { id: "ribbon", name: "Premium Ribbon Wrapping", price: 99, detail: "Wide terracotta ribbon, tied by hand", image: "builder/wrap-ribbon.jpg" },
  { id: "kraft", name: "Minimal Kraft Wrapping", price: 49, detail: "Brown kraft paper and cotton string", image: "builder/wrap-kraft.jpg" }
];


/* ==========================================================================
   2. HELPERS
   ========================================================================== */

/* Short names for the two most used DOM methods */
const find = (selector, parent = document) => parent.querySelector(selector);
const findAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];

/* 1299 becomes "₹1,299" */
function formatPrice(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

/* Makes typed text safe to place inside HTML.
   Without this, someone could type HTML tags and break the page. */
function escapeHTML(text) {
  return String(text)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

const getProduct = (id) => PRODUCTS.find((product) => product.id === id);
const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;


/* ==========================================================================
   3. STORAGE
   localStorage keeps text in the browser, so the bag and wishlist are still
   there on the next page. JSON turns our lists into text and back again.
   ========================================================================== */

const STORAGE_KEYS = {
  bag: "keepsake-bag",
  wishlist: "keepsake-wishlist",
  gift: "keepsake-gift",
  coupon: "keepsake-coupon"
};

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch (error) {
    return fallback; // storage is blocked or the saved text is damaged
  }
}

/* The same, for saved lists. Anything that is not a list becomes an empty one. */
function readList(key) {
  const saved = readStorage(key, []);
  return Array.isArray(saved) ? saved : [];
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    showToast("Your browser is blocking storage, so changes won’t be saved.");
  }
}


/* ==========================================================================
   4. TOASTS
   ========================================================================== */

let toastTimer;

function showToast(message) {
  let toast = find("#toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("popover", "manual"); // lets it appear above open dialogs
    document.body.append(toast);
  }
  toast.textContent = message;

  // Closing and reopening puts the toast on top of any open dialog
  if (toast.hidePopover) {
    if (toast.matches(":popover-open")) toast.hidePopover();
    toast.showPopover();
  }
  toast.classList.add("is-visible");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    if (toast.hidePopover && toast.matches(":popover-open")) toast.hidePopover();
  }, 3200);
}


/* ==========================================================================
   5. DIALOGS
   The bag, wishlist, search, quick view and checkout all use the HTML
   <dialog> element. The browser handles the Escape key and keeps the
   keyboard focus inside while a dialog is open.
   ========================================================================== */

function createDialogs() {
  const dialogs = [
    { id: "bag-dialog", className: "drawer", title: "Your bag" },
    { id: "wishlist-dialog", className: "drawer", title: "Your wishlist" },
    { id: "search-dialog", className: "search-panel", title: "Search gifts" },
    { id: "quick-view-dialog", className: "modal", title: "Quick view" },
    { id: "checkout-dialog", className: "modal modal--narrow", title: "Demo checkout" }
  ];

  dialogs.forEach(({ id, className, title }) => {
    document.body.insertAdjacentHTML("beforeend", `
      <dialog class="${className}" id="${id}" aria-labelledby="${id}-title">
        <div class="dialog__head">
          <h2 id="${id}-title">${title}</h2>
          <button class="icon-button" type="button" data-action="close-dialog" aria-label="Close">
            <img src="assets/icons/close.svg" alt="" width="24" height="24">
          </button>
        </div>
        <div class="dialog__body"></div>
      </dialog>`);

    // A click on the dialog element itself means the dark area around it
    const dialog = find("#" + id);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
}

function openDialog(id) {
  closeDialogs();
  closeMenu();
  find("#" + id).showModal();
}

function closeDialogs() {
  findAll("dialog[open]").forEach((dialog) => dialog.close());
}


/* ==========================================================================
   6. PRODUCT CARDS
   ========================================================================== */

function priceHTML(product) {
  if (!product.oldPrice) return `<p class="price">${formatPrice(product.price)}</p>`;
  return `<p class="price">${formatPrice(product.price)}
    <s><span class="visually-hidden">Original price </span>${formatPrice(product.oldPrice)}</s></p>`;
}

function badgeHTML(product) {
  if (product.isNew) return `<span class="badge badge--new">New</span>`;
  if (product.oldPrice) {
    const percent = Math.round((1 - product.price / product.oldPrice) * 100);
    return `<span class="badge">${percent}% off</span>`;
  }
  return "";
}

function wishlistButtonHTML(product) {
  const saved = isInWishlist(product.id);
  return `
    <button class="icon-button wish-button" type="button" data-action="toggle-wishlist" data-id="${product.id}"
      aria-pressed="${saved}" aria-label="Save ${product.name} to wishlist">
      <img src="assets/icons/${saved ? "heart-filled" : "heart"}.svg" alt="" width="22" height="22">
    </button>`;
}

function productCardHTML(product) {
  const link = `shop.html?product=${product.id}`;
  return `
    <article class="product-card">
      <div class="product-card__media">
        <a href="${link}" tabindex="-1">
          <img src="${IMAGE_PATH + product.image}" alt="${product.alt}" width="640" height="800" loading="lazy">
        </a>
        ${badgeHTML(product)}
        ${wishlistButtonHTML(product)}
        <button class="quick-view" type="button" data-action="quick-view" data-id="${product.id}" aria-label="Quick view: ${product.name}">Quick View</button>
      </div>
      <div class="product-card__text">
        <p class="product-card__type">${product.type}</p>
        <h3><a href="${link}">${product.name}</a></h3>
        ${priceHTML(product)}
      </div>
      <button class="button button--outline button--small" type="button" data-action="add-to-bag" data-id="${product.id}" aria-label="Add to Bag: ${product.name}">Add to Bag</button>
    </article>`;
}

/* Fills the Bestsellers and New Arrivals grids on the homepage */
function renderHomeGrids() {
  findAll("[data-products]").forEach((grid) => {
    const list = grid.dataset.products === "new"
      ? PRODUCTS.filter((product) => product.isNew).sort((a, b) => b.added.localeCompare(a.added))
      : PRODUCTS.filter((product) => product.bestseller);
    grid.innerHTML = list.map(productCardHTML).join("");
  });
}


/* ==========================================================================
   7. WISHLIST - a saved list of product ids, for example ["name-mug"]
   ========================================================================== */

const getWishlist = () => readList(STORAGE_KEYS.wishlist).filter(getProduct);
const isInWishlist = (id) => getWishlist().includes(id);

function toggleWishlist(id) {
  const wishlist = getWishlist();
  const alreadySaved = wishlist.includes(id);
  const updated = alreadySaved ? wishlist.filter((savedId) => savedId !== id) : [...wishlist, id];

  writeStorage(STORAGE_KEYS.wishlist, updated);
  updateWishlistDisplay();
  showToast(alreadySaved ? "Removed from Wishlist." : "Added to Wishlist!");
}

function updateWishlistDisplay() {
  const wishlist = getWishlist();
  updateCount("wishlist", wishlist.length);

  // Update every heart for every product on the page
  findAll(".wish-button").forEach((button) => {
    const saved = wishlist.includes(button.dataset.id);
    button.setAttribute("aria-pressed", saved);
    find("img", button).src = `assets/icons/${saved ? "heart-filled" : "heart"}.svg`;
  });

  // Update the wishlist drawer
  find("#wishlist-dialog .dialog__body").innerHTML = wishlist.length
    ? `<ul class="line-list">${wishlist.map((id) => {
        const product = getProduct(id);
        return `
          <li class="line">
            <a href="shop.html?product=${id}" tabindex="-1"><img src="${IMAGE_PATH + product.image}" alt="${product.alt}" width="640" height="800"></a>
            <div class="line__text">
              <h3><a href="shop.html?product=${id}">${product.name}</a></h3>
              ${priceHTML(product)}
              <div class="line__actions">
                <button class="button button--outline button--small" type="button" data-action="move-to-bag" data-id="${id}" aria-label="Move ${product.name} to bag">Move to Bag</button>
                <button class="text-link" type="button" data-action="toggle-wishlist" data-id="${id}" aria-label="Remove ${product.name} from wishlist">Remove</button>
              </div>
            </div>
          </li>`;
      }).join("")}</ul>`
    : `<div class="empty">
        <p class="empty__title">Nothing saved yet.</p>
        <p>Tap the heart on any gift to keep it here.</p>
        <a class="button button--primary" href="shop.html">Browse Gifts</a>
      </div>`;
}

/* Small number on the header icons */
function updateCount(name, count) {
  findAll(`[data-count="${name}"]`).forEach((badge) => {
    badge.textContent = count;
    badge.hidden = count === 0;
  });
  const button = find(`[data-action="open-${name}"].icon-button`);
  if (button) button.setAttribute("aria-label", `Open ${name === "bag" ? "shopping bag" : "wishlist"}, ${plural(count, "item")}`);
}


/* ==========================================================================
   8. SHOPPING BAG
   The bag is a list of lines. A line looks like one of these:
     { key, productId: "name-mug", quantity: 2, options: {...}, note: "..." }
     { key, gift: {...choices from the gift builder...}, quantity: 1 }
   Prices are not saved. They are always worked out from the data above.
   ========================================================================== */

/* Reads the bag and adds the details needed to show each line */
function getBagLines() {
  return readList(STORAGE_KEYS.bag).flatMap((line) => {
    if (line.gift) {
      const gift = cleanGift(line.gift);
      if (!gift.box) return [];
      return [{ ...line, gift, name: `Custom gift for ${gift.recipient}`, unitPrice: getGiftTotal(gift), hasNote: Boolean(gift.note.trim()) }];
    }
    const product = getProduct(line.productId);
    if (!product) return []; // the product no longer exists, so skip it
    const hasNote = Boolean(line.note);
    return [{ ...line, product, name: product.name, unitPrice: product.price + (hasNote ? NOTE_PRICE : 0), hasNote }];
  });
}

function saveBag(lines) {
  // Keep only what is needed. Names and prices come from the data.
  const simpleLines = lines.map(({ key, productId, gift, quantity, options, note }) =>
    ({ key, productId, gift, quantity, options, note }));
  writeStorage(STORAGE_KEYS.bag, simpleLines);
  updateBagDisplay();
}

function addProductToBag(productId, quantity = 1, options = {}, note = "") {
  const lines = getBagLines();
  // The same gift with the same details gets the same key, so quantities add up
  const key = JSON.stringify([productId, options, note]);
  const existing = lines.find((line) => line.key === key);

  if (existing) existing.quantity = Math.min(existing.quantity + quantity, 20);
  else lines.push({ key, productId, quantity, options, note });

  saveBag(lines);
  showToast("Added to Bag!");
}

function changeBagQuantity(index, change) {
  const lines = getBagLines();
  const line = lines[index];
  if (!line) return;
  line.quantity = Math.min(line.quantity + change, 20);
  if (line.quantity < 1) return removeFromBag(index);
  saveBag(lines);
}

function removeFromBag(index) {
  const lines = getBagLines();
  lines.splice(index, 1);
  saveBag(lines);
  showToast("Removed from Bag.");
}

/* Subtotal - discount + shipping = total */
function getBagTotals() {
  const lines = getBagLines();
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

  const code = readStorage(STORAGE_KEYS.coupon, "");
  const coupon = COUPONS[code];
  const result = coupon && lines.length ? coupon.getDiscount(lines, subtotal) : {};
  const discount = Math.round(result.discount || 0);

  const afterDiscount = subtotal - discount;
  const shipping = lines.length === 0 || afterDiscount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;

  return {
    lines, subtotal, discount, shipping, afterDiscount,
    total: afterDiscount + shipping,
    code: coupon ? code : "", coupon, problem: result.problem
  };
}

/* The small text under an item name: personalisation or gift contents */
function lineDetailsHTML(line) {
  const details = [];
  if (line.gift) {
    const { box, wrap } = getGiftChoices(line.gift);
    details.push(`${box.name}, ${wrap.name.toLowerCase()}`);
    details.push(getGiftItems(line.gift).map((item) => `${item.name}${item.quantity > 1 ? " × " + item.quantity : ""}`).join(", "));
    details.push(`Tag: “${escapeHTML(line.gift.message)}”`);
    if (line.hasNote) details.push(`Handwritten note (${formatPrice(NOTE_PRICE)})`);
  } else {
    Object.entries(line.options || {}).forEach(([name, value]) => details.push(`${escapeHTML(name)}: ${escapeHTML(value)}`));
    if (line.hasNote) details.push(`Handwritten note (${formatPrice(NOTE_PRICE)}): “${escapeHTML(line.note)}”`);
  }
  return details.map((detail) => `<p class="line__detail">${detail}</p>`).join("");
}

function bagLineHTML(line, index) {
  const image = line.gift
    ? `<img src="${IMAGE_PATH + getGiftChoices(line.gift).wrap.image}" alt="" width="720" height="480">`
    : `<a href="shop.html?product=${line.productId}" tabindex="-1"><img src="${IMAGE_PATH + line.product.image}" alt="${line.product.alt}" width="640" height="800"></a>`;
  const name = escapeHTML(line.name);
  const title = line.gift ? name : `<a href="shop.html?product=${line.productId}">${name}</a>`;

  return `
    <li class="line">
      ${image}
      <div class="line__text">
        <h3>${title}</h3>
        ${lineDetailsHTML(line)}
        <div class="line__actions">
          <div class="quantity">
            <button type="button" data-action="bag-minus" data-index="${index}" aria-label="Decrease quantity of ${name}"><img src="assets/icons/minus.svg" alt="" width="18" height="18"></button>
            <span aria-label="Quantity">${line.quantity}</span>
            <button type="button" data-action="bag-plus" data-index="${index}" aria-label="Increase quantity of ${name}"><img src="assets/icons/plus.svg" alt="" width="18" height="18"></button>
          </div>
          <button class="text-link" type="button" data-action="bag-remove" data-index="${index}" aria-label="Remove ${name}">Remove</button>
        </div>
      </div>
      <p class="line__price">${formatPrice(line.unitPrice * line.quantity)}</p>
    </li>`;
}

function totalsHTML(totals) {
  return `
    <dl class="totals">
      <div><dt>Subtotal</dt><dd>${formatPrice(totals.subtotal)}</dd></div>
      ${totals.discount ? `<div><dt>Discount (${totals.code})</dt><dd>−${formatPrice(totals.discount)}</dd></div>` : ""}
      <div><dt>Shipping</dt><dd>${totals.shipping ? formatPrice(totals.shipping) : "Free"}</dd></div>
      <div class="totals__final"><dt>Total</dt><dd>${formatPrice(totals.total)}</dd></div>
    </dl>`;
}

function updateBagDisplay() {
  const totals = getBagTotals();
  const body = find("#bag-dialog .dialog__body");
  updateCount("bag", totals.lines.reduce((sum, line) => sum + line.quantity, 0));

  if (!totals.lines.length) {
    body.innerHTML = `
      <div class="empty">
        <p class="empty__title">Your bag is waiting.</p>
        <p>${totals.code ? `${totals.code} is saved and will apply when you add a gift.` : "Find something worth keeping, or build a gift of your own."}</p>
        <a class="button button--primary" href="shop.html">Continue Shopping</a>
        <a class="button button--outline" href="create-gift.html">Create Your Gift</a>
      </div>`;
    return;
  }

  const amountLeft = FREE_SHIPPING_FROM - totals.afterDiscount;
  const progress = Math.min(100, (totals.afterDiscount / FREE_SHIPPING_FROM) * 100);

  body.innerHTML = `
    <div class="shipping-bar">
      <p>${amountLeft > 0 ? `${formatPrice(amountLeft)} away from free shipping` : "Your order ships free"}</p>
      <div class="shipping-bar__track"><span style="width:${progress}%"></span></div>
    </div>
    <ul class="line-list">${totals.lines.map(bagLineHTML).join("")}</ul>
    <div class="bag-foot">
      ${totals.code
        ? `<div class="coupon-applied">
             <p><strong>${totals.code}</strong> ${totals.problem || totals.coupon.label}</p>
             <button class="text-link" type="button" data-action="remove-coupon">Remove</button>
           </div>`
        : `<form class="coupon-form" id="coupon-form" novalidate>
             <label for="coupon-input">Coupon code</label>
             <div><input type="text" id="coupon-input" autocomplete="off" autocapitalize="characters" placeholder="FIRST10" aria-describedby="coupon-error">
             <button class="button button--outline button--small" type="submit">Apply</button></div>
             <p class="field-error" id="coupon-error" role="alert"></p>
           </form>`}
      ${totalsHTML(totals)}
      <button class="button button--primary button--full" type="button" data-action="open-checkout">Checkout</button>
      <a class="text-link" href="shop.html">Continue Shopping</a>
    </div>`;
}

/* Saves a coupon. It is used by the offer cards and by the form in the bag. */
function applyCoupon(code) {
  writeStorage(STORAGE_KEYS.coupon, code);
  updateBagDisplay();
  const { lines, problem, discount } = getBagTotals();
  if (!lines.length) showToast(`${code} saved. It will apply when you add a gift.`);
  else if (problem) showToast(`${code} saved. ${problem}`);
  else showToast(`${code} applied. You save ${formatPrice(discount)}.`);
}


/* ==========================================================================
   9. SEARCH
   ========================================================================== */

/* True when every typed word appears somewhere in the product’s details */
function matchesSearch(product, text) {
  const details = ["gifts", product.name, product.type, product.description, ...product.categories, ...product.people].join(" ").toLowerCase();
  return text.toLowerCase().trim().split(/\s+/).every((word) => details.includes(word));
}

function openSearch() {
  const body = find("#search-dialog .dialog__body");
  body.innerHTML = `
    <form class="search-form" id="search-form" role="search">
      <label class="visually-hidden" for="search-input">What are you looking for?</label>
      <input type="search" id="search-input" placeholder="Try mug, candle or anniversary" autocomplete="off">
      <button class="button button--primary" type="submit">Search</button>
    </form>
    <div id="search-results" aria-live="polite"></div>`;
  openDialog("search-dialog");
  find("#search-input").focus();
  showSearchResults("");
}

function showSearchResults(text) {
  const results = find("#search-results");
  const matches = text.trim()
    ? PRODUCTS.filter((product) => matchesSearch(product, text))
    : PRODUCTS.filter((product) => product.bestseller);

  if (!matches.length) {
    results.innerHTML = `<p class="search-note">No gifts match “${escapeHTML(text)}”. Try a simpler word, such as “frame” or “mom”.</p>`;
    return;
  }
  results.innerHTML = `
    <p class="search-note">${text.trim() ? plural(matches.length, "gift") + " found" : "Popular right now"}</p>
    <ul class="search-list">${matches.slice(0, 6).map((product) => `
      <li><a href="shop.html?product=${product.id}">
        <img src="${IMAGE_PATH + product.image}" alt="" width="640" height="800">
        <span>${product.name}<small>${formatPrice(product.price)}</small></span>
      </a></li>`).join("")}</ul>`;
}


/* ==========================================================================
   10. PRODUCT OPTIONS - used by Quick View and the product detail page
   ========================================================================== */

/* "prefix" keeps ids unique when both forms exist on one page */
function productFormHTML(product, prefix) {
  const fields = product.options.map((option, index) => {
    const id = `${prefix}-option-${index}`;
    const input = option.type === "select"
      ? `<select id="${id}" name="${option.name}">${option.choices.map((choice) => `<option>${choice}</option>`).join("")}</select>`
      : `<input type="text" id="${id}" name="${option.name}" maxlength="${option.max}" placeholder="${option.placeholder}" autocomplete="off">`;
    const hint = option.type === "text" ? ` <span class="optional">(optional, up to ${option.max} characters)</span>` : "";
    return `<div class="field"><label for="${id}">${option.name}${hint}</label>${input}</div>`;
  }).join("");

  return `
    <form class="product-form" data-product-form="${product.id}">
      ${fields}
      <label class="choice"><input type="checkbox" data-note-toggle> Add a handwritten note (+${formatPrice(NOTE_PRICE)})</label>
      <div class="field" data-note-field hidden>
        <label for="${prefix}-note">Your note</label>
        <textarea id="${prefix}-note" rows="3" maxlength="300" data-note aria-describedby="${prefix}-note-error"></textarea>
        <p class="field-error" id="${prefix}-note-error" role="alert"></p>
      </div>
      <div class="product-form__buy">
        <div class="quantity quantity--large">
          <button type="button" data-action="form-minus" aria-label="Decrease quantity"><img src="assets/icons/minus.svg" alt="" width="18" height="18"></button>
          <span data-form-quantity aria-live="polite" aria-label="Quantity">1</span>
          <button type="button" data-action="form-plus" aria-label="Increase quantity"><img src="assets/icons/plus.svg" alt="" width="18" height="18"></button>
        </div>
        <button class="button button--primary" type="submit">Add to Bag</button>
      </div>
    </form>`;
}

function changeFormQuantity(button, change) {
  const display = find("[data-form-quantity]", button.closest("form"));
  display.textContent = Math.max(1, Math.min(20, Number(display.textContent) + change));
}

function submitProductForm(form) {
  const product = getProduct(form.dataset.productForm);
  const noteInput = find("[data-note]", form);
  const wantsNote = find("[data-note-toggle]", form).checked;
  if (wantsNote && !validateField(noteInput, "Please write your note, or untick the box.")) return;

  // Collect only the options that were filled in
  const options = {};
  findAll(".field [name]", form).forEach((input) => {
    if (input.value.trim()) options[input.name] = input.value.trim();
  });

  const quantity = Number(find("[data-form-quantity]", form).textContent);
  addProductToBag(product.id, quantity, options, wantsNote ? noteInput.value.trim() : "");
  closeDialogs();
}

function openQuickView(id) {
  const product = getProduct(id);
  find("#quick-view-dialog .dialog__body").innerHTML = `
    <div class="quick">
      <img src="${IMAGE_PATH + product.image}" alt="${product.alt}" width="640" height="800">
      <div>
        <h3 class="quick__name">${product.name}</h3>
        ${priceHTML(product)}
        <p>${product.description}</p>
        ${productFormHTML(product, "quick")}
        <a class="text-link" href="shop.html?product=${id}">See full details</a>
      </div>
    </div>`;
  openDialog("quick-view-dialog");
}

function renderProductDetail(product) {
  const related = PRODUCTS
    .filter((other) => other.id !== product.id && other.categories.some((category) => product.categories.includes(category)))
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 4);

  document.title = `${product.name} | The Keepsake Studio`;
  find("#shop-listing").hidden = true;
  const section = find("#product-detail");
  section.hidden = false;
  section.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="shop.html">Shop All</a>
      <a href="shop.html?category=${product.categories[0]}">${CATEGORY_NAMES[product.categories[0]]}</a>
      <span aria-current="page">${product.name}</span>
    </nav>
    <div class="product-detail__grid">
      <div class="product-detail__image">
        <img src="${IMAGE_PATH + product.image}" alt="${product.alt}" width="640" height="800">
        ${badgeHTML(product)}
      </div>
      <div class="product-detail__text">
        <div class="product-detail__title">
          <h1>${product.name}</h1>
          ${wishlistButtonHTML(product)}
        </div>
        ${priceHTML(product)}
        <p class="lead">${product.description}</p>
        <h2>Make it personal</h2>
        ${productFormHTML(product, "detail")}
        <ul class="product-detail__facts">
          <li>Personalised gifts leave the studio in 3 to 5 days</li>
          <li>Free shipping on orders above ${formatPrice(FREE_SHIPPING_FROM)}</li>
          <li><a href="about.html#return-policy">Read the return policy</a></li>
        </ul>
      </div>
    </div>
    <section class="section" aria-labelledby="related-title">
      <div class="section-head"><h2 id="related-title">Lovely together</h2><a class="text-link" href="shop.html">Continue Shopping</a></div>
      <div class="product-grid product-grid--four">${related.map(productCardHTML).join("")}</div>
    </section>`;
}


/* ==========================================================================
   11. CHECKOUT - a demonstration. No payment details are asked for,
   and the address is never saved.
   ========================================================================== */

function openCheckout() {
  const totals = getBagTotals();
  if (!totals.lines.length) return showToast("Your bag is empty.");

  const field = (name, label, attributes, className = "") => `
    <div class="field ${className}">
      <label for="checkout-${name}">${label}</label>
      <input id="checkout-${name}" name="${name}" required aria-describedby="checkout-${name}-error" ${attributes}>
      <p class="field-error" id="checkout-${name}-error" role="alert"></p>
    </div>`;

  find("#checkout-dialog .dialog__body").innerHTML = `
    <p class="demo-note"><strong>Demo checkout.</strong> No payment is taken and nothing is delivered. Your details stay on this screen and are not saved.</p>
    <form class="form-grid" id="checkout-form" novalidate>
      ${field("name", "Full name", `type="text" autocomplete="name"`)}
      ${field("email", "Email address", `type="email" autocomplete="email"`)}
      ${field("phone", "Phone number", `type="tel" inputmode="numeric" autocomplete="tel-national" data-digits="10"`)}
      ${field("pincode", "PIN code", `type="text" inputmode="numeric" autocomplete="postal-code" data-digits="6"`)}
      ${field("address", "Delivery address", `type="text" autocomplete="street-address"`, "field--full")}
      ${field("city", "City", `type="text" autocomplete="address-level2"`, "field--full")}
      <div class="field--full checkout-summary">
        <h3>${plural(totals.lines.reduce((sum, line) => sum + line.quantity, 0), "item")} in this order</h3>
        ${totalsHTML(totals)}
        <button class="button button--primary button--full" type="submit">Place Demo Order</button>
      </div>
    </form>`;
  openDialog("checkout-dialog");
}

function placeDemoOrder(form) {
  if (!validateForm(form)) return;
  const orderNumber = "TKS-" + Math.floor(100000 + Math.random() * 900000);
  const firstName = escapeHTML(form.elements.name.value.trim().split(" ")[0]);
  const total = getBagTotals().total;

  writeStorage(STORAGE_KEYS.coupon, "");
  saveBag([]);

  find("#checkout-dialog .dialog__body").innerHTML = `
    <div class="empty">
      <img src="assets/icons/box-large.svg" alt="" width="120" height="110">
      <p class="empty__title" tabindex="-1">Thank you, ${firstName}.</p>
      <p>Demo order <strong>${orderNumber}</strong> for ${formatPrice(total)} is complete. This is a demonstration, so nothing has been charged or shipped.</p>
      <a class="button button--primary" href="shop.html">Continue Shopping</a>
    </div>`;
  find("#checkout-dialog .empty__title").focus();
  showToast("Demo order placed.");
}


/* ==========================================================================
   12. FORM VALIDATION - shared by every form
   Each input has an error paragraph with the id "<input id>-error".
   ========================================================================== */

function getFieldProblem(input) {
  const value = input.value.trim();
  const label = find(`label[for="${input.id}"]`).firstChild.textContent.trim(); // for example "Full name"

  if (input.required && !value) {
    return input.type === "email" ? "Please enter your email address." : `${label} is required.`;
  }
  if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "Please enter a valid email address.";
  if (input.dataset.digits) {
    const digits = value.replace(/\D/g, "");
    if (digits.length !== Number(input.dataset.digits)) return `Please enter a ${input.dataset.digits}-digit ${label.toLowerCase()}.`;
  }
  if (input.minLength > 0 && value.length < input.minLength) return `Please write at least ${input.minLength} characters.`;
  return "";
}

/* Shows or clears the message under one input. Returns true when it is fine. */
function validateField(input, customMessage) {
  const problem = customMessage ? (input.value.trim() ? "" : customMessage) : getFieldProblem(input);
  const errorText = find(`#${input.id}-error`);
  if (errorText) errorText.textContent = problem;
  if (problem) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
  return !problem;
}

/* Checks every required input and moves to the first one with a problem */
function validateForm(form) {
  const wrong = findAll("[required]", form).filter((input) => !validateField(input));
  if (wrong.length) wrong[0].focus();
  return wrong.length === 0;
}


/* ==========================================================================
   13. SHOP PAGE
   The choices are kept in the page address, for example
   shop.html?category=birthday&sort=price-low
   so links from other pages can open the shop already filtered.
   ========================================================================== */

const SORTERS = {
  "featured": (a, b) => Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller)),
  "bestselling": (a, b) => b.popularity - a.popularity,
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
  "newest": (a, b) => b.added.localeCompare(a.added)
};

function startShopPage() {
  const address = new URLSearchParams(location.search);

  // shop.html?product=... shows one product instead of the list
  if (address.has("product")) {
    const product = getProduct(address.get("product"));
    if (product) return renderProductDetail(product);
    showToast("We couldn’t find that gift, so here is everything.");
  }

  // Copy the address choices into the form controls
  const form = find("#filter-form");
  ["category", "price", "for"].forEach((name) => {
    const value = address.get(name) || "";
    form.elements[name].value = value;
    if (form.elements[name].value !== value) form.elements[name].value = ""; // unknown value
  });
  form.elements.offer.checked = address.get("offer") === "1";
  find("#shop-search-input").value = address.get("search") || "";
  find("#sort-select").value = SORTERS[address.get("sort")] ? address.get("sort") : "featured";

  form.addEventListener("change", renderShop);
  find("#sort-select").addEventListener("change", renderShop);
  find("#shop-search-input").addEventListener("input", renderShop);
  find("#shop-search").addEventListener("submit", (event) => {
    event.preventDefault();
    renderShop();
    find("#results-title").scrollIntoView({ block: "center" });
  });
  renderShop();
}

function renderShop() {
  const form = find("#filter-form");
  const category = form.elements.category.value;
  const price = form.elements.price.value;
  const person = form.elements.for.value;
  const onOffer = form.elements.offer.checked;
  const search = find("#shop-search-input").value.trim();
  const sort = find("#sort-select").value;
  const [minimum, maximum] = price ? price.split("-").map(Number) : [0, Infinity];

  // A product stays in the list only if it passes every test
  const matches = PRODUCTS
    .filter((product) => !category || product.categories.includes(category))
    .filter((product) => !person || product.people.includes(person))
    .filter((product) => product.price >= minimum && product.price <= maximum)
    .filter((product) => !onOffer || product.oldPrice)
    .filter((product) => !search || matchesSearch(product, search))
    .sort(SORTERS[sort]);

  // Heading, such as "Birthday gifts, for Mom (4)"
  let title = CATEGORY_NAMES[category] || (person ? "Gifts" : "All gifts");
  if (person) title += category ? `, for ${PEOPLE_NAMES[person]}` : ` for ${PEOPLE_NAMES[person]}`;
  if (search) title += ` matching “${search}”`;
  find("#results-title").textContent = `${title} (${matches.length})`;

  find("#shop-results").innerHTML = matches.length
    ? matches.map(productCardHTML).join("")
    : `<div class="empty empty--wide">
        <p class="empty__title">No gifts match those choices.</p>
        <p>Try a wider price range, or clear the filters and start again.</p>
        <button class="button button--primary" type="button" data-action="clear-filters">Clear Filters</button>
      </div>`;

  // Update the address without reloading the page
  const address = new URLSearchParams();
  Object.entries({ category, price, for: person, offer: onOffer ? "1" : "", search, sort: sort === "featured" ? "" : sort })
    .forEach(([name, value]) => { if (value) address.set(name, value); });
  const query = address.toString();
  history.replaceState(null, "", location.pathname + (query ? "?" + query : ""));
}

function clearFilters() {
  find("#filter-form").reset();
  find("#shop-search-input").value = "";
  renderShop();
  showToast("Filters cleared.");
}


/* ==========================================================================
   14. COLLECTIONS PAGE
   collections.html?collection=love shows that collection’s products.
   The name, text and photo are read from its card in collections.html.
   ========================================================================== */

function startCollectionsPage() {
  const id = new URLSearchParams(location.search).get("collection");
  const card = findAll("[data-collection]").find((element) => element.dataset.collection === id);
  if (!card) return;

  const name = find("h2", card).textContent;
  const description = find("p", card).textContent;
  const image = find("img", card);
  const products = PRODUCTS.filter((product) => product.collections.includes(id)).sort(SORTERS.bestselling);

  document.title = `${name} | The Keepsake Studio`;
  find("#collection-list").hidden = true;
  const view = find("#collection-view");
  view.hidden = false;
  view.innerHTML = `
    <header class="collection-banner">
      <div class="collection-banner__text">
        <a class="text-link" href="collections.html">All collections</a>
        <h1>${name}</h1>
        <p class="lead">${description}</p>
      </div>
      <div class="collection-banner__image"><img src="${image.getAttribute("src")}" alt="${image.alt}" width="1200" height="800"></div>
    </header>
    <div class="section container">
      <div class="section-head"><h2>${plural(products.length, "gift")} in this collection</h2></div>
      <div class="product-grid product-grid--four">${products.map(productCardHTML).join("")}</div>
    </div>`;
}


/* ==========================================================================
   15. GIFT BUILDER (create-gift.html)
   "gift" holds every choice. Each time it changes we save it and redraw
   the preview, so the price on screen is always right.
   ========================================================================== */

const EMPTY_GIFT = { step: 1, box: "", items: {}, recipient: "", occasion: "", message: "", note: "", wrap: "" };
const LAST_STEP = 5;
let gift;

/* Fills any gaps in a saved gift, in case it is old or damaged */
function cleanGift(saved) {
  const result = { ...EMPTY_GIFT, ...saved, items: {} };
  if (!GIFT_BOXES.some((box) => box.id === result.box)) result.box = "";
  if (!GIFT_WRAPS.some((wrap) => wrap.id === result.wrap)) result.wrap = "";
  GIFT_ITEMS.forEach(({ id }) => {
    const quantity = Math.floor(Number(saved?.items?.[id]));
    if (quantity > 0) result.items[id] = quantity;
  });
  ["recipient", "occasion", "message", "note"].forEach((name) => { result[name] = String(result[name] ?? ""); });
  return result;
}

/* --- Reading the choices --- */
const getGiftChoices = (choices) => ({
  box: GIFT_BOXES.find((box) => box.id === choices.box),
  wrap: GIFT_WRAPS.find((wrap) => wrap.id === choices.wrap)
});
const getGiftItems = (choices) => GIFT_ITEMS
  .filter((item) => choices.items[item.id])
  .map((item) => ({ ...item, quantity: choices.items[item.id] }));
const countGiftItems = (choices) => Object.values(choices.items).reduce((sum, quantity) => sum + quantity, 0);

/* Every part of the price, as a list. Used by the preview, summary and total. */
function getGiftPriceLines(choices) {
  const { box, wrap } = getGiftChoices(choices);
  const lines = [];
  if (box) lines.push({ label: box.name, price: box.price });
  getGiftItems(choices).forEach((item) => lines.push({
    label: item.quantity > 1 ? `${item.name} × ${item.quantity}` : item.name,
    price: item.price * item.quantity
  }));
  if (choices.note.trim()) lines.push({ label: "Handwritten note", price: NOTE_PRICE });
  if (wrap) lines.push({ label: wrap.name, price: wrap.price });
  return lines;
}
const getGiftTotal = (choices) => getGiftPriceLines(choices).reduce((sum, line) => sum + line.price, 0);

/* --- Drawing the page --- */
function startGiftBuilder() {
  gift = cleanGift(readStorage(STORAGE_KEYS.gift, EMPTY_GIFT));

  find("#box-options").innerHTML = GIFT_BOXES.map((box) => `
    <label class="option">
      <input type="radio" name="box" value="${box.id}">
      <span class="option__card">
        <img class="option__box" src="${box.image}" alt="" width="120" height="110">
        <strong>${box.name}</strong>
        <span>Holds up to ${box.space} gifts</span>
        <span class="option__price">${formatPrice(box.price)}</span>
      </span>
    </label>`).join("");

  find("#wrap-options").innerHTML = GIFT_WRAPS.map((wrap) => `
    <label class="option">
      <input type="radio" name="wrap" value="${wrap.id}">
      <span class="option__card option__card--photo">
        <img src="${IMAGE_PATH + wrap.image}" alt="" width="720" height="480">
        <strong>${wrap.name}</strong>
        <span>${wrap.detail}</span>
        <span class="option__price">${wrap.price ? formatPrice(wrap.price) : "Included"}</span>
      </span>
    </label>`).join("");

  fillBuilderForm();

  const form = find("#builder-form");
  form.addEventListener("input", (event) => {
    const { name, value } = event.target;
    if (!(name in EMPTY_GIFT)) return;
    gift[name] = value;
    find("#builder-error").textContent = "";
    updateBuilder();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (gift.step < LAST_STEP) goToStep(gift.step + 1);
    else addGiftToBag();
  });

  // If an earlier step is no longer complete, go back to it
  const firstProblem = [1, 2, 3, 4].find((step) => step < gift.step && getStepProblem(step));
  showStep(firstProblem || gift.step, false);
}

/* Copies the saved gift into the form controls */
function fillBuilderForm() {
  const form = find("#builder-form");
  form.reset();
  ["box", "wrap", "recipient", "occasion", "message", "note"].forEach((name) => {
    if (gift[name]) form.elements[name].value = gift[name];
  });
}

/* Runs after every change: save, then redraw anything that shows a price */
function updateBuilder() {
  writeStorage(STORAGE_KEYS.gift, gift);
  const { box, wrap } = getGiftChoices(gift);
  const total = formatPrice(getGiftTotal(gift));
  const used = countGiftItems(gift);

  findAll("[data-gift-total]").forEach((element) => { element.textContent = total; });

  // Step 2: the product cards
  find("#box-space").textContent = box
    ? `${used} of ${box.space} spaces filled in your ${box.name.toLowerCase()}.`
    : "Choose a box first to see how much fits.";
  find("#item-options").innerHTML = GIFT_ITEMS.map((item) => {
    const quantity = gift.items[item.id] || 0;
    return `
      <article class="item ${quantity ? "is-selected" : ""}">
        <img src="${IMAGE_PATH + item.image}" alt="" width="480" height="480">
        <h3>${item.name}</h3>
        <p>${formatPrice(item.price)}</p>
        ${quantity
          ? `<div class="quantity">
               <button type="button" data-action="item-minus" data-id="${item.id}" aria-label="Remove one ${item.name}"><img src="assets/icons/minus.svg" alt="" width="18" height="18"></button>
               <span>${quantity}</span>
               <button type="button" data-action="item-plus" data-id="${item.id}" aria-label="Add one more ${item.name}"><img src="assets/icons/plus.svg" alt="" width="18" height="18"></button>
             </div>`
          : `<button class="button button--outline button--small" type="button" data-action="item-plus" data-id="${item.id}" aria-label="Add ${item.name}">Add</button>`}
      </article>`;
  }).join("");

  // The gift tag
  find("#gift-tag").innerHTML = `
    <p class="gift-tag__to">For ${escapeHTML(gift.recipient.trim() || "someone special")}</p>
    <p class="gift-tag__message">${escapeHTML(gift.message.trim() || "Your words will appear here.")}</p>
    ${gift.occasion ? `<p class="gift-tag__occasion">${escapeHTML(gift.occasion)}</p>` : ""}`;

  // The running price list beside the form
  const priceRows = getGiftPriceLines(gift)
    .map((line) => `<div><dt>${line.label}</dt><dd>${line.price ? formatPrice(line.price) : "Included"}</dd></div>`).join("");
  const priceList = `<dl class="totals">${priceRows}<div class="totals__final"><dt>Total</dt><dd>${total}</dd></div></dl>`;
  find("#preview-list").innerHTML = priceRows ? priceList : `<p>Your choices and their prices will be listed here.</p>`;

  // Step 5: the summary
  const editButton = (step, label) => `<button class="text-link" type="button" data-action="go-to-step" data-step="${step}" aria-label="Edit ${label}">Edit</button>`;
  find("#gift-summary").innerHTML = `
    <dl class="summary">
      <div><dt>Box</dt><dd>${box ? box.name : "Not chosen"}</dd>${editButton(1, "box")}</div>
      <div><dt>Products</dt><dd>${getGiftItems(gift).map((item) => `${item.name}${item.quantity > 1 ? " × " + item.quantity : ""}`).join("<br>") || "None yet"}</dd>${editButton(2, "products")}</div>
      <div><dt>For</dt><dd>${escapeHTML(gift.recipient)}${gift.occasion ? `<br>${escapeHTML(gift.occasion)}` : ""}</dd>${editButton(3, "recipient")}</div>
      <div><dt>Message</dt><dd>${escapeHTML(gift.message)}</dd>${editButton(3, "message")}</div>
      <div><dt>Gift note</dt><dd>${escapeHTML(gift.note.trim()) || "No note"}</dd>${editButton(3, "gift note")}</div>
      <div><dt>Wrapping</dt><dd>${wrap ? wrap.name : "Not chosen"}</dd>${editButton(4, "wrapping")}</div>
    </dl>
    <h3>Price</h3>
    ${priceList}`;
}

function changeGiftItem(id, change) {
  const { box } = getGiftChoices(gift);
  if (change > 0 && box && countGiftItems(gift) >= box.space) {
    return showToast(`Your ${box.name.toLowerCase()} is full. Remove a gift or choose a bigger box.`);
  }
  const quantity = (gift.items[id] || 0) + change;
  if (quantity > 0) gift.items[id] = quantity;
  else delete gift.items[id];
  find("#builder-error").textContent = "";
  updateBuilder();

  // The cards were redrawn, so put keyboard focus back on the same product
  find(`#item-options [data-action="${change < 0 && quantity > 0 ? "item-minus" : "item-plus"}"][data-id="${id}"]`).focus();
}

/* --- Moving between steps --- */

/* Returns a message when a step isn’t finished, or "" when it is */
function getStepProblem(step) {
  const { box } = getGiftChoices(gift);
  if (step === 1 && !box) return "Please choose a box to continue.";
  if (step === 2) {
    const used = countGiftItems(gift);
    if (used === 0) return "Please add at least one product.";
    if (box && used > box.space) return `Your ${box.name.toLowerCase()} holds ${box.space} gifts. Remove ${used - box.space}, or choose a bigger box.`;
  }
  if (step === 3 && (!gift.recipient.trim() || !gift.message.trim())) return "Please add a name and a message.";
  if (step === 4 && !gift.wrap) return "Please choose a wrapping style.";
  return "";
}

function goToStep(target) {
  // Going back is always allowed. Going forward needs each step completed.
  for (let step = 1; step < target; step++) {
    const problem = getStepProblem(step);
    if (!problem) continue;
    showStep(step);
    if (step === 3) validateForm(find('.builder-step[data-step="3"]'));
    else find("#builder-error").textContent = problem;
    return;
  }
  showStep(target);
}

function showStep(step, moveFocus = true) {
  gift.step = step;
  find("#builder-error").textContent = "";

  findAll(".builder-step").forEach((section) => { section.hidden = Number(section.dataset.step) !== step; });
  findAll(".progress button").forEach((button) => {
    const number = Number(button.dataset.step);
    button.classList.toggle("is-done", number < step);
    if (number === step) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  find('[data-action="previous-step"]').style.visibility = step === 1 ? "hidden" : "visible";
  find("#builder-next").textContent = step === LAST_STEP ? "Add Custom Gift to Bag" : "Next";
  find("#preview-list").hidden = step === LAST_STEP; // the summary already lists the prices
  updateBuilder();

  if (moveFocus) {
    find("#gift-builder").scrollIntoView();
    find(`#step-${step}-title`).focus({ preventScroll: true });
  }
}

function addGiftToBag() {
  const lines = getBagLines();
  const { step, ...choices } = gift; // the step number isn’t part of the gift
  lines.push({ key: "gift-" + Date.now(), gift: choices, quantity: 1 });
  saveBag(lines);
  showToast("Added to Bag!");

  // Clear the saved gift and show the finished message
  gift = cleanGift({});
  writeStorage(STORAGE_KEYS.gift, gift);
  find("#gift-builder").hidden = true;
  const done = find("#builder-done");
  done.hidden = false;
  done.focus();
}

function resetGift() {
  gift = cleanGift({});
  fillBuilderForm();
  findAll("#builder-form [aria-invalid]").forEach((input) => {
    input.removeAttribute("aria-invalid");
    find(`#${input.id}-error`).textContent = "";
  });
  find("#builder-done").hidden = true;
  find("#gift-builder").hidden = false;
  showStep(1);
}


/* ==========================================================================
   16. CONTACT, NEWSLETTER, FAQ, MOBILE MENU
   ========================================================================== */

/* Both forms are demonstrations: they validate and confirm, but send nothing */
function submitDemoForm(form, toastMessage, successMessage) {
  const success = find(".form-success", form);
  success.hidden = true;
  if (!validateForm(form)) return;
  form.reset();
  success.textContent = successMessage;
  success.hidden = false;
  showToast(toastMessage);
}

function toggleFaq(button) {
  const isOpen = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", !isOpen);
  button.closest(".faq__item").classList.toggle("is-open", !isOpen);
}

function toggleMenu() {
  const button = find(".menu-toggle");
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", open);
  button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  find("img", button).src = `assets/icons/${open ? "close" : "menu"}.svg`;
  find("#main-nav").classList.toggle("is-open", open);
}

function closeMenu() {
  if (find(".menu-toggle").getAttribute("aria-expanded") === "true") toggleMenu();
}

function toggleFilters(button) {
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", open);
  find("#filter-form").classList.toggle("is-open", open);
}


/* ==========================================================================
   17. CLICK ACTIONS
   One listener handles every button that has data-action="...".
   Example: <button data-action="add-to-bag" data-id="name-mug">
   This also works for buttons that JavaScript adds to the page later.
   ========================================================================== */

const ACTIONS = {
  // Header
  "toggle-menu": toggleMenu,
  "open-search": openSearch,
  "open-wishlist": () => openDialog("wishlist-dialog"),
  "open-bag": () => openDialog("bag-dialog"),
  "close-dialog": closeDialogs,

  // Products
  "add-to-bag": (button) => addProductToBag(button.dataset.id),
  "toggle-wishlist": (button) => toggleWishlist(button.dataset.id),
  "quick-view": (button) => openQuickView(button.dataset.id),
  "form-minus": (button) => changeFormQuantity(button, -1),
  "form-plus": (button) => changeFormQuantity(button, 1),
  "move-to-bag": (button) => {
    writeStorage(STORAGE_KEYS.wishlist, getWishlist().filter((id) => id !== button.dataset.id));
    updateWishlistDisplay();
    addProductToBag(button.dataset.id);
  },

  // Bag
  "bag-minus": (button) => changeBagQuantity(Number(button.dataset.index), -1),
  "bag-plus": (button) => changeBagQuantity(Number(button.dataset.index), 1),
  "bag-remove": (button) => removeFromBag(Number(button.dataset.index)),
  "apply-coupon": (button) => applyCoupon(button.dataset.code),
  "remove-coupon": () => {
    writeStorage(STORAGE_KEYS.coupon, "");
    updateBagDisplay();
    showToast("Coupon removed.");
  },
  "open-checkout": openCheckout,

  // Shop
  "toggle-filters": toggleFilters,
  "clear-filters": clearFilters,

  // Gift builder
  "item-plus": (button) => changeGiftItem(button.dataset.id, 1),
  "item-minus": (button) => changeGiftItem(button.dataset.id, -1),
  "previous-step": () => showStep(Math.max(1, gift.step - 1)),
  "go-to-step": (button) => goToStep(Number(button.dataset.step)),
  "save-gift": () => {
    writeStorage(STORAGE_KEYS.gift, gift);
    showToast("Your gift has been saved.");
  },
  "reset-gift": resetGift,

  // About page
  "toggle-faq": toggleFaq
};

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (button && ACTIONS[button.dataset.action]) ACTIONS[button.dataset.action](button);
});

/* Forms. The gift builder and the shop have their own listeners above. */
document.addEventListener("submit", (event) => {
  const form = event.target;

  if (form.matches("[data-product-form]")) {
    event.preventDefault();
    submitProductForm(form);
  } else if (form.id === "coupon-form") {
    event.preventDefault();
    const code = find("#coupon-input").value.trim().toUpperCase();
    if (COUPONS[code]) applyCoupon(code);
    else find("#coupon-error").textContent = code ? `We don’t recognise ${code}. Check the spelling and try again.` : "Please enter a coupon code.";
  } else if (form.id === "search-form") {
    event.preventDefault();
    const text = find("#search-input").value.trim();
    location.href = "shop.html" + (text ? "?search=" + encodeURIComponent(text) : "");
  } else if (form.id === "checkout-form") {
    event.preventDefault();
    placeDemoOrder(form);
  } else if (form.id === "contact-form") {
    event.preventDefault();
    submitDemoForm(form, "Your message has been submitted.", "Thank you for writing. This is a demo form, so your message was checked but not sent.");
  } else if (form.id === "newsletter-form") {
    event.preventDefault();
    submitDemoForm(form, "You’re subscribed!", "You’re on the list. This is a demo, so no emails will be sent.");
  }
});

document.addEventListener("input", (event) => {
  // Live results while typing in the search panel
  if (event.target.id === "search-input") showSearchResults(event.target.value);
  // Clear an error as soon as the person fixes it
  else if (event.target.getAttribute("aria-invalid")) validateField(event.target);
});

document.addEventListener("change", (event) => {
  if (!event.target.matches("[data-note-toggle]")) return;
  const noteField = find("[data-note-field]", event.target.closest("form"));
  noteField.hidden = !event.target.checked;
  if (event.target.checked) find("textarea", noteField).focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || find("dialog[open]")) return;
  if (find(".menu-toggle").getAttribute("aria-expanded") === "true") {
    closeMenu();
    find(".menu-toggle").focus();
  }
});

/* If a photo can’t load, show a neutral gift picture instead */
document.addEventListener("error", (event) => {
  const image = event.target;
  if (image.tagName === "IMG" && !image.dataset.fallback) {
    image.dataset.fallback = "used";
    image.src = IMAGE_PATH + "fallback.svg";
  }
}, true);

/* If the bag changes in another tab, update this one too */
window.addEventListener("storage", () => {
  updateBagDisplay();
  updateWishlistDisplay();
});

/* If the browser’s Back button restores an old copy of the page, refresh the numbers */
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  updateBagDisplay();
  updateWishlistDisplay();
});


/* ==========================================================================
   18. START
   Each <body> has data-page="home", "shop" and so on.
   ========================================================================== */

const PAGE_STARTERS = {
  home: renderHomeGrids,
  shop: startShopPage,
  collections: startCollectionsPage,
  create: startGiftBuilder
};

createDialogs();
updateBagDisplay();
updateWishlistDisplay();
PAGE_STARTERS[document.body.dataset.page]?.();
