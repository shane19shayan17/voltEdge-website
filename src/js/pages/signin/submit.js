
import swal from 'sweetalert';

const submit = () => {
    const btn = document.getElementById("submit");

    const eamil = document.getElementById("email");
    const password = document.getElementById("password");
    const confirm = document.getElementById("confirm_password");

    btn.addEventListener("click", (e) => {
        e.preventDefault();//prevent refreshing 
        let isValid = (eamil.value !== "" && password.value !== "" && password.value === confirm.value);
        if (isValid) {

            swal("successful!", "sing in done!", "success", {
                button: false,
            }); //sweet alert



            setInterval(() => {
                window.location.pathname = "/"
            }, 1500); //navigate after 1.5 second

        }
        else {
            swal("unsuccesssful", "something went wrong!", "error", {
                button: "OK",
            }); //sweet alert
        }

    })
}

export default submit;