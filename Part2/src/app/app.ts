/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 2
 * Main App Component with Navigation
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, RouterOutlet, RouterLink],
    template: `
        <div class="app-container">
            <nav class="main-nav">
                <div class="nav-brand">
                    <span class="brand-icon">📦</span>
                    <span class="brand-text">Inventory System</span>
                </div>
                <button class="mobile-menu-btn" (click)="toggleMobileMenu()">
                    {{ mobileMenuOpen() ? '✕' : '☰' }}
                </button>
                <ul class="nav-links" [class.mobile-open]="mobileMenuOpen()">
                    <li>
                        <a routerLink="/home" routerLinkActive="active" (click)="closeMobileMenu()">
                            <span class="nav-icon">🏠</span>
                            <span>Home</span>
                        </a>
                    </li>
                    <li>
                        <a routerLink="/inventory" routerLinkActive="active" (click)="closeMobileMenu()">
                            <span class="nav-icon">📋</span>
                            <span>Inventory</span>
                        </a>
                    </li>
                    <li>
                        <a routerLink="/search" routerLinkActive="active" (click)="closeMobileMenu()">
                            <span class="nav-icon">🔍</span>
                            <span>Search</span>
                        </a>
                    </li>
                    <li>
                        <a routerLink="/privacy" routerLinkActive="active" (click)="closeMobileMenu()">
                            <span class="nav-icon">🔒</span>
                            <span>Privacy</span>
                        </a>
                    </li>
                    <li>
                        <a routerLink="/help" routerLinkActive="active" (click)="closeMobileMenu()">
                            <span class="nav-icon">❓</span>
                            <span>Help</span>
                        </a>
                    </li>
                </ul>
            </nav>

            <main class="main-content">
                <router-outlet />
            </main>

            <footer class="main-footer">
                <p>PROG2005 Programming Mobile Systems | Part 2: Angular Application</p>
                <p>Author: Hanyu Man (whw343) | Southern Cross University</p>
            </footer>
        </div>
    `,
    styles: [`
        :host {
            display: block;
            min-height: 100vh;
        }

        .app-container {
            display: flex;
            flex-direction: column;
            min-height: 100vh;
        }

        .main-nav {
            background: white;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            padding: 0 2rem;
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .nav-brand {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 1rem 0;
        }

        .brand-icon {
            font-size: 1.75rem;
        }

        .brand-text {
            font-size: 1.25rem;
            font-weight: 700;
            color: #1e293b;
        }

        .nav-links {
            display: flex;
            list-style: none;
            margin: 0;
            padding: 0;
            gap: 0.5rem;
        }

        .nav-links a {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem 1.25rem;
            color: #475569;
            text-decoration: none;
            border-radius: 8px;
            transition: all 0.2s ease;
            font-weight: 500;
        }

        .nav-links a:hover {
            background: #f1f5f9;
            color: #1e293b;
        }

        .nav-links a.active {
            background: #2563eb;
            color: white;
        }

        .nav-icon {
            font-size: 1.1rem;
        }

        .mobile-menu-btn {
            display: none;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0.5rem;
        }

        .main-content {
            flex: 1;
            background: #f8fafc;
        }

        .main-footer {
            background: #1e293b;
            color: white;
            text-align: center;
            padding: 1.5rem 2rem;
        }

        .main-footer p {
            margin: 0.25rem 0;
            font-size: 0.9rem;
        }

        .main-footer p:first-child {
            font-weight: 600;
        }

        @media (max-width: 768px) {
            .main-nav {
                padding: 0 1rem;
            }

            .mobile-menu-btn {
                display: block;
                position: absolute;
                right: 1rem;
                top: 1rem;
            }

            .nav-links {
                display: none;
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                padding: 1rem;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                gap: 0.25rem;
            }

            .nav-links.mobile-open {
                display: flex;
            }

            .nav-links a {
                padding: 1rem;
            }
        }
    `]
})
export class AppComponent {
    mobileMenuOpen = () => false;
    
    toggleMobileMenu(): void {
        this.mobileMenuOpen = () => !this.mobileMenuOpen();
    }

    closeMobileMenu(): void {
        this.mobileMenuOpen = () => false;
    }
}
