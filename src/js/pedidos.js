
import { addOrder, getOrders, updateOrder } from "./storage.js";

export const PRICES = {
    pequena: 15,
    media: 20,
    grande: 25
};

export const DELIVERY_FEE = 5;

export function calculateOrderTotal(size, quantity, deliveryType) {
    const price = PRICES[size];

    if (price === undefined) {
        throw new Error("Tamanho de marmita inválido.");
    }

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
        throw new Error("Quantidade inválida.");
    }

    const delivery = deliveryType === "delivery" ? DELIVERY_FEE : 0;

    return Number((price * Number(quantity) + delivery).toFixed(2));
}

export function createOrder(data) {
    const total = calculateOrderTotal(
        data.size,
        data.quantity,
        data.deliveryType
    );

    const order = {
        id: crypto.randomUUID(),
        customer: data.customer.trim(),
        phone: data.phone.trim(),
        address: data.address.trim(),
        size: data.size,
        quantity: Number(data.quantity),
        customizations: [...data.customizations],
        notes: data.notes.trim(),
        paymentMethod: data.paymentMethod,
        paid: Boolean(data.paid),
        deliveryType: data.deliveryType,
        total,
        status: "pending",
        createdAt: new Date().toISOString()
    };

    if (!order.customer) {
        throw new Error("Informe o nome do cliente.");
    }

    addOrder(order);
    return order;
}

export function changeOrderStatus(id, newStatus) {
    const validStatuses = [
        "pending",
        "preparing",
        "ready",
        "delivery",
        "delivered"
    ];

    if (!validStatuses.includes(newStatus)) {
        throw new Error("Status inválido.");
    }

    const orders = getOrders();

    if (!orders.some(order => order.id === id)) {
        throw new Error("Pedido não encontrado.");
    }

    return updateOrder(id, { status: newStatus });
}
