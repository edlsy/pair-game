import { writable } from "svelte/store";

const defaultTime = 20;

export const score = writable(0);
// export const hiScore = writable(0);
export const round = writable(1);
export const time = writable(defaultTime);
// export const resetTimer = writable(false);
export const isGameCleared = writable(false);
export const isGameOver = writable(false);
export const page = writable("title");
export const bonusScore = writable(5000);

export const initTimer = () => {
    time.set(defaultTime);
}

export const initGameOver = () => {
    score.set(0);
    round.set(1);
    time.set(defaultTime);
}