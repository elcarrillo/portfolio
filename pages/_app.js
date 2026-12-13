import { useEffect } from 'react';
import Script from 'next/script';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import '../styles/custom.global.scss';
import { useRouter } from 'next/router';

// Next.js strips Font Awesome's runtime-injected style tag, so ship its CSS with the app instead.
config.autoAddCss = false;

function MyApp({ Component, pageProps }) {
  const router = useRouter();


  useEffect(() => {
    // Load Bootstrap JavaScript
    import('bootstrap/dist/js/bootstrap.bundle.min.js');

    // Google Analytics route change tracking
    const handleRouteChange = (url) => {
      if (window.gtag) {
        window.gtag('config', 'G-LJYYDQTM1K', {
          page_path: url,
        });
      }
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      {/* Load the Google Analytics Script */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=G-LJYYDQTM1K`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LJYYDQTM1K');
          `,
        }}
      />
      {/* Cloudflare Web Analytics */}
      <Script
        strategy="afterInteractive"
        src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon='{"token": "9f44359fe3184e9e8a24e2c8f739d71b"}'
      />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
