const openDropDown = () => {
    const button = document.querySelector("#drop-down-button")
    const drop_down = document.querySelector("#list-drop-down")

    button.addEventListener("click",()=>{
        drop_down.classList.remove("invisible")
        drop_down.classList.remove("opacity-0")
        drop_down.classList.remove("-translate-y-40")
    })
}

export default openDropDown;