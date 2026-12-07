/* Paghilom Café "What's New" — edit this file to announce new drinks, events and promos.
   The section and its nav link hide themselves when nothing is active.

   Item shape:
   {
     type:     "drink" | "event" | "promo"       // sets the tag and its color
     title:    "Name of the thing",
     blurb:    "One or two short sentences.",    // optional
     price:    170,                              // optional, shown as ₱170
     date:     "2026-12-20",                     // optional, YYYY-MM-DD (events: the day it happens)
     time:     "3:00 PM – 9:00 PM",              // optional, shown next to the date
     until:    "2026-12-31",                     // optional, last day to show. Events with a date
                                                 //   and no "until" disappear the day after.
     image:    "images/news/my-photo.jpg",       // optional photo; add alt text below
     alt:      "Describe the photo",
     link:     { href: "#menu", label: "See the menu" },   // optional button
     featured: true                              // optional, shows first as a large card
   }

   Example event (copy, uncomment and edit):
   {
     type: "event",
     title: "Acoustic Night at the Lake",
     blurb: "Live music, warm drinks and a sunset view.",
     date: "2026-12-20",
     time: "5:00 PM – 9:00 PM",
     link: { href: "https://www.instagram.com/paghilom_cafe", label: "Details on Instagram" }
   },
*/
window.NEWS = [
  {
    type: "drink",
    title: "Sea Salt Matcha",
    blurb: "Slow down with a cup of Sea Salt Matcha. Earthy notes, velvety cream and a delicate sea salt finish — now pouring at our Sta. Cruz Main and Caliraya branches.",
    image: "images/news/sea-salt-matcha.jpg",
    alt: "Paghilom Café poster for the new Sea Salt Matcha: an iced matcha latte in a branded cup, with the word NEW",
    link: { href: "#branches", label: "Find a branch" },
    featured: true
  },
  {
    type: "drink",
    title: "New flavors are here",
    blurb: "Mont Blanc Coffee, Vietnamese Egg Coffee, Sea Salt Latte, Biscoff Matcha, Matcha Oreo and Iced Grapefruit Black Tea have joined the menu.",
    link: { href: "#menu", label: "See the menu" }
  },
  { type: "drink", title: "Mont Blanc Coffee", price: 170 },
  { type: "drink", title: "Vietnamese Egg Coffee", price: 170 },
  { type: "drink", title: "Sea Salt Latte", price: 160 }
];
