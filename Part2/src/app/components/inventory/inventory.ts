/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 2
 * Inventory Component - CRUD Operations with ReactiveForms
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InventoryService } from '../../services/inventory.service';
import { InventoryItem, ItemFormData, StockStatus, Category } from '../../models/inventory.model';

@Component({
    selector: 'app-inventory',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
        <div class="inventory-container">
            <header class="page-header">
                <h1>📦 Inventory Management</h1>
                <p>Add, edit, and manage your inventory items</p>
            </header>

            <!-- Feedback Message -->
            @if (feedback()) {
                <div class="feedback-message" [class]="feedback()!.type">
                    {{ feedback()!.message }}
                </div>
            }

            <!-- Add/Edit Form -->
            <section class="form-section">
                <h2>{{ editingItem() ? '✏️ Edit Item' : '➕ Add New Item' }}</h2>
                
                <!-- Validation Summary -->
                @if (itemForm.invalid && itemForm.touched) {
                    <div class="validation-summary">
                        <h4>⚠️ Please fix the following errors:</h4>
                        <ul>
                            @if (itemForm.get('itemId')?.errors?.['required']) {
                                <li>Item ID is required</li>
                            }
                            @if (itemForm.get('itemId')?.errors?.['pattern']) {
                                <li>Item ID must follow format: 2-4 letters followed by 3-4 digits (e.g., ELEC001)</li>
                            }
                            @if (itemForm.get('itemName')?.errors?.['required']) {
                                <li>Item Name is required</li>
                            }
                            @if (itemForm.get('itemName')?.errors?.['minlength']) {
                                <li>Item Name must be at least 2 characters</li>
                            }
                            @if (itemForm.get('category')?.errors?.['required']) {
                                <li>Category is required</li>
                            }
                            @if (itemForm.get('quantity')?.errors?.['required']) {
                                <li>Quantity is required</li>
                            }
                            @if (itemForm.get('quantity')?.errors?.['min']) {
                                <li>Quantity must be 0 or greater</li>
                            }
                            @if (itemForm.get('price')?.errors?.['required']) {
                                <li>Price is required</li>
                            }
                            @if (itemForm.get('price')?.errors?.['min']) {
                                <li>Price must be greater than 0</li>
                            }
                            @if (itemForm.get('supplierName')?.errors?.['required']) {
                                <li>Supplier Name is required</li>
                            }
                            @if (itemForm.get('supplierName')?.errors?.['minlength']) {
                                <li>Supplier Name must be at least 2 characters</li>
                            }
                            @if (itemForm.get('stockStatus')?.errors?.['required']) {
                                <li>Stock Status is required</li>
                            }
                            @if (itemForm.get('popularItem')?.errors?.['required']) {
                                <li>Popular Item selection is required</li>
                            }
                        </ul>
                    </div>
                }

                <form [formGroup]="itemForm" (ngSubmit)="onSubmit()" class="item-form">
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="itemId">Item ID *</label>
                            <input 
                                type="text" 
                                id="itemId" 
                                formControlName="itemId"
                                placeholder="e.g., ELEC001"
                                [class.is-invalid]="itemForm.get('itemId')?.invalid && itemForm.get('itemId')?.touched">
                            @if (itemForm.get('itemId')?.errors?.['required'] && itemForm.get('itemId')?.touched) {
                                <span class="error-text">Item ID is required</span>
                            }
                            @if (itemForm.get('itemId')?.errors?.['pattern'] && itemForm.get('itemId')?.touched) {
                                <span class="error-text">Format: 2-4 letters + 3-4 digits</span>
                            }
                        </div>
                        
                        <div class="form-group">
                            <label for="itemName">Item Name *</label>
                            <input 
                                type="text" 
                                id="itemName" 
                                formControlName="itemName"
                                placeholder="e.g., Samsung TV 55&quot;"
                                [class.is-invalid]="itemForm.get('itemName')?.invalid && itemForm.get('itemName')?.touched">
                            @if (itemForm.get('itemName')?.errors?.['required'] && itemForm.get('itemName')?.touched) {
                                <span class="error-text">Item Name is required</span>
                            }
                            @if (itemForm.get('itemName')?.errors?.['minlength'] && itemForm.get('itemName')?.touched) {
                                <span class="error-text">Minimum 2 characters</span>
                            }
                        </div>
                        
                        <div class="form-group">
                            <label for="category">Category *</label>
                            <select 
                                id="category" 
                                formControlName="category"
                                [class.is-invalid]="itemForm.get('category')?.invalid && itemForm.get('category')?.touched">
                                <option value="">Select Category</option>
                                @for (cat of categories; track cat) {
                                    <option [value]="cat">{{ cat }}</option>
                                }
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="quantity">Quantity *</label>
                            <input 
                                type="number" 
                                id="quantity" 
                                formControlName="quantity"
                                placeholder="0"
                                [class.is-invalid]="itemForm.get('quantity')?.invalid && itemForm.get('quantity')?.touched">
                            @if (itemForm.get('quantity')?.errors?.['min'] && itemForm.get('quantity')?.touched) {
                                <span class="error-text">Must be 0 or greater</span>
                            }
                        </div>
                        
                        <div class="form-group">
                            <label for="price">Price ($) *</label>
                            <input 
                                type="number" 
                                id="price" 
                                formControlName="price"
                                step="0.01"
                                placeholder="0.00"
                                [class.is-invalid]="itemForm.get('price')?.invalid && itemForm.get('price')?.touched">
                            @if (itemForm.get('price')?.errors?.['min'] && itemForm.get('price')?.touched) {
                                <span class="error-text">Must be greater than 0</span>
                            }
                        </div>
                        
                        <div class="form-group">
                            <label for="supplierName">Supplier Name *</label>
                            <input 
                                type="text" 
                                id="supplierName" 
                                formControlName="supplierName"
                                placeholder="e.g., TechDistributors Inc"
                                [class.is-invalid]="itemForm.get('supplierName')?.invalid && itemForm.get('supplierName')?.touched">
                            @if (itemForm.get('supplierName')?.errors?.['required'] && itemForm.get('supplierName')?.touched) {
                                <span class="error-text">Supplier Name is required</span>
                            }
                            @if (itemForm.get('supplierName')?.errors?.['minlength'] && itemForm.get('supplierName')?.touched) {
                                <span class="error-text">Minimum 2 characters</span>
                            }
                        </div>
                        
                        <div class="form-group">
                            <label for="stockStatus">Stock Status *</label>
                            <select 
                                id="stockStatus" 
                                formControlName="stockStatus"
                                [class.is-invalid]="itemForm.get('stockStatus')?.invalid && itemForm.get('stockStatus')?.touched">
                                <option value="">Select Status</option>
                                @for (status of stockStatuses; track status) {
                                    <option [value]="status">{{ status }}</option>
                                }
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="popularItem">Popular Item *</label>
                            <select 
                                id="popularItem" 
                                formControlName="popularItem"
                                [class.is-invalid]="itemForm.get('popularItem')?.invalid && itemForm.get('popularItem')?.touched">
                                <option value="">Select</option>
                                @for (opt of popularOptions; track opt) {
                                    <option [value]="opt">{{ opt }}</option>
                                }
                            </select>
                        </div>
                    </div>
                    
                    <div class="form-group full-width">
                        <label for="comment">Comment (Optional)</label>
                        <textarea 
                            id="comment" 
                            formControlName="comment"
                            rows="3"
                            placeholder="Additional notes about this item..."></textarea>
                    </div>
                    
                    <div class="form-buttons">
                        <button 
                            type="submit" 
                            class="btn btn-primary"
                            [disabled]="itemForm.invalid">
                            {{ editingItem() ? 'Update Item' : 'Add Item' }}
                        </button>
                        @if (editingItem()) {
                            <button type="button" class="btn btn-secondary" (click)="cancelEdit()">
                                Cancel
                            </button>
                        }
                    </div>
                </form>
            </section>

            <!-- Inventory Table -->
            <section class="table-section">
                <div class="table-header">
                    <h2>📋 Inventory Items ({{ items().length }})</h2>
                    <button class="btn btn-small" (click)="loadSampleData()">Load Sample</button>
                </div>
                
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Qty</th>
                                <th>Price</th>
                                <th>Supplier</th>
                                <th>Status</th>
                                <th>Popular</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            @if (items().length === 0) {
                                <tr>
                                    <td colspan="9" class="empty-message">
                                        No items found. Add your first item above!
                                    </td>
                                </tr>
                            } @else {
                                @for (item of items(); track item.itemId) {
                                    <tr>
                                        <td>{{ item.itemId }}</td>
                                        <td>{{ item.itemName }}</td>
                                        <td><span class="category-badge">{{ item.category }}</span></td>
                                        <td>{{ item.quantity }}</td>
                                        <td>\${{ item.price.toFixed(2) }}</td>
                                        <td>{{ item.supplierName }}</td>
                                        <td><span class="status-badge" [class]="getStatusClass(item.stockStatus)">{{ item.stockStatus }}</span></td>
                                        <td>{{ item.popularItem === 'Yes' ? '⭐' : '-' }}</td>
                                        <td class="actions">
                                            <button class="btn-edit" (click)="editItem(item)">Edit</button>
                                            <button class="btn-delete" (click)="confirmDelete(item.itemName)">Delete</button>
                                        </td>
                                    </tr>
                                }
                            }
                        </tbody>
                    </table>
                </div>
            </section>

            <!-- Delete Confirmation Modal -->
            @if (showDeleteModal()) {
                <div class="modal-overlay" (click)="cancelDelete()">
                    <div class="modal-content" (click)="$event.stopPropagation()">
                        <h3>⚠️ Confirm Delete</h3>
                        <p>Are you sure you want to delete: <strong>{{ deleteTarget() }}</strong>?</p>
                        <p class="warning-text">This action cannot be undone.</p>
                        <div class="modal-buttons">
                            <button class="btn btn-danger" (click)="executeDelete()">Delete</button>
                            <button class="btn btn-secondary" (click)="cancelDelete()">Cancel</button>
                        </div>
                    </div>
                </div>
            }
        </div>
    `,
    styles: [`
        .inventory-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }

        .page-header {
            text-align: center;
            margin-bottom: 2rem;
        }

        .page-header h1 {
            color: #1e293b;
            margin-bottom: 0.5rem;
        }

        .page-header p {
            color: #64748b;
        }

        .feedback-message {
            padding: 1rem 1.5rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        }

        .feedback-message.success {
            background: #d1fae5;
            color: #065f46;
            border-left: 4px solid #10b981;
        }

        .feedback-message.error {
            background: #fee2e2;
            color: #991b1b;
            border-left: 4px solid #ef4444;
        }

        .feedback-message.info {
            background: #dbeafe;
            color: #1d4ed8;
            border-left: 4px solid #3b82f6;
        }

        @keyframes slideIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .form-section, .table-section {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
            margin-bottom: 2rem;
        }

        .form-section h2, .table-section h2 {
            color: #1e293b;
            margin-bottom: 1.5rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #e2e8f0;
        }

        /* Validation Summary */
        .validation-summary {
            background: #fef3c7;
            border: 1px solid #f59e0b;
            border-radius: 8px;
            padding: 1rem;
            margin-bottom: 1.5rem;
        }

        .validation-summary h4 {
            color: #92400e;
            margin-bottom: 0.5rem;
        }

        .validation-summary ul {
            color: #78350f;
            margin-left: 1.5rem;
        }

        .validation-summary li {
            margin-bottom: 0.25rem;
        }

        .table-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #e2e8f0;
        }

        .table-header h2 {
            margin-bottom: 0;
            padding-bottom: 0;
            border-bottom: none;
        }

        .form-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
            margin-bottom: 1.5rem;
        }

        .form-group {
            display: flex;
            flex-direction: column;
        }

        .form-group.full-width {
            grid-column: 1 / -1;
        }

        .form-group label {
            font-weight: 600;
            margin-bottom: 0.5rem;
            color: #374151;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
            padding: 0.75rem;
            border: 2px solid #e2e8f0;
            border-radius: 8px;
            font-size: 1rem;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .form-group input:disabled {
            background: #f1f5f9;
            cursor: not-allowed;
        }

        /* Invalid input styling */
        .form-group input.is-invalid,
        .form-group select.is-invalid {
            border-color: #ef4444;
        }

        .form-group input.is-invalid:focus,
        .form-group select.is-invalid:focus {
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }

        /* Error text */
        .error-text {
            color: #ef4444;
            font-size: 0.85rem;
            margin-top: 0.25rem;
        }

        .form-buttons {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
        }

        .btn {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }

        .btn-primary {
            background: #2563eb;
            color: white;
        }

        .btn-primary:hover:not(:disabled) {
            background: #1d4ed8;
        }

        .btn-secondary {
            background: #64748b;
            color: white;
        }

        .btn-secondary:hover {
            background: #475569;
        }

        .btn-danger {
            background: #ef4444;
            color: white;
        }

        .btn-danger:hover {
            background: #dc2626;
        }

        .btn-small {
            padding: 0.5rem 1rem;
            background: #f1f5f9;
            color: #475569;
        }

        .btn-small:hover {
            background: #e2e8f0;
        }

        .btn-edit {
            background: #3b82f6;
            color: white;
            padding: 0.4rem 0.8rem;
            border: none;
            border-radius: 6px;
            font-size: 0.85rem;
            cursor: pointer;
        }

        .btn-edit:hover {
            background: #1d4ed8;
        }

        .btn-delete {
            background: #ef4444;
            color: white;
            padding: 0.4rem 0.8rem;
            border: none;
            border-radius: 6px;
            font-size: 0.85rem;
            cursor: pointer;
        }

        .btn-delete:hover {
            background: #dc2626;
        }

        .table-wrapper {
            overflow-x: auto;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        thead {
            background: #2563eb;
            color: white;
        }

        th {
            padding: 1rem 0.75rem;
            text-align: left;
            font-weight: 600;
        }

        td {
            padding: 0.75rem;
            border-bottom: 1px solid #e2e8f0;
        }

        tbody tr:hover {
            background: #f8fafc;
        }

        .empty-message {
            text-align: center;
            padding: 2rem;
            color: #64748b;
            font-style: italic;
        }

        .category-badge {
            background: #f1f5f9;
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
            font-size: 0.85rem;
        }

        .status-badge {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
        }

        .status-in-stock {
            background: #d1fae5;
            color: #065f46;
        }

        .status-low-stock {
            background: #fef3c7;
            color: #92400e;
        }

        .status-out-of-stock {
            background: #fee2e2;
            color: #991b1b;
        }

        .actions {
            white-space: nowrap;
        }

        .actions button {
            margin-right: 0.5rem;
        }

        .actions button:last-child {
            margin-right: 0;
        }

        /* Modal */
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }

        .modal-content {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            max-width: 450px;
            width: 90%;
            animation: modalSlide 0.3s ease;
        }

        @keyframes modalSlide {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }

        .modal-content h3 {
            color: #1e293b;
            margin-bottom: 1rem;
        }

        .modal-content p {
            color: #64748b;
            margin-bottom: 0.75rem;
        }

        .warning-text {
            color: #ef4444 !important;
            font-weight: 600;
        }

        .modal-buttons {
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
            margin-top: 1.5rem;
        }

        @media (max-width: 768px) {
            .inventory-container {
                padding: 1rem;
            }

            .form-section, .table-section {
                padding: 1rem;
            }

            .form-grid {
                grid-template-columns: 1fr;
            }

            .table-wrapper {
                font-size: 0.9rem;
            }

            th, td {
                padding: 0.5rem;
            }
        }
    `]
})
export class InventoryComponent implements OnInit {
    // Inject service and FormBuilder
    private inventoryService = inject(InventoryService);
    private fb = inject(FormBuilder);

    // Reactive signals
    readonly items = this.inventoryService.inventory;
    readonly feedback = this.inventoryService.feedbackMessage;
    readonly editingItem = signal<InventoryItem | null>(null);
    readonly showDeleteModal = signal(false);
    readonly deleteTarget = signal('');

    // Constants
    readonly categories = this.inventoryService.categories;
    readonly stockStatuses = this.inventoryService.stockStatuses;
    readonly popularOptions = this.inventoryService.popularOptions;

    // Reactive Form with Validators
    itemForm!: FormGroup;

    ngOnInit(): void {
        this.initForm();
    }

    private initForm(): void {
        this.itemForm = this.fb.group({
            itemId: ['', [
                Validators.required,
                Validators.pattern(/^[A-Za-z]{2,4}-\d{3,4}$/)
            ]],
            itemName: ['', [
                Validators.required,
                Validators.minLength(2),
                Validators.maxLength(100)
            ]],
            category: ['', Validators.required],
            quantity: [0, [
                Validators.required,
                Validators.min(0)
            ]],
            price: [0, [
                Validators.required,
                Validators.min(0.01)
            ]],
            supplierName: ['', [
                Validators.required,
                Validators.minLength(2),
                Validators.maxLength(100)
            ]],
            stockStatus: ['', Validators.required],
            popularItem: ['', Validators.required],
            comment: ['', Validators.maxLength(500)]
        });
    }

    editItem(item: InventoryItem): void {
        this.editingItem.set(item);
        this.itemForm.patchValue({
            itemId: item.itemId,
            itemName: item.itemName,
            category: item.category,
            quantity: item.quantity,
            price: item.price,
            supplierName: item.supplierName,
            stockStatus: item.stockStatus,
            popularItem: item.popularItem,
            comment: item.comment || ''
        });
        // Disable itemId field when editing
        this.itemForm.get('itemId')?.disable();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    cancelEdit(): void {
        this.editingItem.set(null);
        this.itemForm.reset({
            quantity: 0,
            price: 0
        });
        this.itemForm.get('itemId')?.enable();
    }

    onSubmit(): void {
        if (this.itemForm.invalid) {
            this.itemForm.markAllAsTouched();
            return;
        }

        const formValue = this.itemForm.getRawValue() as ItemFormData;

        if (this.editingItem()) {
            // Update mode
            const originalName = this.editingItem()!.itemName;
            const result = this.inventoryService.updateItem(originalName, formValue);
            if (result.success) {
                this.cancelEdit();
            }
        } else {
            // Add mode
            this.inventoryService.addItem(formValue);
            this.itemForm.reset({
                quantity: 0,
                price: 0
            });
        }
    }

    confirmDelete(itemName: string): void {
        this.deleteTarget.set(itemName);
        this.showDeleteModal.set(true);
    }

    executeDelete(): void {
        this.inventoryService.deleteItem(this.deleteTarget());
        this.cancelDelete();
    }

    cancelDelete(): void {
        this.showDeleteModal.set(false);
        this.deleteTarget.set('');
    }

    loadSampleData(): void {
        this.inventoryService.loadSampleData();
    }

    getStatusClass(status: StockStatus): string {
        const statusMap: Record<StockStatus, string> = {
            'In Stock': 'status-in-stock',
            'Low Stock': 'status-low-stock',
            'Out of Stock': 'status-out-of-stock'
        };
        return statusMap[status];
    }
}
