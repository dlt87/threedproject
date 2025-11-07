import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS3DRenderer, CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);
scene.fog = new THREE.Fog(0x1a1a2e, 10, 50);

// Camera setup
const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.2,
    1000
);
camera.position.set(0, -1.5, -0.7);
// camera.lookAt(0, 0, -10);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('canvas-container').appendChild(renderer.domElement);

// CSS3D Renderer setup for live iframe rendering
const cssRenderer = new CSS3DRenderer();
cssRenderer.setSize(window.innerWidth, window.innerHeight);
cssRenderer.domElement.style.position = 'absolute';
cssRenderer.domElement.style.top = '0';
cssRenderer.domElement.style.left = '0';
cssRenderer.domElement.style.pointerEvents = 'none';
document.getElementById('canvas-container').appendChild(cssRenderer.domElement);

// Controls to move around (commented out to make stuck in place)
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = -100;
controls.maxDistance = 100;
controls.maxPolarAngle = Math.PI / 2;

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(5, 10, 7);
directionalLight.castShadow = true;
directionalLight.shadow.camera.left = -10;
directionalLight.shadow.camera.right = 10;
directionalLight.shadow.camera.top = 10;
directionalLight.shadow.camera.bottom = -10;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
directionalLight.shadow.bias = -0.001;
scene.add(directionalLight);

// Key light (from front)
const keyLight = new THREE.DirectionalLight(0xffffff, 0.6);
keyLight.position.set(0, 5, 10);
scene.add(keyLight);

// Rim light (from behind for edge lighting)
const rimLight = new THREE.DirectionalLight(0x667eea, 0.4);
rimLight.position.set(-5, 3, -5);
scene.add(rimLight);

const pointLight1 = new THREE.PointLight(0x667eea, 0.8, 12);
pointLight1.position.set(-4, 3, 3);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0x764ba2, 0.8, 12);
pointLight2.position.set(4, 3, -3);
scene.add(pointLight2);

// Create floor/desk surface
const floorGeometry = new THREE.PlaneGeometry(25, 25);
const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x2a2a3e,
    roughness: 0.7,
    metalness: 0.3
});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.5;
floor.receiveShadow = true;
scene.add(floor);

// Add subtle grid pattern to floor
const gridHelper = new THREE.GridHelper(25, 50, 0x444466, 0x2a2a3e);
gridHelper.position.y = -0.49;
gridHelper.material.opacity = 0.2;
gridHelper.material.transparent = true;
scene.add(gridHelper);

// Create laptop group
const laptopGroup = new THREE.Group();
scene.add(laptopGroup);

// Materials
const aluminumMaterial = new THREE.MeshStandardMaterial({
    color: 0x8a8a8a,
    roughness: 0.3,
    metalness: 0.9,
    envMapIntensity: 1
});

const darkAluminumMaterial = new THREE.MeshStandardMaterial({
    color: 0x3a3a3a,
    roughness: 0.4,
    metalness: 0.8
});

// Laptop base (bottom chassis)
const baseGeometry = new THREE.BoxGeometry(3.2, 0.08, 2.2);
const base = new THREE.Mesh(baseGeometry, aluminumMaterial);
base.castShadow = true;
base.receiveShadow = true;
laptopGroup.add(base);

// Keyboard area (slightly inset)
const keyboardAreaGeometry = new THREE.BoxGeometry(2.8, 0.02, 1.8);
const keyboardAreaMaterial = new THREE.MeshStandardMaterial({
    color: 0x2a2a2a,
    roughness: 0.6,
    metalness: 0.4
});
const keyboardArea = new THREE.Mesh(keyboardAreaGeometry, keyboardAreaMaterial);
keyboardArea.position.y = 0.05;
keyboardArea.position.z = -0.15;
laptopGroup.add(keyboardArea);

