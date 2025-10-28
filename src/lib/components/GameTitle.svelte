<script>
  import { page } from "../../store/store.js";
  import GamePlay from "./GamePlay.svelte";
  import GameScore from "./GameScore.svelte";
  import bgm from "../../assets/audio/bgm.mp3";

  export let title = "";
  // let page = "title"; // title, play, score

  let _BGM = new Audio(bgm);
  _BGM.pause();
  
  function playBGM() {
    _BGM.loop = true;
    _BGM.volume = 0.5;
    _BGM.play();
  }

  $: {
    if ($page !== "play") {
      _BGM.pause();
      _BGM.currentTime = 0;
    }
  }
</script>

<main class="container">
  {#if $page === "title"}
    <section class="itim-regular">
      <h1>{title}</h1>
      <div class="btn-group">
        <button class="btn itim-regular" on:click={() => {
          $page = "play";
          playBGM();
        }}>Play Game</button>
        <button class="btn itim-regular" on:click={() => {
          $page = "score"
        }}>View Score</button>
      </div>
    </section>
  {:else if $page === "play"}
    <GamePlay />
  {:else if $page === "score"}
    <GameScore />
  {/if}
</main>

<style lang="scss">
  main {
    max-width: 800px;
    // display: grid;
    // justify-content: center;
    // align-items: center;
  }
  section {
    max-width: 400px;
    h1 {
      font-size: 5rem;
      color: #ff3e00;
      -webkit-text-stroke: 10px rgba(0, 0, 0, 0.5);
      paint-order: stroke fill;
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
