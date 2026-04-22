import Navbar from "@/app/component/NavBar/page"; 
import Script from 'next/script'; 
import Footer from "@/app/component/Footer/page"; 



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link 
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" 
          rel="stylesheet" 
        />
      </head>
      <body>
     
            <Navbar />
            <main style={{ minHeight: '80vh' }}>
              {children}
            </main>
            <Footer />
        
        
        <Script 
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}