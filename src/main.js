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
  let clickAmt = 1 + (gasPistols ** 1.05) + (dustCannons ** 10.05)

  soundEffectOne.play()
  updateScore(clickAmt)
})

let upgradeOne = document.getElementById("upgradeOne")
let upgradeOneCount = document.getElementById("upgradeOneCount")
let gasPistols = 0

upgradeOne.addEventListener("click", function () {
  if (score >= 100) {
    updateScore(-100)
    gasPistols++
    upgradeOneCount.innerText = gasPistols + " Gas Pistols"
  }

  else {
    alert('If you are a broke boy just say so')
  }

})

let upgradeTwo = document.getElementById("upgradeTwo")
let upgradeTwoCount = document.getElementById("upgradeTwoCount")
let dustCannons = 0



upgradeTwo.addEventListener("click", function () {
  if (score >= 500) {
    updateScore(-500)
    dustCannons++
    upgradeTwoCount.innerText = dustCannons + " Dust Cannons"
  }

  else {
    alert('If you are a broke boy just say so')
  }

})

let upgradeThree = document.getElementById("upgradeThree")
let upgradeThreeCount = document.getElementById("upgradeThreeCount")
let interstellarStarShips = 0



upgradeThree.addEventListener("click", function () {
  if (score >= 2500) {
    updateScore(-2500)
    interstellarStarShips++
    upgradeThreeCount.innerText = interstellarStarShips + " Interstellar Star Ships"
  }

  else {
    alert('If you are a broke boy just say so')
  }

})


function gameLoop () {
  let clickAmt = (interstellarStarShips ** 7.05)

  updateScore(clickAmt)

  if (score > 5000) {
    backgroundMusic.stop()
    backgroundMusicTwo.play()
  }

}

setInterval(gameLoop, 1000)