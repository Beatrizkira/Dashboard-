import Head from "next/head";
import styles from "./Home.module.css";
import Dashboard from '../Dashboard';
import Header from "../Components/Header"
import SideMenu from "../Components/SideMenu";

export default function Home() {
    return (
        <>
          <Head>
            <title>Dashboard</title>
            <meta name="description" content="Data Dashboard" />
            <meta name="viewport" content="width-device-width, initial-scale-1" />
            <link rel="icon" href="/favicon.ico" />
          </Head>
          <main className={styles.main}>
            <Header />
            {
              session && (
             <>
              <SideMenu />
              <Dashboard />
              </>
              )
            }
            <Login />
           
          </main>
        </>
    )
}