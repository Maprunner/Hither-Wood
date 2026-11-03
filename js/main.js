import "../scss/styles.scss"
import * as bootstrap from "bootstrap"

// fundamental assumption that you have a 1x and 2x for each date
const dates = [
  20260223, 20260224, 20260302, 20260304, 20260305, 20260309, 20260311,
  20260313, 20260316, 20260318, 20260319, 20260320, 20260321, 20260323,
  20260325, 20260326, 20260327, 20260330, 20260331, 20260401, 20260402,
  20260407, 20260408, 20260410, 20260412, 20260413, 20260415, 20260417,
  20260418, 20260420, 20260422, 20260423, 20260424, 20260425, 20260426,
  20260427, 20260429, 20260501, 20260503, 20260505, 20260506, 20260510,
  20260512, 20260514, 20260518, 20260520, 20260521, 20260525, 20260527,
  20260528, 20260529, 20260531, 20260601, 20260605, 20260609, 20260610,
  20260612, 20260615, 20260617, 20260618, 20260623, 20260624, 20260629,
  20260630, 20260702, 20260703, 20260707, 20260708, 20260714, 20260715,
  20260722, 20260723, 20260725, 20260728, 20260804, 20260805, 20260817,
  20260818, 20260824, 20260826, 20260828, 20260830, 20260903, 20260904,
  20260910, 20260914, 20260915, 20260917, 20260921, 20260925, 20260928,
  20261002, 20261003, 20261007, 20261009, 20261015, 20261016, 20261019,
  20261021, 20261029, 20261030, 20261102
]

const imagelist = (dates, size) => {
  let html = ""
  for (let i = 0; i < dates.length; i++) {
    const pic = dates[i] + "-hw" + size
    const active = i === 0 ? "active" : ""
    if (i === 0) {
      html += `<div class="carousel-item ${active}" data-index="${i}"><img class="d-block w-100 min-vh-60" src="./images/${size}/${pic}.jpg" ${active} alt="${pic}" /></div > `
    } else {
      html += `<div class="carousel-item" data-index="${i}" data-src="./images/${size}/${pic}.jpg"><img class="d-block w-100 min-vh-60" src="" ${active} alt="${pic}" /></div > `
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

const getCaptions = (dates) => {
  return dates.map((date) => {
    const text = new Date(
      date.toString().substring(0, 4) +
        "-" +
        date.toString().substring(4, 6) +
        "-" +
        date.toString().substring(6, 8),
    )
    return text.toDateString()
  })
}

const images = dates.length

const picsx1 = document.querySelector("#picsx1")
const picsx2 = document.querySelector("#picsx2")
const captionDate = document.querySelector("#captionDate")
const dateSlider = document.querySelector("#date-slider")
const carouselElementx1 = document.querySelector("#x1")
const carouselElementx2 = document.querySelector("#x2")

picsx1.innerHTML = imagelist(dates, "x1")
picsx2.innerHTML = imagelist(dates, "x2")

const captions = getCaptions(dates)
dateSlider.max = images - 1
dateSlider.setAttribute("aria-valuetext", captions[0])
captionDate.innerText = captions[0]

const carouselx1 = new bootstrap.Carousel(carouselElementx1)
carouselElementx1.addEventListener("slide.bs.carousel", (event) => {
  captionDate.innerText = captions[event.to]
  dateSlider.value = event.to
  dateSlider.setAttribute("aria-valuetext", captions[event.to])
  const imgIndex = event.to
  // preload next and previous images
  loadImage((imgIndex + 1) % images)
  loadImage((images + imgIndex - 1) % images)
})

const carouselx2 = new bootstrap.Carousel(carouselElementx2)

dateSlider.addEventListener("input", (event) => {
  const index = Number(dateSlider.value)
  // preload this image since we may have jumped to it
  loadImage(index)
  carouselx1.to(index)
  carouselx2.to(index)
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
