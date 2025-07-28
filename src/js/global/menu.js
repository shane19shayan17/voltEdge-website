const menu = () => {
    const menu = document.getElementById("mobile-menu");
    const hidden_menu = document.getElementById("hidden-menu");
    const back = document.getElementById("backToMenu");

    menu.addEventListener("click", () => {
        hidden_menu.classList.remove("hidden");
        hidden_menu.classList.remove("translate-x-[412px]");
        hidden_menu.classList.remove("size-0");
        hidden_menu.classList.add("h-[917px]");
        hidden_menu.classList.add("w-full");
    })

    back.addEventListener("click", () => {
        hidden_menu.classList.add("hidden");
        hidden_menu.classList.add("translate-x-[412px]");
        hidden_menu.classList.add("size-0");
        hidden_menu.classList.remove("h-[917px]");
        hidden_menu.classList.remove("w-full");
    })
}
export default menu;