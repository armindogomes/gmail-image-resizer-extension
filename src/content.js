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
        <div class="Kj-JD-K7">
            <span class="Kj-JD-K7-K0" role="heading" id="popupModalTitle">
                Escolha o ajuste da imagem
            </span>
            <span class="Kj-JD-K7-Jq" role="button" tabindex="0" id="closeButton" aria-label="Fechar"></span>
        </div>
        <div class="Kj-JD-Jz">
            <div>
                <span>
                Entre abaixo com o valor percentual do ajuste da imagem. O valor deve ser entre 1 e 100.
                </span>
                <div class="aHT">
                    <label>
                        Valor em %&nbsp;
                    </label>
                    <span class="aHV">
                        <input class="aGm" id="txtPopupModal" type="number">
                    </span>
                </div>
            </div>
        </div>
        <div class="Kj-JD-Jl">
            <button id="adjustButton" role="button" class="J-at1-auR" jslog="143045; u014N:xr6bB,Kr2w4b,cOuCgd">
                Aplicar
            </button>
            <button id="cancelButton" role="button">
                Cancelar
            </button>
        </div>
    `;
    document.body.appendChild(popupModal);

    document.getElementById("adjustButton").addEventListener('click', function() {
        var value = document.getElementById('txtPopupModal').value;
        if (value <= 0 || value > 100) {
            window.alert('O número informado deve ser maior do que 0 e menor ou igual a 100');
            return;
        }
        ajustFn(value);
    });

    document.getElementById("cancelButton").addEventListener('click', closeFn);
    document.getElementById("closeButton").addEventListener('click', closeFn);
}

function openFn() {
    overlay.style.display = "block";
    popupModal.style.display = "block";
    setTimeout(() => {
        document.getElementById('txtPopupModal').focus();
    }, 10);
    var input = document.getElementById('txtPopupModal');
    if (input.value == null || input.value == '') {
        input.value = 100;
    }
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

function ajustFn(value) {
    img = document.querySelector(`div img[src='${src}']`);
    img.removeAttribute('height');
    img.removeAttribute('width');
    img.style.width = `${value}%`;
    document.querySelector(".Lf.a5s").style.visibility = 'hidden'
    closeFn();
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