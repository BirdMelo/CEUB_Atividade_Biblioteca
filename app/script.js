import { books } from "./data_base.js";

//SCROLL BAR

function scrollList(containerElement, scrollAmount) {
    // Pega o elemento da lista (o UL)
    const list = containerElement.querySelector('.book_list')
    
    if (list) {
        // Usa a propriedade scrollLeft para mover a barra de rolagem
        // O scroll-behavior: smooth no CSS garante a animação suave
        list.scrollLeft += scrollAmount;
        toggleScrollButtons(containerElement)
    }
}

function toggleScrollButtons(containerElement) {
    const list = containerElement.querySelector('.book_list');
    const prev_btn = containerElement.querySelector('.scroll-prev-btn')
    const next_btn = containerElement.querySelector('.scroll-next-btn')

    if(!list || !prev_btn || !next_btn) return;

    const scrollW = list.scrollWidth;
    const clientW = list.clientWidth;
    const scrollL = list.scrollLeft;

    if(scrollW <= clientW || scrollL + clientW >= scrollW -5) {
        next_btn.style.display = 'none'
    } else {
        next_btn.style.display = 'block';
    }
    if(scrollW <= clientW || scrollL <= 5) {
        prev_btn.style.display = 'none';
    } else {
        prev_btn.style.display = 'block';
    }
}

const nextButtons = document.querySelectorAll(".scroll-next-btn")
const previewButtons = document.querySelectorAll(".scroll-prev-btn")
const allSections = document.querySelectorAll(".subSection");

nextButtons.forEach(button => {
    button.addEventListener('click', () => {
        const container = button.parentElement
        scrollList(container, 300)
    })
})
previewButtons.forEach(button => {
    button.addEventListener('click', () => {
        const container = button.parentElement
        scrollList(container, -300)
    })
})

window.addEventListener('load', () => {
    allSections.forEach(toggleScrollButtons);
});

window.addEventListener('resize', () => {
    allSections.forEach(toggleScrollButtons);
});

//BOOK LISTS

const subSections = document.querySelectorAll(".book_list");
subSections.forEach(sub => {
    const subSectionName = sub.dataset.subsection;
    books.forEach(book => {
        if(book.subSection.toLocaleLowerCase() === subSectionName) {
            const li = document.createElement("li")
            li.classList.add("card")
            li.classList.add("book_item")

            const img = document.createElement("img")
            img.src = book.img
            li.append(img)

            const a = document.createElement("a")
            a.href = book.link
            a.textContent = "acessar"
            li.append(a)

            const title = document.createElement("p")
            title.classList.add("title")
            title.textContent = book.title
            li.append(title)

            const author = document.createElement("p")
            author.classList.add("author")
            author.textContent = book.author
            li.append(author)

            sub.append(li)
        }
    })
})