/**
 * Cấu hình đường dẫn tải bộ cài Android (.apk) và iPhone TrollStore (.ipa).
 * Khi đưa web lên mạng (Vercel / Cloudflare Pages / GitHub Pages), chỉ cần cập nhật các link dưới đây.
 */
const DOWNLOAD_URLS = {
  microg: 'https://github.com/tifoshop888-boop/yeutube/releases/download/v1.0.0/1-MicroG-DangNhap.apk',
  yeutube: 'https://github.com/tifoshop888-boop/yeutube/releases/download/v1.0.0/2-YeuTuBe.apk',
  iosIpa: 'https://github.com/tifoshop888-boop/yeutube/releases/download/v1.0.0/YeuTuBe-iOS.ipa'
};

function evaluateIosTrollStore(rawInput) {
  const cleaned = (rawInput || '').trim().toLowerCase().replace(/^ios\s*/i, '');
  if (!cleaned) {
    return {
      status: 'warn',
      html: 'Vui lòng nhập số phiên bản iOS trên máy bạn (ví dụ: <strong>16.5</strong>, <strong>17.0</strong>, hoặc <strong>18.2</strong>).'
    };
  }

  const has20H18 = cleaned.includes('20h18') || cleaned.includes('rc');
  const match = cleaned.match(/^(\d+)(?:\.(\d+))?(?:\.(\d+))?/);
  if (!match) {
    return {
      status: 'warn',
      html: 'Định dạng chưa đúng. Bạn chỉ cần nhập con số như <strong>16.6.1</strong> hoặc <strong>17.0</strong>.'
    };
  }

  const major = parseInt(match[1], 10);
  const minor = match[2] !== undefined ? parseInt(match[2], 10) : 0;
  const patch = match[3] !== undefined ? parseInt(match[3], 10) : 0;

  if (major < 14) {
    return {
      status: 'no',
      html: `<strong>iOS ${major}.${minor}: Chưa hỗ trợ.</strong> Ứng dụng YeuTuBe và TrollStore yêu cầu từ iOS 14.0 trở lên.`
    };
  }

  // iOS 14.0 -> 15.x
  if (major === 14 || major === 15) {
    return {
      status: 'ok',
      html: `<strong>✓ Tin vui! iOS ${major}.${minor}${match[3] ? '.' + patch : ''} cài được VĨNH VIỄN!</strong> Máy bạn hỗ trợ TrollStore 100%. Bạn chỉ cần tải tệp <code>YeuTuBe-iOS.ipa</code> bấm cài thẳng trên máy là dùng vĩnh viễn như Android.`
    };
  }

  // iOS 16.x
  if (major === 16) {
    if (minor < 6 || (minor === 6 && patch <= 1)) {
      return {
        status: 'ok',
        html: `<strong>✓ Tin vui! iOS 16.${minor}${match[3] ? '.' + patch : ''} cài được VĨNH VIỄN!</strong> Máy bạn nằm trong dải vàng hỗ trợ TrollStore. Tải tệp <code>YeuTuBe-iOS.ipa</code> mở qua TrollStore là dùng vĩnh viễn không hết hạn.`
      };
    }
    if (minor === 7 && patch === 0) {
      if (has20H18) {
        return {
          status: 'ok',
          html: '<strong>✓ iOS 16.7 RC (20H18) cài được VĨNH VIỄN qua TrollStore!</strong> Bạn có thể tải <code>YeuTuBe-iOS.ipa</code> cài trực tiếp ngay.'
        };
      }
      return {
        status: 'warn',
        html: '<strong>⚠ Cần kiểm tra thêm Mã bản dựng của iOS 16.7:</strong> Trong mục Giới thiệu, hãy chạm 1 lần vào số <code>16.7</code>. Nếu hiện đúng <code>16.7 (20H18)</code> thì cài được TrollStore vĩnh viễn; nếu là mã khác hoặc <code>16.7.1 – 16.7.10</code> thì Apple đã khoá TrollStore.'
      };
    }
    return {
      status: 'no',
      html: `<strong>✕ iOS 16.${minor}.${patch} KHÔNG cài được TrollStore vĩnh viễn.</strong> Apple đã vá lỗ hổng từ bản 16.7.1 trở đi. Bạn vẫn cài được tệp <code>YeuTuBe-iOS.ipa</code> nhưng phải cắm máy tính dùng <em>Sideloadly</em> (gia hạn 7 ngày) hoặc mua Chứng chỉ Developer (1 năm).`
    };
  }

  // iOS 17.x
  if (major === 17) {
    if (minor === 0 && patch === 0) {
      return {
        status: 'ok',
        html: '<strong>✓ Quá may mắn! Đúng bản iOS 17.0 tròn vẫn cài được VĨNH VIỄN qua TrollStore!</strong> Tuyệt đối không cập nhật lên iOS mới hơn nhé. Bạn tải tệp <code>YeuTuBe-iOS.ipa</code> mở qua TrollStore là dùng vĩnh viễn!'
      };
    }
    return {
      status: 'no',
      html: `<strong>✕ iOS 17.${minor}${match[3] ? '.' + patch : ''} KHÔNG cài thẳng vĩnh viễn qua TrollStore được.</strong> Từ iOS 17.0.1 trở đi Apple đã khoá CoreTrust. Để cài <code>YeuTuBe-iOS.ipa</code> trên máy này, bạn cần cắm máy tính dùng <em>Sideloadly</em> (7 ngày/lần) hoặc ký bằng Chứng chỉ Developer (1 năm).`
    };
  }

  // iOS 18+
  return {
    status: 'no',
    html: `<strong>✕ iOS ${major}.${minor}${match[3] ? '.' + patch : ''} KHÔNG hỗ trợ TrollStore vĩnh viễn.</strong> Chỉ iOS 14.0 – 16.6.1 và đúng iOS 17.0 mới bấm cài thẳng vĩnh viễn được. Trên iOS ${major}, bạn cần cài tệp <code>YeuTuBe-iOS.ipa</code> qua máy tính bằng <em>Sideloadly</em> (gia hạn 7 ngày) hoặc Chứng chỉ Apple Developer.`
  };
}

