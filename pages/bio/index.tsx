import Image from "next/image";
import Head from "next/head";
import Script from "next/script";
import styles from "./index.module.css";

export default function BioPage() {
  return (
    <>
      <Head>
        <title>Recadinho do Céu</title>
        <meta name="description" content="Bom dia com Deus sempre!" />
        <meta name="theme-color" content="#dff6ff" />
        <meta property="og:title" content="Recadinho do Céu" />
        <meta property="og:description" content="Bom dia com Deus sempre!" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <link rel="icon" type="image/png" href="/bio/favicon.png" />
        <link rel="apple-touch-icon" href="/bio/favicon.png" />
      </Head>

      <Script id="meta-pixel" strategy="afterInteractive">
        {`!(function (f, b, e, v, n, t, s) {
          if (f.fbq) return;
          n = f.fbq = function () {
            n.callMethod
              ? n.callMethod.apply(n, arguments)
              : n.queue.push(arguments);
          };
          if (!f._fbq) f._fbq = n;
          n.push = n;
          n.loaded = !0;
          n.version = "2.0";
          n.queue = [];
          t = b.createElement(e);
          t.async = !0;
          t.src = v;
          s = b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t, s);
        })(
          window,
          document,
          "script",
          "https://connect.facebook.net/en_US/fbevents.js",
        );
        fbq("init", "1209333448418225");
        fbq("track", "PageView");`}
      </Script>

      <div className={styles.page}>
        <noscript>
          <Image
            alt=""
            height={1}
            src="https://www.facebook.com/tr?id=1209333448418225&ev=PageView&noscript=1"
            style={{ display: "none" }}
            unoptimized
            width={1}
          />
        </noscript>
        <main className={styles.main}>
          <Image
            alt="Logo do Recadinho do Céu: um balão de mensagem dentro de uma nuvem"
            className={styles.logo}
            height={396}
            priority
            src="/bio/logo.png"
            width={480}
          />
          <h1>Recadinho do Céu</h1>
          <p className={styles.tagline}>Bom dia com Deus sempre!</p>
          <ul className={styles.links}>
            <li>
              <a
                className={styles.link}
                href="https://whatsapp.com/channel/0029Vb5pZJeA2pL8lTJ0Ua0j"
                rel="noopener"
                target="_blank"
              >
                <strong className={styles.linkTitle}>
                  Receba o recadinho direto no WhatsApp
                </strong>
                <span className={styles.linkDescription}>
                  Toque para entrar no canal.
                </span>
              </a>
            </li>
          </ul>
        </main>
      </div>
    </>
  );
}
