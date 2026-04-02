/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 2
 * Inventory Item Model
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

export type Category = 'Electronics' | 'Furniture' | 'Clothing' | 'Tools' | 'Miscellaneous';
export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';
export type PopularItem = 'Yes' | 'No';

export interface InventoryItem {
    itemId: string;
    itemName: string;
    category: Category;
    quantity: number;
    price: number;
    supplierName: string;
    stockStatus: StockStatus;
    popularItem: PopularItem;
    comment?: string;
}

export interface ItemFormData {
    itemId: string;
    itemName: string;
    category: Category;
    quantity: number;
    price: number;
    supplierName: string;
    stockStatus: StockStatus;
    popularItem: PopularItem;
    comment: string;
}
