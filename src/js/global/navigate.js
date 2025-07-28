const navigate = () => {
    let currentpath = window.location.pathname;

    // home 
    const home = document.getElementById("home_link");
    home.addEventListener("click", () => {
        if (currentpath !== "/index") {
            window.location.pathname = "/index";
        }
    })

    const home_d =document.getElementById("home_link_d");
    home_d.addEventListener("click", () => {
        if (currentpath !== "/index") {
            window.location.pathname = "/index";
        }
    })


    // login
    const login = document.getElementById("login_link");
    login.addEventListener("click", () => {
        if (currentpath !== "/login") {
            window.location.pathname = "/login";
        }
    })

    const login_d = document.getElementById("login_link_d");
    login_d.addEventListener("click", () => {
        if (currentpath !== "/login") {
            window.location.pathname = "/login";
        }
    })
}

export default navigate;