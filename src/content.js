let src;

function createElement(div) {
    var span = document.createElement('span');
    span.id = 'stretch-image';
    span.className = 'Lh HN02Se';
    span.role = 'link';
    span.tabIndex = 0;
    span.style = 'user-select: none;';
    span.innerText = chrome.i18n.getMessage('fitmessage');
    span.addEventListener('click', function() {
        img = document.querySelector(`div img[src='${src}']`);
        img.removeAttribute('height');
        img.removeAttribute('width');
        img.style.width = '100%';

        document.querySelector(".Lf.a5s").style.visibility = 'hidden'
    });
    
    var sep = document.createElement('span');
    sep.className = 'a5u';
    sep.style = 'user-select: none;';
    sep.innerText = '|';
    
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