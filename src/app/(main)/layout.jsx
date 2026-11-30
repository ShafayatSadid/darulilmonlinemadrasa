// app/(main)/layout.jsx
import NavBar from '@/components/shared/NavBar';
import WhatsAppButton from '@/components/shared/WhatsAppButton';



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

export default function MainLayout({ children }) {
  return (
    <>

      <WhatsAppButton />
      <NavBar />
      <main className="mt-16 md:mt-20">{children}</main>



    </>
  );
}
