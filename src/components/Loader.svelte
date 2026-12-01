<script>
  import progress from "../assets/icons/process-working.png";

  let { label = "" } = $props();
</script>

<div class="container">
  <div
    class="loader"
    role="status"
    style={`
    --loader-image: url("${progress}");
  `}
  ></div>
  <span>{label}</span>
</div>

<style>
  .container {
    display: grid;
    place-content: center;
    place-items: center;
  }

  span {
    font-size: small;
  }

  .loader {
    width: 2rem;
    height: 2rem;
    flex-shrink: 0;

    background-image: var(--loader-image);
    background-repeat: no-repeat;
    background-size: 800% 400%;

    animation: loader-frames 1.2s steps(1, end) infinite;
  }

  @media (prefers-color-scheme: dark) {
    .loader {
      filter: invert(1);
    }
  }

  @keyframes loader-frames {
    0% {
      background-position: 14.2857% 0%;
    }
    3.22581% {
      background-position: 28.5714% 0%;
    }
    6.45161% {
      background-position: 42.8571% 0%;
    }
    9.67742% {
      background-position: 57.1429% 0%;
    }
    12.90323% {
      background-position: 71.4286% 0%;
    }
    16.12903% {
      background-position: 85.7143% 0%;
    }
    19.35484% {
      background-position: 100% 0%;
    }

    22.58065% {
      background-position: 0% 33.3333%;
    }
    25.80645% {
      background-position: 14.2857% 33.3333%;
    }
    29.03226% {
      background-position: 28.5714% 33.3333%;
    }
    32.25806% {
      background-position: 42.8571% 33.3333%;
    }
    35.48387% {
      background-position: 57.1429% 33.3333%;
    }
    38.70968% {
      background-position: 71.4286% 33.3333%;
    }
    41.93548% {
      background-position: 85.7143% 33.3333%;
    }
    45.16129% {
      background-position: 100% 33.3333%;
    }

    48.38710% {
      background-position: 0% 66.6667%;
    }
    51.61290% {
      background-position: 14.2857% 66.6667%;
    }
    54.83871% {
      background-position: 28.5714% 66.6667%;
    }
    58.06452% {
      background-position: 42.8571% 66.6667%;
    }
    61.29032% {
      background-position: 57.1429% 66.6667%;
    }
    64.51613% {
      background-position: 71.4286% 66.6667%;
    }
    67.74194% {
      background-position: 85.7143% 66.6667%;
    }
    70.96774% {
      background-position: 100% 66.6667%;
    }

    74.19355% {
      background-position: 0% 100%;
    }
    77.41935% {
      background-position: 14.2857% 100%;
    }
    80.64516% {
      background-position: 28.5714% 100%;
    }
    83.87097% {
      background-position: 42.8571% 100%;
    }
    87.09677% {
      background-position: 57.1429% 100%;
    }
    90.32258% {
      background-position: 71.4286% 100%;
    }
    93.54839% {
      background-position: 85.7143% 100%;
    }
    96.77419% {
      background-position: 100% 100%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .loader {
      animation: none;
    }
  }
</style>
