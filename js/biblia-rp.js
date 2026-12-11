document.addEventListener('DOMContentLoaded', () => {
  const iframe = document.querySelector('.scribd_iframe_embed');
  if (!iframe) return;

  const adjustIframeHeight = () => {
    const aspectRatio = parseFloat(iframe.dataset.aspectRatio) || 0.7;
    const minHeight = window.innerWidth < 768 ? 420 : 600;
    const height = Math.max(iframe.offsetWidth * aspectRatio, minHeight);
    iframe.style.height = `${height}px`;
  };

  if (iframe.dataset.autoHeight === 'true') {
    adjustIframeHeight();
    window.addEventListener('resize', adjustIframeHeight);
  }
});
