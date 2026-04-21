import "../scss/styles.scss"
import * as bootstrap from "bootstrap"

const namesx1 = [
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

const namesx2 = [
  "20260223_145406",
  "20260224_162740",
  "20260302_161705",
  "20260304_170003",
  "20260305_161207",
  "20260309_153115",
  "20260311_153133",
  "20260313_150001",
  "20260316_125133",
  "20260318_113153",
  "20260318_161236",
  "20260319_163847",
  "20260320_143759",
  "20260321_164446",
  "20260323_160751",
  "20260325_145745",
  "20260326_164459",
  "20260327_104523",
  "20260330_162820",
  "20260331_180749",
  "20260401_155201",
  "20260402_134131",
  "20260407_141028",
  "20260408_154747",
  "20260410_142607",
  "20260412_102903",
  "20260413_151208",
  "20260415_144407",
  "20260417_112207",
]

const imagelist = (names, size) => {
  let html = ""
  for (let i = 0; i < names.length; i++) {
    const pic = names[i]
    const active = i === 0 ? "active" : ""
    html += `<div class="carousel-item ${active}"><img class="d-block w-100"src="./images/${size}/${pic}.jpg?v=${i}" alt = "${pic}" /></div > `
  }
  return html
}

const getCaptions = (names) => {
  return names.map((name) => {
    const date = new Date(
      name.substring(0, 4) +
        "-" +
        name.substring(4, 6) +
        "-" +
        name.substring(6, 8),
    )
    return date.toDateString()
  })
}

const picsx1 = document.querySelector("#picsx1")
const picsx2 = document.querySelector("#picsx2")
const captionElementx1 = document.querySelector("#captionx1")
const captionElementx2 = document.querySelector("#captionx2")
const carouselElementx1 = document.querySelector("#x1")
const carouselElementx2 = document.querySelector("#x2")

picsx1.innerHTML = imagelist(namesx1, "1x")
const captionsx1 = getCaptions(namesx1)
captionElementx1.innerText = captionsx1[0]

picsx2.innerHTML = imagelist(namesx2, "2x")
const captionsx2 = getCaptions(namesx2)
captionElementx2.innerText = captionsx2[0]

const carouselx1 = new bootstrap.Carousel(carouselElementx1)
carouselElementx1.addEventListener("slide.bs.carousel", (event) => {
  captionElementx1.innerText = captionsx1[event.to]
  captionElementx2.innerText = captionsx2[event.to]
})

const carouselx2 = new bootstrap.Carousel(carouselElementx2)
carouselElementx2.addEventListener("slide.bs.carousel", (event) => {
  //captionElementx2.innerText = captionsx2[event.to]
})

const btnNext = document.querySelector("#next-btn")
btnNext.addEventListener("click", () => {
  carouselx1.next()
  carouselx2.next()
})

const btnPrevious = document.querySelector("#prev-btn")
btnPrevious.addEventListener("click", () => {
  carouselx1.prev()
  carouselx2.prev()
})

const btnPlay = document.querySelector("#play-btn")
btnPlay.addEventListener("click", () => {
  const playing = btnPlay.getAttribute("data-playing")
  if (playing) {
    carouselx1.pause()
    carouselx2.pause()
    btnPlay.removeAttribute("data-playing")
  } else {
    carouselx1.cycle()
    carouselx2.cycle()
    btnPlay.setAttribute("data-playing", "true")
  }
})
