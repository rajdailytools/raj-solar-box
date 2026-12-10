const AD_300X250_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 300px;
        height: 250px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '81d278e3b0678264fa47559edf2de2d7',
        'format' : 'iframe',
        'height' : 250,
        'width' : 300,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/81d278e3b0678264fa47559edf2de2d7"></script>
  </body>
</html>`;

interface Adsterra300x250Props {
  className?: string;
}

export function Adsterra300x250({ className = '' }: Adsterra300x250Props) {
  return (
    <aside
      aria-label="Advertisement"
      className={`w-full max-w-full flex flex-col items-center my-6 overflow-hidden ${className}`}
    >
      <span className="text-[11px] font-medium tracking-wider uppercase text-[#647568] dark:text-[#86A391] mb-2 select-none">
        Advertisement
      </span>
      <div className="w-[304px] max-w-full min-h-[254px] p-0.5 rounded-xl bg-white dark:bg-[#112218] border border-[#DCE9DE] dark:border-[#1E3A2A] flex items-center justify-center overflow-hidden">
        <iframe
          title="Adsterra 300x250 Medium Rectangle Advertisement"
          srcDoc={AD_300X250_SRCDOC}
          width={300}
          height={250}
          scrolling="no"
          frameBorder="0"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
          className="w-[300px] max-w-full h-[250px] border-0 block overflow-hidden"
        />
      </div>
    </aside>
  );
}
