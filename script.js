

let buttons = document.querySelectorAll('.accordian-button');

buttons.forEach(function(button) {
    button.addEventListener('click', function() {
        let content = button.nextElementSibling;

        if (content.style.display === "block") {
            content.style.display = "none";
            button.classList.remove("active");
        }
         else {
            content.style.display = "block";
             button.classList.add("active");
         }

    } )
})