// Keyboard keys (more realistic)
const keyGeometry = new THREE.BoxGeometry(0.12, 0.04, 0.12);
const keyMaterial = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    roughness: 0.8,
    metalness: 0.2
});

// Create rounded keys
for (let row = 0; row < 6; row++) {
    const keysInRow = row === 0 ? 14 : row === 5 ? 1 : 12;
    const startX = row === 5 ? -0.3 : -1.1;
    const keyWidth = row === 5 ? 0.6 : 0.12;
    
    for (let col = 0; col < keysInRow; col++) {
        const key = new THREE.Mesh(
            row === 5 ? new THREE.BoxGeometry(keyWidth, 0.04, 0.12) : keyGeometry,
            keyMaterial
        );
        key.position.x = startX + col * 0.19;
        key.position.y = 0.07;
        key.position.z = -0.75 + row * 0.15;
        key.castShadow = true;
        laptopGroup.add(key);
    }
}

// Trackpad with better styling
const trackpadGeometry = new THREE.BoxGeometry(1.0, 0.01, 0.6);
const trackpadMaterial = new THREE.MeshStandardMaterial({
    color: 0x4a4a4a,
    roughness: 0.2,
    metalness: 0.7
});
const trackpad = new THREE.Mesh(trackpadGeometry, trackpadMaterial);
trackpad.position.y = 0.05;
trackpad.position.z = 0.65;
trackpad.castShadow = true;
laptopGroup.add(trackpad);

// Trackpad border
const trackpadBorderGeometry = new THREE.BoxGeometry(1.04, 0.015, 0.64);
const trackpadBorder = new THREE.Mesh(trackpadBorderGeometry, darkAluminumMaterial);
trackpadBorder.position.y = 0.048;
trackpadBorder.position.z = 0.65;
laptopGroup.add(trackpadBorder);

// Screen assembly group (so it rotates together)
const screenAssembly = new THREE.Group();
laptopGroup.add(screenAssembly);

// Screen back cover (aluminum)
const screenBackGeometry = new THREE.BoxGeometry(3.2, 2.1, 0.08);
const screenBack = new THREE.Mesh(screenBackGeometry, aluminumMaterial);
screenBack.position.y = 1.05;
screenBack.position.z = -0.04;
screenBack.castShadow = true;
screenBack.receiveShadow = true;
screenAssembly.add(screenBack);

// Screen bezel (black border around screen) — thinner borders
const bezelGeometry = new THREE.BoxGeometry(3.05, 1.95, 0.05);
const bezelMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a0a0a,
    roughness: 0.6,
    metalness: 0.3
});
const bezel = new THREE.Mesh(bezelGeometry, bezelMaterial);
bezel.position.y = 1.05;
bezel.position.z = 0.01;
screenAssembly.add(bezel);

// Webcam (at top of screen)
const webcamGeometry = new THREE.SphereGeometry(0.04, 16, 16);
const webcamMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a0a0a,
    roughness: 0.3,
    metalness: 0.7
});
const webcam = new THREE.Mesh(webcamGeometry, webcamMaterial);
webcam.position.y = 2.0;
webcam.position.z = 0.03;
screenAssembly.add(webcam);

// Webcam lens (glossy)
const lensGeometry = new THREE.SphereGeometry(0.025, 16, 16);
const lensMaterial = new THREE.MeshStandardMaterial({
    color: 0x1a1a3a,
    roughness: 0.05,
    metalness: 0.95,
    emissive: 0x0a0a2a,
    emissiveIntensity: 0.3
});
const lens = new THREE.Mesh(lensGeometry, lensMaterial);
lens.position.y = 2.0;
lens.position.z = 0.05;
screenAssembly.add(lens);

// Logo on screen back (optional - like Apple logo position)
const logoGeometry = new THREE.CircleGeometry(0.15, 32);
const logoMaterial = new THREE.MeshStandardMaterial({
    color: 0xa0a0a0,
    roughness: 0.2,
    metalness: 0.9,
    emissive: 0x404040,
    emissiveIntensity: 0.2
});
const logo = new THREE.Mesh(logoGeometry, logoMaterial);
logo.position.y = 1.05;
logo.position.z = -0.08;
screenAssembly.add(logo);

