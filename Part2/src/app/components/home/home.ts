/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 2
 * Home Component - App Introduction
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
        <div class="home-container">
            <header class="hero">
                <div class="hero-content">
                    <h1>📦 Inventory Management System</h1>
                    <p class="subtitle">PROG2005 - Part 2 | Angular Application</p>
                    <p class="author">Author: Hanyu Man (whw343)</p>
                </div>
            </header>

            <section class="features">
                <h2>🎯 Application Features</h2>
                <div class="feature-grid">
                    <div class="feature-card">
                        <span class="feature-icon">📋</span>
                        <h3>Inventory Management</h3>
                        <p>Add, edit, update, and delete inventory items with full CRUD operations.</p>
                    </div>
                    <div class="feature-card">
                        <span class="feature-icon">🔍</span>
                        <h3>Advanced Search</h3>
                        <p>Search by name, filter by category, status, and popularity.</p>
                    </div>
                    <div class="feature-card">
                        <span class="feature-icon">🔒</span>
                        <h3>Security Analysis</h3>
                        <p>Learn about privacy and security considerations in mobile apps.</p>
                    </div>
                    <div class="feature-card">
                        <span class="feature-icon">❓</span>
                        <h3>Help & Support</h3>
                        <p>FAQs and troubleshooting guides to help you use the app.</p>
                    </div>
                </div>
            </section>

            <section class="quick-actions">
                <h2>🚀 Quick Actions</h2>
                <div class="action-buttons">
                    <a routerLink="/inventory" class="action-btn primary">
                        <span>Manage Inventory</span>
                        <span class="arrow">→</span>
                    </a>
                    <a routerLink="/search" class="action-btn secondary">
                        <span>Search Items</span>
                        <span class="arrow">→</span>
                    </a>
                </div>
            </section>

            <section class="tech-stack">
                <h2>💻 Technology Stack</h2>
                <div class="tech-list">
                    <span class="tech-badge">Angular 19</span>
                    <span class="tech-badge">TypeScript</span>
                    <span class="tech-badge">SCSS</span>
                    <span class="tech-badge">Reactive Forms</span>
                    <span class="tech-badge">Signals</span>
                </div>
            </section>
        </div>
    `,
    styles: [`
        .home-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }

        .hero {
            text-align: center;
            padding: 3rem 2rem;
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            color: white;
            border-radius: 16px;
            margin-bottom: 2rem;
            box-shadow: 0 4px 20px rgba(37, 99, 235, 0.3);
        }

        .hero h1 {
            font-size: 2.5rem;
            margin-bottom: 0.5rem;
        }

        .subtitle {
            font-size: 1.2rem;
            opacity: 0.9;
            margin-bottom: 0.25rem;
        }

        .author {
            font-size: 0.9rem;
            opacity: 0.8;
        }

        section {
            margin-bottom: 2rem;
        }

        section h2 {
            color: #1e293b;
            margin-bottom: 1.5rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #e2e8f0;
        }

        .feature-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
        }

        .feature-card {
            background: white;
            padding: 1.5rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .feature-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
        }

        .feature-icon {
            font-size: 2.5rem;
            display: block;
            margin-bottom: 1rem;
        }

        .feature-card h3 {
            color: #1e293b;
            margin-bottom: 0.5rem;
        }

        .feature-card p {
            color: #64748b;
            font-size: 0.95rem;
            line-height: 1.6;
        }

        .action-buttons {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
        }

        .action-btn {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 1rem 2rem;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.2s ease;
            flex: 1;
            min-width: 200px;
        }

        .action-btn.primary {
            background: #2563eb;
            color: white;
        }

        .action-btn.primary:hover {
            background: #1d4ed8;
        }

        .action-btn.secondary {
            background: #f1f5f9;
            color: #1e293b;
        }

        .action-btn.secondary:hover {
            background: #e2e8f0;
        }

        .action-btn .arrow {
            transition: transform 0.2s ease;
        }

        .action-btn:hover .arrow {
            transform: translateX(4px);
        }

        .tech-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
        }

        .tech-badge {
            background: #dbeafe;
            color: #1d4ed8;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 500;
        }

        @media (max-width: 768px) {
            .hero h1 {
                font-size: 1.8rem;
            }

            .hero {
                padding: 2rem 1rem;
            }

            .home-container {
                padding: 1rem;
            }
        }
    `]
})
export class HomeComponent {}
