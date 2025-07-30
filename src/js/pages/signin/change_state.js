const change_state = () => {
    let state = "signup";

    const confirm = document.getElementById("confirm_password");
    const title = document.getElementById("login_title");
    const submit_btn = document.getElementById("submit");
    const already = document.getElementById("already");
    const login_link = document.getElementById("login");

    login_link.addEventListener("click", (e) => {
        e.preventDefault();
        
        if (state === "signup") {
            login_link.textContent = "Sing up"
            confirm.classList.add("hidden");
            title.textContent = "Welcome back";
            submit_btn.textContent = "Login";
            already.textContent = "Don't have an account? ";

            state = "login";
        }
        else {
            login_link.textContent = "Login"
            confirm.classList.remove("hidden");
            title.textContent = "Welcome";
            submit_btn.textContent = "Sign up";
            already.textContent = "Already have an account? ";

            state = "signup"
        }
    })
}

export default change_state;