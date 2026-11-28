export function renderListWithTemplate(templateFn, parentElement, list, position = "afterbegin", clear = false) {
    const HTMLString = list.map(templateFn)

    if (clear === false) {
        parentElement.insertAdjacentHTML(position, HTMLString.join(""))

    }

}

export function renderWithTemplate(templateFn, parentElement, data, callback) {
    parentElement.innerHTML = templateFn;
    if (callback) {
        callback(data);
    }
}

export async function loadTemplate(path) {
    const response = await fetch(path);
    const template = await response.text();
    return template;
}

export async function loadHeaderFooter() {
    const header = await loadTemplate("/partials/header.html");
    const footer = await loadTemplate("/partials/footer.html");

    const headerTemplate = document.getElementById("header");
    const footerTemplate = document.getElementById("footer");

    renderWithTemplate(header, headerTemplate)
    renderWithTemplate(footer, footerTemplate)

}