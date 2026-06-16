# Google AirPods — Concept Landing Page

An ultra-premium, interactive product showcase landing page for the conceptual **Google AirPods**. This concept pairs Google's signature clean, organic curves with a space-grade metallic alloy chassis, powered by Gemini spatial intelligence.

Check out the live simulated features, forge your custom metallic finish, and experience acoustic engineering in the browser.

## ✨ Features

- 🎨 **Dynamic Alloy Customizer**: Choose between *Space Titanium*, *Obsidian Black*, *Ceramic Silver*, *Champagne Gold*, and *Pixel Coral*. The UI accents and background glows adapt instantly, and custom CSS color-shift filters dynamically adjust the metal chassis color of the earbuds rendering.
- 🔊 **Interactive Acoustic Lab (ANC Simulator)**: Uses the **Web Audio API** to synthesize real sound waves representing *Gemini ANC* (quiet hum), *Transparency Mode* (ambient noise pass-through), and *Normal Bypass*. It draws real-time wave oscillations on an HTML5 `<canvas>` based on the selected mode.
- 🔍 **Interactive Product Hotspots**: Hover and click hotspots placed over the earbuds to inspect engineered details like the debossed touch logo, acoustic mesh, and sensor placement.
- ✍️ **Real-Time Engraving Preview**: Type engraving text and watch it draw laser-etched onto a 2D canvas representation of the pebble-shaped titanium case.
- 🎟️ **Boarding-Pass Pre-Order Receipt**: Generates a random reservation ID and a custom-painted QR code, accompanied by a confetti physics particle simulation upon checkout.
- 📱 **Fully Responsive Layout**: Premium glassmorphic interface that scales from 8K monitors down to mobile screens.

## 🛠️ Built With

- **HTML5** & semantic structure
- **Vanilla CSS3** (no frameworks, pure glassmorphism, responsive grid, custom variables)
- **Vanilla ES6 JavaScript**
- **Web Audio API** (sound synthesis and analysis)
- **HTML5 Canvas** (engraving preview, QR code grid, confetti particle engine)

## 🚀 Getting Started

To launch the page locally, run a local web server in the directory.

### Using Python
```bash
# In the project directory
python3 -m http.server 8000
```
Then open [http://localhost:8000/](http://localhost:8000/) in your browser.

### Using Node.js (npx)
```bash
# In the project directory
npx serve .
```

---

*Note: This is a hardware design and web development concept created for showcase purposes.*
