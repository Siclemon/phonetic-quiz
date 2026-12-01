import type { Word, GameObject } from './types/interfaces.ts';
import { answerFeedback, updateButtonContent, showFirstMeanings, setupForm, endLoadingScreen, resetAnswerFeedback, clearWordInfo } from './ui/ui.ts';
import { getGameObject, isCorrect, showWordInfo } from './game/game.ts';
import { showAnswers, clearAnswers } from './ui/answers.ts';
import { setupSettingsDialog } from './game/settings.ts';
import { fetchDictionary, fetchWordsLists } from './game/data.ts';

async function main() {
    const label = document.querySelector('#game label') as HTMLLabelElement;
    const input = document.querySelector('#game input') as HTMLInputElement;
    const btn = document.querySelector('#game button') as HTMLButtonElement;

    const dictionary: Word[] = await fetchDictionary();
    const wordsList: string[][] = await fetchWordsLists();
    endLoadingScreen();

    let gameObject: GameObject;
    let guessing: boolean;
    
    const newRound: () => void = (): void => {
        gameObject = getGameObject(dictionary, wordsList);
        setupForm(gameObject, input, label);
        resetAnswerFeedback(input);
        clearAnswers();
        guessing = true;
        updateButtonContent(guessing, btn);
    };
    
    newRound();
    setupSettingsDialog(newRound);

    btn.addEventListener('click', e => {
        e.preventDefault();

        if (guessing) {
            const correct: boolean = isCorrect(gameObject, input.value);
            answerFeedback(correct, input);
            if (!correct) showWordInfo(input.value, dictionary)
            showAnswers(gameObject);
            showFirstMeanings();
            gameObject = getGameObject(dictionary, wordsList);
        } else {
            setupForm(gameObject, input, label);
            resetAnswerFeedback(input);
            clearAnswers();
            clearWordInfo();
        }

        guessing = !guessing;
        updateButtonContent(guessing, btn);
    });
}

main();