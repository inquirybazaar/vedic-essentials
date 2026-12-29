
import { Poppins, Bebas_Neue } from "next/font/google";
import "./globals.css";
import LenisProvider from "./LenisProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-poppins",
    display: "swap",
});

const bebasNeue = Bebas_Neue({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-bebas",
    display: "swap",
});

export const metadata = {
    title: "Vedic Essentials",
    description: "Discover natural wellness with Vedic Essentials.",
};

export default function RootLayout({ children }) {
    return (
        <html
            lang="en"
            className={`${poppins.variable} ${bebasNeue.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <LenisProvider>
                    <Navbar />
                    {children}
                    <Footer />
                </LenisProvider>
            </body>
        </html>
    );
}
