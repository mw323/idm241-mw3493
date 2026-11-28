const swapButton = document.querySelector('#swap-button');
const sourceText = document.querySelector('#source-text');
const targetText = document.querySelector('#target-text');
const chinese = document.querySelector('#chinese');
const englishLeft = document.querySelector('#english-left');
const englishRight = document.querySelector('#english-right');
const chineseRight = document.querySelector('#chinese-right');
const listenButton = document.querySelector('#listen-button');
const listenLabel = document.querySelector('.listen-label');
const shareButton = document.querySelector('#share-button');
const shareContainer = document.querySelector('.share-container');
const emailButton = document.querySelector('#email-button');
const emailStatus = document.querySelector('#email-status');

let swapped = false;

swapButton.addEventListener('click', function () {
    swapButton.classList.toggle('flipped');

    chinese.classList.remove('active');
    englishLeft.classList.remove('active');
    englishRight.classList.remove('active');
    chineseRight.classList.remove('active');

    sourceText.classList.add('slide-out');
    targetText.classList.add('slide-out');


    setTimeout(function () {
        const oldSource = sourceText.innerHTML;
        const oldTarget = targetText.innerHTML;

        sourceText.innerHTML = oldTarget;
        targetText.innerHTML = oldSource;

        if (swapped === false) {

            englishLeft.classList.add('active');
            chineseRight.classList.add('active');

        } else {

            chinese.classList.add('active');
            englishRight.classList.add('active');

        }

        sourceText.classList.remove('slide-out');
        targetText.classList.remove('slide-out');

        sourceText.classList.add('slide-in');
        targetText.classList.add('slide-in');

        swapped = !swapped;
    }, 250);

    setTimeout(function () {
        sourceText.classList.remove('slide-in');
        targetText.classList.remove('slide-in');
    }, 600);

});

let timers = [];

listenButton.addEventListener('click', function () {
    const words = document.querySelectorAll('#target-text span');

    if (listenButton.classList.contains('playing')) {
        listenButton.classList.remove('playing');
        listenLabel.textContent = 'Listen';

        timers.forEach(function (timer) {
            clearTimeout(timer);
        });

        timers = [];

        words.forEach(function (word) {
            word.classList.remove('highlight');
        });

    } else {
        listenButton.classList.add('playing');
        listenLabel.textContent = 'Stop';

        words[0].classList.add('highlight');

        timers.push(setTimeout(function () {

            words[0].classList.remove('highlight');

            words[1].classList.add('highlight');

        }, 400));

        timers.push(setTimeout(function () {
            words[1].classList.remove('highlight');
            words[2].classList.add('highlight');
        }, 800));

        if (words[3]) {
            timers.push(setTimeout(function () {
                words[2].classList.remove('highlight');
                words[3].classList.add('highlight');
            }, 1200));

            timers.push(setTimeout(function () {
                words[3].classList.remove('highlight');
                listenButton.classList.remove('playing');
                listenLabel.textContent = 'Listen';
                timers = [];
            }, 1600));
        } else {
            timers.push(setTimeout(function () {
                words[2].classList.remove('highlight');
                listenButton.classList.remove('playing');
                listenLabel.textContent = 'Listen';
                timers = [];
            }, 1200));
        }
    }
});

shareButton.addEventListener('click', function () {
    shareContainer.classList.toggle('open');
});

emailButton.addEventListener('click', function () {
    shareContainer.classList.remove('open');
    shareContainer.classList.add('email-opening');

    emailStatus.classList.add('show');


    setTimeout(function () {
        emailStatus.classList.remove('show');
        shareContainer.classList.remove('email-opening');
        window.location.href = 'mailto:';
    }, 4000);

});