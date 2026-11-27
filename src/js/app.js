
import { getOrders, updateOrder } from "./storage.js";
import {
    createOrder,
    calculateOrderTotal,
    changeOrderStatus
} from "./pedidos.js";
import { calculateCash } from "./caixa.js";

const $ = selector => document.querySelector(selector);

const money = value =>
    Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

const statusNames = {
    pending: "Aguardando",
    preparing: "Preparando",
    ready: "Pronto",
    delivery: "Em entrega",
    delivered: "Entregue"
};

const statusFlow = [
    "pending",
    "preparing",
    "ready",
    "delivery",
    "delivered"
];

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function todayOrders() {
    const today = new Date().toDateString();

    return getOrders().filter(order =>
        new Date(order.createdAt).toDateString() === today
    );
}

function formatTime(date) {
    return new Date(date).toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function renderOrderCard(order) {
    const nextIndex = statusFlow.indexOf(order.status) + 1;
    const nextStatus = statusFlow[nextIndex];

    const customization = order.customizations.length
        ? order.customizations.join(", ")
        : "Sem alterações";

    return `
        <article class="order-card">
            <div class="order-header">
                <div>
                    <h3>${escapeHTML(order.customer)}</h3>
                    <small>Pedido #${escapeHTML(order.id.slice(0, 8))}
                    · ${formatTime(order.createdAt)}</small>
                </div>
                <span class="status status-${order.status}">
                    ${statusNames[order.status]}
                </span>
            </div>

            <div class="order-details">
                <div><strong>${order.quantity}x Marmita ${escapeHTML(order.size)}</strong></div>
                <div>Personalizações: ${escapeHTML(customization)}</div>
                ${order.notes
                    ? `<div>Observações: ${escapeHTML(order.notes)}</div>`
                    : ""}
                <div>Endereço: ${escapeHTML(order.address || "Retirada no local")}</div>
                <div>Pagamento: ${escapeHTML(order.paymentMethod)}
                    · ${order.paid ? "Pago" : "Pendente"}</div>
                <div>Telefone: ${escapeHTML(order.phone || "Não informado")}</div>
            </div>

            <div class="order-footer">
                <strong>${money(order.total)}</strong>
                <div class="order-actions">
                    ${!order.paid ? `
                        <button class="small-button" data-action="pay"
                            data-id="${order.id}">Confirmar pagamento</button>
                    ` : ""}
                    ${nextStatus ? `
                        <button class="small-button" data-action="status"
                            data-status="${nextStatus}" data-id="${order.id}">
                            ${statusNames[nextStatus]}
                        </button>
                    ` : ""}
                </div>
            </div>
        </article>
    `;
}

function renderList(container, orders, emptyMessage) {
    container.innerHTML = orders.length
        ? orders.map(renderOrderCard).join("")
        : `<div class="empty-state">
            <strong>Nenhum pedido encontrado</strong>
            ${emptyMessage}
          </div>`;
}

function renderDashboard() {
    const orders = todayOrders();

    $("#total-orders").textContent = orders.length;
    $("#preparing-orders").textContent =
        orders.filter(order => order.status === "preparing").length;
    $("#ready-orders").textContent =
        orders.filter(order =>
            ["ready", "delivery"].includes(order.status)
        ).length;

    const cash = calculateCash(orders);
    $("#daily-revenue").textContent = money(cash.revenue);

    const search = $("#search-orders").value.toLowerCase();
    const filter = $("#status-filter").value;

    const filtered = orders.filter(order => {
        const matchesSearch =
            order.customer.toLowerCase().includes(search) ||
            order.phone.includes(search);

        const matchesStatus =
            filter === "all" || order.status === filter;

        return matchesSearch && matchesStatus;
    });

    $("#order-counter").textContent =
        `${filtered.length} ${filtered.length === 1 ? "pedido" : "pedidos"}`;

    renderList($("#orders-list"), filtered,
        "Cadastre um novo pedido para começar.");
}

function renderKitchen() {
    const orders = todayOrders().filter(order =>
        ["pending", "preparing", "ready"].includes(order.status)
    );

    renderList($("#kitchen-list"), orders,
        "A fila da cozinha está vazia.");
}

function renderDelivery() {
    const orders = todayOrders().filter(order =>
        ["ready", "delivery"].includes(order.status)
    );

    renderList($("#delivery-list"), orders,
        "Não existem pedidos aguardando entrega.");
}

function renderCash() {
    const orders = todayOrders();
    const cash = calculateCash(orders);

    $("#cash-revenue").textContent = money(cash.revenue);
    $("#cash-paid").textContent = money(cash.paid);
    $("#cash-pending").textContent = money(cash.pending);

    renderList($("#cash-list"), orders,
        "Nenhum pagamento registrado hoje.");
}

function renderAll() {
    renderDashboard();
    renderKitchen();
    renderDelivery();
    renderCash();
}

function showSection(section) {
    const sections = [
        "dashboard", "kitchen", "delivery", "cash"
    ];

    sections.forEach(name => {
        $(`#${name}-section`).classList.toggle(
            "hidden", name !== section
        );
    });

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active", button.dataset.section === section
        );
    });

    const titles = {
        dashboard: "Painel de pedidos",
        kitchen: "Fila da cozinha",
        delivery: "Controle de entregas",
        cash: "Financeiro"
    };

    $("#page-title").textContent = titles[section];
}

function updateTotalPreview() {
    try {
        const total = calculateOrderTotal(
            $("#meal-size").value,
            $("#meal-quantity").value,
            $("#delivery-type").value
        );

        $("#order-total").textContent = money(total);
    } catch {
        $("#order-total").textContent = "Quantidade inválida";
    }
}

function openModal() {
    $("#order-modal").classList.remove("hidden");
    $("#customer-name").focus();
}

function closeModal() {
    $("#order-modal").classList.add("hidden");
}

$("#new-order-btn").addEventListener("click", openModal);
$("#close-modal").addEventListener("click", closeModal);

$("#order-modal").addEventListener("click", event => {
    if (event.target === $("#order-modal")) closeModal();
});

$("#meal-size").addEventListener("change", updateTotalPreview);
$("#meal-quantity").addEventListener("input", updateTotalPreview);
$("#delivery-type").addEventListener("change", updateTotalPreview);

$("#order-form").addEventListener("submit", event => {
    event.preventDefault();

    const customizations = [
        ...document.querySelectorAll(
            ".customizations input:checked"
        )
    ].map(input => input.value);

    try {
        createOrder({
            customer: $("#customer-name").value,
            phone: $("#customer-phone").value,
            address: $("#customer-address").value,
            size: $("#meal-size").value,
            quantity: $("#meal-quantity").value,
            customizations,
            notes: $("#order-notes").value,
            paymentMethod: $("#payment-method").value,
            paid: $("#payment-paid").checked,
            deliveryType: $("#delivery-type").value
        });

        $("#order-form").reset();
        updateTotalPreview();
        closeModal();
        renderAll();

        alert("Pedido cadastrado com sucesso!");
    } catch (error) {
        alert(error.message);
    }
});

document.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const id = button.dataset.id;

    try {
        if (button.dataset.action === "status") {
            changeOrderStatus(id, button.dataset.status);
        }

        if (button.dataset.action === "pay") {
            updateOrder(id, { paid: true });
        }

        renderAll();
    } catch (error) {
        alert(error.message);
    }
});

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        showSection(button.dataset.section);
        renderAll();
    });
});

$("#search-orders").addEventListener("input", renderDashboard);
$("#status-filter").addEventListener("change", renderDashboard);

$("#current-date").textContent =
    new Date().toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

updateTotalPreview();
renderAll();

