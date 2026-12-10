const AD_160X600_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 160px;
        height: 600px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : 'd1e511b8d23bb0fe9aeacf531f82f993',
        'format' : 'iframe',
        'height' : 600,
        'width' : 160,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/d1e511b8d23bb0fe9aeacf531f82f993"></script>
  </body>
</html>`;

interface Adsterra160x600Props {
  className?: string;
}

export function Adsterra160x600({ className = '' }: Adsterra160x600Props) {
  return (
    <aside
      aria-label="Advertisement"
      className={`hidden lg:flex flex-col items-center ${className}`}
    >
      <span className="text-[11px] font-medium tracking-wider uppercase text-[#647568] dark:text-[#86A391] mb-2 select-none">
        Advertisement
      </span>
      <div className="w-[164px] min-h-[604px] p-0.5 rounded-xl bg-white dark:bg-[#112218] border border-[#DCE9DE] dark:border-[#1E3A2A] flex items-center justify-center overflow-hidden">
        <iframe
          title="Adsterra 160x600 Skyscraper Advertisement"
          srcDoc={AD_160X600_SRCDOC}
          width={160}
          height={600}
          scrolling="no"
          frameBorder="0"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
          className="w-[160px] h-[600px] border-0 block overflow-hidden"
        />
      </div>
    </aside>
  );
}
