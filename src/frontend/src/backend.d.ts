import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface Order {
    id: bigint;
    customerId: string;
    items: Array<CartItem>;
    totalPrice: bigint;
}
export interface Product {
    id: bigint;
    stockQuantity: bigint;
    imageUrls: Array<string>;
    name: string;
    description: string;
    category: string;
    price: bigint;
}
export interface backendInterface {
    addProduct(name: string, description: string, price: bigint, imageUrls: Array<string>, stockQuantity: bigint, category: string): Promise<void>;
    addToCart(customerId: string, productId: bigint, quantity: bigint): Promise<void>;
    completeOrder(customerId: string): Promise<void>;
    filterProductsByCategory(category: string): Promise<Array<Product>>;
    getCart(customerId: string): Promise<Array<CartItem>>;
    getOrders(customerId: string): Promise<Array<Order>>;
    getProduct(id: bigint): Promise<Product>;
    searchProducts(searchText: string): Promise<Array<Product>>;
}
