
const STORAGE_KEY = "marmitaria_pedidos";

export function getOrders() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

export function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

export function addOrder(order) {
    const orders = getOrders();
    orders.push(order);
    saveOrders(orders);
    return order;
}

export function updateOrder(id, changes) {
    const orders = getOrders();

    const updated = orders.map(order =>
        order.id === id ? { ...order, ...changes } : order
    );

    saveOrders(updated);
    return updated;
}
