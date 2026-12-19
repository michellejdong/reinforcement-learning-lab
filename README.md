# Reinforcement Learning Lab

[**Open the field guide**](https://michellejdong.github.io/reinforcement-learning-lab/) · [Physics](https://michellejdong.github.io/reinforcement-learning-lab/#physics) · [Python lab](https://michellejdong.github.io/reinforcement-learning-lab/#coding) · [Video library](https://michellejdong.github.io/reinforcement-learning-lab/#videos) · [Quiz](https://michellejdong.github.io/reinforcement-learning-lab/#quiz)

A first course in reinforcement learning built around experiments. Choose a route, follow the rewards, derive a Bellman backup and train an agent in the same gridworld. Each of the eleven chapters connects an idea to a calculation you can change.

[![Reinforcement Learning Lab in dark mode, showing the two-route discount experiment and chapter navigation](https://github.com/user-attachments/assets/41dabe6a-4d6c-4e54-ae30-7045ac5dd407)](https://michellejdong.github.io/reinforcement-learning-lab/)

## A ten-minute route through the guide

1. [Enter gridworld](https://michellejdong.github.io/reinforcement-learning-lab/#play). Reach the goal and count which moves cost you points.
2. [Read the expectation](https://michellejdong.github.io/reinforcement-learning-lab/#expectation). Set the shortcut success rate to 80%. The shortcut is worth 7. When the courier chooses it only 65% of the time, the state value falls to 5.95. Select a symbol in the equation to see what is fixed and what remains random.
3. [Find the Bellman crossing](https://michellejdong.github.io/reinforcement-learning-lab/#bellman). Move the discount from 0.57 to 0.58. Which route changes from second best to first?
4. [Build an n-step target](https://michellejdong.github.io/reinforcement-learning-lab/#credit). Stop after two rewards and compare the prediction with a completed episode.
5. [Try a Python exercise](https://michellejdong.github.io/reinforcement-learning-lab/#coding). Run the starter, read the checks, and change the function. Your draft stays separate from the reference solution.

## Reset an experiment

Use **Reset** beside the experiment to restore its initial settings, stop its timers and clear its results. The opening diagram and Bellman example share the discount. The comparison with SARSA uses the Q-learning discount.

| Control | What changes | What stays |
| --- | --- | --- |
| Restart run | Starts a fresh value table, Q table or policy update sequence | The chosen learning and environment settings |
| Clear samples or Clear walks | Removes the accumulated observations | Slider values and first-action choice |
| Reset choice | Restores the sampled side road in the SARSA comparison | Training data and discount |
| Reset code | Restores the current starter after confirmation if the draft has changed | Other drafts and all solved marks |
| Reset library | Closes the player and selects the first lecture | All experiments |
| Reset quiz | Clears answers and the score, then returns to the first question | Experiments and code |

## From the first action to a fixed point

The first action is specified in the action value. The policy determines later choices, and the environment supplies the next states and rewards.

$$Q^\pi(s,a)=\mathbb{E}_\pi[G_t\mid S_t=s,A_t=a]$$

Averaging over the initial action gives the state value. Splitting off the first reward yields the Bellman expectation equation.

$$V^\pi(s)=\sum_a\pi(a\mid s)Q^\pi(s,a)=\mathbb{E}_\pi[R_{t+1}+\gamma V^\pi(S_{t+1})\mid S_t=s]$$

[Watch value propagate](https://michellejdong.github.io/reinforcement-learning-lab/#iteration) compares policy evaluation and optimal control. [The two-state experiment](https://michellejdong.github.io/reinforcement-learning-lab/#map) shows how an eigenvalue controls the sign and decay of the error. For a fixed policy on a finite state space and a discount below one,

$$V^\pi=(I-\gamma P^\pi)^{-1}R^\pi.$$

Every display in the guide uses LaTeX with embedded KaTeX fonts and accessible MathML. **Copy TeX** gives the source of the displayed calculation, including the current numerical substitution. The light and dark themes follow your device until you choose one.

## [From particles to policies](https://michellejdong.github.io/reinforcement-learning-lab/#physics)

Four experiments connect the earlier lessons to physics. Each includes a derivation, a numerical example and a link to the corresponding video or exercise.

| Experiment | Connection | Question |
| --- | --- | --- |
| [Path ensembles](https://michellejdong.github.io/reinforcement-learning-lab/#ensemble) | Conditional expectation and random walks | If you force the first request to the right, what remains random? |
| [Gibbs policies](https://michellejdong.github.io/reinforcement-learning-lab/#gibbs) | Boltzmann weights and entropy-regularized control | Why is the soft value the negative of the free energy when energy is negative action value? |
| [Diffusion on a ring](https://michellejdong.github.io/reinforcement-learning-lab/#propagator) | Successor representations and Green’s functions | Which Fourier mode survives as the discount approaches one? |
| [Feedback control](https://michellejdong.github.io/reinforcement-learning-lab/#control) | Hamilton–Jacobi–Bellman theory and the Ornstein–Uhlenbeck process | Why does additive noise raise cost without changing the gain in this model? |

The [derivations and reading links](https://michellejdong.github.io/reinforcement-learning-lab/#physics) distinguish classical probability sums from quantum amplitudes and state the assumptions behind each correspondence.

## Eleven Python exercises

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
| [9. Compute a Gibbs policy](https://michellejdong.github.io/reinforcement-learning-lab/#gibbs) | `gibbs` | Normalize two action weights at positive temperature. |
| [10. Diffuse a pulse](https://michellejdong.github.io/reinforcement-learning-lab/#propagator) | `pulse` | Propagate a localized distribution on a periodic lattice. |
| [11. Stabilize a particle](https://michellejdong.github.io/reinforcement-learning-lab/#control) | `gain` | Solve the scalar feedback equation. |

## Guided lectures

[Open the video library](https://michellejdong.github.io/reinforcement-learning-lab/#videos) to explore 20 videos in four groups. The first ten follow David Silver’s course in order. The physics and control sections add lectures from MIT, Stanford and Berkeley. Each has a listening question, a companion experiment and a direct YouTube link. Select **Load player** to connect to YouTube, then press play.

| # | Video | Instructor or channel | Companion |
| --- | --- | --- | --- |
| 1 | [Introduction to RL](https://www.youtube.com/watch?v=2pWv7GOvuf0) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#play) |
| 2 | [Markov decision processes](https://www.youtube.com/watch?v=lfHX2hHRMVQ) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#expectation) |
| 3 | [Dynamic programming](https://www.youtube.com/watch?v=Nd1-UUMVfz4) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#iteration) |
| 4 | [Model-free prediction](https://www.youtube.com/watch?v=PnHCvfgC_ZA) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#credit) |
| 5 | [Model-free control](https://www.youtube.com/watch?v=0g4j2k_Ggc4) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#qlearn) |
| 6 | [Value function approximation](https://www.youtube.com/watch?v=UoPei5o4fps) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#map) |
| 7 | [Policy gradients](https://www.youtube.com/watch?v=KHZVXao4qXs) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#gradient) |
| 8 | [Learning and planning](https://www.youtube.com/watch?v=ItMutbeOHtc) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#iteration) |
| 9 | [Exploration and exploitation](https://www.youtube.com/watch?v=sGuiWX07sKw) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#qlearn) |
| 10 | [Classic games](https://www.youtube.com/watch?v=kZ_AUmFcZtk) | David Silver · Google DeepMind | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#play) |
| 11 | [Stochastic processes I](https://www.youtube.com/watch?v=TuTmC8aOQJE) | Choongbum Lee · MIT 18.S096 | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#ensemble) |
| 12 | [Diffusion and Fick’s law](https://www.youtube.com/watch?v=w4y12u5S0HE) | Sanjoy Mahajan · MIT OpenCourseWare | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#propagator) |
| 13 | [Markov matrices and Fourier series](https://www.youtube.com/watch?v=lGGDIGizcQ0) | Gilbert Strang · MIT 18.06 | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#propagator) |
| 14 | [Boltzmann distribution](https://www.youtube.com/watch?v=JYuMimF6bu0) | Rafael Jaramillo · MIT 3.020 | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#gibbs) |
| 15 | [Free energy and the partition function](https://www.youtube.com/watch?v=jny9W7NtlK4) | Leonard Susskind · Stanford · Statistical Mechanics | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#gibbs) |
| 16 | [Optimal control of the double integrator](https://www.youtube.com/watch?v=oWr1_LybOZI) | Russ Tedrake · MIT 6.832 | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#control) |
| 17 | [Numerical optimal control](https://www.youtube.com/watch?v=4kB94UDwJ0M) | Russ Tedrake · MIT 6.832 | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#control) |
| 18 | [Trajectory stabilization and iLQR](https://www.youtube.com/watch?v=xwgIkdBQku4) | Russ Tedrake · MIT 6.832 | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#control) |
| 19 | [Control as inference · Part 1](https://www.youtube.com/watch?v=MzVlYYGtg0M) | Berkeley RAIL · CS 285 | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#gibbs) |
| 20 | [Control as inference · Part 2](https://www.youtube.com/watch?v=1NgU3EKHlpY) | Berkeley RAIL · CS 285 | [Experiment](https://michellejdong.github.io/reinforcement-learning-lab/#ensemble) |

For a longer treatment, see Richard S. Sutton and Andrew G. Barto, [*Reinforcement Learning: An Introduction*](https://mitpress.mit.edu/9780262039246/reinforcement-learning/), second edition. This independent guide uses illustrative environments and synthetic rewards.

## Run or rebuild

Open `index.html` in a current browser. The lessons, simulations, math and Python exercises are bundled for offline use. Videos and external links need internet access. Local file restrictions can affect video playback, clipboard permissions and storage. GitHub Pages serves the root of `main`.

To serve the directory locally, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000).

The editable guide is in `source.html`, the challenges are in `labs.json`, and the Python worker is in `runner.js`. Rebuild with a recent Node.js release and npm.

```sh
npm install
npm run build
npm test
```

Run `node verify.cjs` directly to check the existing build without installing packages. The test harness checks the numerical models, Fourier solution, feedback gain, equations, all Python starters and 44 solution checks. A mock DOM exercises the reset controls, training timers, quiz and draft preservation. The gradient test compares the analytic expression with a numerical derivative and an explicit average over outcomes.

## Credits

- [KaTeX 0.16.22](https://katex.org/) renders equations. Its license and required fonts are included in the generated HTML.
- [Skulpt](https://skulpt.org/) supplies the Python interpreter. The runtime and selected modules in `vendor/` come from the [Math for DL distribution](https://github.com/michellejdong/math-for-dl/tree/main/assets). See [the bundled license](vendor/skulpt-license.txt).
- The linked lectures remain on YouTube. The files here contain no copies of the videos.
