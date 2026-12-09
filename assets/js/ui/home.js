const preview = document.querySelector('.home-preview .campus-preview');
const observer = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  preview.dataset.previewSeen = '';
  observer.disconnect();
}, { threshold: 0.4 });

observer.observe(preview);
