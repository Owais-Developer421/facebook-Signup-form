function toggleMenu() {
    document.getElementById('menu').classList.toggle('active');
}


function formsubmit(event) {
    event.preventDefault()
    name = document.getElementById("name").value;
    surname = document.getElementById("surname").value;
    email = document.getElementById("email").value;
    pass = document.getElementById("pass").value;
    day = document.getElementById("day").value;
    month = document.getElementById("month").value;
    year = document.getElementById("year").value;


    document.getElementById("name").value = "";
    document.getElementById("surname").value = "";
    document.getElementById("email").value = "";
    document.getElementById("pass").value = "";
    document.getElementById("day").value = "";
    document.getElementById("month").value = "";
    document.getElementById("year").value = "";

    console.log(name, surname, email, pass, day, month, year);
}
