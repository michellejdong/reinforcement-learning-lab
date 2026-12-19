# Reinforcement Learning Lab

[**Open the field guide**](https://michellejdong.github.io/reinforcement-learning-lab/) · [Python lab](https://michellejdong.github.io/reinforcement-learning-lab/#coding) · [Video library](https://michellejdong.github.io/reinforcement-learning-lab/#videos) · [Quiz](https://michellejdong.github.io/reinforcement-learning-lab/#quiz)

A first course in reinforcement learning built around experiments. Choose a route, follow the rewards, derive a Bellman backup and train an agent in the same gridworld. Each of the ten chapters connects an idea to a calculation you can change.

[![Reinforcement Learning Lab in dark mode, showing the two-route discount experiment and chapter navigation](https://github.com/user-attachments/assets/41dabe6a-4d6c-4e54-ae30-7045ac5dd407)](https://michellejdong.github.io/reinforcement-learning-lab/)

## A ten-minute route through the guide

1. [Enter gridworld](https://michellejdong.github.io/reinforcement-learning-lab/#play). Reach the goal and count which moves cost you points.
2. [Read the expectation](https://michellejdong.github.io/reinforcement-learning-lab/#expectation). Set the shortcut success rate to 80%. The shortcut is worth 7. When the courier chooses it only 65% of the time, the state value falls to 5.95. Select a symbol in the equation to see what is fixed and what remains random.
3. [Find the Bellman crossing](https://michellejdong.github.io/reinforcement-learning-lab/#bellman). Move the discount from 0.57 to 0.58. Which route changes from second best to first?
4. [Build an n-step target](https://michellejdong.github.io/reinforcement-learning-lab/#credit). Stop after two rewards and compare the prediction with a completed episode.
5. [Try a Python exercise](https://michellejdong.github.io/reinforcement-learning-lab/#coding). Run the starter, read the checks, and change the function. Your draft stays separate from the reference solution.

## From the first action to a fixed point

The first action is specified in the action value. The policy determines later choices, and the environment supplies the next states and rewards.

$$Q^\pi(s,a)=\mathbb{E}_\pi[G_t\mid S_t=s,A_t=a]$$

Averaging over the initial action gives the state value. Splitting off the first reward yields the Bellman expectation equation.

$$V^\pi(s)=\sum_a\pi(a\mid s)Q^\pi(s,a)=\mathbb{E}_\pi[R_{t+1}+\gamma V^\pi(S_{t+1})\mid S_t=s]$$

[Watch value propagate](https://michellejdong.github.io/reinforcement-learning-lab/#iteration) compares policy evaluation and optimal control. [The two-state experiment](https://michellejdong.github.io/reinforcement-learning-lab/#map) shows how an eigenvalue controls the sign and decay of the error. For a fixed policy on a finite state space and a discount below one,

$$V^\pi=(I-\gamma P^\pi)^{-1}R^\pi.$$

Every display in the guide uses LaTeX with embedded KaTeX fonts and accessible MathML. **Copy TeX** gives the source of the displayed calculation, including the current numerical substitution. The light and dark themes follow your device until you choose one.

## Eight Python exercises

Each linked chapter has a shortcut to its exercise. The editor runs a compact Python 3 subset locally in a fresh, time-limited Web Worker. Choose **Run & check** or press **Ctrl/⌘ + Enter**. Four numerical checks per exercise cover typical and boundary cases. You can save the current code and assertions as a Python file. Drafts and completed exercises stay in this browser when local storage is available.

| Chapter experiment | Function | Starting point |
| --- | --- | --- |
| [1. Average over a policy](https://michellejdong.github.io/reinforcement-learning-lab/#expectation) | `policy_value` | A delivery robot chooses a shortcut with probability p. |
| [2. Discount a trajectory](https://michellejdong.github.io/reinforcement-learning-lab/#discount) | `discounted` | A robot pays for two moves before reaching its goal. |
| [3. Choose a Bellman backup](https://michellejdong.github.io/reinforcement-learning-lab/#bellman) | `backup` | Compare two routes. |
| [4. Mix rewards and predictions](https://michellejdong.github.io/reinforcement-learning-lab/#credit) | `target` | Use the first n rewards from an episode and a prediction for the state reached. |
| [5. Update one Q entry](https://michellejdong.github.io/reinforcement-learning-lab/#qlearn) | `q_step` | The next state has several action values, or an empty list at a terminal state. |
| [6. Differentiate a policy](https://michellejdong.github.io/reinforcement-learning-lab/#gradient) | `gradient` | The chance of A is the sigmoid of a logit. |
| [7. Audit the proxy](https://michellejdong.github.io/reinforcement-learning-lab/#alignment) | `audit` | A tutor can coach or rush. |
| [8. Iterate a Markov operator](https://michellejdong.github.io/reinforcement-learning-lab/#map) | `sweeps` | A two-state chain pays +1 in A and −1 in B. |

## Guided lectures

[Open the video library](https://michellejdong.github.io/reinforcement-learning-lab/#videos) for seven lectures by David Silver, published by Google DeepMind. Each one has a listening question and a follow-up experiment. YouTube loads only when you choose to play a lecture. If the embedded player is restricted, use the direct link.

| Lecture | Companion activity |
| --- | --- |
| [1 · Introduction to RL](https://www.youtube.com/watch?v=2pWv7GOvuf0) | [Try the experiment](https://michellejdong.github.io/reinforcement-learning-lab/#play) |
| [2 · Markov decision processes](https://www.youtube.com/watch?v=lfHX2hHRMVQ) | [Try the experiment](https://michellejdong.github.io/reinforcement-learning-lab/#expectation) |
| [3 · Dynamic programming](https://www.youtube.com/watch?v=Nd1-UUMVfz4) | [Try the experiment](https://michellejdong.github.io/reinforcement-learning-lab/#iteration) |
| [4 · Model-free prediction](https://www.youtube.com/watch?v=PnHCvfgC_ZA) | [Try the experiment](https://michellejdong.github.io/reinforcement-learning-lab/#credit) |
| [5 · Model-free control](https://www.youtube.com/watch?v=0g4j2k_Ggc4) | [Try the experiment](https://michellejdong.github.io/reinforcement-learning-lab/#qlearn) |
| [7 · Policy gradients](https://www.youtube.com/watch?v=KHZVXao4qXs) | [Try the experiment](https://michellejdong.github.io/reinforcement-learning-lab/#gradient) |
| [9 · Exploration and exploitation](https://www.youtube.com/watch?v=sGuiWX07sKw) | [Try the experiment](https://michellejdong.github.io/reinforcement-learning-lab/#qlearn) |

For a longer treatment, see Richard S. Sutton and Andrew G. Barto, [*Reinforcement Learning: An Introduction*](https://www.incompleteideas.net/book/the-book-2nd.html), second edition. This independent guide uses illustrative environments and synthetic rewards.

## Run or rebuild

Open `index.html` in a current browser. The lessons, simulations, math and Python exercises are bundled for offline use. Videos and external links need internet access. Local file restrictions can affect video playback, clipboard permissions and storage. GitHub Pages serves the root of `main`.

To serve the directory locally, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000).

The editable guide is in `source.html`, the challenges are in `labs.json`, and the Python worker is in `runner.js`. Rebuild with a recent Node.js release and npm.

```sh
npm install
npm run build
npm test
```

Run `node verify.cjs` directly to check the existing build without installing packages. The test harness checks the numerical models, equation renderer, Python starters and reference solutions, plus selected UI logic using a mock DOM.

## Credits

- [KaTeX 0.16.22](https://katex.org/) renders equations. Its license and required fonts are included in the generated HTML.
- [Skulpt](https://skulpt.org/) supplies the Python interpreter. The runtime and selected modules in `vendor/` come from the [Math for DL distribution](https://github.com/michellejdong/math-for-dl/tree/main/assets). See [the bundled license](vendor/skulpt-license.txt).
- The linked lectures remain on YouTube. The files here contain no copies of the videos.
