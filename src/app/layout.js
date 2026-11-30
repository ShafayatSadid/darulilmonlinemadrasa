// app/layout.js
import { Hind_Siliguri, Noto_Serif_Bengali, Inter, Poppins } from 'next/font/google';
import "./globals.css";
import { Toaster } from 'react-hot-toast';

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind',
  display: 'swap',
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  title: {
    default: "Darul Ilm Online Madrasa | Islamic Education Platform",
    template: "%s | Darul Ilm Online Madrasa"
  },
  description: "An online Islamic education platform for expatriate Bangladeshis. Learn Quran, Islamic Studies, and Maqamat from experienced teachers from the comfort of your home.",
  keywords: [
    "Islamic Education", 
    "Online Quran Class", 
    "Darul Ilm Online Madrasa", 
    "Learn Quran Online", 
    "Islamic Studies", 
    "Huffaz Muyallima", 
    "Maqamat",
    "Expatriate Education"
  ],
  authors: [{ name: "Mohammadullah" }],
  creator: "Shafayat Hossain Sadid",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="bn" 
      className={`${hindSiliguri.variable} ${notoSerifBengali.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Toaster position="top-center" /> 
        
        {/* নোট: আপনার Navbar আর Footer এখানে নেই। যদি অন্য কোথাও না থাকে তবে এখানে যোগ করে নিন */}
        <main className="flex-1">{children}</main>
        
      </body>
    </html>
  );
}