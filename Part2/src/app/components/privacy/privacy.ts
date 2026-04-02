/**
 * =====================================================
 * PROG2005 Assignment 2 - Part 2
 * Privacy & Security Analysis Component
 * Author: Hanyu Man (whw343)
 * =====================================================
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-privacy',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="privacy-container">
            <header class="page-header">
                <h1>🔒 Privacy & Security Analysis</h1>
                <p>Understanding security considerations in mobile applications</p>
            </header>

            <section class="intro-section">
                <div class="intro-card">
                    <span class="intro-icon">📱</span>
                    <div>
                        <h2>Why Privacy & Security Matter</h2>
                        <p>Mobile applications handle sensitive user data and require robust security measures to protect against unauthorized access, data breaches, and privacy violations.</p>
                    </div>
                </div>
            </section>

            <section class="security-topics">
                <h2>🔐 Key Security Considerations</h2>
                
                <div class="topic-grid">
                    <div class="topic-card">
                        <div class="topic-icon">🔑</div>
                        <h3>Authentication & Authorization</h3>
                        <p>Implement secure user authentication and role-based access control to ensure only authorized users can access sensitive data.</p>
                        <ul class="topic-list">
                            <li>Use strong password policies</li>
                            <li>Implement multi-factor authentication (MFA)</li>
                            <li>Use OAuth 2.0 for third-party authentication</li>
                            <li>Implement session timeout and token expiration</li>
                        </ul>
                    </div>

                    <div class="topic-card">
                        <div class="topic-icon">🔒</div>
                        <h3>Data Encryption</h3>
                        <p>Protect data both at rest and in transit using industry-standard encryption algorithms.</p>
                        <ul class="topic-list">
                            <li>Use HTTPS/TLS for data transmission</li>
                            <li>Encrypt sensitive data stored locally</li>
                            <li>Implement end-to-end encryption for messages</li>
                            <li>Use secure key management practices</li>
                        </ul>
                    </div>

                    <div class="topic-card">
                        <div class="topic-icon">📊</div>
                        <h3>Data Minimization</h3>
                        <p>Collect only the data necessary for the application's functionality to reduce privacy risks.</p>
                        <ul class="topic-list">
                            <li>Only request essential permissions</li>
                            <li>Provide clear privacy notices</li>
                            <li>Allow users to export/delete their data</li>
                            <li>Implement data retention policies</li>
                        </ul>
                    </div>

                    <div class="topic-card">
                        <div class="topic-icon">🐛</div>
                        <h3>Input Validation</h3>
                        <p>Validate all user inputs to prevent injection attacks and ensure data integrity.</p>
                        <ul class="topic-list">
                            <li>Sanitize user input on client-side</li>
                            <li>Validate data on server-side as well</li>
                            <li>Use parameterized queries to prevent SQL injection</li>
                            <li>Implement content security policies</li>
                        </ul>
                    </div>

                    <div class="topic-card">
                        <div class="topic-icon">📱</div>
                        <h3>Mobile-Specific Security</h3>
                        <p>Address unique security challenges in mobile environments.</p>
                        <ul class="topic-list">
                            <li>Secure local storage with encryption</li>
                            <li>Implement device fingerprinting safeguards</li>
                            <li>Use secure enclave for sensitive operations</li>
                            <li>Implement remote wipe capabilities</li>
                        </ul>
                    </div>

                    <div class="topic-card">
                        <div class="topic-icon">🔍</div>
                        <h3>Regular Security Audits</h3>
                        <p>Continuously monitor and test the application for vulnerabilities.</p>
                        <ul class="topic-list">
                            <li>Conduct penetration testing regularly</li>
                            <li>Use automated security scanning tools</li>
                            <li>Review third-party library security</li>
                            <li>Maintain an incident response plan</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section class="best-practices">
                <h2>✅ Best Practices for This Application</h2>
                
                <div class="practice-list">
                    <div class="practice-item">
                        <span class="practice-icon">✓</span>
                        <div>
                            <h4>Session Storage Over Local Storage</h4>
                            <p>Using sessionStorage instead of localStorage ensures data is automatically cleared when the browser session ends, reducing the risk of sensitive data exposure.</p>
                        </div>
                    </div>

                    <div class="practice-item">
                        <span class="practice-icon">✓</span>
                        <div>
                            <h4>Input Validation</h4>
                            <p>All form inputs are validated both on client and server sides to prevent XSS attacks and data corruption.</p>
                        </div>
                    </div>

                    <div class="practice-item">
                        <span class="practice-icon">✓</span>
                        <div>
                            <h4>No External API Calls</h4>
                            <p>The application operates without server-side interaction, reducing attack surface and protecting user data from network-based threats.</p>
                        </div>
                    </div>

                    <div class="practice-item">
                        <span class="practice-icon">✓</span>
                        <div>
                            <h4>XSS Prevention</h4>
                            <p>All user-generated content is properly escaped before being rendered to prevent Cross-Site Scripting attacks.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section class="references">
                <h2>📚 References</h2>
                <ul class="reference-list">
                    <li>OWASP Mobile Security Project: <a href="https://owasp.org/www-project-mobile-security/" target="_blank">owasp.org/www-project-mobile-security</a></li>
                    <li>Google Android Security: <a href="https://developer.android.com/training/articles/security-tips" target="_blank">Android Security Tips</a></li>
                    <li>Apple Security Guide: <a href="https://developer.apple.com/documentation/security" target="_blank">Apple Security Documentation</a></li>
                    <li>NIST Cybersecurity Framework: <a href="https://www.nist.gov/cyberframework" target="_blank">NIST CSF</a></li>
                </ul>
            </section>

            <section class="genai-section">
                <h2>🤖 GenAI Use in This Project</h2>
                <div class="genai-content">
                    <p><strong>Limited Use of Generative AI:</strong></p>
                    <p>This assignment utilized Level 2 GenAI tools for specific purposes within the permitted guidelines:</p>
                    <ul>
                        <li><strong>Research & Problem Formulation:</strong> GenAI was used to research Angular best practices and TypeScript design patterns.</li>
                        <li><strong>Brainstorming:</strong> GenAI assisted in ideating the application architecture and UI/UX design.</li>
                        <li><strong>Code Review & Troubleshooting:</strong> GenAI helped identify and resolve coding issues and debugging.</li>
                    </ul>
                    <p class="disclaimer"><strong>Important:</strong> All code was reviewed, understood, and modified as necessary by the author. The student takes full responsibility for the final implementation and can explain any part of the code.</p>
                </div>
            </section>
        </div>
    `,
    styles: [`
        .privacy-container {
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

        .intro-card {
            display: flex;
            gap: 1.5rem;
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            color: white;
            padding: 2rem;
            border-radius: 12px;
        }

        .intro-icon {
            font-size: 3rem;
        }

        .intro-card h2 {
            color: white;
            border-bottom: none;
            margin-bottom: 0.75rem;
        }

        .intro-card p {
            opacity: 0.95;
            line-height: 1.7;
        }

        .topic-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
        }

        .topic-card {
            background: white;
            padding: 1.5rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .topic-icon {
            font-size: 2rem;
            margin-bottom: 1rem;
        }

        .topic-card h3 {
            color: #1e293b;
            margin-bottom: 0.75rem;
        }

        .topic-card p {
            color: #64748b;
            margin-bottom: 1rem;
            line-height: 1.6;
        }

        .topic-list {
            color: #475569;
            padding-left: 1.25rem;
        }

        .topic-list li {
            margin-bottom: 0.5rem;
            line-height: 1.5;
        }

        .best-practices, .genai-section {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .practice-list {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        .practice-item {
            display: flex;
            gap: 1rem;
            padding: 1rem;
            background: #f8fafc;
            border-radius: 8px;
            border-left: 4px solid #10b981;
        }

        .practice-icon {
            color: #10b981;
            font-size: 1.5rem;
            font-weight: bold;
        }

        .practice-item h4 {
            color: #1e293b;
            margin-bottom: 0.5rem;
        }

        .practice-item p {
            color: #64748b;
            line-height: 1.6;
        }

        .reference-list {
            list-style: none;
            padding: 0;
        }

        .reference-list li {
            padding: 0.75rem 0;
            border-bottom: 1px solid #e2e8f0;
        }

        .reference-list li:last-child {
            border-bottom: none;
        }

        .reference-list a {
            color: #2563eb;
            text-decoration: none;
        }

        .reference-list a:hover {
            text-decoration: underline;
        }

        .genai-content {
            background: #f8fafc;
            padding: 1.5rem;
            border-radius: 8px;
            line-height: 1.8;
        }

        .genai-content ul {
            margin: 1rem 0 1rem 1.5rem;
        }

        .genai-content li {
            margin-bottom: 0.5rem;
        }

        .disclaimer {
            margin-top: 1rem;
            padding: 1rem;
            background: #fef3c7;
            border-radius: 8px;
            border-left: 4px solid #f59e0b;
        }

        @media (max-width: 768px) {
            .privacy-container {
                padding: 1rem;
            }

            .intro-card {
                flex-direction: column;
                text-align: center;
            }

            .intro-icon {
                font-size: 2rem;
            }
        }
    `]
})
export class PrivacyComponent {}
