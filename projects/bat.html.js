<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Cricket Bat 3D</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        * { margin: 0; padding: 0; }
        body { background: #000; overflow: hidden; }
        canvas { display: block; }
    </style>
</head>
<body>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.min.js"></script>
    <script>
        // Scene
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x000000);
        
        // Camera
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
        camera.position.set(0, 0, 10);
        
        // Renderer
        const renderer = new THREE.WebGLRenderer({antialias: true});
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.shadowMap.enabled = true;
        document.body.appendChild(renderer.domElement);
        
        // Lights
        const light1 = new THREE.DirectionalLight(0xffffff, 1);
        light1.position.set(5, 10, 5);
        light1.castShadow = true;
        scene.add(light1);
        
        const light2 = new THREE.AmbientLight(0x404040, 0.5);
        scene.add(light2);
        
        // Create cricket bat
        const batGroup = new THREE.Group();
        
        // Main blade
        const bladeGeometry = new THREE.BoxGeometry(3, 10, 0.5);
        const bladeMaterial = new THREE.MeshStandardMaterial({color: 0x8B4513, roughness: 0.7});
        const blade = new THREE.Mesh(bladeGeometry, bladeMaterial);
        blade.position.y = 3;
        blade.castShadow = true;
        batGroup.add(blade);
        
        // Handle
        const handleGeometry = new THREE.CylinderGeometry(0.3, 0.4, 8, 8);
        const handleMaterial = new THREE.MeshStandardMaterial({color: 0xD2691E, roughness: 0.6});
        const handle = new THREE.Mesh(handleGeometry, handleMaterial);
        handle.position.y = -4;
        handle.castShadow = true;
        batGroup.add(handle);
        
        // Grip
        const gripGeometry = new THREE.CylinderGeometry(0.35, 0.35, 6, 8);
        const gripMaterial = new THREE.MeshStandardMaterial({color: 0x333333, roughness: 0.9});
        const grip = new THREE.Mesh(gripGeometry, gripMaterial);
        grip.position.y = -8;
        grip.castShadow = true;
        batGroup.add(grip);
        
        // Add to scene
        scene.add(batGroup);
        
        // Controls
        const controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        
        // Animation loop
        function animate() {
            requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        }
        animate();
        
        // Resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth/window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    </script>
</body>
</html>