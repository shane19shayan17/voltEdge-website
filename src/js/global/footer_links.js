const footer_links = () => {
    // email
    const mail = "setayandeshayan@gmail.com"; //eamil address of event
    const mail_link = document.getElementById("mail_link"); //email a tag 
    const mail_show = document.getElementById("mail_show");

    mail_link.href = `mailto:${mail}`;
    mail_show.textContent = mail;


    // telephone
    const tel = 9301174388; //number without 0
    const tel_link = document.getElementById("tel_link");
    const tel_show = document.getElementById("tel_show");

    tel_link.href = `tel:0${tel}`;
    tel_show.textContent = `0${tel}`;


    // location
    const location = "https://www.google.com/maps/place/%D8%AF%D8%A7%D9%86%D8%B4%DA%A9%D8%AF%D9%87+%D9%85%D9%87%D9%86%D8%AF%D8%B3%DB%8C+%D9%88+%D8%B9%D9%84%D9%88%D9%85+%DA%A9%D8%A7%D9%85%D9%BE%DB%8C%D9%88%D8%AA%D8%B1+%D8%AF%D8%A7%D9%86%D8%B4%DA%AF%D8%A7%D9%87+%D8%B4%D9%87%DB%8C%D8%AF+%D8%A8%D9%87%D8%B4%D8%AA%DB%8C%E2%80%AD/@35.802199,51.3939005,17z/data=!3m1!4b1!4m6!3m5!1s0x3f8e062a032efa25:0x569ba59d4107186e!8m2!3d35.802199!4d51.3939005!16s%2Fg%2F11c1txy9s4?entry=ttu&g_ep=EgoyMDI1MDcyNy4wIKXMDSoASAFQAw%3D%3D"; //google map link of EE factuly
    const location_link = document.getElementById("location_link");
    location_link.href = location;


    // telegram 
    const telegramAddress= "https://t.me/+BpIw2U_32R9kNzVk"; //telegram link
    const telegram_link= document.getElementById("telegram_link");
    telegram_link.href = telegramAddress;

}

export default footer_links;