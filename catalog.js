window.storeCatalog = {
  paints: {
    name: "Paints & finishes",
    description: "Explore paint brands and ask us about shades, finishes and availability.",
    icon: "fa-paint-roller",
    image: "assets/paints-category.webp",
    brands: [
      {
        id: "asian-paints",
        name: "Asian Paints",
        description: "Interior and exterior paint options.",
        products: [
          { name: "Interior wall paint", description: "Ask about interior finishes, pack sizes and available shades.", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=82" },
          { name: "Exterior wall paint", description: "Ask about weather-ready finishes for exterior walls.", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=82" }
        ]
      }
    ]
  },
  plumbing: {
    name: "Plumbing",
    description: "Browse plumbing brands and ask about pipes, fittings and sizes.",
    icon: "fa-faucet-drip",
    image: "assets/plumbing-category.jpg",
    brands: [
      {
        id: "astral",
        name: "Astral",
        logo: "assets/plumbing/astral-brand.avif",
        description: "Pipes and fittings for plumbing projects.",
        products: [
          { name: "CPVC pipes", description: "Ask about pipe diameter, length and availability.", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=82" },
          { name: "Pipe fittings", description: "Ask about compatible elbows, tees and connectors.", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=82" }
        ]
      },
      {
        id: "finolex",
        name: "Finolex",
        logo: "assets/plumbing/finolex-brand.jpeg",
        description: "Pipes and fittings for plumbing projects.",
        products: [
          { name: "PVC pipes", description: "Ask about pipe diameter, length and availability.", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=82" },
          { name: "Pipe fittings", description: "Ask about matching connectors and fittings.", image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=82" }
        ]
      }
    ]
  },
  electrical: {
    name: "Electrical",
    description: "Choose an electrical brand to see its product range and enquire.",
    icon: "fa-bolt",
    image: "assets/electrical/electrical-category-banner.jpg",
    brands: [
      {
        id: "havells",
        name: "Havells",
        logo: "assets/electrical/havells-brand.png",
        description: "Electrical products for home and work.",
        products: [
          { name: "MCB", description: "Ask about pole type, rating and availability.", image: "assets/electrical/havells-mcb.jpg" },
          { name: "Lights", description: "Ask about LED lights, fixtures and availability.", image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=900&q=82" }
        ]
      },
      {
        id: "wonder",
        name: "Wonder",
        logo: "assets/electrical/wonder-brand.jpeg",
        description: "Electrical products and accessories.",
        products: [
          { name: "Electrical switches", description: "Ask about available switch styles and options.", image: "assets/electrical/wonder-electrical-switches.jpeg" },
          { name: "Switch plates & accessories", description: "Ask about matching plates and accessories.", image: "assets/electrical/wonder-switch-plates.jpeg" }
        ]
      },
      {
        id: "gold-medal",
        name: "Gold Medal",
        logo: "assets/electrical/gold-medal-brand.png",
        description: "Switches and electrical accessories.",
        products: [
          { name: "Modular switches", description: "Ask about switch ranges and available designs.", image: "assets/electrical/gold-medal-modular-switches.jpeg" },
          { name: "Switch plates & accessories", description: "Ask about matching plates and accessories.", image: "assets/electrical/gold-medal-switch-plates.jpg" }
        ]
      },
      {
        id: "lauritz-knudsen",
        name: "Lauritz Knudsen",
        logo: "assets/electrical/lauritz-knudsen-logo.jpeg",
        description: "Electrical equipment and circuit protection.",
        products: [
          {
            name: "MCB",
            image: "assets/electrical/lauritz-knudsen-mcb.jpg",
            details: [
              "Miniature circuit breaker for electrical circuit protection.",
              "The catalogue lists B-curve and C-curve options with single, double, three and four poles.",
              "Tripper range breaking capacity: 6 kA."
            ]
          },
          {
            name: "Switches & Sockets",
            image: "assets/electrical/lauritz-knudsen-switches-sockets.jpeg",
            details: [
              "The catalogue includes modular, soft-feel, touch and Wi-Fi switch options.",
              "Socket choices include 6A, 16A, heavy-duty and 3-pin combination sockets.",
              "RJ11, RJ45 and TV sockets are listed in the accessory range."
            ],
            relatedItems: [
              { name: "Switches", description: "Modular, soft-feel, touch and Wi-Fi switch options." },
              { name: "Sockets", description: "6A, 16A, heavy-duty, 3-pin combination, RJ11, RJ45 and TV sockets." },
              { name: "Electrical Plates", description: "Cover plates and matching plate options." }
            ]
          }
        ]
      }
    ]
  },
  bathroom: {
    name: "Bathroom",
    description: "Find bathroom brands for taps, showers and finishing fittings.",
    icon: "fa-shower",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1100&q=85",
    brands: [
      {
        id: "jaquar",
        name: "Jaquar",
        logo: "assets/bathroom/jaquar-brand.jpeg",
        description: "Bathroom fittings and shower options.",
        products: [
          { name: "Basin mixer", description: "Ask about finish, style and current availability.", image: "assets/bathroom/jaquar-basin-mixer-product.jpg" },
          { name: "Shower set", description: "Ask about shower styles and compatible fittings.", image: "assets/bathroom/jaquar-shower-set-product.jpg" }
        ]
      },
      {
        id: "parryware",
        name: "Parryware",
        logo: "assets/bathroom/parryware-brand.jpg",
        description: "Bathroom fittings and sanitaryware.",
        products: [
          { name: "Basin & tap fittings", description: "Ask about matching fittings and current availability.", image: "assets/bathroom/parryware-basin-tap-fittings.jpeg" },
          { name: "Shower set", description: "Ask about shower styles and finishes.", image: "assets/bathroom/parryware-shower-set-product.jpg" }
        ]
      },
      {
        id: "johnson",
        name: "Johnson",
        logo: "assets/bathroom/johnson-brand.jpeg",
        description: "Bathroom surfaces and finishing options.",
        products: [
          { name: "Flush Tanks & Taps", description: "Ask about available flush tanks, fittings and tap options.", image: "assets/bathroom/johnson-flush-tanks-taps.jpeg" },
          { name: "Bathroom fittings", description: "Ask about options for your bathroom project.", image: "assets/bathroom/johnson-bathroom-fittings.png" }
        ]
      },
      {
        id: "paras",
        name: "Paras",
        description: "Bathroom fittings and accessories.",
        products: [
          { name: "Bathroom taps", description: "Ask about available designs and finishes.", image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=82" },
          { name: "Shower fittings", description: "Ask about shower choices and compatibility.", image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=82" }
        ]
      }
    ]
  }
};

window.electricalProductImage = function (productName) {
  const name = productName.toLowerCase();
  if (/(plate|frame)/.test(name)) {
    return "assets/electrical/plates.svg";
  }
  if (/(switch|socket|plug|regulator|dimmer|bell|starter|charger|light|data|spike guard|lamp holder|ceiling rose)/.test(name)) {
    return "assets/electrical/switches-sockets.svg";
  }
  return "assets/electrical/protection.svg";
};
