/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 1
 * TypeScript Inventory Management System
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

// ============================================
// Type Definitions
// ============================================

/** Item category types */
type Category = 'Electronics' | 'Furniture' | 'Clothing' | 'Tools' | 'Miscellaneous';

/** Stock status types */
type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

/** Popular item indicator */
type PopularItem = 'Yes' | 'No';

/**
 * Inventory Item Interface
 * Defines the structure of each inventory item
 */
interface InventoryItem {
    itemId: string;       // Unique identifier
    itemName: string;     // Item name
    category: Category;   // Item category
    quantity: number;     // Quantity in stock
    price: number;        // Price per unit
    supplierName: string; // Supplier name
    stockStatus: StockStatus; // Stock status
    popularItem: PopularItem; // Whether item is popular
    comment?: string;    // Optional comment
}

/**
 * Form data interface for add/edit operations
 */
interface ItemFormData {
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

/**
 * Validation result interface
 */
interface ValidationResult {
    isValid: boolean;
    errors: string[];
}

// ============================================
// Inventory Manager Class
// ============================================

class InventoryManager {
    private inventory: InventoryItem[] = [];
    private editingItemId: string | null = null;

    constructor() {
        this.loadFromSession();
        this.initializeCategories();
        this.initializeStockStatus();
        this.initializePopularStatus();
        this.displayAllItems();
    }

    // ============================================
    // Data Persistence (Session Storage)
    // ============================================

    /**
     * Save inventory to session storage
     */
    private saveToSession(): void {
        sessionStorage.setItem('inventory', JSON.stringify(this.inventory));
    }

    /**
     * Load inventory from session storage
     */
    private loadFromSession(): void {
        const saved = sessionStorage.getItem('inventory');
        if (saved) {
            try {
                this.inventory = JSON.parse(saved);
            } catch (e) {
                this.inventory = [];
            }
        }
    }

    // ============================================
    // Initialization
    // ============================================

    /**
     * Initialize category dropdown options
     */
    private initializeCategories(): void {
        const categorySelect = document.getElementById('category') as HTMLSelectElement;
        if (!categorySelect) return;

        const categories: Category[] = ['Electronics', 'Furniture', 'Clothing', 'Tools', 'Miscellaneous'];
        categories.forEach(cat => {
            const option = new Option(cat, cat);
            categorySelect.add(option);
        });
    }

    /**
     * Initialize stock status dropdown
     */
    private initializeStockStatus(): void {
        const statusSelect = document.getElementById('stockStatus') as HTMLSelectElement;
        if (!statusSelect) return;

        const statuses: StockStatus[] = ['In Stock', 'Low Stock', 'Out of Stock'];
        statuses.forEach(status => {
            const option = new Option(status, status);
            statusSelect.add(option);
        });
    }

    /**
     * Initialize popular item dropdown
     */
    private initializePopularStatus(): void {
        const popularSelect = document.getElementById('popularItem') as HTMLSelectElement;
        if (!popularSelect) return;

        const options: PopularItem[] = ['Yes', 'No'];
        options.forEach(opt => {
            const option = new Option(opt, opt);
            popularSelect.add(option);
        });
    }

    // ============================================
    // Validation
    // ============================================

