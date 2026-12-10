const AD_320X50_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 320px;
        height: 50px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '8871bd28ec695572048e0ab5c3a20f23',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/8871bd28ec695572048e0ab5c3a20f23"></script>
  </body>
</html>`;

interface Adsterra320x50Props {
  className?: string;
}

export function Adsterra320x50({ className = '' }: Adsterra320x50Props) {
  return (
    <aside
      aria-label="Advertisement"
      className={`flex md:hidden flex-col items-center w-full max-w-full overflow-hidden my-4 px-2 ${className}`}
    >
      <span className="text-[10px] font-medium tracking-wider uppercase text-[#647568] dark:text-[#86A391] mb-1.5 select-none">
        Advertisement
      </span>
      <div className="w-full max-w-[324px] min-h-[54px] p-0.5 rounded-lg bg-white dark:bg-[#112218] border border-[#DCE9DE] dark:border-[#1E3A2A] flex items-center justify-center overflow-hidden">
        <iframe
          title="Adsterra 320x50 Mobile Banner Advertisement"
          srcDoc={AD_320X50_SRCDOC}
          width={320}
          height={50}
          scrolling="no"
          frameBorder="0"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
          className="w-[320px] max-w-full h-[50px] border-0 block overflow-hidden"
        />
      </div>
    </aside>
  );
}
