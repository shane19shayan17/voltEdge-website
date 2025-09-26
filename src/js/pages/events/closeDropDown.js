const closeDropDown = () => {
    const drop_down = document.querySelector("#list-drop-down")

    drop_down.classList.add("invisible")
    drop_down.classList.add("opacity-0")
    drop_down.classList.add("-translate-y-40")

}
export default closeDropDown;