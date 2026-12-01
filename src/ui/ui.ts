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

function createPronunciationsList2(word: Word): HTMLUListElement {
    const ul = document.createElement('ul');
    for (const pron of word.pronunciations) {
        const li = document.createElement('li');
        li.textContent = pron.ipa;

        if (pron.tags?.length) {
            const span = document.createElement('span');
            span.textContent = ' · ' + pron.tags.join(', ');
            li.appendChild(span);
        }
        ul.appendChild(li);
    }
    return ul;
}

export function clearWordInfo(): void {
    document.getElementById('word-tooltip-btn')?.remove();
}