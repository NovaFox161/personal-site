import type {AppProps} from 'next/app'
import "./globals.css"

export default function MyApp({Component, pageProps}: AppProps) {
    return (
        //<Navbar/>
        <main className="min-h-screen">
            <Component {...pageProps}/>
        </main>
        //<Footer/>
    )
}