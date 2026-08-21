const menuButton = document.getElementById("menuBtn")
const mobileMenu = document.getElementById("mobileMenu")
const closeButton = document.getElementById("closeBtn")


menuButton.addEventListener("click", () => {
    mobileMenu.style.transform = "translateY(0%)"
})


closeButton.addEventListener("click", () => {
    mobileMenu.style.transform = "translateY(-100%)"
})




const populardestination = [
    {
       populardest: "Big Sur"  ,
        Thelocation:"California, USA",
         image:"images/img (15).png",
    },

     {
       populardest:  "Prescott",
        Thelocation:"Arizona, USA ",
         image:"images/img (14).png",
    },

     {
       populardest: "Fort Myers" ,
        Thelocation:"Florida, USA",
         image:"images/img (13).png",
    },

     {
       populardest:  "Tucson",
        Thelocation: "Arizona, USA",
         image:"images/img (12).png",
    },

     {
       populardest: "St. Joseph" ,
        Thelocation: "Michigan, USA",
         image:"images/img (11).png",
    },

     {
       populardest: "Madrid" ,
        Thelocation:"Spain",
         image:"images/img (10).png",
    },
]
const thePopDest = document.getElementById("Popular")
console.log(thePopDest)

thePopDest.innerHTML = populardestination
.slice(0,6)
.map( populardestination =>
     `<div class ="ourdest">
     <img src="${populardestination.image}" alt="${populardestination.populardest} image" />
     <h3> ${populardestination.populardest}</h3>
     <p> ${populardestination.Thelocation}</p>
          
     </div>
     `
).join("")

const theimages = document.getElementById("theimage")
 
const Hotel = [
     {
          theHot:"Monastero Santa Rosa Hotel",
          Thelocation:"<i class='bi bi-geo-alt'></i> Salerno, italy",
          image:"images/img (9).png", 
          rating: 5
     },
      {
          theHot:"Grand Hotel Tremezzo",
          Thelocation:"<i class='bi bi-geo-alt'></i> Lake Corno, italy",
          image:"images/img (8).png",
          rating: 3 

     },
 {
          theHot:"The Oberori Udaivilas, Udaipur",
          Thelocation:"<i class='bi bi-geo-alt'></i> Udaipur, India",
          image:"images/img (7).png", 
          rating: 4
     },
 {
          theHot:"AKA Beverly hills",
          Thelocation:"<i class='bi bi-geo-alt'></i> Los Angeles, United States",
          image:"images/img (6).png", 
          rating: 3
     },


]
const theHotel = document.getElementById("theBody2")
console.log(theHotel)

theHotel.innerHTML = Hotel

.map( Hotel =>
     `<div class ="hot">
      <img src="${Hotel.image}" alt="${Hotel.theHot} image" />
     <h3> ${Hotel.theHot}</h3>
     <p> ${Hotel.Thelocation}</p>
     
     ${Array.from({ length: Hotel.rating}, (_, index)=>
     `
     <span key ={index}>
     <i id="star" class="bi bi-star-fill"></i>
     </span>`
)}
     </div>
     `).join("")





const travelTips =[
     {
          Advice: "East Village Ice Cream Crawl",
          description:"we will stop at five different world-class ice cream shops on this 1.5 mile 1.5 hour tour. at each ice cream store we'll explore the story behind the business and see what makes the ice cream unique as you savor every...",
          image:"images/img (5).png"
     },
     {
          Advice: "Brooklyn Bridge cinematic photo walk",
          description:"this experience takes place at the Brooklyn Bridge Park and the Brooklyn Bridge, but i'm always open to capture clients at different locations upon request for an additional charge",
          image:"images/img (4).png"
     }

]

// const thetravel = document.getElementById("theBody3")
// console.log(thetravel)

// thetravel.innerHTML = travelTips

// .map( travelTips =>
//      `<div class ="trav">
//       <img src="${travelTips.image}" alt="${travelTips.Advice} image" />
//      <h3> ${travelTips.Advice}</h3>
//      <p> ${travelTips.description}</p>
          
//      </div>
//      `
// ).join("")


const Activities = [
     {
          Activity: "sailing",
          image:"images/img (3).png"
     },
     {
          Activity: "climbing",
           image:"images/img (2).png"
     },
     {
          Activity: "skiing",
          image:"images/img (1).png"
          
     },
       {
          Activity: "hiking",
          image:"images/img.png"
          
     }
]
const theactiv = document.getElementById("theBody4")
console.log(theactiv)

theactiv.innerHTML = Activities

.map( Activities=>
     `<div class ="active">
      <img src="${Activities.image}" alt="${Activities.Activity} image" />
     <h4> ${Activities.Activity}</h3>
     
          
     </div>
     `
).join("")
