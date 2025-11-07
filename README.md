# 3D Portfolio Website

An interactive Three.js portfolio featuring a realistic 3D laptop model with a working screen display.

## Features

- **Realistic 3D Laptop Model**
  - Aluminum chassis with metallic materials
  - Detailed keyboard with individual keys
  - Trackpad with border
  - Webcam at top of screen
  - Proper hinge mechanism connecting screen to base
  - **90-degree upright screen position** for better visibility

- **Interactive Screen Display**
  - Shows a custom-rendered portfolio page (Gamefolio)
  - Browser-style interface with URL bar
  - High-resolution rendering (1920x1200)

- **Visual Effects**
  - Multiple light sources (ambient, directional, point lights)
  - Real-time shadows
  - Particle system background
  - Floating animation for laptop
  - Gradient backgrounds and fog effects

- **Interactive Controls**
  - Mouse drag to rotate camera view
  - Scroll to zoom in/out
  - OrbitControls for smooth navigation

## Running Locally

The website is currently running at: **http://localhost:62698**

To start it again in the future:
```powershell
cd C:\Users\david\Desktop\threedproject
serve .
```

Or use Python:
```powershell
python -m http.server 8000
```

## Customization

### Change Website Content
Edit the `updateScreenTexture()` function in `main.js` to customize what appears on the laptop screen.

### Adjust Laptop Appearance
- **Colors**: Modify material colors in the laptop creation section
- **Size**: Change geometry dimensions (e.g., `BoxGeometry` parameters)
- **Screen Angle**: Adjust `screenAssembly.rotation.x` value

### Lighting
Modify the light positions and intensities in the lighting section for different moods.

## Technologies Used

- **Three.js** - 3D graphics library
- **OrbitControls** - Camera controls
- **Canvas API** - Screen texture rendering
- **HTML/CSS** - Structure and styling

## Browser Compatibility

Works best in modern browsers:
- Chrome
- Firefox
- Edge
- Safari

Requires JavaScript modules support.
