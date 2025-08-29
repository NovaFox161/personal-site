import Document, {Head, Html, Main, NextScript} from 'next/document'

export default class MyDocument extends Document {
    render() {
        return (
            <Html className='bg-almost-black'>
                <Head>
                    <link rel="icon" href="/favicon.ico"/>
                    {/* TODO: Uncomment once I generate these
                    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"/>
                    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"/>
                    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"/>
                    <link rel="manifest" href="/site.webmanifest"/>
                    */}

                    <link rel="stylesheet" href="https://rsms.me/inter/inter.css"/>

                    <meta property='og:title' content='Nova Maday'/>
                    <meta property='og:description' content='Developer/Artist'
                    />
                    <meta property='og:site_name' content='Nova Maday'/>
                    <meta name='theme-color' content='#d65780'/>
                    {/*
                    <meta property='og:image' content='/logos/dark/opaque/logo-type.png'/>
                    <meta name='twitter:card' content='summary_large_image'/>
                    */}x33
                </Head>
                <body>
                <Main/>
                <NextScript/>
                </body>
            </Html>
        )
    }
}