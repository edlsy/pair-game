<script>
    import Modal from "./Modal.svelte";
    import { score, round, time, isGameCleared, isGameOver, bonusScore, initTimer, initGameOver } from "../../store/store.js";
    import { onMount } from "svelte";
    import soundClick from "../../assets/audio/click.mp3";
    import soundMatch from "../../assets/audio/match.mp3";
    import soundUnmatch from "../../assets/audio/btn.mp3";

    let clickSound = new Audio(soundClick);
    let matchSound = new Audio(soundMatch);
    let unmatchSound = new Audio(soundUnmatch);
    
    // 카드 데이터
    const card_data = [
        {
            id: 0,
            name: "html",
            imgUrl: "images/html.png",
        },
        {
            id: 1,
            name: "css",
            imgUrl: "images/css.png",
        },
        {
            id: 2,
            name: "js",
            imgUrl: "images/js.png",
        },
        {
            id: 3,
            name: "react",
            imgUrl: "images/react.png",
        },
        {
            id: 4,
            name: "vue",
            imgUrl: "images/vue.png",
        },
        {
            id: 5,
            name: "svelte",
            imgUrl: "images/svelte.png",
        },
        {
            id: 6,
            name: "sass",
            imgUrl: "images/sass.png",
        },
        {
            id: 7,
            name: "github",
            imgUrl: "images/github.png",
        },
        {
            id: 8,
            name: "quest",
            imgUrl: "images/quest.png",
        },
    ];

    let openCards = [null, null]; // 현재 열린 카드 인덱스 저장
    // let isGameCleared = false;
    // let isGameOver = false;

    // 카드 목록
    // id:카드번호, flipped: 뒤집혀진 상태, matched: 매칭된 상태
    let cards = [
        { id: 0, flipped: false, matched: false },
        { id: 0, flipped: false, matched: false },
        { id: 1, flipped: false, matched: false },
        { id: 1, flipped: false, matched: false },
        { id: 2, flipped: false, matched: false },
        { id: 2, flipped: false, matched: false },
        { id: 3, flipped: false, matched: false },
        { id: 3, flipped: false, matched: false },
        { id: 4, flipped: false, matched: false },
        { id: 4, flipped: false, matched: false },
        { id: 5, flipped: false, matched: false },
        { id: 5, flipped: false, matched: false },
        { id: 6, flipped: false, matched: false },
        { id: 6, flipped: false, matched: false },
        { id: 7, flipped: false, matched: false },
        { id: 7, flipped: false, matched: false },
    ];

    // 첫 실행 시 카드 랜덤섞기
    onMount(() => {
        console.log("GameGrid mounted");
        initCards();
        startTimer();
    });

    // 카드 랜덤섞기
    function initCards() {
        console.log("Init Cards");
        console.log("Score:", $score, " Round:", $round, " Time:", $time);
        console.log("isGameCleared:", $isGameCleared, "isGameOver:", $isGameOver);
        if($isGameOver||$isGameCleared) {            
            if($isGameOver) {
                initGameOver();
                // $score = 0;
                // $round = 1;
            }
            else if($isGameCleared) {
                $score += $bonusScore;
                $round += 1;
                initTimer();
            }
            $isGameOver = false;
            $isGameCleared = false;
        }        
        // 카드 랜덤섞기
        cards = cards.sort(() => Math.random() < 0.5 ? -1 : 1);
        cards.forEach(card => {
            card.flipped = false;
            card.matched = false;
        });
        openCards = [null, null];
        console.log("isGameCleared:", $isGameCleared, "isGameOver:", $isGameOver);
    }

    // 카드 뒤집기
    function flipCard(i) {
        //console.log("clicked: ",i);

        if (cards[i].matched) {
            console.log("matched card: ",i);
            return;
        }
        if (openCards[0] === null && openCards[1] === null && cards[i].flipped ===false) {
            cards[i].flipped = true;
            openCards[0] = i;
            console.log("click#1: ",i);
        } else if (openCards[0] != null && openCards[1] === null && cards[i].flipped ===false) {
            cards[i].flipped = true;
            openCards[1] = i;
            console.log("click#2: ",i);
            setTimeout(() => {checkMatch(i)}, 500);
        }
        // 열린카드 복구
        // setTimeout(() => {
        //     cards[i].flipped = false;
        // }, 1000);
    }

    // 카드 매칭 확인
    function checkMatch(i) {
        if (cards[openCards[0]].id === cards[openCards[1]].id) {
            cards[openCards[0]].matched = true;
            cards[openCards[1]].matched = true;
            $score+=100;
            console.log("matched: ", 
                card_data.find(item => item.id === cards[openCards[0]].id)?.name, 
                card_data.find(item => item.id === cards[openCards[1]].id)?.name);
            matchSound.pause();
            matchSound.currentTime = 0.1;
            matchSound.volume = 0.5;
            matchSound.play();
        } else {
            cards[openCards[0]].flipped = false;
            cards[openCards[1]].flipped = false;
            unmatchSound.pause();
            unmatchSound.currentTime = 0.1;
            unmatchSound.volume = 0.5;
            unmatchSound.play();
            console.log("fail: ", 
                card_data.find(item => item.id === cards[openCards[0]].id)?.name, 
                card_data.find(item => item.id === cards[openCards[1]].id)?.name);
        }
        $isGameCleared = cards.every(card => card.matched === true);
        openCards[0] = null;
        openCards[1] = null;
    }

    // 타이머 시작
    function startTimer() {
        console.log("Start Timer");
        const timer = setInterval(() => {
            if (!$isGameOver && !$isGameCleared) {
                if ($time > 0) {
                    $time -= 1;
                } else {
                    $isGameOver = true;
                    clearInterval(timer);
                }
            } else {
                clearInterval(timer);
            }
        }, 1000);
    }

