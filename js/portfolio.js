(() => {
  const videos = document.querySelectorAll('video');
  let activeFrame;

  function stopOthers(current) {
    for (const video of videos) {
      if (video !== current) video.pause();
    }
    // Removing the cross-origin player stops it even when its controls are inaccessible.
    if (activeFrame) {
      activeFrame.previousElementSibling.hidden = false;
      activeFrame.remove();
      activeFrame = null;
    }
  }

  for (const video of videos) {
    video.addEventListener('play', () => {
      if (!video.paused) stopOthers(video);
    });
  }

  for (const button of document.querySelectorAll('button[data-bili]')) {
    button.addEventListener('click', () => {
      stopOthers();
      const frame = document.createElement('iframe');
      frame.src = button.dataset.bili;
      frame.title = '哔哩哔哩视频';
      frame.allow = 'autoplay; fullscreen';
      frame.style.cssText = 'display:block;width:100%;aspect-ratio:16/9;border:0';
      button.hidden = true;
      button.after(frame);
      activeFrame = frame;
    });
  }
  window.addEventListener('pagehide', () => stopOthers());
})();
