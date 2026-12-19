import { useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';

/** One page-view request per document; hash navigation does not reload the counter. */
export function VisitCounter() {
  const value = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable' | 'preview'>('loading');

  useEffect(() => {
    if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
      setStatus('preview');
      return;
    }
    const node = value.current;
    if (!node) return;
    const update = () => {
      if (/^\d+$/.test(node.textContent?.trim() || '')) setStatus('ready');
    };
    const observer = new MutationObserver(update);
    observer.observe(node, { childList: true, characterData: true, subtree: true });
    const failed = () => setStatus('unavailable');
    let script = document.getElementById('coast-visit-counter') as HTMLScriptElement | null;
    const isNew = !script;
    if (!script) {
      script = document.createElement('script');
      script.id = 'coast-visit-counter';
      script.async = true;
      script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
    }
    script.addEventListener('error', failed);
    if (isNew) document.head.appendChild(script);
    update();
    const timer = window.setTimeout(() => {
      if (!/^\d+$/.test(node.textContent?.trim() || '')) failed();
    }, 10000);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      script?.removeEventListener('error', failed);
    };
  }, []);

  return <div className="visit-counter" aria-label="本旅程網頁瀏覽人次" title="從計數功能上線後累計；重複開啟計入瀏覽次數，非不重複訪客數。">
    <span className="visit-counter-total"><Eye size={15} aria-hidden="true"/>瀏覽人次 <span id="busuanzi_value_page_pv" ref={value}>—</span> 次</span>
    <span className="visit-counter-status" role="status">{status === 'loading' ? '讀取中' : status === 'unavailable' ? '暫時無法讀取' : status === 'preview' ? '預覽不計數' : '累計瀏覽'}</span>
  </div>;
}
