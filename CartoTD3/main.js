import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';


        const scene = new THREE.Scene();
        {
            const color = 0xFFFFFF; 
            const near = 1;  
            
            const far = 100;
        }
        const loader = new THREE.TextureLoader();
        
        const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

        const renderer = new THREE.WebGLRenderer();
        renderer.setSize( window.innerWidth, window.innerHeight );
        document.body.appendChild( renderer.domElement );

        const geometry = new THREE.SphereGeometry( 2, 64, 32 );
        const material = new THREE.MeshPhongMaterial( { color: 0x00ff00 } );
        
        function makeInstance(geometry, color, x) {
            const material = new THREE.MeshPhongMaterial({color});
            
            const sphere = new THREE.Mesh(geometry, material);
            scene.add(sphere);
            
            sphere.position.x = x;
            sphere.material.map = loadColorTexture('earth_day_4096.jpg');
            return sphere;
        }
        
        
        const sphere = makeInstance(geometry, 0xffffff, 0);

        camera.position.z = 5;
        const color = 0xFFFFFF;
        const intensity = 3;
        const light = new THREE.DirectionalLight(color, intensity);
        light.position.set(1, 1, 3);
        scene.add(light);

        function loadColorTexture(path) {
            const texture = loader.load(path);
            texture.colorSpace = THREE.SRGBColorSpace;
            return texture;
        }
        

        function animate( time ) {
            time *= 0.001;
            //sphere.rotation.x = time;
            // sphere.rotation.y = time;
            renderer.render( scene, camera );
        }
        renderer.setAnimationLoop( animate );