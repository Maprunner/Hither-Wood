import "../scss/styles.scss"
import * as bootstrap from "bootstrap"


const namesx1 = [
  "20260223_145400", "20260224_162732", "20260302_161651", "20260304_165959",
  "20260305_161159", "20260309_153112", "20260311_153051", "20260313_145951",
  "20260316_125114", "20260318_113146", "20260318_161220", "20260319_163833",
  "20260320_143750", "20260321_164434", "20260323_160737", "20260325_145739",
  "20260326_164454", "20260327_104529", "20260330_161938", "20260331_180721",
  "20260401_155152", "20260402_134125", "20260407_141013", "20260408_154728",
  "20260410_142556", "20260412_102855", "20260413_151156", "20260415_144358",
  "20260417_112155", "20260418_153649", "20260420_120949", "20260422_145624",
  "20260423_155317", "20260424_172652", "20260425_171705", "20260426_155708",
  "20260427_145658", "20260429_153025", "20260501_153854", "20260503_111403",
  "20260505_151957", "20260506_125401", "20260510_154112", "20260512_150503",
  "20260514_182701", "20260518_122016", "20260520_164027", "20260521_190914",
  "20260525_191850", "20260527_120118", "20260528_165958", "20260529_163944",
  "20260531_165328", "20260601_154105", "20260605_114135", "20260609_161928",
  "20260610_140616", "20260612_154723", "20260615_150929", "20260617_155708",
  "20260618_171159", "20260623_100946", "20260624_173725", "20260629_175845",
  "20260630_130210", "20260702_174339", "20260703_153102", "20260707_171029",
  "20260708_162102", "20260714_150001", "20260715_164341", "20260722_161907",
  "20260723_165300", "20260725_161617", "20260728_154058"
]

const namesx2 = [
  "20260223_145406", "20260224_162740", "20260302_161705", "20260304_170003",
  "20260305_161207", "20260309_153115", "20260311_153133", "20260313_150001",
  "20260316_125133", "20260318_113153", "20260318_161236", "20260319_163847",
  "20260320_143759", "20260321_164446", "20260323_160751", "20260325_145745",
  "20260326_164459", "20260327_104523", "20260330_162820", "20260331_180749",
  "20260401_155201", "20260402_134131", "20260407_141028", "20260408_154747",
  "20260410_142607", "20260412_102903", "20260413_151208", "20260415_144407",
  "20260417_112207", "20260418_153701", "20260420_121000", "20260422_145633",
  "20260423_155328", "20260424_172706", "20260425_171717", "20260426_155719",
  "20260427_145712", "20260429_153037", "20260501_153910", "20260503_111413",
  "20260505_152008", "20260506_125409", "20260510_154117", "20260512_150455",
  "20260514_182703", "20260518_122026", "20260520_164030", "20260521_190919",
  "20260525_191854", "20260527_120122", "20260528_170003", "20260529_163947",
  "20260531_165332", "20260601_154108", "20260605_114143", "20260609_161933",
  "20260610_140626", "20260612_154725", "20260615_150935", "20260617_155714",
  "20260618_171203", "20260623_100951", "20260624_173731", "20260629_1758482",
  "20260630_130213", "20260702_174346", "20260703_153107", "20260707_171037",
  "20260708_162110", "20260714_150004", "20260715_164347", "20260722_161913",
  "20260723_165304", "20260725_161621", "20260728_154103"
]

const imagelist = (names, size) => {
  let html = ""
  for (let i = 0; i < names.length; i++) {
    const pic = names[i]
    const active = i === 0 ? "active" : ""
    if (i === 0) {
      html += `<div class="carousel-item ${active}" data-index="${i}"><img class="d-block w-100" src="./images/${size}/${pic}.jpg" ${active} alt="${pic}" /></div > `
    } else {
      html += `<div class="carousel-item" data-index="${i}" data-src="./images/${size}/${pic}.jpg"><img class="d-block w-100" src="" ${active} alt="${pic}" /></div > `
    }
  }
  return html
}

// allow deferred loading of carousel images by only setting src attribute just before image is needed
const loadImage = (i) => {
  const imageToLoad = document.querySelectorAll('[data-index="' + i + '"]')
  imageToLoad.forEach((item) => {
    // if data-src exists then we haven't loaded this image yet
    if (item.getAttribute("data-src")) {
      const img = item.querySelector("img")
      img.src = item.getAttribute("data-src")
      // remove data-src attribute to show we have loaded this image already
      item.removeAttribute("data-src")
    }
  })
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

const images = namesx1.length

const picsx1 = document.querySelector("#picsx1")
const picsx2 = document.querySelector("#picsx2")
const captionDate = document.querySelector("#captionDate")
const carouselElementx1 = document.querySelector("#x1")
const carouselElementx2 = document.querySelector("#x2")

picsx1.innerHTML = imagelist(namesx1, "1x")
picsx2.innerHTML = imagelist(namesx2, "2x")

const captions = getCaptions(namesx1)
captionDate.innerText = captions[0]

const carouselx1 = new bootstrap.Carousel(carouselElementx1)
carouselElementx1.addEventListener("slide.bs.carousel", (event) => {
  captionDate.innerText = captions[event.to]
  const imgIndex = event.to
  // preload next and previous images
  loadImage((imgIndex + 1) % images)
  loadImage((images + imgIndex - 1) % images)
})

const carouselx2 = new bootstrap.Carousel(carouselElementx2)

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
    btnPlay.setAttribute("title", "Play")
  } else {
    carouselx1.cycle()
    carouselx2.cycle()
    btnPlay.setAttribute("data-playing", "true")
    btnPlay.setAttribute("title", "Stop")
  }
})

// preload next and previous image
loadImage(1)
loadImage(images - 1)