// Rotate the entire screen assembly (upright screen)
screenAssembly.position.z = -1.1;
screenAssembly.rotation.x = 0; // upright

// Hinge mechanism (connecting base to screen)
const hingeGeometry = new THREE.CylinderGeometry(0.04, 0.04, 3.3, 16);
const hingeMaterial = new THREE.MeshStandardMaterial({
    color: 0x2a2a2a,
    roughness: 0.3,
    metalness: 0.95
});
const hinge = new THREE.Mesh(hingeGeometry, hingeMaterial);
hinge.rotation.z = Math.PI / 2;
hinge.position.y = 0.04;
hinge.position.z = -1.1;
hinge.castShadow = true;
laptopGroup.add(hinge);

// Hinge caps (left and right)
const hingeCapGeometry = new THREE.CylinderGeometry(0.06, 0.06, 0.1, 16);
const leftCap = new THREE.Mesh(hingeCapGeometry, darkAluminumMaterial);
leftCap.rotation.z = Math.PI / 2;
leftCap.position.set(-1.6, 0.04, -1.1);
leftCap.castShadow = true;
laptopGroup.add(leftCap);

const rightCap = new THREE.Mesh(hingeCapGeometry, darkAluminumMaterial);
rightCap.rotation.z = Math.PI / 2;
rightCap.position.set(1.6, 0.04, -1.1);
rightCap.castShadow = true;
laptopGroup.add(rightCap);

// Create screen texture from HTML content
const portfolioContent = document.getElementById('portfolio-content');
const portfolioIframe = document.getElementById('portfolio-iframe');

// Create a larger canvas for better quality
const canvas = document.createElement('canvas');
canvas.width = 1920;
canvas.height = 1200;
const ctx = canvas.getContext('2d');

