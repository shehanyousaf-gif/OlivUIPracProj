
const personalcursor = document.getElementById("cursor");
const cursoractivator = document.querySelector("body");


cursoractivator.addEventListener("mouseenter", (dets) => {
    gsap.to(personalcursor, {
        opacity: 1, 
        ease : "power2.out", 
        scale : 1
    })
})

cursoractivator.addEventListener("mouseleave", (dets) => {
    gsap.to(personalcursor, {
        opacity: 0, 
        ease : "power2.out", 
        scale : 0
    })
})



cursoractivator.addEventListener("mousemove", (dets) => {
    gsap.to(personalcursor, {
        left: dets.x,
        top: dets.y,
    })
})



const cursorenlarger = document.querySelector("#topimages");

cursorenlarger.addEventListener("mouseenter", (dets) => {
    personalcursor.innerHTML = "Explore"
    gsap.to(personalcursor,{
        height: '100px',
        width: '100px'
    })
})


cursorenlarger.addEventListener("mouseleave", (dets) => {
    personalcursor.innerHTML = ""
    gsap.to(personalcursor,{
        height: '50px',
        width: '50px'
    })
})


const cursorenlargerbottom = document.querySelector("#bottomimages");

cursorenlargerbottom.addEventListener("mouseenter", (dets) => {
    personalcursor.innerHTML = "Explore"
    gsap.to(personalcursor,{
        height: '100px',
        width: '100px'
    })
})


cursorenlargerbottom.addEventListener("mouseleave", (dets) => {
    personalcursor.innerHTML = ""
    gsap.to(personalcursor,{
        height: '50px',
        width: '50px'
    })
})
