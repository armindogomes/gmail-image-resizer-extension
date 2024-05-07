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
            <span class="Kj-JD-K7-K0" role="heading" id="popupModalTitle"></span>
            <span class="Kj-JD-K7-Jq" role="button" tabindex="0" id="closeButton" aria-label="Close"></span>
        </div>
        <div class="Kj-JD-Jz">
            <div>
                <span id="popupModalDescription"></span>
                <div class="aHT">
                    <label id="popupModalInputLabel"></label>
                    <span class="aHV">
                        <input class="aGm" id="txtPopupModal" type="number">
                    </span>
                </div>
            </div>
        </div>
        <div class="Kj-JD-Jl">
            <button id="adjustButton" role="button" class="J-at1-auR" jslog="143045; u014N:xr6bB,Kr2w4b,cOuCgd"></button>
            <button id="cancelButton" role="button"></button>
        </div>
    `;
    document.body.appendChild(popupModal);

    document.getElementById('popupModalTitle').innerHTML = chrome.i18n.getMessage('popupModalTitle');
    document.getElementById('popupModalDescription').innerHTML = chrome.i18n.getMessage('popupModalDescription');
    document.getElementById('popupModalInputLabel').innerHTML = chrome.i18n.getMessage('popupModalInputLabel');
    document.getElementById('adjustButton').innerHTML = chrome.i18n.getMessage('popupModalApplyButton');
    document.getElementById('cancelButton').innerHTML = chrome.i18n.getMessage('popupModalCancelButton');
    document.getElementById("adjustButton").addEventListener('click', function() {
        var width = document.getElementById('txtPopupModal').value;
        if (width <= 0 || width > 100) {
            window.alert('O número informado deve ser maior do que 0 e menor ou igual a 100');
            return;
        }
        applyWidthToImage(width);
    });

    document.getElementById("cancelButton").addEventListener('click', closePopupModal);
    document.getElementById("closeButton").addEventListener('click', closePopupModal);
}

function openPopupModal() {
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

function closePopupModal() {
    overlay.style.display = "none";
    popupModal.style.display = "none";
    document.removeEventListener('keydown', escFn);
}

function escFn(event) {
    if (event.keyCode === 27) {
        closePopupModal();
    }
}

function applyWidthToImage(width) {
    img = document.querySelector(`div img[src='${src}']`);
    img.removeAttribute('height');
    img.removeAttribute('width');
    img.style.width = `${width}%`;
    document.querySelector(".Lf.a5s").style.visibility = 'hidden'
    closePopupModal();
}

function addOptionToImageMenu(div) {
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
        openPopupModal();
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
                        addOptionToImageMenu(addedNode);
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