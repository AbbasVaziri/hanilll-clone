import { Fragment } from "react";

type AnalyticsProps = {
  yandexMetrika?: boolean;
  microsoftClarity?: boolean;
  umami?: boolean;
};

function envFlag(name: string, defaultValue: boolean): boolean {
  const raw = process.env[name];
  if (raw == null || raw === "") return defaultValue;
  const v = raw.trim().toLowerCase();
  if (["1", "true", "yes", "on", "enabled"].includes(v)) return true;
  if (["0", "false", "no", "off", "disabled"].includes(v)) return false;
  return defaultValue;
}

const Analytics = ({
  yandexMetrika = envFlag("NEXT_PUBLIC_ANALYTICS_YANDEX_METRIKA", true),
  microsoftClarity = envFlag("NEXT_PUBLIC_ANALYTICS_MICROSOFT_CLARITY", true),
  umami = envFlag("NEXT_PUBLIC_ANALYTICS_UMAMI", true),
}: AnalyticsProps) => {
  if (process.env.NEXT_PUBLIC_STATE !== "production") return null;

  return (
    <Fragment>
      {/* --- Yandex Metrika Script --- */}
      {yandexMetrika ? (
        <>
          <script
            id="yandex-metrika"
            dangerouslySetInnerHTML={{
              __html: `
              (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
              (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

              ym(101992166, "init", {
                    clickmap:true,
                    trackLinks:true,
                    accurateTrackBounce:true,
                    ecommerce:"dataLayer"
              });
            `,
            }}
          />
          <noscript>
            <div>
              <img
                src="https://mc.yandex.ru/watch/101992166"
                style={{ position: "absolute", left: "-9999px" }}
                alt=""
              />
            </div>
          </noscript>
        </>
      ) : null}

      {/* --- Microsoft Clarity Script --- */}
      {microsoftClarity ? (
        <script
          id="microsoft-clarity"
          dangerouslySetInnerHTML={{
            __html: `
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "syb7uln3zp");
          `,
          }}
        />
      ) : null}

      {/* --- Umami Analytics Script --- */}
      {umami ? (
        <script
          async
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="790030f2-2187-400e-9054-aa6d40e9259c"
        ></script>
      ) : null}
    </Fragment>
  );
};

export default Analytics;
