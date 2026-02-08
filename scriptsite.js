// tags
const root = document.querySelector("#root")
const header = document.createElement("header")
const main = document.createElement("main")
const headerconainer = document.createElement("div")
const headerlink1 = document.createElement("a")
const headerlink2 = document.createElement("a")
const headerlink3 = document.createElement("a")
const headerlink4 = document.createElement("a")
const section = document.createElement("section")

// appending tags
root.append(header, main)
header.append(headerconainer)
headerconainer.append(headerlink1, headerlink2, headerlink3, headerlink4)
main.append(section)

//header style
headerlink1.style.cursor = "pointer"
headerlink2.style.cursor = "pointer"
headerlink3.style.cursor = "pointer"
headerlink4.style.cursor = "pointer"

headerconainer.style.fontSize = "14px"
headerconainer.style.color = "#7D7D7D"
headerconainer.style.textDecoration = "none"
headerlink1.textContent = "LIFESTYLE"
headerlink2.textContent = "PHOTODIARY"
headerlink3.textContent = "MUSIC"
headerlink4.textContent = "TRAVEL"
headerconainer.style.width = "100%"
headerconainer.style.maxWidth = "555px"
headerconainer.style.margin = "0 auto"
headerconainer.style.display = "flex"
headerconainer.style.justifyContent = "space-between"
header.style.marginTop = "71px"
header.style.marginBottom = "92px"

// main divs creation cycle  
const postsData = [
  {
    tag: "LIFESTYLE",
    title: "More than just a music festival",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    img: "./img/post-1.jpg",
    alt: "Music festival",
  },
  {
    tag: "LIFESTYLE",
    title: "Life tastes better with coffee",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    img: "./img/post-2.jpg",
    alt: "Coffee cup",
  },
  {
    tag: "PHOTODIARY",
    title: "American dream",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    img: "./img/post-3.jpg",
    alt: "Golden Gate bridge view",
  },
  {
    tag: "PHOTODIARY",
    title: "A day exploring the Alps",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    img: "./img/post-4.jpg",
    alt: "Person in the Alps",
  },
  {
    tag: "LIFESTYLE",
    title: "Top 10 song for running",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    img: "./img/post-5.jpg",
    alt: "Girl on the road",
  },
  {
    tag: "LIFESTYLE",
    title: "Cold winter days",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    img: "./img/post-6.jpg",
    alt: "Winter road",
  },
];

const divCreate = (obj) => {
  const card = document.createElement("div")
  

  const img = document.createElement("img")
  card.append(img)
  img.src = obj.img
  img.alt = obj.alt

  const h5 = document.createElement("h5")
  card.append(h5)
  h5.style.color = "#B4AD9E"
  h5.style.fontSize = "14px"
  h5.style.marginTop = "62px"
  h5.textContent = obj.tag

  const h3 = document.createElement("h3")
  card.append(h3)
  h5.style.color = "#626262"
  h5.style.fontSize = "30px"
  h5.style.marginTop = "32px"
  h3.textContent = obj.title

  const p = document.createElement("p")
  card.append(p)
  p.style.color = "#626262"
  p.style.fontSize = "14px"
  p.style.marginTop = "40px"
  p.textContent = obj.text
  
  return card
}

postsData.forEach((cardDiv) => {
    section.append(divCreate(cardDiv))
})

section.style.width = "100%"
section.style.maxWidth = "906px"
section.style.margin = "0 auto"
section.style.display = "grid"
section.style.gridTemplateColumns = "1fr 1fr"