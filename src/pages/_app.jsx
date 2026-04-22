import NavBar from "./components/NavBar"; 
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from "react";
import { CartProvider } from '../context/CartContext';
import { SessionProvider } from "next-auth/react";

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.min.js");

    const fetchWisdom = async () => {
      try {
        const res = await fetch('https://dummyjson.com/quotes/random');
        const data = await res.json();
        
        toast.info(`💡 Wisdom: ${data.quote}`, {
          position: "bottom-left",
          autoClose: 6000,
          theme: "colored",
        });
      } catch (error) {
        console.error("Quote fetch failed", error);
      }
    };

    fetchWisdom();

    const interval = setInterval(fetchWisdom, 60000);

    return () => clearInterval(interval);
  }, []);

  if (Component.getLayout) {
    return (
      <>
        {Component.getLayout(<Component {...pageProps} />)}
        <ToastContainer />
      </>
    );
  }

  return (
    <SessionProvider session={session}>
      <CartProvider>
        <div className="d-flex flex-column min-vh-100">
          <NavBar />
          <main className="container flex-grow-1 py-4">
            <Component {...pageProps} />
          </main>
          <Footer />
        </div>
      </CartProvider>
      <ToastContainer 
        position="bottom-left"
        limit={1}
      />
    </SessionProvider>
  );
}