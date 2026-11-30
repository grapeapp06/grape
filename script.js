(() => {
  "use strict";

  const STORAGE_KEY = "grape-site-language";

  const translations = {
    pt: {
      title: "Grape · voz, vídeo e tela na sua rede",
      description: "Converse por voz e vídeo, compartilhe sua tela e use o chat em salas na sua rede local ou pela Radmin VPN.",
      skip: "Pular para o conteúdo",
      brandHome: "Grape, início",
      navLabel: "Navegação principal",
      navAbout: "Sobre",
      navScreens: "Prévia",
      navDownload: "Baixar",
      statement: "Sua sala,\nna sua rede.",
      lead: "O Grape junta chamada de voz e vídeo, compartilhamento de tela e chat em um só lugar. É só abrir o aplicativo no seu computador e chamar a galera: seus convidados entram direto pelo navegador, estando na mesma rede local ou conectados pela Radmin VPN.",
      downloadButton: "Baixar para Windows",
      downloadLabel: "Baixar para Windows (Grape 1.0.11)",
      githubButton: "Ver no GitHub",
      githubLabel: "Ver no GitHub (abre em nova aba)",
      meshCaption: "Conexões ponto a ponto",
      aboutTitle: "Feito para reunir o seu grupo",
      aboutP1: "Com o Grape, você conversa por voz e vídeo, compartilha sua tela e troca mensagens no chat, tudo dentro da mesma sala. Quem vai ser o anfitrião abre o aplicativo no próprio computador, e os convidados participam pelo navegador, na mesma rede local ou pela Radmin VPN.",
      aboutP2: "Você não precisa criar uma conta, e não há um servidor central de mídia: as conexões são feitas ponto a ponto. Cada sala comporta até 10 pessoas e continua disponível enquanto o anfitrião estiver com o Grape aberto.",
      radminLabel: "Funciona com Radmin VPN",
      radminNote: "Seus amigos não estão na mesma rede? Sem problema: eles podem entrar na sala usando a Radmin VPN.",
      screensTitle: "Veja o Grape por dentro",
      shotCreateTitle: "Crie sua sala em poucos passos",
      shotCreateCopy: "Na tela inicial, você encontra o seu perfil e as opções para criar uma sala ou entrar em uma. Para abrir a sua, basta escolher um nome, definir o número máximo de participantes e criar. Depois, compartilhe o código com quem você quiser convidar: a pessoa entra pelo navegador, sem precisar criar uma conta.",
      shotCreateAlt: "Tela inicial do Grape com o perfil e o formulário para criar ou entrar em uma sala.",
      shotCreateZoom: "Ampliar imagem: Crie sua sala em poucos passos",
      shotCallTitle: "Converse por voz e vídeo com seu grupo",
      shotCallCopy: "Com a sala aberta pelo anfitrião, os convidados já podem entrar pelo navegador. Durante a chamada, você vê quem está participando e consegue conferir o status do microfone de cada pessoa. E dá para continuar na conversa mesmo com a câmera desligada.",
      shotCallAlt: "Call do Grape com o anfitrião ethan e chloe, com a câmera desligada e o status dos microfones.",
      shotCallZoom: "Ampliar imagem: Converse por voz e vídeo com seu grupo",
      shotTransmissionTitle: "Acompanhe várias telas ao mesmo tempo",
      shotTransmissionCopy: "Mais de uma pessoa pode compartilhar a tela ao mesmo tempo. Na aba Várias telas, você acompanha as transmissões lado a lado, sem precisar ficar alternando entre elas. No exemplo da imagem, quatro pessoas estão compartilhando de uma só vez.",
      shotTransmissionAlt: "Aba Várias telas do Grape com quatro pessoas compartilhando a tela ao mesmo tempo: uma janela do Grape, o Bloco de Notas com código e duas janelas do File Explorer com imagens do projeto.",
      shotTransmissionZoom: "Ampliar imagem: Acompanhe várias telas ao mesmo tempo",
      downloadTitle: "Pronto para criar sua sala?",
      downloadLead: "Baixe o instalador, abra o Grape no seu computador e convide seu grupo. Os convidados entram pelo navegador, na mesma rede local ou pela Radmin VPN, sem precisar criar uma conta.",
      downloadNote: "Disponível para Windows. O instalador coloca os arquivos do Grape no seu computador e abre o aplicativo.",
      license: "Código aberto sob a licença MIT.",
      langLabel: "Mudar para inglês (EN)",
      langCode: "EN"
    },
    en: {
      title: "Grape · voice, video and screen on your network",
      description: "Talk over voice and video, share your screen and chat in rooms on your local network or through Radmin VPN.",
      skip: "Skip to content",
      brandHome: "Grape, home",
      navLabel: "Main navigation",
      navAbout: "About",
      navScreens: "Preview",
      navDownload: "Download",
      statement: "Your room,\non your network.",
      lead: "Grape brings voice and video calls, screen sharing and chat together in one place. Just open the app on your computer and invite your friends: your guests join right from their browser, whether they are on the same local network or connected through Radmin VPN.",
      downloadButton: "Download for Windows",
      downloadLabel: "Download for Windows (Grape 1.0.11)",
      githubButton: "View on GitHub",
      githubLabel: "View on GitHub (opens in a new tab)",
      meshCaption: "Peer-to-peer connections",
      aboutTitle: "Made to bring your group together",
      aboutP1: "With Grape, you can talk over voice and video, share your screen and send chat messages, all in the same room. The host opens the app on their own computer, and guests join from a browser on the same local network or through Radmin VPN.",
      aboutP2: "You don’t need to create an account, and there is no central media server: connections are peer-to-peer. Each room holds up to 10 people and stays available as long as the host keeps Grape open.",
      radminLabel: "Works with Radmin VPN",
      radminNote: "Friends not on the same network? No problem: they can join the room using Radmin VPN.",
      screensTitle: "Take a look inside Grape",
      shotCreateTitle: "Set up your room in a few steps",
      shotCreateCopy: "On the home screen, you’ll find your profile and the options to create or join a room. To open your own, just pick a name, set the maximum number of participants and create it. Then share the code with whoever you want to invite: they join from their browser, no account needed.",
      shotCreateAlt: "Grape home screen with a profile and the form to create or join a room.",
      shotCreateZoom: "Expand image: Set up your room in a few steps",
      shotCallTitle: "Talk to your group over voice and video",
      shotCallCopy: "Once the host has opened the room, guests can join from their browser. During the call, you can see who is taking part and check each person’s microphone status. And you can stay in the conversation even with your camera off.",
      shotCallAlt: "Grape call with host ethan and chloe, camera off and microphone status visible.",
      shotCallZoom: "Expand image: Talk to your group over voice and video",
      shotTransmissionTitle: "Follow several screens at once",
      shotTransmissionCopy: "More than one person can share their screen at the same time. In the multi-screen tab, you can follow the streams side by side, without having to keep switching between them. In the example shown, four people are sharing at once.",
      shotTransmissionAlt: "Grape multi-screen tab with four people sharing at once: a Grape room window, Notepad with code, and two File Explorer windows showing project images.",
      shotTransmissionZoom: "Expand image: Follow several screens at once",
      downloadTitle: "Ready to create your room?",
      downloadLead: "Download the installer, open Grape on your computer and invite your group. Guests join from a browser on the same local network or through Radmin VPN, no account needed.",
      downloadNote: "Available for Windows. The installer puts the Grape files on your computer and opens the app.",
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