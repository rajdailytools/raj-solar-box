import { useEffect } from 'react';

const SOCIAL_BAR_SRC = 'https://bauval.org/14/ced8d1f5afbf6c21ebf8c7b8344176a2';

export function AdsterraSocialBar() {
  useEffect(() => {
    // Ensure SocialBar script is loaded globally at most once
    if (document.querySelector('script[data-adsterra-socialbar="true"]')) {
      return;
    }

    const script = document.createElement('script');
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-adsterra-socialbar', 'true');
    script.src = SOCIAL_BAR_SRC;
    script.async = true;

    document.body.appendChild(script);
  }, []);

  return null;
}
