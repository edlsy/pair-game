<script>
    import { score, round, time, isGameCleared, isGameOver, page } from "../../store/store.js";
    export let init;
    export let modalTitle="";
    export let scoreTitle="";
    export let outputScore=0;
    export let btnText="";

    function setHiScore() {
        let hiScore = 0;
        // @ts-ignore
        hiScore = localStorage.getItem("hiScore") || 0;
        // @ts-ignore
        localStorage.setItem("lastScore", $score);

        if($score > hiScore) {
            // @ts-ignore
            localStorage.setItem("hiScore", $score);
        }
    }

</script>

<div class="modal">
    <div class="modal-container">
        <h1>{modalTitle}</h1>
        <p class="score-title">{scoreTitle}</p>
        <p class="bonusScore">{outputScore}</p>
        <button class="btn next" on:click={init}>{btnText}</button>
        <button class="btn" on:click={() => {
            setHiScore();
            $page="title";
            $isGameOver=true;
        }}>Home</button>
    </div>
</div>

<style lang="scss">
    .modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.5);
        display: grid;
        justify-content: center;
        place-items: center;
        z-index: 100;
    }
    .modal-container {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 255, 255, 1);
        width: 60vw;        
        border: 5px solid #000;
        border-radius: 10px;
        padding: 2rem;
        text-align: center;
        h1 {
            font-size: 6vw;
            color: #000;
            margin-bottom: 1rem;
        }
        .score-title {
            font-size: 1.8rem;
            margin: 1rem 0 0.5rem 0;
            color: #666;
        }
        .bonusScore {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 1rem;
            color: #f63030;
        }
        .btn {
            padding: 1rem 2rem;
            font-size: 1.5rem;
            margin: 0 1rem;
            background: transparent;
            border: none;
            &:hover {
                text-decoration: underline;
                color: #f63030;
            }
        }
    }

</style>