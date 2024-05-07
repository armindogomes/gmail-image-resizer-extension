let src;

createOverlay();
createPopupModal();

const overlay = document.getElementById("overlay");
const popupModal = document.getElementById("popupModal");

function createOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'overlay';
    document.body.appendChild(overlay);
}

function createPopupModal() {
    const popupModal = document.createElement('div');
    popupModal.className = 'Kj-JD aHQ';
    popupModal.id = 'popupModal';
    popupModal.tabIndex = 0;
    popupModal.role = 'dialog';
    popupModal.innerHTML = `
        <h1 class="display-6">Escolha o ajuste</h1>
        <p>Entre abaixo com o valor percentual do ajuste da imagem. O valor deve ser entre 1 e 100.</p>
        <div class="mb-3">
            <input type="number" max="100" min="1" id="txtPopupModal" class="aGm">
        </div>
        <div class="mb-3">
            <button class="btn btn-primary" id="adjustButton">Ajustar</button>
            <button class="btn btn-danger" id="cancelButton">Cancelar</button>
        </div>
    `;
    document.body.appendChild(popupModal);

    document.getElementById("adjustButton").addEventListener('click', function() {
        startFn(document.getElementById('txtPopupModal').value);
    });

    document.getElementById("cancelButton").addEventListener('click', function() {
        closeFn();
    });
}

function openFn() {
    overlay.style.display = "block";
    popupModal.style.display = "block";
    document.getElementById("txtPopupModal").focus();
    document.addEventListener('keydown', escFn);
}

function closeFn() {
    overlay.style.display = "none";
    popupModal.style.display = "none";
    document.removeEventListener('keydown', escFn);
}

function escFn(event) {
    if (event.keyCode === 27) {
        closeFn();
    }
}

function createElement(div) {
    var sep = document.createElement('span');
    sep.className = 'a5u';
    sep.style = 'user-select: none;';
    sep.innerText = '|';
    
    var span = document.createElement('span');
    span.id = 'stretch-image';
    span.className = 'Lh HN02Se';
    span.role = 'link';
    span.tabIndex = 0;
    span.style = 'user-select: none;';
    span.innerText = chrome.i18n.getMessage('fitmessage');
    span.addEventListener('click', function() {
        // img = document.querySelector(`div img[src='${src}']`);
        // img.removeAttribute('height');
        // img.removeAttribute('width');
        // img.style.width = '100%';
        // document.querySelector(".Lf.a5s").style.visibility = 'hidden'
        openFn();
    });
    
    div.appendChild(sep);
    div.appendChild(span);
}

document.addEventListener('click', function(e) {
    if (e.target.tagName === 'IMG') {
        src = e.target.src;
    }
});

const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
            mutation.addedNodes.forEach(function(addedNode) {
                if (addedNode.nodeType === Node.ELEMENT_NODE) {
                    if (addedNode.id == 'tr_sizes-div') {
                        createElement(addedNode);
                    }
                }
            });
        }
    });
});
  
observer.observe(document.documentElement, {
    childList: true,
    subtree: true
});