document.addEventListener('DOMContentLoaded', () => {
  // Platform Switcher (Android vs iPhone)
  const osTabs = document.querySelectorAll('.os-tab');
  const osPanels = document.querySelectorAll('.os-panel');

  function selectOs(os) {
    osTabs.forEach((t) => {
      const active = t.getAttribute('data-os') === os;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    osPanels.forEach((p) => {
      p.classList.toggle('active', p.id === 'os-panel-' + os);
    });
  }

  osTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectOs(tab.getAttribute('data-os')));
  });

  // Auto-select iPhone tab if visitor opens page from iPhone / iPad
  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const isInAppBrowser = /Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|BytedanceWebview|TikTok|Line\//i.test(ua);

  if (isIOS) {
    selectOs('ios');
  }

  // Build dynamic Android Chrome intent URL matching current host
  function buildChromeIntentUrl(targetUrl) {
    try {
      const parsed = new URL(targetUrl, window.location.href);
      const cleanHostPath = parsed.host + parsed.pathname + parsed.search + parsed.hash;
      return `intent://${cleanHostPath}#Intent;scheme=${parsed.protocol.replace(':', '')};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(parsed.href)};end`;
    } catch (_) {
      return 'intent://tifoshop888-boop.github.io/yeutube/#Intent;scheme=https;package=com.android.chrome;end';
    }
  }

  const pageChromeIntent = buildChromeIntentUrl(window.location.href);
  const inappAlert = document.getElementById('inapp-alert');
  const inappModal = document.getElementById('inapp-modal');
  const btnOpenChrome = document.getElementById('btn-open-chrome');
  const modalBtnChrome = document.getElementById('modal-btn-chrome');
  const btnCopyUrl = document.getElementById('btn-copy-url');
  const modalBtnCopy = document.getElementById('modal-btn-copy');
  const modalBtnClose = document.getElementById('modal-btn-close');
  const inappDualNote = document.getElementById('inapp-dual-note');
  const inappAlertDesc = document.getElementById('inapp-alert-desc');
  const inappModalSteps = document.getElementById('inapp-modal-steps');

  if (btnOpenChrome) btnOpenChrome.href = pageChromeIntent;
  if (modalBtnChrome) modalBtnChrome.href = pageChromeIntent;

  if (isIOS) {
    if (btnOpenChrome) btnOpenChrome.style.display = 'none';
    if (modalBtnChrome) modalBtnChrome.style.display = 'none';
    if (inappDualNote) inappDualNote.style.display = 'none';
    if (inappAlertDesc) {
      inappAlertDesc.innerHTML = 'Trên iPhone, bạn hãy bấm dấu <strong>⋯</strong> ở góc trên bên phải màn hình Zalo/Messenger → chọn <strong>Mở bằng Safari</strong> (hoặc bấm Sao chép link bên dưới rồi dán vào Safari) để tải tệp <code>.ipa</code>.';
    }
    if (inappModalSteps) {
      inappModalSteps.innerHTML = '<li>Chạm vào biểu tượng <strong>⋯ (3 chấm)</strong> ở góc trên cùng bên phải màn hình.</li><li>Chọn <strong>Mở bằng trình duyệt / Mở bằng Safari</strong> để tải tệp <code>YeuTuBe-iOS.ipa</code>.</li>';
    }
  }

  if (isInAppBrowser && inappAlert) {
    inappAlert.hidden = false;
  }

  async function copyPageLink(buttonEl) {
    const urlToCopy = window.location.href.split('#')[0];
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(urlToCopy);
      } else {
        const ta = document.createElement('textarea');
        ta.value = urlToCopy;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      if (buttonEl) {
        const orig = buttonEl.textContent;
        buttonEl.textContent = '✓ Đã sao chép link! Hãy dán vào Chrome/Safari chính';
        setTimeout(() => { buttonEl.textContent = orig; }, 3500);
      }
    } catch (_) {
      window.prompt('Sao chép đường link bên dưới:', urlToCopy);
    }
  }

  if (btnCopyUrl) btnCopyUrl.addEventListener('click', () => copyPageLink(btnCopyUrl));
  if (modalBtnCopy) modalBtnCopy.addEventListener('click', () => copyPageLink(modalBtnCopy));
  if (modalBtnClose && inappModal) {
    modalBtnClose.addEventListener('click', () => { inappModal.hidden = true; });
    inappModal.addEventListener('click', (e) => {
      if (e.target === inappModal) inappModal.hidden = true;
    });
  }

  function guardInAppDownload(e) {
    if (!isInAppBrowser) return false;
    e.preventDefault();
    if (inappModal) inappModal.hidden = false;
    if (isAndroid) {
      window.location.href = pageChromeIntent;
    }
    return true;
  }

  // Bind download URLs & visual feedback
  const btnMicrog = document.getElementById('btn-dl-microg');
  const btnYeutube = document.getElementById('btn-dl-yeutube');
  const btnIos = document.getElementById('btn-dl-ios');
  const statusMicrog = document.getElementById('status-microg');
  const statusYeutube = document.getElementById('status-yeutube');
  const statusIos = document.getElementById('status-ios');

  if (btnMicrog) {
    btnMicrog.removeAttribute('download');
    btnMicrog.href = DOWNLOAD_URLS.microg;
    btnMicrog.addEventListener('click', (e) => {
      if (guardInAppDownload(e)) return;
      btnMicrog.classList.add('downloaded');
      if (statusMicrog) statusMicrog.textContent = 'Đã chọn tệp 1 ✓';
    });
  }
  if (btnYeutube) {
    btnYeutube.removeAttribute('download');
    btnYeutube.href = DOWNLOAD_URLS.yeutube;
    btnYeutube.addEventListener('click', (e) => {
      if (guardInAppDownload(e)) return;
      btnYeutube.classList.add('downloaded');
      if (statusYeutube) statusYeutube.textContent = 'Đang tải YeuTuBe ✓';
    });
  }
  if (btnIos) {
    btnIos.removeAttribute('download');
    btnIos.href = DOWNLOAD_URLS.iosIpa;
    btnIos.addEventListener('click', (e) => {
      if (guardInAppDownload(e)) return;
      btnIos.classList.add('downloaded');
      if (statusIos) statusIos.textContent = 'Đang tải bản .IPA ✓';
    });
  }
  document.querySelectorAll('.inline-ipa-btn').forEach((el) => {
    el.removeAttribute('download');
    el.href = DOWNLOAD_URLS.iosIpa;
    el.addEventListener('click', (e) => {
      guardInAppDownload(e);
    });
  });

  // Interactive iOS Version Checker
  const iosInput = document.getElementById('ios-ver-input');
  const iosBtn = document.getElementById('ios-check-btn');
  const iosResult = document.getElementById('ios-check-result');

  function runIosCheck() {
    if (!iosInput || !iosResult) return;
    const res = evaluateIosTrollStore(iosInput.value);
    iosResult.className = 'checker-result show ' + res.status;
    iosResult.innerHTML = res.html;
  }

  if (iosBtn && iosInput) {
    iosBtn.addEventListener('click', runIosCheck);
    iosInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runIosCheck();
    });
  }

  document.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (iosInput) {
        iosInput.value = chip.getAttribute('data-ver') || '';
        runIosCheck();
      }
    });
  });

  // Interactive phone screen lock / background playback demo
  const phoneMockup = document.getElementById('phone-mockup');
  const toggleLockBtn = document.getElementById('toggle-lock-btn');
  const toggleLockLabel = document.getElementById('toggle-lock-label');

  if (phoneMockup && toggleLockBtn && toggleLockLabel) {
    toggleLockBtn.addEventListener('click', () => {
      const isLocked = phoneMockup.getAttribute('data-screen') === 'locked';
      if (isLocked) {
        phoneMockup.setAttribute('data-screen', 'awake');
        toggleLockLabel.textContent = 'Bấm thử khóa màn hình điện thoại';
      } else {
        phoneMockup.setAttribute('data-screen', 'locked');
        toggleLockLabel.textContent = 'Bấm mở sáng lại màn hình';
      }
    });
  }

  // Device troubleshooting tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
    });
  });
});
