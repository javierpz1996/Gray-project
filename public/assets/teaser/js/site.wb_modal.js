const hash = location.hash;

const modalsOP = document.getElementsByClassName('js-modal-op');
for (let i = 0; i < modalsOP.length; i++) {
  const matchID = modalsOP[i].getAttribute('data-hash');
  if (hash === '#op') {
    modalsOP[i].classList.add('-active');
    document.body.classList.add("is-op-skip");
    const modalCloseOP = document.getElementsByClassName('js-modal-close-op');
    modalCloseOP[i].addEventListener('click', () => {
      modalsOP[i].classList.remove('-active');
    });
  }
};

const modalsED = document.getElementsByClassName('js-modal-ed');
for (let i = 0; i < modalsED.length; i++) {
  const matchID = modalsED[i].getAttribute('data-hash');
  if (hash === '#ed') {
    modalsED[i].classList.add('-active');
    document.body.classList.add("is-op-skip");
    const modalCloseED = document.getElementsByClassName('js-modal-close-ed');
    modalCloseED[i].addEventListener('click', () => {
      modalsED[i].classList.remove('-active');
    });
  }
};

const modalsOST = document.getElementsByClassName('js-modal-ost');
for (let i = 0; i < modalsOST.length; i++) {
  const matchID = modalsOST[i].getAttribute('data-hash');
  if (hash === '#ost') {
    modalsOST[i].classList.add('-active');
    document.body.classList.add("is-op-skip");
    const modalCloseOST = document.getElementsByClassName('js-modal-close-ost');
    modalCloseOST[i].addEventListener('click', () => {
      modalsOST[i].classList.remove('-active');
    });
  }
};