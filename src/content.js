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
                        <table cellspacing="0" cellpadding="0" class="cf bA1">
                            <tbody>
                                <tr class="C7">
                                    <td class="C6">
                                        <input class="aGm" id="txtPopupModal" type="number" style="width: 90px;" maxlength="4">
                                    </td>
                                    <td class="C6" style="padding-left: 10px;">
                                        <label>
                                            <input type="radio" name="unit" value="percent" checked>
                                            <span id="percentRadioLabel"></span>
                                        </label>
                                    </td>
                                    <td class="C6">
                                        <label>
                                            <input type="radio" name="unit" value="pixels">
                                            <span id="pixelRadioLabel"></span>
                                        </label>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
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
    document.getElementById('percentRadioLabel').innerHTML = chrome.i18n.getMessage('percentRadioLabel');
    document.getElementById('pixelRadioLabel').innerHTML = chrome.i18n.getMessage('pixelRadioLabel');
    document.getElementById('popupModalTitle').innerHTML = chrome.i18n.getMessage('popupModalTitle');
    document.getElementById('popupModalDescription').innerHTML = chrome.i18n.getMessage('popupModalDescription');
    document.getElementById('popupModalInputLabel').innerHTML = chrome.i18n.getMessage('popupModalInputLabel');
    document.getElementById('adjustButton').innerHTML = chrome.i18n.getMessage('popupModalApplyButton');
    document.getElementById('cancelButton').innerHTML = chrome.i18n.getMessage('popupModalCancelButton');
    document.getElementById("adjustButton").addEventListener('click', getFormData);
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
    document.addEventListener('keydown', escKeydown);
    document.addEventListener('keydown', enterKeydown);
}

function getFormData() {
    var width = document.getElementById('txtPopupModal').value;
    var unit = document.querySelector('input[name="unit"]:checked').value;
    switch(unit) {
        case "percent":
            if (width <= 0 || width > 100) {
                window.alert(chrome.i18n.getMessage('errorPercentMessage'));
                return;
            }
            break;
        case "pixels":
            if (width < 1 || width > 2000) {
                window.alert(chrome.i18n.getMessage('errorPixelsMessage'));
                return;
            }
            break;
        default:
            window.alert(chrome.i18n.getMessage('errorDefaultMessage'));
            return;
    }
    applyWidthToImage(width, unit);    
}

function applyWidthToImage(width, unit) {
    img = document.querySelector(`div img[src='${src}']`);
    img.removeAttribute('height');
    img.removeAttribute('width');
    switch(unit) {
        case "percent":
            img.style.width = `${width}%`;
            break;
        case "pixels":
            img.style.width = `${width}px`;
            break;
        default:
            img.style.width = `100%`;
    }
    document.querySelector(".Lf.a5s").style.visibility = 'hidden';
    closePopupModal();
}

function closePopupModal() {
    overlay.style.display = "none";
    popupModal.style.display = "none";
    document.removeEventListener('keydown', escKeydown);
    document.removeEventListener('keydown', enterKeydown);
}

function escKeydown(event) {
    if (event.keyCode === 27) {
        closePopupModal();
    }
}

function enterKeydown(event) {
    if (event.key === 'Enter') {
        getFormData();
    }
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
    span.innerText = chrome.i18n.getMessage('fitMessage');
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