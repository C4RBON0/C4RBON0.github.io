# HPC case-study figures

The case study at `/projects/hpc-sequencing/` contains four plot figures.
The exported PNG charts are stored in this directory and referenced directly
by the page.

## Filenames

| Figure | File | Page section |
|---|---|---|
| Sparse vs dense speed-up across k | `sparse-vs-dense.png` | Results — Sparse versus dense |
| OpenMP speed-up vs thread count | `openmp-speedup.png` | Results — OpenMP scaling |
| Execution time vs k-mer length | `cache-crossover.png` | Results — Cache hierarchy and memory crossover |
| Runtime vs memory trade-off | `time-memory-tradeoff.png` | Results — Runtime versus memory trade-off |

## Asset notes

- The page frames figures at 16:9 with `object-fit: contain` and a `#f6f4ec`
  panel background, so charts slightly outside 16:9 are letterboxed rather
  than cropped.
- Keep labels readable at the rendered width and avoid mixing measurements
  from different experiments in a single series.
