import type { GameObject } from "../types/interfaces";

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