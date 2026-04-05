/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 2
 * App Routes Configuration
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { InventoryComponent } from './components/inventory/inventory';
import { SearchComponent } from './components/search/search';
import { PrivacyComponent } from './components/privacy/privacy';
import { HelpComponent } from './components/help/help';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', title: 'Home', component: HomeComponent },
    { path: 'inventory', title: 'Inventory', component: InventoryComponent },
    { path: 'search', title: 'Search', component: SearchComponent },
    { path: 'privacy', title: 'Privacy & Security', component: PrivacyComponent },
    { path: 'help', title: 'Help', component: HelpComponent },
    { path: '**', redirectTo: '/home' }
];
