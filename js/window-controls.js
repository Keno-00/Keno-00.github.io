document.addEventListener('DOMContentLoaded', function() {
  const siteWindow = document.getElementById('window');
  const minimizeBtn = document.getElementById('minimize-window');
  const maximizeBtn = document.getElementById('maximize-window');
  const closeBtn = document.getElementById('close-window');
  const taskbar = document.getElementById('taskbar');
  const taskbarRestoreBtn = document.getElementById('taskbar-restore');
  const desktop = document.getElementById('desktop');
  const desktopRestoreBtn = document.getElementById('desktop-restore');

  if (!siteWindow || !minimizeBtn || !maximizeBtn || !closeBtn || !taskbar || !taskbarRestoreBtn || !desktop || !desktopRestoreBtn) {
    return;
  }

  function restoreWindow() {
    siteWindow.hidden = false;
    taskbar.hidden = true;
    desktop.hidden = true;
    siteWindow.focus();
  }

  minimizeBtn.addEventListener('click', function() {
    siteWindow.hidden = true;
    taskbar.hidden = false;
    desktop.hidden = true;
    taskbarRestoreBtn.focus();
  });

  maximizeBtn.addEventListener('click', function() {
    const isMaximized = document.body.classList.toggle('window-maximized');
    maximizeBtn.setAttribute('aria-pressed', String(isMaximized));
  });

  closeBtn.addEventListener('click', function() {
    document.body.classList.remove('window-maximized');
    maximizeBtn.setAttribute('aria-pressed', 'false');
    siteWindow.hidden = true;
    taskbar.hidden = true;
    desktop.hidden = false;
    desktopRestoreBtn.focus();
  });

  taskbarRestoreBtn.addEventListener('click', restoreWindow);
  desktopRestoreBtn.addEventListener('click', restoreWindow);
});
