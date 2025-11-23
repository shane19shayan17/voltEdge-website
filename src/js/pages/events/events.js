import openDropDown from "./openDropDown";
import closeDropDown from "./closeDropDown";

// openDropDown();

document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("#drop-down-button")
    const items = document.querySelectorAll("#list-drop-down button")

    // باز کردن
    button.addEventListener("click", () => {
        openDropDown()
    })

    // بستن وقتی روی یکی از آیتم‌ها کلیک شد
    items.forEach(item => {
        item.addEventListener("click", () => {
            closeDropDown()
        })
    })
})