import{ Howl } from 'howler'

import soundEffectOneSrc from './assets/BlackHoleSound.mp3'

import backgroundMusicSrc from './assets/BlackHole.wav'

import backgroundMusicSrcTwo from "./assets/NoHope.mp3"

const soundEffectOne = new Howl({
  src :[soundEffectOneSrc],
  volume: 1.5
  })

  const backgroundMusic = new Howl ({
    src: [backgroundMusicSrc],
    autoplay: true,
    loop: true,
    volume: 1
  })

  const backgroundMusicTwo = new Howl ({
    src: [backgroundMusicSrcTwo],
    loop: true,
    volume: .5
  })

let score = 0

let clicker = document.getElementById("clicker")

const formatter =  new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 2,
  notation: 'compact',
  compactDisplay: 'long'
  })

function updateScore(amount) {
  score += amount
  scoreDisplay.innerText = formatter.format(score) + ' mass'

}

let scoreDisplay = document.getElementById("scoreDisplay")

clicker.addEventListener("click", function () {
  let clickAmt = 1 + (Mercury ** 1.05) + (Mars ** 10.05)

  soundEffectOne.play()
  updateScore(clickAmt)
})

let upgradeOne = document.getElementById("upgradeOne")
let upgradeOneCount = document.getElementById("upgradeOneCount")
let Mercury = 0

upgradeOne.addEventListener("click", function () {
  if (score >= 50) {
    updateScore(-50)
    Mercury++
    upgradeOneCount.innerText = Mercury + " Mercury"
  }

  else {
    alert('If you are a broke boy just say so')
  }

})

let upgradeTwo = document.getElementById("upgradeTwo")
let upgradeTwoCount = document.getElementById("upgradeTwoCount")
let Mars = 0



upgradeTwo.addEventListener("click", function () {
  if (score >= 300) {
    updateScore(-300)
    Mars++
    upgradeTwoCount.innerText = Mars + " Mars"
  }

  else {
    alert('If you are a broke boy just say so')
  }

})

let upgradeThree = document.getElementById("upgradeThree")
let upgradeThreeCount = document.getElementById("upgradeThreeCount")
let Venus = 0



upgradeThree.addEventListener("click", function () {
  if (score >= 3000) {
    updateScore(-3000)
    Venus++
    upgradeThreeCount.innerText = Venus + " Venus"
  }

  else {
    alert('If you are a broke boy just say so')
  }

})


function gameLoop () {
  let clickAmt = (Mercury ** 1.05)

  updateScore(clickAmt)

  if (score > 5000) {
    backgroundMusic.stop()
    backgroundMusicTwo.play()
  }

  let upgradeFour = document.getElementById("upgradeFour")
let upgradeFourCount = document.getElementById("upgradeFourCount")
let Earth = 0

upgradeFour.addEventListener("click", function () {
  if (score >= 20000) {
    updateScore(-20000)
    Earth++
    upgradeFourCount.innerText = Earth + " Earth"
  }

  else {
    alert('If you are a broke boy just say so')
  }

})

}

setInterval(gameLoop, 1000)


function superMiniBlackHole() {
 if (Math.random () < 0.1) {
  
   document.body.getElementById.toggle ('invisible')
 }
}

setInterval(gameLoop,10000)
