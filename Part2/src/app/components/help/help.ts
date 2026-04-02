/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 2
 * Help & FAQ Component
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-help',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="help-container">
            <header class="page-header">
                <h1>❓ Help & Support</h1>
                <p>FAQs and troubleshooting guide for the Inventory Management System</p>
            </header>

            <section class="quick-links">
                <h2>🚀 Quick Links</h2>
                <div class="link-grid">
                    <button class="link-card" (click)="scrollTo('adding-items')">
                        <span class="link-icon">➕</span>
                        <span>Adding Items</span>
                    </button>
                    <button class="link-card" (click)="scrollTo('editing-items')">
                        <span class="link-icon">✏️</span>
                        <span>Editing Items</span>
                    </button>
                    <button class="link-card" (click)="scrollTo('searching')">
                        <span class="link-icon">🔍</span>
                        <span>Searching</span>
                    </button>
                    <button class="link-card" (click)="scrollTo('data-storage')">
                        <span class="link-icon">💾</span>
                        <span>Data Storage</span>
                    </button>
                </div>
            </section>

            <section class="faq-section">
                <h2>📖 Frequently Asked Questions</h2>
                
                <div class="faq-list">
                    <div class="faq-item" [class.expanded]="expandedFaq() === 1" (click)="toggleFaq(1)">
                        <div class="faq-question">
                            <span>How do I add a new item?</span>
                            <span class="faq-arrow">{{ expandedFaq() === 1 ? '▲' : '▼' }}</span>
                        </div>
                        @if (expandedFaq() === 1) {
                            <div class="faq-answer">
                                <p>To add a new item:</p>
                                <ol>
                                    <li>Go to the "Inventory" page using the navigation menu</li>
                                    <li>Fill in all required fields (Item ID, Name, Category, Quantity, Price, Supplier, Stock Status, Popular Item)</li>
                                    <li>Optionally, add a comment in the "Comment" field</li>
                                    <li>Click the "Add Item" button</li>
                                </ol>
                                <p class="tip"><strong>Tip:</strong> Item ID must be unique - you cannot use an ID that's already in the system.</p>
                            </div>
                        }
                    </div>

                    <div class="faq-item" [class.expanded]="expandedFaq() === 2" (click)="toggleFaq(2)">
                        <div class="faq-question">
                            <span>How do I edit an existing item?</span>
                            <span class="faq-arrow">{{ expandedFaq() === 2 ? '▲' : '▼' }}</span>
                        </div>
                        @if (expandedFaq() === 2) {
                            <div class="faq-answer">
                                <p>To edit an item:</p>
                                <ol>
                                    <li>Go to the "Inventory" page</li>
                                    <li>Find the item in the table</li>
                                    <li>Click the "Edit" button in the Actions column</li>
                                    <li>Modify the fields you want to change</li>
                                    <li>Click "Update Item" to save changes</li>
                                </ol>
                                <p class="tip"><strong>Note:</strong> You can cancel editing by clicking the "Cancel" button.</p>
                            </div>
                        }
                    </div>

                    <div class="faq-item" [class.expanded]="expandedFaq() === 3" (click)="toggleFaq(3)">
                        <div class="faq-question">
                            <span>How do I delete an item?</span>
                            <span class="faq-arrow">{{ expandedFaq() === 3 ? '▲' : '▼' }}</span>
                        </div>
                        @if (expandedFaq() === 3) {
                            <div class="faq-answer">
                                <p>To delete an item:</p>
                                <ol>
                                    <li>Go to the "Inventory" page</li>
                                    <li>Find the item you want to delete</li>
                                    <li>Click the "Delete" button in the Actions column</li>
                                    <li>A confirmation modal will appear</li>
                                    <li>Click "Delete" to confirm or "Cancel" to abort</li>
                                </ol>
                                <p class="warning"><strong>Warning:</strong> Deletion cannot be undone!</p>
                            </div>
                        }
                    </div>

                    <div class="faq-item" [class.expanded]="expandedFaq() === 4" (click)="toggleFaq(4)">
                        <div class="faq-question">
                            <span>How does the search feature work?</span>
                            <span class="faq-arrow">{{ expandedFaq() === 4 ? '▲' : '▼' }}</span>
                        </div>
                        @if (expandedFaq() === 4) {
                            <div class="faq-answer">
                                <p>The search feature offers multiple ways to find items:</p>
                                <ul>
                                    <li><strong>Text Search:</strong> Type an item name to filter results in real-time</li>
                                    <li><strong>Category Filter:</strong> Select a category to show only items in that category</li>
                                    <li><strong>Status Filter:</strong> Filter by stock status (In Stock, Low Stock, Out of Stock)</li>
                                    <li><strong>Popular Filter:</strong> Show only popular items or regular items</li>
                                </ul>
                                <p>Filters can be combined for more precise results.</p>
                            </div>
                        }
                    </div>

                    <div class="faq-item" [class.expanded]="expandedFaq() === 5" (click)="toggleFaq(5)">
                        <div class="faq-question">
                            <span>Where is my data stored?</span>
                            <span class="faq-arrow">{{ expandedFaq() === 5 ? '▲' : '▼' }}</span>
                        </div>
                        @if (expandedFaq() === 5) {
                            <div class="faq-answer">
                                <p>Data is stored in your browser's <strong>Session Storage</strong>:</p>
                                <ul>
                                    <li>Data persists during your current browser session</li>
                                    <li>Closing the browser or tab will clear the data</li>
                                    <li>Data is not shared with other browsers or devices</li>
                                    <li>Data is stored locally on your device</li>
                                </ul>
                                <p class="tip"><strong>Tip:</strong> Use the "Load Sample" button to quickly populate the system with test data.</p>
                            </div>
                        }
                    </div>

                    <div class="faq-item" [class.expanded]="expandedFaq() === 6" (click)="toggleFaq(6)">
                        <div class="faq-question">
                            <span>What do the stock status colors mean?</span>
                            <span class="faq-arrow">{{ expandedFaq() === 6 ? '▲' : '▼' }}</span>
                        </div>
                        @if (expandedFaq() === 6) {
                            <div class="faq-answer">
                                <ul>
                                    <li><span class="status-dot green"></span> <strong>In Stock (Green):</strong> Item is available and well-stocked</li>
                                    <li><span class="status-dot yellow"></span> <strong>Low Stock (Yellow):</strong> Item availability is running low</li>
                                    <li><span class="status-dot red"></span> <strong>Out of Stock (Red):</strong> Item is currently unavailable</li>
                                </ul>
                            </div>
                        }
                    </div>

                    <div class="faq-item" [class.expanded]="expandedFaq() === 7" (click)="toggleFaq(7)">
                        <div class="faq-question">
                            <span>How do I mark an item as popular?</span>
                            <span class="faq-arrow">{{ expandedFaq() === 7 ? '▲' : '▼' }}</span>
                        </div>
                        @if (expandedFaq() === 7) {
                            <div class="faq-answer">
                                <p>When adding or editing an item, look for the "Popular Item" dropdown:</p>
                                <ul>
                                    <li>Select <strong>"Yes"</strong> to mark the item as popular (shown with ⭐)</li>
                                    <li>Select <strong>"No"</strong> for regular items</li>
                                </ul>
                                <p>You can filter to show only popular items using the navigation or search page.</p>
                            </div>
                        }
                    </div>
                </div>
            </section>

            <section class="troubleshooting">
                <h2>🔧 Troubleshooting</h2>
                
                <div class="trouble-list">
                    <div class="trouble-item">
                        <h4>❌ "Item ID already exists" error</h4>
                        <p>Each item must have a unique ID. Try a different ID or delete the existing item first.</p>
                    </div>

                    <div class="trouble-item">
                        <h4>❌ Data disappeared after closing browser</h4>
                        <p>This is expected! Session Storage only persists during your browser session. Use local storage or export data for permanent storage.</p>
                    </div>

                    <div class="trouble-item">
                        <h4>❌ Form won't submit</h4>
                        <p>Check that all required fields (*) are filled in. Required fields are: Item ID, Name, Category, Quantity, Price, Supplier, Status, and Popular.</p>
                    </div>

                    <div class="trouble-item">
                        <h4>❌ Numbers not accepted</h4>
                        <p>Quantity and Price must be non-negative numbers. Letters and special characters are not allowed in numeric fields.</p>
                    </div>
                </div>
            </section>

            <section class="contact">
                <h2>📧 Contact & Support</h2>
                <div class="contact-card">
                    <p><strong>Course:</strong> PROG2005 - Programming Mobile Systems</p>
                    <p><strong>Author:</strong> Hanyu Man (whw343)</p>
                    <p><strong>Institution:</strong> Southern Cross University</p>
                    <p><strong>Assignment:</strong> Assessment 2 - Part 2 (Angular)</p>
                </div>
            </section>
        </div>
    `,
    styles: [`
        .help-container {
            max-width: 1000px;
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

        section {
            margin-bottom: 2.5rem;
        }

        section h2 {
            color: #1e293b;
            margin-bottom: 1.5rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #e2e8f0;
        }

        .quick-links {
            background: white;
            padding: 1.5rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .link-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 1rem;
        }

        .link-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 1.5rem 1rem;
            background: #f8fafc;
            border: 2px solid #e2e8f0;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .link-card:hover {
            background: #2563eb;
            color: white;
            border-color: #2563eb;
        }

        .link-icon {
            font-size: 2rem;
            margin-bottom: 0.5rem;
        }

        .faq-section {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .faq-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .faq-item {
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            overflow: hidden;
            cursor: pointer;
        }

        .faq-item:hover {
            border-color: #2563eb;
        }

        .faq-question {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            background: #f8fafc;
            font-weight: 600;
            color: #1e293b;
        }

        .faq-arrow {
            color: #64748b;
            font-size: 0.9rem;
        }

        .faq-answer {
            padding: 1rem;
            background: white;
            border-top: 1px solid #e2e8f0;
            line-height: 1.7;
            color: #475569;
            animation: expand 0.3s ease;
        }

        @keyframes expand {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .faq-answer ol, .faq-answer ul {
            margin: 1rem 0 1rem 1.5rem;
        }

        .faq-answer li {
            margin-bottom: 0.5rem;
        }

        .tip {
            background: #d1fae5;
            padding: 0.75rem;
            border-radius: 6px;
            margin-top: 1rem;
            color: #065f46;
        }

        .warning {
            background: #fee2e2;
            padding: 0.75rem;
            border-radius: 6px;
            margin-top: 1rem;
            color: #991b1b;
        }

        .status-dot {
            display: inline-block;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            margin-right: 0.5rem;
        }

        .status-dot.green { background: #10b981; }
        .status-dot.yellow { background: #f59e0b; }
        .status-dot.red { background: #ef4444; }

        .troubleshooting {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .trouble-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .trouble-item {
            padding: 1rem;
            background: #fef3c7;
            border-radius: 8px;
            border-left: 4px solid #f59e0b;
        }

        .trouble-item h4 {
            color: #92400e;
            margin-bottom: 0.5rem;
        }

        .trouble-item p {
            color: #78350f;
        }

        .contact {
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            padding: 2rem;
            border-radius: 12px;
            color: white;
        }

        .contact h2 {
            color: white;
            border-bottom-color: rgba(255, 255, 255, 0.3);
        }

        .contact-card {
            background: rgba(255, 255, 255, 0.1);
            padding: 1.5rem;
            border-radius: 8px;
        }

        .contact-card p {
            margin-bottom: 0.75rem;
        }

        .contact-card p:last-child {
            margin-bottom: 0;
        }

        @media (max-width: 768px) {
            .help-container {
                padding: 1rem;
            }

            .link-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
    `]
})
export class HelpComponent {
    readonly expandedFaq = signal<number | null>(null);

    toggleFaq(id: number): void {
        if (this.expandedFaq() === id) {
            this.expandedFaq.set(null);
        } else {
            this.expandedFaq.set(id);
        }
    }

    scrollTo(section: string): void {
        // In a real app, this would scroll to the section
        console.log('Scroll to:', section);
    }
}
