
export function calculateCash(orders) {
    const revenue = orders.reduce(
        (sum, order) => sum + order.total, 0
    );

    const paid = orders
        .filter(order => order.paid)
        .reduce((sum, order) => sum + order.total, 0);

    const pending = revenue - paid;

    const byMethod = {
        Pix: 0,
        Dinheiro: 0,
        Cartão: 0
    };

    orders.filter(order => order.paid).forEach(order => {
        byMethod[order.paymentMethod] += order.total;
    });

    return {
        revenue: Number(revenue.toFixed(2)),
        paid: Number(paid.toFixed(2)),
        pending: Number(pending.toFixed(2)),
        byMethod
    };
}