</script>

<!-- <button on:click={initCards}>Init Cards</button>
<button on:click={() => $isGameCleared = true}>Game Clear</button>
<button on:click={() => $isGameOver = true}>Game Over</button> -->

<ul class="game-grid">
    {#each cards as card, i}
        <li class = { card.flipped || card.matched ? "card" : "card hidden" }>
            <button on:click={() => {
                flipCard(i);
                clickSound.pause();
                clickSound.currentTime = 0;
                clickSound.volume = 0.25;
                clickSound.play();
            }}>
                <img src={card_data[card.id].imgUrl} alt={card_data[card.id].name} />
            </button>
            <!-- <span style="position:absolute;">{card.id}</span>
            <span style="position:absolute; bottom:0;">{card.matched}</span> -->
        </li>
    {/each}
</ul>

{#if $isGameCleared}
    <Modal 
    init={() => {initCards(); startTimer();}} 
    modalTitle="Game Clear!"
    scoreTitle="Bonus score"
    outputScore={5000}
    btnText="Next"
    />
{/if}

{#if $isGameOver}
    <Modal
    init={() => {initCards(); startTimer();}}
    modalTitle="Game Over"
    scoreTitle="Final score"
    outputScore={$score}
    btnText="Replay"
    />
{/if}


<style lang="scss">
    .game-grid {
        margin-top: 10vh;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        grid-template-rows: repeat(4, 1fr);
        list-style-type: none;
        grid-gap: 3%;
        padding: 0%;

        .card {
            position:relative;
            background: rgba(255, 255, 255, 0.8);
            aspect-ratio: 1 / 1;
            padding: 0%;
            border-radius: 16%;
            img {
                width: 100%;
                height: 100%;
                padding: 20%;
                object-fit: contain;
                display: block;
                aspect-ratio: 1 / 1;
            }
            button {
                all: unset;
                background: transparent;
                border: 0;
                width: 100%;
                height: 100%;
                margin: 0px;
                cursor: pointer;
                border-radius: 16%;
            }
        }

        .card.hidden {
            background: rgba(0,0,0,0.5);
            img {opacity: 0;}
            background-image: url('images/quest.png');
            background-repeat: no-repeat;
            background-position: center;
            background-size: 30%;
        }

    }
</style>