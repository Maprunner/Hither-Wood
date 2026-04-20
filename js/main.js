import "../scss/styles.scss"
import * as bootstrap from "bootstrap"

const names1x = [
  "20260223_145400",
  "20260224_162732",
  "20260302_161651",
  "20260304_165959",
  "20260305_161159",
  "20260309_153112",
  "20260311_153051",
  "20260313_145951",
  "20260316_125114",
  "20260318_113146",
  "20260318_161220",
  "20260319_163833",
  "20260320_143750",
  "20260321_164434",
  "20260323_160737",
  "20260325_145739",
  "20260326_164454",
  "20260327_104529",
  "20260330_161938",
  "20260331_180721",
  "20260401_155152",
  "20260402_134125",
  "20260407_141013",
  "20260408_154728",
  "20260410_142556",
  "20260412_102855",
  "20260413_151156",
  "20260415_144358",
  "20260417_112155",
]

let pics = document.querySelector("#pics")
let captions = []
let html = ""
for (let i = 0; i < names1x.length; i++) {
  const pic = names1x[i]
  const active = i === 0 ? "active" : ""
  html += `<div class="carousel-item ${active}"><img class="d-block w-100" src="./images/1x/${pic}.jpg?v=${i}" alt = "${pic}" /></div > `
  const date = new Date(
    pic.substring(0, 4) +
      "-" +
      pic.substring(4, 6) +
      "-" +
      pic.substring(6, 8) +
      "T03:24:00",
  )
  captions.push(date.toDateString())
}
pics.innerHTML = html

const captionElement = document.querySelector("#caption")
captionElement.innerText = captions[0]

const carouselElement = document.querySelector("#x1")
const carousel = new bootstrap.Carousel(carouselElement)
carouselElement.addEventListener("slide.bs.carousel", (event) => {
  captionElement.innerText = captions[event.to]
})
