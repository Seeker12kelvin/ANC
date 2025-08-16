const start = document.getElementById('start')
const roundLite = document.getElementById("round")
const teamLite = document.getElementById('team')
const oneCircle = document.getElementById('one-circle')
const oneCircleWord = document.getElementById('one-circle-word')
const twoCircle = document.getElementById('two-circle')
const twoCircleWord = document.getElementById('two-circle-word')
const threeCircle = document.getElementById('three-circle')
const threeCircleWord = document.getElementById('three-circle-word')
const fourCircle = document.getElementById('four-circle')
const fourCircleWord = document.getElementById('four-circle-word')

start.addEventListener('click', function() {
  setTimeout(function(){
    window.scrollTo({top: '600', behavior: "smooth"})
  },500)
})

roundLite.addEventListener('mouseenter', function() {
  this.src = "round-lit-services.avif"
  this.style.cursor = 'pointer'
})

roundLite.addEventListener('mouseleave', function() {
  this.src = "round-services.avif"
})

teamLite.addEventListener('mouseenter', function() {
  this.src = "team-lit-pic.avif"
  this.style.cursor = 'pointer'
})

teamLite.addEventListener('mouseleave', function() {
  this.src = "team-pic.avif"
})

oneCircle.addEventListener('mouseenter', function() {
  oneCircleWord.style.opacity = '1'
})

oneCircle.addEventListener('mouseleave', function() {
  oneCircleWord.style.opacity = '0'
})

oneCircle.addEventListener('click', function() {
  window.scrollTo({top: '600', behavior: "smooth"})
})

twoCircle.addEventListener('mouseenter', function() {
  twoCircleWord.style.opacity = '1'
})

twoCircle.addEventListener('mouseleave', function() {
  twoCircleWord.style.opacity = '0'
})

twoCircle.addEventListener('click', function() {
  window.scrollTo({top: '1080', behavior: "smooth"})
})

threeCircle.addEventListener('mouseenter', function() {
  threeCircleWord.style.opacity = '1'
})

threeCircle.addEventListener('mouseleave', function() {
  threeCircleWord.style.opacity = '0'
})

threeCircle.addEventListener('click', function() {
  window.scrollTo({top: '1600', behavior: "smooth"})
})

fourCircle.addEventListener('mouseenter', function() {
  fourCircleWord.style.opacity = '1'
})

fourCircle.addEventListener('mouseleave', function() {
  fourCircleWord.style.opacity = '0'
})

fourCircle.addEventListener('click', function() {
  window.scrollTo({top: '2000', behavior: "smooth"})
})

const scrol = document.querySelector('body').scrollTo(1600)

if ( scrol ) {
  threeCircleWord.style.opacity = '1'
}
