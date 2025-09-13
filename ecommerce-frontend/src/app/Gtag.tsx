import Script from "next/script";

const Gtag: React.FC = () => {
    // I might not be using this at all. 
    return (
        <>
            <Script
                async
                src="https://www.googletagmanager.com/gtag/js?id=AW-16753556773"
                strategy="afterInteractive"
            />
            <Script id="google-ads-script" strategy="afterInteractive">
                {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){
                    dataLayer.push(arguments);
                } 
                gtag('js', new Date());
                gtag('config', 'AW-16753556773');`
                }
            </Script>

        </>
    );
};

export default Gtag;