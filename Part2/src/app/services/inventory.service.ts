/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 2
 * Inventory Service - Centralized Data Management
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

import { Injectable, signal } from '@angular/core';
import { InventoryItem, ItemFormData, Category, StockStatus, PopularItem } from '../models/inventory.model';

@Injectable({
    providedIn: 'root'
})
export class InventoryService {
    // Using Angular Signals for reactive state management
    private inventorySignal = signal<InventoryItem[]>(this.loadFromSession());

    // Public readonly signal
    readonly inventory = this.inventorySignal.asReadonly();

    // Feedback message signal
    readonly feedbackMessage = signal<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

    constructor() {
        // Initialize with sample data if empty
        if (this.inventorySignal().length === 0) {
            this.loadSampleData();
        }
    }

    // ============================================
    // Session Storage Methods
    // ============================================

    private saveToSession(items: InventoryItem[]): void {
        sessionStorage.setItem('inventory', JSON.stringify(items));
    }

    private loadFromSession(): InventoryItem[] {
        const saved = sessionStorage.getItem('inventory');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch {
                return [];
            }
        }
        return [];
    }

    // ============================================
    // Validation
    // ============================================

    validateForm(data: ItemFormData, editingId?: string): { isValid: boolean; errors: string[] } {
        const errors: string[] = [];

        if (!data.itemId.trim()) {
            errors.push('Item ID is required');
        } else if (this.inventorySignal().some(item => item.itemId === data.itemId && item.itemId !== editingId)) {
            errors.push('Item ID must be unique');
        }

        if (!data.itemName.trim()) {
            errors.push('Item Name is required');
        }

        if (isNaN(data.quantity) || data.quantity < 0) {
            errors.push('Quantity must be a non-negative number');
        }

        if (isNaN(data.price) || data.price < 0) {
            errors.push('Price must be a non-negative number');
        }

        if (!data.supplierName.trim()) {
            errors.push('Supplier Name is required');
        }

        return { isValid: errors.length === 0, errors };
    }

    // ============================================
    // CRUD Operations
    // ============================================

    addItem(data: ItemFormData): { success: boolean; message: string } {
        const validation = this.validateForm(data);
        if (!validation.isValid) {
            return { success: false, message: validation.errors.join('\n') };
        }

        const newItem: InventoryItem = {
            itemId: data.itemId.trim(),
            itemName: data.itemName.trim(),
            category: data.category,
            quantity: data.quantity,
            price: data.price,
            supplierName: data.supplierName.trim(),
            stockStatus: data.stockStatus,
            popularItem: data.popularItem,
            comment: data.comment?.trim() || ''
        };

        const updated = [...this.inventorySignal(), newItem];
        this.inventorySignal.set(updated);
        this.saveToSession(updated);
        this.showFeedback(`Item "${newItem.itemName}" added successfully!`, 'success');

        return { success: true, message: 'Item added successfully' };
    }

    updateItem(originalName: string, data: ItemFormData): { success: boolean; message: string } {
        const index = this.inventorySignal().findIndex(
            item => item.itemName.toLowerCase() === originalName.toLowerCase()
        );

        if (index === -1) {
            return { success: false, message: 'Item not found' };
        }

        const validation = this.validateForm(data, this.inventorySignal()[index].itemId);
        if (!validation.isValid) {
            return { success: false, message: validation.errors.join('\n') };
        }

        const updated = [...this.inventorySignal()];
        updated[index] = {
            itemId: data.itemId.trim(),
            itemName: data.itemName.trim(),
            category: data.category,
            quantity: data.quantity,
            price: data.price,
            supplierName: data.supplierName.trim(),
            stockStatus: data.stockStatus,
            popularItem: data.popularItem,
            comment: data.comment?.trim() || ''
        };

        this.inventorySignal.set(updated);
        this.saveToSession(updated);
        this.showFeedback(`Item "${data.itemName}" updated successfully!`, 'success');

        return { success: true, message: 'Item updated successfully' };
    }

    deleteItem(itemName: string): { success: boolean; message: string } {
        const index = this.inventorySignal().findIndex(
            item => item.itemName.toLowerCase() === itemName.toLowerCase()
        );

        if (index === -1) {
            return { success: false, message: 'Item not found' };
        }

        const deleted = this.inventorySignal()[index];
        const updated = this.inventorySignal().filter((_, i) => i !== index);
        this.inventorySignal.set(updated);
        this.saveToSession(updated);
        this.showFeedback(`Item "${deleted.itemName}" deleted successfully!`, 'success');

        return { success: true, message: 'Item deleted successfully' };
    }

    // ============================================
    // Search & Filter
    // ============================================

    searchItems(term: string): InventoryItem[] {
        if (!term.trim()) {
            return this.inventorySignal();
        }
        return this.inventorySignal().filter(item =>
            item.itemName.toLowerCase().includes(term.toLowerCase())
        );
    }

    getPopularItems(): InventoryItem[] {
        return this.inventorySignal().filter(item => item.popularItem === 'Yes');
    }

    getItemsByCategory(category: Category): InventoryItem[] {
        return this.inventorySignal().filter(item => item.category === category);
    }

    getItemsByStatus(status: StockStatus): InventoryItem[] {
        return this.inventorySignal().filter(item => item.stockStatus === status);
    }

    getItemByName(name: string): InventoryItem | undefined {
        return this.inventorySignal().find(
            item => item.itemName.toLowerCase() === name.toLowerCase()
        );
    }

    // ============================================
    // Feedback System
    // ============================================

    showFeedback(message: string, type: 'success' | 'error' | 'info'): void {
        this.feedbackMessage.set({ message, type });
        setTimeout(() => this.clearFeedback(), 5000);
    }

    clearFeedback(): void {
        this.feedbackMessage.set(null);
    }

    // ============================================
    // Sample Data
    // ============================================

    loadSampleData(): void {
        const sampleItems: InventoryItem[] = [
            {
                itemId: 'ELEC001',
                itemName: 'Samsung TV 55"',
                category: 'Electronics',
                quantity: 25,
                price: 799.99,
                supplierName: 'TechDistributors Inc',
                stockStatus: 'In Stock',
                popularItem: 'Yes',
                comment: 'Best seller'
            },
            {
                itemId: 'FURN002',
                itemName: 'IKEA Office Desk',
                category: 'Furniture',
                quantity: 10,
                price: 249.99,
                supplierName: 'IKEA Wholesale',
                stockStatus: 'Low Stock',
                popularItem: 'No',
                comment: 'Assembly required'
            },
            {
                itemId: 'CLTH003',
                itemName: 'Nike Running Shoes',
                category: 'Clothing',
                quantity: 50,
                price: 129.99,
                supplierName: 'SportsWorld',
                stockStatus: 'In Stock',
                popularItem: 'Yes',
                comment: 'Various sizes available'
            },
            {
                itemId: 'TOOL004',
                itemName: 'DeWalt Power Drill',
                category: 'Tools',
                quantity: 0,
                price: 199.99,
                supplierName: 'Hardware Pro',
                stockStatus: 'Out of Stock',
                popularItem: 'No',
                comment: 'Reorder pending'
            },
            {
                itemId: 'MISC005',
                itemName: 'Office Supplies Kit',
                category: 'Miscellaneous',
                quantity: 100,
                price: 29.99,
                supplierName: 'Office Depot',
                stockStatus: 'In Stock',
                popularItem: 'No',
                comment: 'Basic starter kit'
            }
        ];

        this.inventorySignal.set(sampleItems);
        this.saveToSession(sampleItems);
        this.showFeedback('Sample data loaded!', 'success');
    }

    // ============================================
    // Constants
    // ============================================

    readonly categories: Category[] = ['Electronics', 'Furniture', 'Clothing', 'Tools', 'Miscellaneous'];
    readonly stockStatuses: StockStatus[] = ['In Stock', 'Low Stock', 'Out of Stock'];
    readonly popularOptions: PopularItem[] = ['Yes', 'No'];
}
