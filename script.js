// =========================================
// MOBILE MENU
// =========================================

const mobileMenuBtn =
    document.getElementById("mobileMenuBtn");

const mobileMenu =
    document.getElementById("mobileMenu");

mobileMenuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

});


// Закрываем меню после перехода

mobileMenu
    .querySelectorAll("a")
    .forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("active");

        });

    });


// =========================================
// MODAL
// =========================================

const modal =
    document.getElementById("modal");

const modalClose =
    document.getElementById("modalClose");

const openModalButtons =
    document.querySelectorAll(".open-modal");


// Открытие

openModalButtons.forEach(button => {

    button.addEventListener("click", () => {

        modal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// Закрытие

modalClose.addEventListener("click", closeModal);


function closeModal() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}


// Закрытие по фону

modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        closeModal();

    }

});


// ESC

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeModal();

    }

});


// =========================================
// BOOKING FORM
// =========================================

const bookingForm =
    document.getElementById("bookingForm");

const success =
    document.getElementById("success");


bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();

    bookingForm.style.display = "none";

    success.style.display = "block";


    setTimeout(() => {

        bookingForm.reset();

        bookingForm.style.display = "block";

        success.style.display = "none";

        closeModal();

    }, 3000);

});
