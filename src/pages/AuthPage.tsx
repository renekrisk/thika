import Registration from "../components/Registration";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface AuthPageProps {
    mode: 'register' | 'login';
}

export default function AuthPage({ mode }: AuthPageProps) {
    return (
        <>
            <div className="bg-white">
                <Navbar />
            </div>
            <main className="pt-20">
                <Registration initialMode={mode} />
            </main>
            <Footer />
        </>
    )
}
