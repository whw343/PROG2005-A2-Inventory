/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 2
 * Search Component - Advanced Search & Filter
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../services/inventory.service';
import { StockStatus } from '../../models/inventory.model';

@Component({
    selector: 'app-search',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
        <div class="search-container">
            <header class="page-header">
                <h1>🔍 Search & Filter</h1>
                <p>Find items by name, category, or stock status</p>
            </header>

            <!-- Search Form -->
            <section class="search-section">
                <div class="search-box">
                    <label for="searchTerm">Search by Name:</label>
                    <div class="search-input-wrapper">
                        <input 
                            type="text" 
                            id="searchTerm" 
                            [(ngModel)]="searchTerm"
                            (ngModelChange)="onSearch()"
                            placeholder="Enter item name...">
                        <span class="search-icon">🔍</span>
                    </div>
                </div>

                <div class="filters">
                    <div class="filter-group">
                        <label for="categoryFilter">Category:</label>
                        <select id="categoryFilter" [(ngModel)]="categoryFilter" (ngModelChange)="onSearch()">
                            <option value="">All Categories</option>
                            @for (cat of categories; track cat) {
                                <option [value]="cat">{{ cat }}</option>
                            }
                        </select>
                    </div>

                    <div class="filter-group">
                        <label for="statusFilter">Stock Status:</label>
                        <select id="statusFilter" [(ngModel)]="statusFilter" (ngModelChange)="onSearch()">
                            <option value="">All Statuses</option>
                            @for (status of stockStatuses; track status) {
                                <option [value]="status">{{ status }}</option>
                            }
                        </select>
                    </div>

                    <div class="filter-group">
                        <label for="popularFilter">Popular Items:</label>
                        <select id="popularFilter" [(ngModel)]="popularFilter" (ngModelChange)="onSearch()">
                            <option value="">All Items</option>
                            <option value="Yes">⭐ Popular Only</option>
                            <option value="No">Regular Items</option>
                        </select>
                    </div>

                    <button class="btn btn-secondary" (click)="resetFilters()">Reset Filters</button>
                </div>
            </section>

            <!-- Results -->
            <section class="results-section">
                <div class="results-header">
                    <h2>📋 Results ({{ filteredItems().length }} items)</h2>
                </div>

                @if (filteredItems().length === 0) {
                    <div class="no-results">
                        <span class="no-results-icon">🔎</span>
                        <p>No items found matching your criteria.</p>
                        <p class="hint">Try adjusting your search terms or filters.</p>
                    </div>
                } @else {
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
                                </tr>
                            </thead>
                            <tbody>
                                @for (item of filteredItems(); track item.itemId) {
                                    <tr>
                                        <td>{{ item.itemId }}</td>
                                        <td>{{ item.itemName }}</td>
                                        <td><span class="category-badge">{{ item.category }}</span></td>
                                        <td>{{ item.quantity }}</td>
                                        <td>\${{ item.price.toFixed(2) }}</td>
                                        <td>{{ item.supplierName }}</td>
                                        <td><span class="status-badge" [class]="getStatusClass(item.stockStatus)">{{ item.stockStatus }}</span></td>
                                        <td>{{ item.popularItem === 'Yes' ? '⭐' : '-' }}</td>
                                    </tr>
                                }
                            </tbody>
                        </table>
                    </div>
                }
            </section>

            <!-- Quick Stats -->
            <section class="stats-section">
                <h2>📊 Quick Statistics</h2>
                <div class="stats-grid">
                    <div class="stat-card">
                        <span class="stat-value">{{ totalItems() }}</span>
                        <span class="stat-label">Total Items</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-value">{{ totalValue() | currency }}</span>
                        <span class="stat-label">Total Value</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-value">{{ popularCount() }}</span>
                        <span class="stat-label">Popular Items</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-value">{{ lowStockCount() }}</span>
                        <span class="stat-label">Low Stock</span>
                    </div>
                </div>
            </section>
        </div>
    `,
    styles: [`
        .search-container {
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

        .search-section {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
            margin-bottom: 2rem;
        }

        .search-box {
            margin-bottom: 1.5rem;
        }

        .search-box label {
            display: block;
            font-weight: 600;
            margin-bottom: 0.5rem;
            color: #374151;
        }

        .search-input-wrapper {
            position: relative;
        }

        .search-input-wrapper input {
            width: 100%;
            padding: 1rem 1rem 1rem 3rem;
            border: 2px solid #e2e8f0;
            border-radius: 8px;
            font-size: 1rem;
            transition: border-color 0.2s ease;
        }

        .search-input-wrapper input:focus {
            outline: none;
            border-color: #2563eb;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .search-icon {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            font-size: 1.2rem;
        }

        .filters {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            align-items: end;
        }

        .filter-group {
            display: flex;
            flex-direction: column;
        }

        .filter-group label {
            font-weight: 600;
            margin-bottom: 0.5rem;
            color: #374151;
        }

        .filter-group select {
            padding: 0.75rem;
            border: 2px solid #e2e8f0;
            border-radius: 8px;
            font-size: 1rem;
            background: white;
            cursor: pointer;
        }

        .filter-group select:focus {
            outline: none;
            border-color: #2563eb;
        }

        .btn {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
            height: fit-content;
        }

        .btn-secondary {
            background: #64748b;
            color: white;
        }

        .btn-secondary:hover {
            background: #475569;
        }

        .results-section {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
            margin-bottom: 2rem;
        }

        .results-header {
            margin-bottom: 1.5rem;
        }

        .results-header h2 {
            color: #1e293b;
        }

        .no-results {
            text-align: center;
            padding: 3rem;
            color: #64748b;
        }

        .no-results-icon {
            font-size: 3rem;
            display: block;
            margin-bottom: 1rem;
        }

        .hint {
            font-size: 0.9rem;
            margin-top: 0.5rem;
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

        .status-in-stock { background: #d1fae5; color: #065f46; }
        .status-low-stock { background: #fef3c7; color: #92400e; }
        .status-out-of-stock { background: #fee2e2; color: #991b1b; }

        .stats-section {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .stats-section h2 {
            color: #1e293b;
            margin-bottom: 1.5rem;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 1.5rem;
        }

        .stat-card {
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            color: white;
            padding: 1.5rem;
            border-radius: 12px;
            text-align: center;
        }

        .stat-value {
            display: block;
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
        }

        .stat-label {
            font-size: 0.9rem;
            opacity: 0.9;
        }

        @media (max-width: 768px) {
            .search-container {
                padding: 1rem;
            }

            .search-section, .results-section, .stats-section {
                padding: 1rem;
            }

            .filters {
                grid-template-columns: 1fr;
            }
        }
    `]
})
export class SearchComponent {
    // Inject service
    private inventoryService = inject(InventoryService);

    searchTerm = '';
    categoryFilter = '';
    statusFilter = '';
    popularFilter = '';

    readonly categories = this.inventoryService.categories;
    readonly stockStatuses = this.inventoryService.stockStatuses;

    readonly allItems = this.inventoryService.inventory;

    readonly filteredItems = computed(() => {
        let items = this.allItems();

        // Name search
        if (this.searchTerm.trim()) {
            const term = this.searchTerm.toLowerCase();
            items = items.filter(item => item.itemName.toLowerCase().includes(term));
        }

        // Category filter
        if (this.categoryFilter) {
            items = items.filter(item => item.category === this.categoryFilter);
        }

        // Status filter
        if (this.statusFilter) {
            items = items.filter(item => item.stockStatus === this.statusFilter);
        }

        // Popular filter
        if (this.popularFilter) {
            items = items.filter(item => item.popularItem === this.popularFilter);
        }

        return items;
    });

    // Statistics
    readonly totalItems = computed(() => this.allItems().length);
    readonly totalValue = computed(() => 
        this.allItems().reduce((sum, item) => sum + (item.price * item.quantity), 0)
    );
    readonly popularCount = computed(() => 
        this.allItems().filter(item => item.popularItem === 'Yes').length
    );
    readonly lowStockCount = computed(() => 
        this.allItems().filter(item => item.stockStatus === 'Low Stock' || item.stockStatus === 'Out of Stock').length
    );

    onSearch(): void {
        // Triggers computed to recalculate
    }

    resetFilters(): void {
        this.searchTerm = '';
        this.categoryFilter = '';
        this.statusFilter = '';
        this.popularFilter = '';
    }

    getStatusClass(status: StockStatus): string {
        const map: Record<StockStatus, string> = {
            'In Stock': 'status-in-stock',
            'Low Stock': 'status-low-stock',
            'Out of Stock': 'status-out-of-stock'
        };
        return map[status];
    }
}
