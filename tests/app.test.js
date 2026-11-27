
import { describe, it, expect, beforeEach, vi } from "vitest";

import {
    calculateOrderTotal,
    createOrder,
    changeOrderStatus
} from "../src/js/pedidos.js";

import { calculateCash } from "../src/js/caixa.js";

describe("Sistema da Marmitaria", () => {
    let storage;

    beforeEach(() => {
        const data = {};

        storage = {
            getItem: vi.fn(key => data[key] ?? null),
            setItem: vi.fn((key, value) => {
                data[key] = value;
            })
        };

        vi.stubGlobal("localStorage", storage);
        vi.stubGlobal("crypto", {
            randomUUID: () => "pedido-teste-123"
        });
    });

    it("deve calcular corretamente o total do pedido", () => {
        const total = calculateOrderTotal("media", 2, "delivery");

        expect(total).toBe(45);
    });

    it("deve cadastrar pedido com personalizações", () => {
        const order = createOrder({
            customer: "Cliente Teste",
            phone: "11999999999",
            address: "Rua de Teste",
            size: "media",
            quantity: 2,
            customizations: ["Sem cebola", "Sem feijão"],
            notes: "",
            paymentMethod: "Pix",
            paid: false,
            deliveryType: "delivery"
        });

        expect(order.customer).toBe("Cliente Teste");
        expect(order.customizations).toContain("Sem cebola");
        expect(order.customizations).toContain("Sem feijão");
        expect(order.total).toBe(45);
    });

    it("deve alterar o status de um pedido", () => {
        const order = createOrder({
            customer: "Cliente Teste",
            phone: "",
            address: "",
            size: "pequena",
            quantity: 1,
            customizations: [],
            notes: "",
            paymentMethod: "Pix",
            paid: false,
            deliveryType: "pickup"
        });

        changeOrderStatus(order.id, "preparing");

        const savedOrders = JSON.parse(
            storage.getItem("marmitaria_pedidos")
        );

        expect(savedOrders[0].status).toBe("preparing");
    });

    it("deve calcular corretamente o caixa", () => {
        const result = calculateCash([
            { total: 25, paid: true, paymentMethod: "Pix" },
            { total: 20, paid: false, paymentMethod: "Cartão" }
        ]);

        expect(result.revenue).toBe(45);
        expect(result.paid).toBe(25);
        expect(result.pending).toBe(20);
        expect(result.byMethod.Pix).toBe(25);
    });
});
