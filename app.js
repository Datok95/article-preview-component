const shareBtn = document.querySelector(".share-icon")
const shareActive = document.querySelector(".share-active")


shareBtn.addEventListener("click", () => {
    const shareHidden = document.querySelector(".hidden")
    if(shareBtn.classList.contains("changeColor")){
        shareActive.classList.add("hidden")
        shareBtn.classList.remove("changeColor")
        return
    }
    if(shareHidden){
        shareBtn.classList.add("changeColor")
        shareActive.classList.remove("hidden")
    }

    setTimeout(() => {
        shareActive.classList.add("hidden")
        shareBtn.classList.remove("changeColor")
    },5000)
})