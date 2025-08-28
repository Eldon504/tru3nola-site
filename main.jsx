
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";
import "./styles.css";

const BRAND = {
  name: "TRU3NOLA Seasoning",
  tagline: "Real New Orleans flavor. Low sodium. All purpose.",
  hero: "/images/tru3nolaHero.png",
  etsy: "https://www.etsy.com/listing/1819711289/tru3nola-seasoning-is-a-seasoning-blend",
  location: "Louisiana, USA",
  netWeight: "6 oz (170 g)"
};

const PRODUCTS = [
  {
    title: "TRU3NOLA Seasoning Blend",
    img: "/images/productTru3nola.png",
    price: "$3.00",
    url: "https://www.etsy.com/listing/1819711289/tru3nola-seasoning-is-a-seasoning-blend",
    blurb: "All purpose, low sodium New Orleans flavor.",
    bullets: ["0 calories per serving", "About 110 mg sodium per 1/4 tsp", "Certified Louisiana"]
  },
  {
    title: "TRU3NOLA Wildlife Seasoning Blend",
    img: "/images/productWildlife.png",
    price: "$3.00",
    url: "https://www.etsy.com/listing/4322565187/tru3nola-wildlife-seasoning-blend",
    blurb: "Made for deer, rabbit, duck and more.",
    bullets: ["Bold clean flavor", "Perfect for wild game", "Grill & camp friendly"]
  },
  {
    title: "Najarro Lemon Pepper Seasoning",
    img: "/images/productLemonPepper.jpg",
    price: "$3.50",
    url: "https://www.etsy.com/listing/4299514291/najarro-lemon-pepper-seasoning",
    blurb: "Bright citrus with a pepper kick. Great on chicken, seafood, and veggies.",
    bullets: ["Zesty lemon + pepper", "Great for wings & fish", "Finishes clean not salty"]
  }
];

const DISH_PHOTOS = {
  blackenedTacos: "https://upload.wikimedia.org/wikipedia/commons/0/02/Wahoo%27s_Fish_Tacos_%285155597049%29.jpg",
  lemonPepperWings: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Lemon_Pepper_Chicken_Wings.jpg",
  cajunShrimpSkillet: "https://upload.wikimedia.org/wikipedia/commons/9/98/Jackson%27s_Bar_and_Oven_-_February_2024_-_Sarah_Stierch_06.jpg",
};

const GALLERY = [
  DISH_PHOTOS.blackenedTacos,
  DISH_PHOTOS.lemonPepperWings,
  DISH_PHOTOS.cajunShrimpSkillet,
  "/images/steaksPan.png",
  "/images/redBeansBowl.png",
  "/images/labelNutrition.png"
];

const TIKTOKS = [
  { title: "TikTok 1", url: "https://www.tiktok.com/t/ZP8Bxu2j3/" },
  { title: "TikTok 2", url: "https://www.tiktok.com/t/ZP8BxC1R5/" },
  { title: "TikTok 3", url: "https://www.tiktok.com/t/ZP8BxbpCw/" },
  { title: "TikTok 4", url: "https://www.tiktok.com/t/ZP8BxUhPa/" },
];


function Container({children}) { return <div className="container">{children}</div>; }

