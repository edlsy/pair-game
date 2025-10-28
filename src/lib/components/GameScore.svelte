<script>
    import { page, score } from "../../store/store.js";
    let hiScore = localStorage.getItem("hiScore") || 0;
    let lastScore = localStorage.getItem("lastScore") || 0;
</script>

<main>
    <section class="itim-regular">
        <h1>Game Score</h1>
        <div class="score-board">
            <p class="hi-score">Hi Score: <span>{hiScore}</span></p>
            <p class="your-score">Your Score: <span>{lastScore}</span></p>
        </div>
        <div class="btn-group">
            <button class="btn itim-regular" on:click={() => ($page = "title")}>Back to Home</button>
        </div>
    </section>
</main>

<style lang="scss">
    section {
        h1 {
            font-size: 12vw;
            color: #ff3e00;
            -webkit-text-stroke: 10px rgba(255, 255, 255, 1);
            paint-order: stroke fill;
        }
        .score-board {
            display: flex;
            flex-direction: column;
            font-size: 3rem;
            font-weight: bold;
            margin: 5rem;
            align-items: center;
            p {
                margin-bottom: 1rem;
            }

        }

        .btn-group {
            display: flex;
            flex-direction: column;
            margin-top: 2rem;
            button {
                padding: 1rem;
                font-size: 2rem;
                background: transparent;
                border: none;
                &:hover {
                    text-decoration: underline;
                }
            }
        }
    }
</style>
