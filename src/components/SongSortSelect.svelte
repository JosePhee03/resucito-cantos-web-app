<script>
  import { SONG_SORT_OPTIONS } from "../models";

  let { value, onchange } = $props();

  const options = [
    {
      value: SONG_SORT_OPTIONS.TITLE_ASC,
      label: "Alfabéticamente (A-Z)",
    },
    {
      value: SONG_SORT_OPTIONS.TITLE_DESC,
      label: "Alfabéticamente (Z-A)",
    },
    {
      value: SONG_SORT_OPTIONS.PAGE_ASC,
      label: "Página (menor a mayor)",
    },
    {
      value: SONG_SORT_OPTIONS.PAGE_DESC,
      label: "Página (mayor a menor)",
    },
  ];
</script>

<label>
  <span>Ordenar:</span>
  <select
    value={value ?? SONG_SORT_OPTIONS.TITLE_ASC}
    onchange={(event) => onchange?.(event.currentTarget.value)}
  >
    {#each options as option}
      <option value={option.value}>
        {option.label}
      </option>
    {/each}
  </select>
</label>

<style>
  label {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }

  label span {
    margin-right: 0.5rem;
  }
</style>
