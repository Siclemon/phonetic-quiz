import type { GameObject, Word } from "../types/interfaces";

export function answerFeedback(correct: boolean, input: HTMLInputElement): void {
    input.classList.toggle('correct', correct);
    input.classList.toggle('incorrect', !correct);
}

export function resetAnswerFeedback(input: HTMLInputElement): void {
    input.classList.remove('correct');
    input.classList.remove('incorrect');
}

export function updateButtonContent(guessing: boolean, btn: HTMLButtonElement): void {
    btn.textContent = guessing ? '🪶' : '➡️';
}

export function showFirstMeanings(): void {
    document.getElementById('meaning-0')?.click();
}

export function setupForm(gameObject: GameObject, input: HTMLInputElement, label: HTMLLabelElement) {
    input.value = '';
    input.focus();
    label.textContent = gameObject.pronunciation.ipa;
}

export function endLoadingScreen(): void {
    const loadingDiv = document.getElementById('loading');
    const panels = document.querySelectorAll('.panel');
    
    loadingDiv?.classList.add('loaded');
    panels.forEach(panel => panel.classList.add('loaded'));
    setTimeout(() => {
        loadingDiv?.remove();
    }, 500);
    setTimeout(() => {
        panels[0]?.remove();
        panels[1]?.remove();
    }, 1000);
}

export function showWord(word: Word): void {
    const btn = document.createElement('button');
    const tooltipWrapper = document.createElement('div');
    const tooltip = document.createElement('div');
    tooltipWrapper.appendChild(tooltip);
    tooltipWrapper.popover = 'auto';
    tooltipWrapper.classList.add('tooltip', 'up');
    tooltipWrapper.id = 'word-tooltip';
    btn.classList.add('tooltip__btn');
    btn.popoverTargetElement = tooltipWrapper;
    btn.setAttribute('popovertarget', 'word-tooltip')
    btn.id = 'word-tooltip-btn'
    btn.textContent = word.word;
    btn.type = 'button';
    document.querySelector('form')?.after(tooltipWrapper);
    document.querySelector('form')?.after(btn);
    // tooltip.textContent = JSON.stringify(word.pronunciations);
    tooltip.appendChild(createPronunciationsList2(word));
}

function createPronunciationsList2(word: Word) {
    const ol = document.createElement('ol') as HTMLOListElement;
    for (const pron of word.pronunciations) {
        const li = document.createElement('li') as HTMLLIElement;
        const lidiv = document.createElement('div') as HTMLElement;
        const ipa = document.createElement('span') as HTMLSpanElement;
        ipa.textContent = pron.ipa;
        lidiv.appendChild(ipa);
        if (pron.tags)
            for (const tag of pron.tags) {
                const tagSpan = document.createElement('span') as HTMLSpanElement;
                tagSpan.classList = 'tag';
                tagSpan.textContent = tag;
                lidiv.appendChild(tagSpan);
            }
        li.appendChild(lidiv);
        ol.appendChild(li);
    }
    ol.classList = 'hidden';
    return ol;
}