function Nav() {
  return (
    <nav>
      <div className="container">
        <div className="bar">
          <Link to="/" className="logo" style={{ fontWeight: 900, fontSize: 18, color: "#111" }}>{BRAND.name}</Link>
          <div className="links" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>About</NavLink>
            <NavLink to="/products" className={({ isActive }) => (isActive ? "active" : "")}>Products</NavLink>
            <NavLink to="/recipes" className={({ isActive }) => (isActive ? "active" : "")}>Recipes</NavLink>
            <NavLink to="/gallery" className={({ isActive }) => (isActive ? "active" : "")}>Gallery</NavLink>
            <NavLink to="/videos" className={({ isActive }) => (isActive ? "active" : "")}>Videos</NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>Contact</NavLink>
            <NavLink to="/faq" className={({ isActive }) => (isActive ? "active" : "")}>FAQ</NavLink>
          </div>
          <a href={BRAND.etsy} target="_blank" rel="noreferrer" className="btn">Buy on Etsy</a>
        </div>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <section className="hero">
      <div className="container">
        <div className="grid" style={{ gridTemplateColumns: "1.2fr 1fr", alignItems: "center" }}>
          <div>
            <h1>Real New Orleans Flavor</h1>
            <p>{BRAND.tagline}</p>
            <div className="badges">
              <span>Certified Louisiana</span>
              <span>All purpose cooking</span>
              <span>Low sodium</span>
              <span>0 calories</span>
            </div>
            <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
              <a className="btn" href={BRAND.etsy} target="_blank" rel="noreferrer">Buy on Etsy</a>
              <Link className="btn outline" to="/products">See products</Link>
            </div>
            <p style={{ marginTop: 6 }}><small className="mono">{BRAND.location} • Net weight {BRAND.netWeight}</small></p>
          </div>
          <div className="card"><img src={BRAND.hero} alt="TRU3NOLA hero" /></div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <div className="container">
      <section className="grid" style={{ gridTemplateColumns: "2fr 1fr", margin: "32px 0" }}>
        <div className="card"><img src="/images/labelNutrition.png" alt="Label & nutrition" /></div>
        <div className="card">
          <div className="pad">
            <h2>About the blend</h2>
            <p>TRU3NOLA SEASONING captures the vibrant flavors of New Orleans. It enhances a variety of dishes and reflects the bold culinary traditions of the region.</p>
            <h3>What is inside</h3>
            <ul className="list">
              <li>Paprika adds color and a mild flavor.</li>
              <li>Garlic powder offers a savory kick.</li>
              <li>Onion powder enhances sweetness and depth.</li>
              <li>Black pepper provides a subtle heat.</li>
              <li>Cayenne adds more heat and spice.</li>
              <li>Oregano contributes a warm aromatic flavor.</li>
              <li>Thyme adds an earthy note.</li>
              <li>Salt enhances overall flavor.</li>
            </ul>
            <h3>Great uses</h3>
            <ul className="list">
              <li>Grilled meats and fish</li>
              <li>Jambalaya & gumbo</li>
              <li>Roasted vegetables</li>
              <li>Soups, stews, marinades and dressings</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

function Products() {
  return (
    <div className="container">
      <h2>Products</h2>
      <div className="grid products" style={{ marginTop: 16 }}>
        {PRODUCTS.map((p) => (
          <div key={p.title} className="card">
            <img src={p.img} alt={p.title} style={{ height: 200, objectFit: "cover" }} />
            <div className="pad">
              <div style={{ fontWeight: 700 }}>{p.title}</div>
              <div style={{ color: "#555", fontSize: 14, marginTop: 4 }}>{p.blurb}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                {p.bullets.map((b) => (
                  <span key={b} className="badges"><span>{b}</span></span>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                <strong>{p.price}</strong>
                <a className="btn" href={p.url} target="_blank" rel="noreferrer">Buy on Etsy</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Recipes() {
  const list = [
    { name: "Blackened Chicken Tacos", img: DISH_PHOTOS.blackenedTacos, note: "Dust chicken with TRU3NOLA, sear cast-iron, slice and tuck into tortillas with slaw." },
    { name: "Lemon Pepper Wings", img: DISH_PHOTOS.lemonPepperWings, note: "Toss wings with Najarro Lemon Pepper + a touch of oil. Roast till crisp." },
    { name: "Cajun Shrimp Skillet", img: DISH_PHOTOS.cajunShrimpSkillet, note: "Sauté shrimp in butter, garlic and TRU3NOLA. Finish with lemon." },
    { name: "Red Beans & Rice", img: "/images/redBeansBowl.png", note: "Simmer beans with trinity, sausage and TRU3NOLA; serve over rice." },
    { name: "Cast‑Iron Ribeyes", img: "/images/steaksPan.png", note: "Season steaks generously, rest, sear hard; baste with butter." },
    { name: "Wild Game Backstrap", img: "/images/productWildlife.png", note: "Sear whole backstrap in hot cast iron, butter‑baste with garlic & herbs; rest, then slice. ", link: "/recipes/backstrap" },
  ];
  return (
    <div className="container">
      <h2>Recipes</h2>
      <div className="grid products" style={{ marginTop: 16 }}>
        {list.map((r) => (
          <div key={r.name} className="card">
            <img src={r.img} alt={r.name} style={{ height: 200, objectFit: "cover" }} />
            <div className="pad">
              <div style={{ fontWeight: 700 }}>{r.name}</div>
              <p style={{ color: "#555" }}>{r.note}</p>
              {r.link ? <div style={{ marginTop: 8 }}><Link className="btn" to={r.link}>Full recipe</Link></div> : null}
            </div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 8 }}><small className="mono">Food photos are sourced from Wikimedia Commons.</small></p>
    </div>
  );
}

function Gallery() {
  return (
    <div className="container">
      <h2>Gallery</h2>
      <div className="grid gallery" style={{ marginTop: 16 }}>
        {GALLERY.map((src, i) => (
          <div key={i} className="card"><img src={src} alt={"gallery " + (i + 1)} style={{ height: 220, objectFit: "cover" }} /></div>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="container">
      <h2>Wholesale & questions</h2>
      <p>Interested in bulk orders or retail? Reach out below.</p>
      <div className="card">
        <div className="pad">
          <form onSubmit={(e) => { e.preventDefault(); alert("Thanks! We'll be in touch."); }}>
            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <input placeholder="Your name" style={{ padding: 10, border: "1px solid #ddd", borderRadius: 10 }} />
              <input placeholder="Email" type="email" style={{ padding: 10, border: "1px solid #ddd", borderRadius: 10 }} />
            </div>
            <textarea placeholder="Tell us what you need" rows="5" style={{ marginTop: 10, width: "100%", padding: 10, border: "1px solid #ddd", borderRadius: 10 }}></textarea>
            <button className="btn" type="submit" style={{ marginTop: 10 }}>Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  const qa = [
    { q: "Is it low sodium?", a: "Yes, about 110 mg sodium per 1/4 tsp based on the label." },
    { q: "What foods does it work on?", a: "Chicken, seafood, veggies, steak, rice, eggs, pasta and more." },
    { q: "Is there MSG?", a: "No added MSG." },
  ];
  return (
    <div className="container">
      <h2>FAQ</h2>
      <div className="grid products" style={{ marginTop: 16 }}>
        {qa.map((x) => (
          <div key={x.q} className="card"><div className="pad"><strong>{x.q}</strong><p style={{ color: "#555" }}>{x.a}</p></div></div>
        ))}
      </div>
    </div>
  );
}


function BackstrapRecipe() {
  return (
    <div className="container">
      <h2 style={{ marginTop: 16 }}>Wild Game Backstrap (Cast‑Iron, Butter‑Basted)</h2>
      <p style={{ color: "#555" }}>Recipe designed for deer/elk backstrap. Keep the loin whole for an even sear and slice after resting.</p>
      <div className="card" style={{ marginTop: 12 }}>
        <img src="/images/backstrapDish.png" alt="Seared venison backstrap with green beans" style={{ height: 360, width: "100%", objectFit: "cover" }} />
      </div>
      <div className="grid" style={{ gridTemplateColumns: "1.2fr 1fr", marginTop: 16 }}>
        <div className="card">
          <div className="pad">
            <h3>Ingredients</h3>
            <ul className="list">
              <li>1 to 1½ lb venison backstrap (silver skin removed)</li>
              <li>1–2 tsp TRU3NOLA Wildlife Seasoning (or 1 tsp kosher salt + ½ tsp black pepper)</li>
              <li>1–2 tbsp high‑heat oil (avocado, canola, or grapeseed)</li>
              <li>2 tbsp butter</li>
              <li>2 cloves garlic, lightly smashed</li>
              <li>2 sprigs thyme or rosemary</li>
              <li>Optional: squeeze of lemon to finish</li>
            </ul>
            <h3 style={{ marginTop: 12 }}>Method</h3>
            <ol className="list">
              <li>Pat the backstrap very dry. Season all sides with Wildlife seasoning.</li>
              <li>Preheat a cast‑iron skillet over medium‑high until just smoking. Add oil.</li>
              <li>Lay in the backstrap and sear 2–3 min per side until a deep crust forms.</li>
              <li>Add butter, garlic, and herbs. Tilt the pan and baste 30–60 seconds.</li>
              <li>Check internal temp: pull at <strong>125–130°F</strong> for medium‑rare.</li>
              <li>Rest 5–10 min, then slice across the grain. Finish with lemon if you like.</li>
            </ol>
            <p className="mono" style={{ marginTop: 8 }}>Tips: keep the loin whole for even cooking; avoid overcooking past medium.</p>
            <p className="mono" style={{ marginTop: 4 }}>Inspired by proven backstrap techniques from MeatEater and Hank Shaw.</p>
          </div>
        </div>
        <div className="card">
          <img src="/images/productWildlife.png" alt="TRU3NOLA Wildlife Seasoning" style={{ height: 360, objectFit: "cover" }} />
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <Link className="btn outline" to="/recipes">← Back to recipes</Link>
      </div>
    </div>
  );
}



function Videos() {
  return (
    <div className="container">
      <h2>Videos</h2>
      <p style={{ color:"#555" }}>Short clips featuring TRU3NOLA in action. Tap to open in TikTok.</p>
      <div className="grid products" style={{ marginTop: 16 }}>
        {TIKTOKS.map(v => (
          <div key={v.url} className="card">
            <div className="pad">
              <div style={{ fontWeight: 700, marginBottom: 8 }}>{v.title}</div>
              <p style={{ color:"#555" }}>Watch on TikTok</p>
              <a className="btn" href={v.url} target="_blank" rel="noreferrer">Open Video</a>
            </div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 8 }}><small className="mono">Note: TikTok links open externally.</small></p>
    </div>
  );
}


function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>© {new Date().getFullYear()} TRU3NOLA Seasoning</div>
          <div><Link to="/privacy">Privacy</Link> • <Link to="/terms">Terms</Link></div>
        </div>
      </div>
    </footer>
  );
}

function Legal({ type }) {
  return (
    <div className="container">
      <h2 style={{ marginTop: 24, marginBottom: 8, textTransform: "capitalize" }}>{type}</h2>
      <p>This is a simple placeholder. Provide your final policy text before launch.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/backstrap" element={<BackstrapRecipe />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<Legal type="privacy" />} />
        <Route path="/terms" element={<Legal type="terms" />} />
        <Route path="*" element={<div className='container'><div style={{ padding: "80px 0", textAlign: "center" }}><h2>Page not found</h2><p>Use the menu at the top to navigate.</p><Link className="btn" to="/">Back home</Link></div></div>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