    /**
     * Validate form data
     */
    public validateForm(data: ItemFormData): ValidationResult {
        const errors: string[] = [];

        // Item ID validation
        if (!data.itemId.trim()) {
            errors.push('Item ID is required');
        } else if (this.inventory.some(item => item.itemId === data.itemId && this.editingItemId !== data.itemId)) {
            errors.push('Item ID must be unique - this ID already exists');
        }

        // Item Name validation
        if (!data.itemName.trim()) {
            errors.push('Item Name is required');
        }

        // Quantity validation
        if (isNaN(data.quantity) || data.quantity < 0) {
            errors.push('Quantity must be a non-negative number');
        }

        // Price validation
        if (isNaN(data.price) || data.price < 0) {
            errors.push('Price must be a non-negative number');
        }

        // Supplier Name validation
        if (!data.supplierName.trim()) {
            errors.push('Supplier Name is required');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    // ============================================
    // CRUD Operations
    // ============================================

    /**
     * Add a new item to inventory
     */
    public addItem(data: ItemFormData): { success: boolean; message: string } {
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

        this.inventory.push(newItem);
        this.saveToSession();
        this.clearForm();
        this.displayAllItems();

        return { success: true, message: `Item "${newItem.itemName}" added successfully!` };
    }

    /**
     * Update an existing item by name
     */
    public updateItem(originalName: string, data: ItemFormData): { success: boolean; message: string } {
        // Find item by original name
        const index = this.inventory.findIndex(item => item.itemName.toLowerCase() === originalName.toLowerCase());
        if (index === -1) {
            return { success: false, message: 'Item not found' };
        }

        // Validate (skip unique ID check for the same item)
        const validation = this.validateForm(data);
        if (!validation.isValid) {
            return { success: false, message: validation.errors.join('\n') };
        }

        // Update item
        this.inventory[index] = {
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

        this.saveToSession();
        this.clearForm();
        this.displayAllItems();

        return { success: true, message: `Item "${data.itemName}" updated successfully!` };
    }

    /**
     * Delete an item by name
     */
    public deleteItem(itemName: string): { success: boolean; message: string } {
        const index = this.inventory.findIndex(item => item.itemName.toLowerCase() === itemName.toLowerCase());
        if (index === -1) {
            return { success: false, message: 'Item not found' };
        }

        const deletedItem = this.inventory.splice(index, 1)[0];
        this.saveToSession();
        this.displayAllItems();

        return { success: true, message: `Item "${deletedItem.itemName}" deleted successfully!` };
    }

    // ============================================
    // Search and Display
    // ============================================

    /**
     * Search items by name
     */
    public searchItems(searchTerm: string): InventoryItem[] {
        if (!searchTerm.trim()) {
            return this.inventory;
        }
        return this.inventory.filter(item =>
            item.itemName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    /**
     * Get all popular items
     */
    public getPopularItems(): InventoryItem[] {
        return this.inventory.filter(item => item.popularItem === 'Yes');
    }

    /**
     * Display all items in the table
     */
    public displayAllItems(): void {
        this.displayItems(this.inventory);
    }

    /**
     * Display items in the table
     */
    public displayItems(items: InventoryItem[]): void {
        const tbody = document.getElementById('inventoryTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (items.length === 0) {
            tbody.innerHTML = '<tr><td colspan="9" class="empty-message">No items found. Add your first item above!</td></tr>';
            return;
        }

        items.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${this.escapeHtml(item.itemId)}</td>
                <td>${this.escapeHtml(item.itemName)}</td>
                <td>${this.escapeHtml(item.category)}</td>
                <td>${item.quantity}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${this.escapeHtml(item.supplierName)}</td>
                <td><span class="status-badge status-${item.stockStatus.replace(/\s+/g, '-').toLowerCase()}">${item.stockStatus}</span></td>
                <td>${item.popularItem === 'Yes' ? '<span class="popular-badge">⭐</span>' : '-'}</td>
                <td class="actions">
                    <button class="btn-edit" onclick="inventoryManager.editItem('${this.escapeHtml(item.itemName)}')">Edit</button>
                    <button class="btn-delete" onclick="inventoryManager.confirmDelete('${this.escapeHtml(item.itemName)}')">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });

        this.updateItemCount(items.length);
    }

    /**
     * Update item count display
     */
    private updateItemCount(count: number): void {
        const countElement = document.getElementById('itemCount');
        if (countElement) {
            countElement.textContent = `Total Items: ${count}`;
        }
    }

    // ============================================
    // Edit Operations
    // ============================================

    /**
     * Edit an item - populate form with item data
     */
    public editItem(itemName: string): void {
        const item = this.inventory.find(i => i.itemName.toLowerCase() === itemName.toLowerCase());
        if (!item) {
            this.showMessage('Item not found', 'error');
            return;
        }

        this.editingItemId = item.itemId;

        // Populate form
        (document.getElementById('itemId') as HTMLInputElement).value = item.itemId;
        (document.getElementById('itemId') as HTMLInputElement).disabled = true;
        (document.getElementById('itemName') as HTMLInputElement).value = item.itemName;
        (document.getElementById('category') as HTMLSelectElement).value = item.category;
        (document.getElementById('quantity') as HTMLInputElement).value = String(item.quantity);
        (document.getElementById('price') as HTMLInputElement).value = String(item.price);
        (document.getElementById('supplierName') as HTMLInputElement).value = item.supplierName;
        (document.getElementById('stockStatus') as HTMLSelectElement).value = item.stockStatus;
        (document.getElementById('popularItem') as HTMLSelectElement).value = item.popularItem;
        (document.getElementById('comment') as HTMLTextAreaElement).value = item.comment || '';

        // Update button
        const submitBtn = document.getElementById('submitBtn') as HTMLButtonElement;
        if (submitBtn) {
            submitBtn.textContent = 'Update Item';
            submitBtn.onclick = () => this.handleSubmit();
        }

        // Show cancel button
        const cancelBtn = document.getElementById('cancelBtn') as HTMLButtonElement;
        if (cancelBtn) {
            cancelBtn.style.display = 'inline-block';
        }

        // Scroll to form
        document.getElementById('itemForm')?.scrollIntoView({ behavior: 'smooth' });
        this.showMessage(`Editing "${item.itemName}"`, 'info');
    }

    /**
     * Handle form submission (Add or Update)
     */
    public handleSubmit(): void {
        const formData = this.getFormData();
        
        if (this.editingItemId) {
            // Update mode
            const originalItem = this.inventory.find(i => i.itemId === this.editingItemId);
            if (originalItem) {
                const result = this.updateItem(originalItem.itemName, formData);
                if (result.success) {
                    this.resetForm();
                    this.showMessage(result.message, 'success');
                } else {
                    this.showMessage(result.message, 'error');
                }
            }
        } else {
            // Add mode
            const result = this.addItem(formData);
            if (result.success) {
                this.showMessage(result.message, 'success');
            } else {
                this.showMessage(result.message, 'error');
            }
        }
    }

    /**
     * Cancel editing
     */
    public cancelEdit(): void {
        this.resetForm();
        this.showMessage('Edit cancelled', 'info');
    }

    // ============================================
    // Delete Operations
    // ============================================

    /**
     * Confirm delete with custom modal (no alert())
     */
    public confirmDelete(itemName: string): void {
        const modal = document.getElementById('deleteModal');
        const modalItemName = document.getElementById('deleteItemName');
        const confirmBtn = document.getElementById('confirmDeleteBtn');
        const cancelBtn = document.getElementById('cancelDeleteBtn');

        if (!modal) return;

        if (modalItemName) {
            modalItemName.textContent = itemName;
        }

        modal.style.display = 'block';

        // Store item name for deletion
        (modal as any).pendingDelete = itemName;

        // Confirm handler
        if (confirmBtn) {
            confirmBtn.onclick = () => {
                const name = (modal as any).pendingDelete;
                const result = this.deleteItem(name);
                if (result.success) {
                    this.showMessage(result.message, 'success');
                } else {
                    this.showMessage(result.message, 'error');
                }
                modal.style.display = 'none';
            };
        }

        // Cancel handler
        if (cancelBtn) {
            cancelBtn.onclick = () => {
                modal.style.display = 'none';
                this.showMessage('Delete cancelled', 'info');
            };
        }
    }

    // ============================================
    // Form Helpers
    // ============================================

    /**
     * Get form data
     */
    private getFormData(): ItemFormData {
        return {
            itemId: (document.getElementById('itemId') as HTMLInputElement).value,
            itemName: (document.getElementById('itemName') as HTMLInputElement).value,
            category: (document.getElementById('category') as HTMLSelectElement).value as Category,
            quantity: parseFloat((document.getElementById('quantity') as HTMLInputElement).value) || 0,
            price: parseFloat((document.getElementById('price') as HTMLInputElement).value) || 0,
            supplierName: (document.getElementById('supplierName') as HTMLInputElement).value,
            stockStatus: (document.getElementById('stockStatus') as HTMLSelectElement).value as StockStatus,
            popularItem: (document.getElementById('popularItem') as HTMLSelectElement).value as PopularItem,
            comment: (document.getElementById('comment') as HTMLTextAreaElement).value
        };
    }

    /**
     * Clear form
     */
    private clearForm(): void {
        (document.getElementById('itemId') as HTMLInputElement).value = '';
        (document.getElementById('itemName') as HTMLInputElement).value = '';
        (document.getElementById('category') as HTMLSelectElement).selectedIndex = 0;
        (document.getElementById('quantity') as HTMLInputElement).value = '';
        (document.getElementById('price') as HTMLInputElement).value = '';
        (document.getElementById('supplierName') as HTMLInputElement).value = '';
        (document.getElementById('stockStatus') as HTMLSelectElement).selectedIndex = 0;
        (document.getElementById('popularItem') as HTMLSelectElement).selectedIndex = 0;
        (document.getElementById('comment') as HTMLTextAreaElement).value = '';
    }

    /**
     * Reset form to initial state
     */
    private resetForm(): void {
        this.clearForm();
        this.editingItemId = null;
        (document.getElementById('itemId') as HTMLInputElement).disabled = false;

        const submitBtn = document.getElementById('submitBtn') as HTMLButtonElement;
        if (submitBtn) {
            submitBtn.textContent = 'Add Item';
            submitBtn.onclick = () => this.handleSubmit();
        }

        const cancelBtn = document.getElementById('cancelBtn') as HTMLButtonElement;
        if (cancelBtn) {
            cancelBtn.style.display = 'none';
        }
    }

    // ============================================
    // UI Helpers
    // ============================================

    /**
     * Show message to user (no alert())
     */
    public showMessage(message: string, type: 'success' | 'error' | 'info'): void {
        const messageBox = document.getElementById('messageBox');
        if (!messageBox) return;

        messageBox.textContent = message;
        messageBox.className = `message-box message-${type}`;
        messageBox.style.display = 'block';

        // Auto-hide after 5 seconds
        setTimeout(() => {
            messageBox.style.display = 'none';
        }, 5000);
    }

    /**
     * Escape HTML to prevent XSS
     */
    private escapeHtml(text: string): string {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Load sample data for testing
     */
    public loadSampleData(): void {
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

        this.inventory = sampleItems;
        this.saveToSession();
        this.displayAllItems();
        this.showMessage('Sample data loaded!', 'success');
    }
}

// ============================================
// Global Instance
// ============================================
let inventoryManager: InventoryManager;

// ============================================
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    inventoryManager = new InventoryManager();

    // Form submit handler
    const form = document.getElementById('itemFormElement');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            inventoryManager.handleSubmit();
        });
    }

    // Search handler
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = (e.target as HTMLInputElement).value;
            const results = inventoryManager.searchItems(term);
            inventoryManager.displayItems(results);
        });
    }
});

// ============================================
// Form Submit Handler (global function for HTML onclick)
// ============================================
function handleSubmit(): void {
    inventoryManager.handleSubmit();
}

// ============================================
// Navigation Functions
// ============================================
function showAllItems(): void {
    inventoryManager.displayAllItems();
}

function showPopularItems(): void {
    const popular = inventoryManager.getPopularItems();
    inventoryManager.displayItems(popular);
}
