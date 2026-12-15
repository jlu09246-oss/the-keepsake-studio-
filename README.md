# The Keepsake Studio

*Made personal, kept forever.*

A five-page gifting website where customers can browse gifts, explore collections, personalise products and build their own gift box. B.Des Semester 5 final project, UI/UX Web Coding.

**Who it is for:** people who want to give something personal, for a birthday, an anniversary or no reason at all.

## Technologies

HTML5, CSS3 (Flexbox, Grid, variables, media queries) and vanilla JavaScript. There are no frameworks, build tools or servers.

## Folder structure

```
├── index.html          Home
├── shop.html           Shop All, and the detail view of each product
├── collections.html    Collections, and the gifts in each one
├── create-gift.html    Create Your Gift, in five steps
├── about.html          About, contact, FAQ, policies
├── css/style.css       All styles
├── js/script.js        All interactions and product data
├── assets/
│   ├── images/         products, categories, collections, builder, editorial
│   ├── icons/          SVG icons
│   ├── logo/           Logo files
│   └── fonts/          Cormorant Garamond and DM Sans
└── README.md
```

## Run it in VS Code

1. Open this folder in VS Code with **File > Open Folder**.
2. Install the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` and choose **Open with Live Server**.

## Publish it with GitHub Pages

1. Create a **public** repository on GitHub.
2. Upload everything inside this folder. `index.html` must be at the top level, not inside another folder.
3. Open **Settings > Pages**.
4. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
5. Wait a few minutes and open the link shown on that page.

## How the files connect

Every page has these two lines in its `<head>`:

```html
<link rel="stylesheet" href="css/style.css">
<script src="js/script.js" defer></script>
```

- **HTML** holds the content and structure.
- **CSS** finds elements by class, such as `.product-card`, and styles them.
- **JavaScript** finds elements by id or `data-` attribute and makes them respond.

`defer` makes the script wait until the page has been read. Each `<body>` has a `data-page` name, so the script knows which page it is on.

### One click, step by step

1. The button in the page is `<button data-action="add-to-bag" data-id="name-mug">`.
2. One click listener in `script.js` reads `data-action` and looks it up in the `ACTIONS` list.
3. `ACTIONS` runs `addProductToBag("name-mug")`.
4. That function saves the bag in `localStorage` and redraws the bag and its number.
5. `showToast("Added to Bag!")` confirms it.

### Other ideas worth knowing

| Idea | Where |
|---|---|
| Colour palette as CSS variables | `style.css`, section 2 |
| Mobile-first media queries at 600, 768, 1024 and 1280px | `style.css`, section 13 |
| Product data in one array | `script.js`, section 1 |
| Saving the bag, wishlist and gift | `script.js`, section 3 |
| Discount, shipping and total | `getBagTotals()` |
| Search, filters and sorting | `renderShop()` |
| Gift box price | `getGiftPriceLines()` and `getGiftTotal()` |
| Form checks | `validateField()` and `validateForm()` |

## Demo coupon codes

| Code | Offer |
|---|---|
| `FIRST10` | 10% off the order |
| `BIRTHDAY15` | 15% off birthday gifts |
| `BESTIE200` | ₹200 off when the bag has two gifts for friends |
| `FREENOTE` | Free handwritten notes (₹49 each) |
| `FESTIVE20` | 20% off when the bag is ₹2,499 or more |

## Change the content

- **Product, price or description:** edit `PRODUCTS` at the top of `js/script.js`.
- **Photo:** replace the file in `assets/images/` and keep the same name. Product photos are 640 × 800 pixels.
- **Colours:** edit the variables at the top of `css/style.css`.
- **Social links and email:** edit the footer in all five HTML pages, and the contact section in `about.html`.

## Limitations

- Checkout is a demonstration. It takes no payment and does not save the address.
- The contact and newsletter forms check the input and confirm, but send nothing. A service such as Formspree could be connected later.
- The email address is a placeholder, and the social icons open each platform's homepage.
- The reviews are sample text, not real customers.
- The bag and wishlist are saved in one browser on one device.
- Photos are stock images, so they show the kind of product rather than finished personalised pieces.

## Credits

- Logo: The Keepsake Studio.
- Photos: [StockSnap](https://stocksnap.io) (CC0, found through [Openverse](https://openverse.org)) and [Unsplash](https://unsplash.com/license). Cropped and colour-graded to suit the palette.
- Fonts: Cormorant Garamond and DM Sans, SIL Open Font License.
