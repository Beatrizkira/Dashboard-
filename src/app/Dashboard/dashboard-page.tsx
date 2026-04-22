import React from "react";
import Link from "next/link";
import styles from "./dashboard-page.module.css";

const dashboard = () => {
    return (
        <div className={styles.dashboardContainer}>
            <h1 className={styles.header}>Header</h1>
            <ul className={styles.menu}>
                <li>
                    <Link href="/dashboard/analytics" className={styles.menuItem}>
                        Analytics
                    </Link>
                </li>
                <li>
                    <Link href="/dashboard/profile" className={styles.menuItem}>
                        Profile
                    </Link>
                </li>
                <li>
                    <Link href="/dashboard/settings" className={styles.menuItem}>
                        Settings
                    </Link>
                </li>
            </ul>
        </div>
    );
};

export default dashboard;