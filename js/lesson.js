// Phone number validate
const phoneInput = document.getElementById('phone_input');
const phoneButton = document.getElementById('phone_button');
const phoneResult = document.getElementById('phone_result');

const regExp = /^\+996 [25796]\d{2} \d{2}-\d{2}-\d{2}$/

phoneButton.onclick = () => {
    if (regExp.test(phoneInput.value)) {
        phoneResult.textContent = 'OK, GOOD!';
        phoneResult.style.color = 'green';
    }else {
        phoneResult.textContent = 'NO, ERROR X(';
        phoneResult.style.color = 'red';
        }
}

// TAB CONTENT
const tabContentBlocks = document.querySelectorAll('.tab_content_block');
const tabContentitems = document.querySelectorAll('.tab_content_item');
const tabContentItemsParent = document.querySelector('.tab_content_items');

const hideTabContent = () => {
    tabContentBlocks.forEach(block => {
        block.style.display = 'none';
    })
    tabContentitems.forEach(tabItem => {
        tabItem.classList.remove('tab_content_item_active');
    })
}

const showTabContent = (i = 0) => {
    tabContentBlocks[i].style.display = 'block'
    tabContentitems[i].classList.add('tab_content_item_active')
}

hideTabContent()
showTabContent(0)

let currentTab = 0;

const autoSwitchTab = () => {
    currentTab = (currentTab + 1) % tabContentBlocks.length;
    hideTabContent();
    showTabContent(currentTab);
};

setInterval(autoSwitchTab, 3000);

tabContentItemsParent.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')) {
        tabContentitems.forEach((tabItem, tabIndex) => {
            if (event.target === tabItem) {
                currentTab = tabIndex;
                hideTabContent()
                showTabContent(tabIndex)
            }
        })

    }
}