// Function to render iframe to canvas using html2canvas technique
async function updateScreenTexture() {
    // Draw a nice looking screen with website info
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#0f0c29');
    gradient.addColorStop(0.5, '#302b63');
    gradient.addColorStop(1, '#24243e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw browser-like interface
    // Browser bar
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(0, 0, canvas.width, 80);
    
    // Browser dots
    ctx.fillStyle = '#ff5f56';
    ctx.beginPath();
    ctx.arc(40, 40, 15, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#ffbd2e';
    ctx.beginPath();
    ctx.arc(100, 40, 15, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#27c93f';
    ctx.beginPath();
    ctx.arc(160, 40, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // URL bar
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(220, 20, canvas.width - 280, 40);
    ctx.fillStyle = '#333333';
    ctx.font = '28px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('🔒 gamefolio-self.vercel.app', 250, 50);
    
    // Main content area
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 80, canvas.width, canvas.height - 80);
    
    // Portfolio title
    ctx.fillStyle = '#1a1a2e';
    ctx.font = 'bold 120px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('GAMEFOLIO', canvas.width / 2, 300);
    
    ctx.fillStyle = '#667eea';
    ctx.font = '60px Arial';
    ctx.fillText('Gaming Portfolio Website', canvas.width / 2, 400);
    
    // Draw some decorative elements
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 8;
    ctx.strokeRect(200, 500, 600, 400);
    ctx.strokeRect(900, 500, 600, 400);
    ctx.strokeRect(200, 980, 1300, 150);
    
    ctx.fillStyle = '#764ba2';
    ctx.font = '40px Arial';
    ctx.fillText('Interactive Gaming Showcase', canvas.width / 2, 1080);
    
    screenTexture.needsUpdate = true;
}

const screenTexture = new THREE.CanvasTexture(canvas);
screenTexture.minFilter = THREE.LinearFilter;
screenTexture.magFilter = THREE.LinearFilter;

// Render initial screen immediately
updateScreenTexture();

// Laptop screen (display) — larger to reduce bezel size
const screenGeometry = new THREE.PlaneGeometry(3.0, 1.9);
const screenMaterial = new THREE.MeshStandardMaterial({
    map: screenTexture,
    emissive: 0x111111,
    emissiveIntensity: 0.5,
    roughness: 0.1,
    metalness: 0.1
});
const screen = new THREE.Mesh(screenGeometry, screenMaterial);
screen.position.y = 1.05;  // center within bezel
screen.position.z = 0.021;  // just in front of bezel
screenAssembly.add(screen);

// Center OrbitControls on the screen instead of the keyboard/base
const screenFocus = new THREE.Vector3();
screen.getWorldPosition(screenFocus);
controls.target.copy(screenFocus);
controls.update();

// === Live website on screen using CSS3D ===
// Create an iframe and wrap it in a CSS3DObject, then place it where the screen plane is
const iframeWrapper = document.createElement('div');
// Increase DOM pixel size for sharper rendering after 3D scaling
iframeWrapper.style.width = '1920px';
iframeWrapper.style.height = '1200px';
iframeWrapper.style.borderRadius = '12px';
iframeWrapper.style.overflow = 'hidden';
iframeWrapper.style.boxShadow = '0 0 0 2px rgba(0,0,0,0.8)';
iframeWrapper.style.pointerEvents = 'auto';

const liveIframe = document.createElement('iframe');
liveIframe.src = 'https://gamefolio-self.vercel.app/';
liveIframe.style.width = '100%';
liveIframe.style.height = '100%';
liveIframe.style.border = '0';
liveIframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
liveIframe.referrerPolicy = 'no-referrer';
liveIframe.style.transform = 'scale(1.0)'; // 1.3 = 130% zoom
liveIframe.style.transformOrigin = 'top left';
iframeWrapper.appendChild(liveIframe);

const screenCSSObject = new CSS3DObject(iframeWrapper);
// Scale the DOM pixels to world units to fit inside the bezel (slight inset vs. 3.0x1.9 plane)
const targetWidthUnits = 2.98;  // slight inset inside 3.0
const targetHeightUnits = 1.88; // slight inset inside 1.9
const zoom = 1.0; // 1 = normal, >1 = zoom in
screenCSSObject.scale.set(targetWidthUnits / 1920, targetHeightUnits / 1200, 1);
screenCSSObject.scale.multiplyScalar(zoom);

// Position to align with the screen plane coordinates
screenCSSObject.position.copy(screen.position);
screenAssembly.add(screenCSSObject);

// Disable orbit controls when hovering the iframe so interactions go to the page
iframeWrapper.addEventListener('mouseenter', () => {
    controls.enabled = false;
});
iframeWrapper.addEventListener('mouseleave', () => {
    controls.enabled = true;
});

// Position laptop group
laptopGroup.position.y = 0;

// Hide loading screen after a brief delay
setTimeout(() => {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.classList.add('hidden');
}, 1000);

// Floating animation for laptop
let time = 0;
function animateLaptop() {
    laptopGroup.position.y = 0;
    laptopGroup.rotation.y = 0;
}

// Particle system for background
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000;
const positions = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const particlesMaterial = new THREE.PointsMaterial({
    color: 0x667eea,
    size: 0.05,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Keep the orbit target centered on the screen as it floats/rocks
    // screen.getWorldPosition(screenFocus);
    // controls.target.lerp(screenFocus, 0.15);

    // controls.update();
    animateLaptop();
    
    // Rotate particles
    particles.rotation.y += 0.001;
    particles.rotation.x += 0.0005;
    
    renderer.render(scene, camera);
    cssRenderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    cssRenderer.setSize(window.innerWidth, window.innerHeight);
});

// Export for debugging
window.scene = scene;
window.camera = camera;
window.updateScreenTexture = updateScreenTexture;
