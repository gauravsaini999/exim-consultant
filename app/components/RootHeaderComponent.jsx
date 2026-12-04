"use client";

import Image from "next/image";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './RootHeaderComponent.module.css';

const links = [
    { href: '/', label: 'Home' },
    { href: '/clients', label: 'Clients' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/faqs', label: 'FAQs' },
    { href: '/about', label: 'About' },
    { href: '/contactus', label: 'Contact Us' },
];

export default function RootHeaderComponent() {
    const pathname = usePathname();

    return (
        <div className="container">
            <header className="d-flex flex-wrap justify-content-left py-3 mb-4 border-bottom">
                <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-dark text-decoration-none">
                    <Image src="/logo.png" alt="logo image" width="75" height="75" loading="eager" />
                    <span className="fs-4 text-success">Gaurav's Exim Consultations
                    </span>
                </a>
                <ul className={`nav nav-pills ${styles['h-center-pills']}`}>
                    {links.map(({ href, label }) => {
                        const isActive =
                            pathname === href ||
                            (href !== '/' && pathname.startsWith(`${href}/`));

                        return (
                            <li className="nav-item" key={href}>
                                <Link
                                    href={href}
                                    className={`nav-link${isActive ? ' active' : ''} ${styles['reduce-pill-padding']} text-success`}
                                    aria-current={isActive ? 'page' : undefined}
                                >
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </header>
        </div>
    );
}