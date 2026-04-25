// Simple 3D Landing Effect
document.addEventListener('DOMContentLoaded', function() {
    const scene3d = document.getElementById('scene3d');
    if (!scene3d || typeof THREE === 'undefined') return;
    
    try {
        // Setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, scene3d.clientWidth / scene3d.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(scene3d.clientWidth, scene3d.clientHeight);
        renderer.setClearColor(0x000000, 0);
        scene3d.innerHTML = '';
        scene3d.appendChild(renderer.domElement);
        
        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0x7C3AED, 1);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);
        
        // Create floating cubes
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshPhongMaterial({ 
            color: 0x7C3AED,
            transparent: true,
            opacity: 0.8
        });
        
        const cubes = [];
        const positions = [
            [0, 0, 0],
            [2, 1, -1],
            [-2, -1, 1],
            [1, -2, -0.5],
            [-1, 2, 0.5]
        ];
        
        positions.forEach(pos => {
            const cube = new THREE.Mesh(geometry, material);
            cube.position.set(pos[0], pos[1], pos[2]);
            cube.userData = {
                speed: Math.random() * 0.02 + 0.01,
                rotationSpeed: {
                    x: (Math.random() - 0.5) * 0.02,
                    y: (Math.random() - 0.5) * 0.02,
                    z: (Math.random() - 0.5) * 0.02
                }
            };
            scene.add(cube);
            cubes.push(cube);
        });
        
        camera.position.z = 5;
        
        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        
        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        });
        
        // Animation
        function animate() {
            requestAnimationFrame(animate);
            
            // Camera follows mouse
            camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
            camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);
            
            // Animate cubes
            cubes.forEach((cube, index) => {
                cube.rotation.x += cube.userData.rotationSpeed.x;
                cube.rotation.y += cube.userData.rotationSpeed.y;
                cube.rotation.z += cube.userData.rotationSpeed.z;
                
                // Floating animation
                cube.position.y = positions[index][1] + Math.sin(Date.now() * 0.001 * cube.userData.speed) * 0.5;
            });
            
            renderer.render(scene, camera);
        }
        
        animate();
        
        // Handle resize
        window.addEventListener('resize', () => {
            camera.aspect = scene3d.clientWidth / scene3d.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(scene3d.clientWidth, scene3d.clientHeight);
        });
        
    } catch (error) {
        console.error('3D Error:', error);
        // Fallback to CSS animation
        scene3d.innerHTML = `
            <div class="floating-shapes">
                <div class="floating-shape"></div>
                <div class="floating-shape"></div>
                <div class="floating-shape"></div>
            </div>
        `;
    }
});