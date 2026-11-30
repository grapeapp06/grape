(() => {
  "use strict";

  const STORAGE_KEY = "grape-site-language";

  const translations = {
    pt: {
      title: "Grape · voz, vídeo e tela na sua rede",
      description: "Grape reúne voz, vídeo, compartilhamento de tela e chat em salas na sua rede local ou na Radmin VPN.",
      skip: "Pular para o conteúdo",
      brandHome: "Grape, início",
      navLabel: "Navegação principal",
      navAbout: "Sobre",
      navScreens: "Prévia",
      navDownload: "Baixar",
      statement: "Sua sala,\nna sua rede.",
      lead: "Voz, vídeo, tela e chat para grupos pequenos. O anfitrião abre o Grape no próprio computador; os convidados entram pelo navegador, na mesma rede local ou pela Radmin VPN.",
      downloadButton: "Baixar para Windows",
      downloadLabel: "Baixar para Windows (Grape 1.0.11)",
      githubButton: "Ver no GitHub",
      githubLabel: "Ver no GitHub (abre em nova aba)",
      meshCaption: "Conexões ponto a ponto",
      aboutTitle: "Feito para grupos pequenos.",
      aboutP1: "O Grape reúne chamadas de voz e vídeo, compartilhamento de tela e chat em uma única sala. O anfitrião abre o aplicativo no próprio computador; os convidados entram pelo navegador, na mesma rede local ou pela Radmin VPN.",
      aboutP2: "Não há conta nem servidor central de mídia. As conexões são ponto a ponto, e a sala aceita até 10 pessoas. Enquanto o anfitrião mantém o Grape aberto, a sala continua disponível.",
      radminLabel: "Funciona com Radmin VPN",
      radminNote: "Quem está fora da rede local entra pela Radmin VPN.",
      screensTitle: "Prévia",
      shotHomeTitle: "Sua sala, do seu jeito",
      shotHomeCopy: "O perfil fica no seu computador. Escolha um nome, uma foto e crie a sala — sem conta, sem servidor de mídia.",
      shotHomeAlt: "Tela inicial do Grape com o perfil de ethan e o formulário para criar ou entrar em uma sala.",
      shotHomeZoom: "Ampliar imagem: Sua sala, do seu jeito",
      shotParticipantsTitle: "Quem está na sala",
      shotParticipantsCopy: "A lista mostra o anfitrião, quem está transmitindo e os controles de cada pessoa.",
      shotParticipantsAlt: "Sala do Grape com a lista de participantes, incluindo o anfitrião ethan e chloe.",
      shotParticipantsZoom: "Ampliar imagem: Quem está na sala",
      shotScreenTitle: "Compartilhe a tela inteira",
      shotScreenCopy: "O anfitrião acompanha a tela do convidado ao vivo, com janelas e conteúdo real.",
      shotScreenAlt: "Visualização de tela do Grape mostrando a transmissão do desktop de chloe, com Minecraft Classic, File Explorer e Notepad.",
      shotScreenZoom: "Ampliar imagem: Compartilhe a tela inteira",
      shotMinecraftTitle: "Compartilhe o que está jogando",
      shotMinecraftCopy: "Uma janela ou o jogo inteiro. O conteúdo aparece na sala, sem conta e sem upload.",
      shotMinecraftAlt: "Transmissão de uma janela do Minecraft Classic vista dentro da sala do Grape.",
      shotMinecraftZoom: "Ampliar imagem: Compartilhe o que está jogando",
      shotDevicesTitle: "Câmera, microfone e alto-falantes",
      shotDevicesCopy: "Escolha os dispositivos do computador. O Grape usa a câmera e o áudio que você selecionar.",
      shotDevicesAlt: "Configurações do Grape com a câmera Integrated Camera, microfone e alto-falantes Realtek.",
      shotDevicesZoom: "Ampliar imagem: Câmera, microfone e alto-falantes",
      shotCameraTitle: "A câmera é a do computador",
      shotCameraCopy: "Sem filtros e sem simulação. Neste teste, o obturador físico da câmera estava fechado.",
      shotCameraAlt: "Sala do Grape com a câmera real do computador ativa e a imagem escura.",
      shotCameraZoom: "Ampliar imagem: A câmera é a do computador",
      shotCloseTitle: "A sala é do anfitrião",
      shotCloseCopy: "Quando o anfitrião fecha o Grape, a sala encerra. Os convidados veem o estado de reconexão.",
      shotCloseAlt: "Página de convidado do Grape mostrando Reconectando e o anfitrião sem conexão após o fechamento do aplicativo.",
      shotCloseZoom: "Ampliar imagem: A sala é do anfitrião",
      shotCreateTitle: "Crie a sala e convide",
      shotCreateCopy: "Dê um nome à sala, defina quantas pessoas cabem e crie a sala. Quem receber o código entra pelo navegador, sem criar conta.",
      shotCreateAlt: "Formulário do Grape preenchido com a sala Produto e limite de 8 pessoas.",
      shotCreateZoom: "Ampliar imagem: Crie a sala e convide",
      shotScreensTitle: "Várias telas ao mesmo tempo",
      shotScreensCopy: "Duas pessoas compartilhando ao mesmo tempo. A aba Várias telas mostra tudo lado a lado.",
      shotScreensAlt: "Aba Várias telas do Grape com duas transmissões simultâneas: o desktop de chloe e o File Explorer de noah.",
      shotScreensZoom: "Ampliar imagem: Até quatro telas ao mesmo tempo",
      shotRoomTitle: "Pessoas e chat na mesma janela",
      shotRoomCopy: "A conversa fica na aba Bate-papo. A lista mostra quem está na sala e o que cada um compartilha.",
      shotRoomAlt: "Sala do Grape com o bate-papo aberto e mensagens informais entre dois participantes.",
      shotRoomZoom: "Ampliar imagem: Pessoas e chat na mesma janela",
      downloadTitle: "Abra a sua sala.",
      downloadLead: "Baixe o instalador do Grape e abra a sala no seu computador. Os convidados entram pelo navegador, na mesma rede local ou pela Radmin VPN.",
      downloadNote: "Instalador para Windows. O Grape instala os arquivos locais e abre o aplicativo.",
      license: "Código aberto sob a licença MIT.",
      langLabel: "Mudar para inglês (EN)",
      langCode: "EN"
    },
    en: {
      title: "Grape · voice, video and screen on your network",
      description: "Grape brings voice, video, screen sharing and chat into rooms on your local network or Radmin VPN.",
      skip: "Skip to content",
      brandHome: "Grape, home",
      navLabel: "Main navigation",
      navAbout: "About",
      navScreens: "Preview",
      navDownload: "Download",
      statement: "Your room,\non your network.",
      lead: "Voice, video, screen sharing and chat for small groups. The host opens Grape on their own computer; guests join from a browser on the same local network or through Radmin VPN.",
      downloadButton: "Download for Windows",
      downloadLabel: "Download for Windows (Grape 1.0.11)",
      githubButton: "View on GitHub",
      githubLabel: "View on GitHub (opens in a new tab)",
      meshCaption: "Peer-to-peer connections",
      aboutTitle: "Made for small groups.",
      aboutP1: "Grape brings voice and video calls, screen sharing and chat into a single room. The host opens the app on their own computer; guests join from a browser on the same local network or through Radmin VPN.",
      aboutP2: "There are no accounts and no central media server. Connections are peer-to-peer, and a room holds up to 10 people. The room stays available while the host keeps Grape open.",
      radminLabel: "Works with Radmin VPN",
      radminNote: "Anyone off the local network joins through Radmin VPN.",
      screensTitle: "Preview",
      shotHomeTitle: "Your room, your way",
      shotHomeCopy: "Your profile lives on your computer. Pick a name, choose a photo and create the room — no account, no media server.",
      shotHomeAlt: "Grape home screen with ethan's profile and the form to create or join a room.",
      shotHomeZoom: "Expand image: Your room, your way",
      shotParticipantsTitle: "Who's in the room",
      shotParticipantsCopy: "The list shows the host, who is sharing and each person's controls.",
      shotParticipantsAlt: "Grape room participant list with host ethan and chloe.",
      shotParticipantsZoom: "Expand image: Who's in the room",
      shotScreenTitle: "Share your entire screen",
      shotScreenCopy: "The host watches the guest's screen live, with real windows and content.",
      shotScreenAlt: "Grape screen view showing chloe's desktop stream with Minecraft Classic, File Explorer and Notepad.",
      shotScreenZoom: "Expand image: Share your entire screen",
      shotMinecraftTitle: "Share what you're playing",
      shotMinecraftCopy: "One window or the whole game. The content appears in the room, with no account and no upload.",
      shotMinecraftAlt: "Minecraft Classic window stream viewed inside the Grape room.",
      shotMinecraftZoom: "Expand image: Share what you're playing",
      shotDevicesTitle: "Camera, microphone and speakers",
      shotDevicesCopy: "Choose the computer's devices. Grape uses the camera and audio you select.",
      shotDevicesAlt: "Grape settings with the Integrated Camera, Realtek microphone and Realtek speakers.",
      shotDevicesZoom: "Expand image: Camera, microphone and speakers",
      shotCameraTitle: "The camera is your computer's",
      shotCameraCopy: "No filters and no simulation. In this test the camera's physical shutter was closed.",
      shotCameraAlt: "Grape room with the real computer camera active and a dark image.",
      shotCameraZoom: "Expand image: The camera is your computer's",
      shotCloseTitle: "The room belongs to the host",
      shotCloseCopy: "When the host closes Grape, the room ends. Guests see the reconnect state.",
      shotCloseAlt: "Grape guest page showing Reconnecting and the host offline after the app was closed.",
      shotCloseZoom: "Expand image: The room belongs to the host",
      shotCreateTitle: "Create the room and invite",
      shotCreateCopy: "Name the room, set how many people fit, and create it. Anyone with the code joins from a browser, without an account.",
      shotCreateAlt: "Grape form filled with the room Produto and an 8-person limit.",
      shotCreateZoom: "Expand image: Create the room and invite",
      shotScreensTitle: "Multiple screens at once",
      shotScreensCopy: "Two people sharing at the same time. The multi-screen view shows everything side by side.",
      shotScreensAlt: "Grape multi-screen view with two simultaneous streams: chloe's desktop and noah's File Explorer.",
      shotScreensZoom: "Expand image: Up to four screens at once",
      shotRoomTitle: "People and chat in one window",
      shotRoomCopy: "Chat lives in the Bate-papo tab. The list shows who is in the room and what each person shares.",
      shotRoomAlt: "Grape room with the chat open and informal messages between two participants.",
      shotRoomZoom: "Expand image: People and chat in one window",
      downloadTitle: "Open your room.",
      downloadLead: "Download the Grape installer and open the room on your computer. Guests join from a browser on the same local network or through Radmin VPN.",
      downloadNote: "Windows installer. Grape installs its local files and opens the app.",
      license: "Open source under the MIT license.",
      langLabel: "Switch to Portuguese (PT)",
      langCode: "PT"
    }
  };

  let activeCopy = translations.pt;

  const languageButton = document.getElementById("lang-toggle");
  const languageCode = document.getElementById("lang-code");
  const year = document.getElementById("year");

  function readStoredLanguage() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored === "en" || stored === "pt" ? stored : "pt";
    } catch (error) {
      return "pt";
    }
  }

  function applyLanguage(language) {
    const copy = translations[language] || translations.pt;
    activeCopy = copy;
    const isEnglish = language === "en";

    document.documentElement.lang = isEnglish ? "en" : "pt-BR";
    document.title = copy.title;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (copy[key]) {
        element.textContent = copy[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const key = element.getAttribute("data-i18n-aria-label");
      if (copy[key]) {
        element.setAttribute("aria-label", copy[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      const key = element.getAttribute("data-i18n-title");
      if (copy[key]) {
        element.setAttribute("title", copy[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const key = element.getAttribute("data-i18n-alt");
      if (copy[key]) {
        element.setAttribute("alt", copy[key]);
      }
    });

    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');

    if (description) description.setAttribute("content", copy.description);
    if (ogTitle) ogTitle.setAttribute("content", copy.title);
    if (ogDescription) ogDescription.setAttribute("content", copy.description);

    if (languageCode) languageCode.textContent = copy.langCode;
    if (languageButton) {
      languageButton.setAttribute("aria-label", copy.langLabel);
      languageButton.setAttribute("title", copy.langLabel);
    }
  }

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      const nextLanguage = document.documentElement.lang === "pt-BR" ? "en" : "pt";
      applyLanguage(nextLanguage);
      try {
        window.localStorage.setItem(STORAGE_KEY, nextLanguage);
      } catch (error) {
        // The language still changes for this visit when storage is unavailable.
      }
    });
  }

  applyLanguage(readStoredLanguage());

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function showAll() {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    showAll();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));

    if (typeof reduceMotion.addEventListener === "function") {
      reduceMotion.addEventListener("change", (event) => {
        if (event.matches) {
          showAll();
        }
      });
    }
  }

  const navLinks = Array.from(document.querySelectorAll(".site-nav__link"));
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter((section) => Boolean(section));

  function updateCurrentSection() {
    const line = window.innerHeight * 0.4;
    let activeId = "";

    navSections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= line && rect.bottom > line) {
        activeId = section.id;
      }
    });

    navLinks.forEach((link) => {
      if (activeId && link.getAttribute("href") === "#" + activeId) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if (navSections.length) {
    let spyTimer = 0;

    updateCurrentSection();

    window.addEventListener("scroll", () => {
      if (spyTimer) return;
      spyTimer = window.setTimeout(() => {
        spyTimer = 0;
        updateCurrentSection();
      }, 90);
    }, { passive: true });

    window.addEventListener("resize", updateCurrentSection);
  }


  const viewer = document.getElementById("viewer");
  if (viewer && typeof viewer.showModal === "function") {
    const viewerImage = document.getElementById("viewer-image");
    const shots = Array.from(document.querySelectorAll(".shot"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const OPEN_MS = 420;
    const CLOSE_MS = 320;

    let lastTrigger = null;
    let currentRect = null;
    let bodyPadding = "";
    let closing = false;
    let closeTimer = 0;

    function fitRect() {
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const rawWidth = viewerImage.naturalWidth || Number(viewerImage.getAttribute("width")) || 1365;
      const rawHeight = viewerImage.naturalHeight || Number(viewerImage.getAttribute("height")) || 706;
      const ratio = rawWidth / rawHeight || 1.933;
      let width = Math.min(vw * 0.94, 1560);
      let height = width / ratio;
      const maxHeight = vh * 0.92;
      if (height > maxHeight) {
        height = maxHeight;
        width = height * ratio;
      }
      return {
        left: (vw - width) / 2,
        top: (vh - height) / 2,
        width,
        height
      };
    }

    function setRect(rect) {
      viewerImage.style.left = rect.left + "px";
      viewerImage.style.top = rect.top + "px";
      viewerImage.style.width = rect.width + "px";
      viewerImage.style.height = rect.height + "px";
    }

    function thumbTransform(thumb, rect) {
      const x = thumb.left - rect.left;
      const y = thumb.top - rect.top;
      const scaleX = thumb.width / rect.width;
      const scaleY = thumb.height / rect.height;
      return "translate(" + x + "px, " + y + "px) scale(" + scaleX + ", " + scaleY + ")";
    }

    function openViewer(index, trigger) {
      if (viewer.open) return true;

      const figure = shots[index];
      if (!figure) return false;
      const source = figure.querySelector("img");
      if (!source) return false;
      const title = figure.querySelector(".shot__title");

      lastTrigger = trigger;
      closing = false;
      viewerImage.alt = source.alt;
      viewer.setAttribute("aria-label", title ? title.textContent.trim() : source.alt);
      viewerImage.src = source.currentSrc || source.src;
      viewerImage.style.transition = "none";
      viewerImage.style.opacity = "0";
      viewerImage.style.transform = "none";

      const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
      try {
        viewer.showModal();
      } catch (error) {
        lastTrigger = null;
        return false;
      }

      document.documentElement.classList.add("viewer-open");
      bodyPadding = document.body.style.paddingRight;
      if (scrollbarGap > 0) {
        document.body.style.paddingRight = scrollbarGap + "px";
      }

      const rect = fitRect();
      currentRect = rect;
      const thumb = source.getBoundingClientRect();
      setRect(rect);
      viewerImage.style.opacity = "1";
      viewerImage.style.transform = thumbTransform(thumb, rect);
      viewerImage.getBoundingClientRect();
      viewer.focus({ preventScroll: true });

      if (reduceMotion.matches) {
        viewerImage.style.transform = "none";
        viewer.classList.add("is-open");
        return true;
      }

      requestAnimationFrame(() => {
        viewer.classList.add("is-open");
        viewerImage.style.transition = "transform " + OPEN_MS + "ms cubic-bezier(0.2, 0.8, 0.2, 1)";
        viewerImage.style.transform = "none";
      });
      return true;
    }

    function finishClose() {
      window.clearTimeout(closeTimer);
      if (viewer.open) viewer.close();
      closing = false;
    }

    function closeViewer() {
      if (!viewer.open || closing) return;

      const trigger = lastTrigger;
      const source = trigger ? trigger.querySelector("img") : null;
      const rect = currentRect;
      const thumb = source ? source.getBoundingClientRect() : null;

      if (reduceMotion.matches || !thumb || !rect || thumb.width === 0) {
        finishClose();
        return;
      }

      closing = true;
      viewer.classList.remove("is-open");
      viewerImage.style.transition = "transform " + CLOSE_MS + "ms cubic-bezier(0.4, 0, 0.2, 1), opacity 220ms ease";
      viewerImage.style.transform = thumbTransform(thumb, rect);
      viewerImage.style.opacity = "0";
      closeTimer = window.setTimeout(finishClose, CLOSE_MS + 30);
    }

    function handleResize() {
      if (!viewer.open || closing) return;
      const rect = fitRect();
      currentRect = rect;
      viewerImage.style.transition = "none";
      setRect(rect);
      viewerImage.style.transform = "none";
    }

    viewer.addEventListener("click", (event) => {
      event.preventDefault();
      closeViewer();
    });

    viewer.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeViewer();
    });

    viewer.addEventListener("keydown", (event) => {
      if (event.key === "Tab") {
        event.preventDefault();
        viewer.focus({ preventScroll: true });
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeViewer();
      }
    });

    viewer.addEventListener("close", () => {
      window.clearTimeout(closeTimer);
      document.documentElement.classList.remove("viewer-open");
      document.body.style.paddingRight = bodyPadding;
      viewer.classList.remove("is-open");
      viewerImage.style.transition = "none";
      viewerImage.style.transform = "none";
      viewerImage.style.opacity = "0";
      viewerImage.style.left = "0px";
      viewerImage.style.top = "0px";
      viewerImage.style.width = "0px";
      viewerImage.style.height = "0px";
      currentRect = null;
      closing = false;
      if (lastTrigger) {
        lastTrigger.focus({ preventScroll: true });
        lastTrigger = null;
      }
    });

    viewerImage.addEventListener("error", () => {
      if (viewer.open) closeViewer();
    });

    window.addEventListener("resize", handleResize);

    shots.forEach((figure, index) => {
      const frame = figure.querySelector(".shot__frame");
      if (!frame) return;

      frame.addEventListener("click", (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        if (openViewer(index, frame)) {
          event.preventDefault();
        }
      });
    });
  }

  document.documentElement.classList.add("site-ready");
})();
