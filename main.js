let lista_de_compras =
  JSON.parse(localStorage.getItem("lista_de_compras")) || [];

// Conteúdo da lista de compras
document.addEventListener("DOMContentLoaded", () => {
  mostrarItens();
  configurarEventListeners();

  const form = document.getElementById("form-itens");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    salvarItem();
    mostrarItens();
  });
});

const input = document.getElementById("receber-item");

// Salvar item
function salvarItem() {
  const itemParaComprar = input.value;
  const checarDuplicado = lista_de_compras.some(
    (elemento) => elemento.valor.toUpperCase() === itemParaComprar.toUpperCase()
  );

  // Checar se há itens duplicados
  if (checarDuplicado) {
    alert("Item já adicionado");
    return;
  } else {
    lista_de_compras.push({
      valor: itemParaComprar,
      checar: false,
    });
    localStorage.setItem("lista_de_compras", JSON.stringify(lista_de_compras));
  }
  mostrarItens();
}

// Exibir itens da lista de compras
function mostrarItens() {
  const lista_de_itens = document.getElementById("lista-de-itens");
  const lista_de_itens_comprados = document.getElementById("itens-comprados");
  lista_de_itens.innerHTML = "";
  lista_de_itens_comprados.innerHTML = "";

  lista_de_compras.forEach((elemento, index) => {
    if (elemento.checar) {
      // Adicionar item na lista de comprados
      lista_de_itens_comprados.innerHTML += `
      <li class="item-compra is-flex is-justify-content-space-between" data-value="${index}">
      <div>
      <input type="checkbox" checked class="is-clickable" />  
      <span class="itens-comprados is-size-5">${elemento.valor}</span>
      </div>
      <div>
      <i class="fa-solid fa-trash is-clickable deletar"></i>
      </div>
      
      </li>
      `;
    } else {
      // Adicionar item na lista para comprar
      lista_de_itens.innerHTML += `
            <li class="item-compra is-flex is-justify-content-space-between" data-value="${index}">
            <div>
            <input type="checkbox" class="is-clickable" />
            <input type="text" class="is-size-5" value="${elemento.valor}"></input>
            </div>
            <div>
            <i class="fa-regular fa-floppy-disk is-clickable salvar"></i>
            <i class="fa-solid fa-trash is-clickable deletar"></i>
            </div>
            </li>`;
    }
  });
}

// Delegação de eventos para checkboxes
function configurarEventListeners() {
  document.addEventListener("change", (event) => {
    if (event.target.type === "checkbox") {
      const valorDoElemento =
        event.target.parentElement.parentElement.getAttribute("data-value");
      lista_de_compras[valorDoElemento].checar = event.target.checked;
      localStorage.setItem(
        "lista_de_compras",
        JSON.stringify(lista_de_compras)
      );
      mostrarItens();
    }
  });

  // Delegação de eventos para botões de deletar
  document.addEventListener("click", (event) => {
    if (event.target.classList.contains("deletar")) {
      const valorDoElemento = event.target
        .closest("li")
        .getAttribute("data-value");
      lista_de_compras.splice(valorDoElemento, 1);
      localStorage.setItem("lista_de_compras", JSON.stringify(lista_de_compras));
      mostrarItens();
    }
  });

  // Delegação de eventos para salvar edição
  document.addEventListener("click", (event) => {
    if (event.target.classList.contains("salvar")) {
      const liElement = event.target.closest("li");
      const valorDoElemento = liElement.getAttribute("data-value");
      const novoValor = liElement.querySelector('input[type="text"]').value.trim();
      
      if (novoValor === "") {
        alert("O item não pode estar vazio!");
        return;
      }
      
      // Verificar duplicado
      const checarDuplicado = lista_de_compras.some(
        (elemento, index) => 
          index !== parseInt(valorDoElemento) && 
          elemento.valor.toUpperCase() === novoValor.toUpperCase()
      );
      
      if (checarDuplicado) {
        alert("Item já adicionado");
        return;
      }
      
      // Atualizar o valor
      lista_de_compras[valorDoElemento].valor = novoValor;
      localStorage.setItem("lista_de_compras", JSON.stringify(lista_de_compras));
      mostrarItens();
    }
  });
}

mostrarItens();
