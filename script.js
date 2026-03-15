let scene = new THREE.Scene()

let camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

let renderer = new THREE.WebGLRenderer({antialias:true})
renderer.setSize(window.innerWidth,window.innerHeight)
document.body.appendChild(renderer.domElement)

camera.position.z = 6

let particleCount = 2500

let positions = new Float32Array(particleCount * 3)
let targets = new Float32Array(particleCount * 3)

// boshlanishida shar
function createSphereTargets(){

for(let i=0;i<particleCount;i++){

let theta = Math.random()*Math.PI*2
let phi = Math.acos((Math.random()*2)-1)
let r = 2

targets[i*3] = r*Math.sin(phi)*Math.cos(theta)
targets[i*3+1] = r*Math.sin(phi)*Math.sin(theta)
targets[i*3+2] = r*Math.cos(phi)

}

}

// boshlang‘ich pozitsiya ham shar
createSphereTargets()

for(let i=0;i<positions.length;i++){
positions[i] = targets[i]
}

let geometry = new THREE.BufferGeometry()

geometry.setAttribute(
"position",
new THREE.BufferAttribute(positions,3)
)

let material = new THREE.PointsMaterial({
color:0xffffff,
size:0.05
})

let particles = new THREE.Points(geometry,material)

scene.add(particles)

// matn nuqtalari
function createTextTargets(text){

let canvas = document.createElement("canvas")
let ctx = canvas.getContext("2d")

canvas.width = 1200
canvas.height = 400

ctx.fillStyle="white"

// matn uzunligiga qarab font o'zgaradi
let size = 200 - text.length * 5
if(size < 40) size = 40

ctx.font = size + "px Arial"
ctx.textAlign = "center"
ctx.textBaseline = "middle"

ctx.fillText(text, canvas.width/2, canvas.height/2)

let data = ctx.getImageData(0,0,canvas.width,canvas.height)

let points=[]

for(let y=0;y<data.height;y+=4){
for(let x=0;x<data.width;x+=4){

let index=(y*data.width+x)*4

if(data.data[index+3]>128){

points.push({
x:(x-canvas.width/2)/120,
y:(canvas.height/2-y)/120,
z:0
})

}

}
}

for(let i=0;i<particleCount;i++){

let p = points[i % points.length]

targets[i*3] = p.x
targets[i*3+1] = p.y
targets[i*3+2] = p.z

}

}

// input
let input = document.getElementById("textInput")

input.addEventListener("input",()=>{

if(input.value.length>0){
createTextTargets(input.value)
isText = true
}else{
createSphereTargets()
isText = false
}

})

// animatsiya
function animate(){

requestAnimationFrame(animate)

let pos = geometry.attributes.position.array

for(let i=0;i<pos.length;i++){

pos[i] += (targets[i] - pos[i]) * 0.06

}

geometry.attributes.position.needsUpdate = true

// faqat shar aylansin
if(!isText){
particles.rotation.y += 0.002
}

renderer.render(scene,camera)

}

animate()

window.addEventListener("resize",()=>{

camera.aspect = window.innerWidth/window.innerHeight
camera.updateProjectionMatrix()
renderer.setSize(window.innerWidth,window.innerHeight)

})










// animate va particle kodlar tugadi
animate();

// --------------------
// INTERACTIVITY ENHANCEMENTS
// --------------------

// mouse velocity
let lastX=0, lastY=0;
let speedX=0, speedY=0;
document.addEventListener("mousemove", (e)=>{
    speedX = e.clientX - lastX;
    speedY = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
});

// click effect
document.addEventListener("click", (e)=>{
    for(let i=0;i<particleCount*3;i++){
        targets[i] += (Math.random()-0.5)*0.3;
    }
});

// hover effect
document.addEventListener("mousemove", (e)=>{
    let rect = renderer.domElement.getBoundingClientRect();
    let mouseX = (e.clientX - rect.left) / rect.width;
    material.size = 0.05 + 0.05*mouseX;
});