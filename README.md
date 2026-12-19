# Reinforcement Learning Lab

[**Open Reinforcement Learning Lab**](https://michellejdong.github.io/reinforcement-learning-lab/) · [Gridworld](https://michellejdong.github.io/reinforcement-learning-lab/#play) · [Bellman equations](https://michellejdong.github.io/reinforcement-learning-lab/#bellman) · [Value iteration](https://michellejdong.github.io/reinforcement-learning-lab/#iteration) · [Q-learning](https://michellejdong.github.io/reinforcement-learning-lab/#qlearn)

An independent, interactive field guide to reinforcement learning, from first principles to optimal control and AI alignment. Rather than memorizing formulas, experiment with the objects they describe: probability distributions over trajectories, discounted rewards, value functions, policies, and iterative learning dynamics.

[![Reinforcement Learning Lab homepage with lesson navigation and the agent–environment diagram](https://github.com/user-attachments/assets/a7ca46b7-a570-4559-b55c-d6b0a37dc543)](https://michellejdong.github.io/reinforcement-learning-lab/)


## Try a ten-minute experiment

Open [Watch value propagate](https://michellejdong.github.io/reinforcement-learning-lab/#iteration). Predict which cells will change after a single Bellman sweep, then update the grid and inspect a state's action values. Run the iteration until convergence, change the transition noise, and compare the optimality operator with uniform-policy evaluation.

Next, open [Q-learning](https://michellejdong.github.io/reinforcement-learning-lab/#qlearn), train 100 episodes, and inspect the learned policy and training curve. How does learning from sampled transitions differ from computing the exact expectations?

## Learning map

| Module | What you learn | Experiment |
| --- | --- | --- |
| [The agent](https://michellejdong.github.io/reinforcement-learning-lab/#play) | MDPs, states, actions, transitions, rewards, policies | Navigate a gridworld and maximize your return. |
| [Expectation & policy](https://michellejdong.github.io/reinforcement-learning-lab/#expectation) | Conditional expectations, trajectory probabilities, action and state values | Adjust a probability tree and compare exact values against sampled means. |
| [Future rewards](https://michellejdong.github.io/reinforcement-learning-lab/#discount) | Discounting, effective time horizons, recursive returns | Move the discount slider to see how quickly future rewards decay. |
| [Bellman equation](https://michellejdong.github.io/reinforcement-learning-lab/#bellman) | Expectation versus optimality equations | Compare the expected value and maximum action value. |
| [Value iteration](https://michellejdong.github.io/reinforcement-learning-lab/#iteration) | Dynamic programming, contraction mappings, policy evaluation | Perform synchronous Bellman sweeps, vary stochasticity, and inspect the residual. |
| [Q-learning](https://michellejdong.github.io/reinforcement-learning-lab/#qlearn) | Temporal-difference learning, exploration, model-free control | Train an agent under different learning rates and exploration probabilities. |
| [Policy gradients](https://michellejdong.github.io/reinforcement-learning-lab/#gradient) | REINFORCE, the score-function identity, baselines, actor-critic | Compare exact and sampled gradient ascent on a stochastic policy. |
| [Reward design](https://michellejdong.github.io/reinforcement-learning-lab/#alignment) | Reward misspecification and AI alignment | Change the relative weights of a tutoring objective and its speed proxy. |
| [Algorithm map](https://michellejdong.github.io/reinforcement-learning-lab/#map) | Value-based, policy-based, actor-critic methods; Markov operators and fixed points | Connect RL to stochastic dynamics and spectral theory. |
| [Check understanding](https://michellejdong.github.io/reinforcement-learning-lab/#quiz) | Conceptual retrieval practice | Answer eight questions with immediate explanatory feedback. |

## Study in your preferred theme

- Switch between light and dark modes with the moon/sun control; the browser remembers your preference.
- Read equations as native MathML generated from LaTeX, with real fraction bars, summation limits, and aligned derivations. Select **Copy TeX** to reuse an equation.
- Click a cell in Q-learning to inspect its four action values. The policy-gradient lab compares an analytic objective with noisy REINFORCE estimates.

## The mathematical connections

The guide builds from the return recursion $G_t=r_{t+1}+\gamma G_{t+1}$ to Bellman expectation and optimality equations. It illustrates value iteration as a fixed-point problem and connects a finite Markov decision process to the resolvent

$$V^\pi = (I-\gamma P^\pi)^{-1}R^\pi.$$

The focus is on developing the mathematical intuition underlying reinforcement learning, as well as understanding the difference between reward maximization and the intended objective.

## Run locally

Open `index.html` directly in a modern browser, or serve the repository root:

```bash
python3 -m http.server 8000
```

Visit [localhost:8000](http://localhost:8000). No installation, package dependencies, account, or build step is required. The simulations and explanations work offline; the external textbook link needs an internet connection.

Run `node verify.cjs` for dependency-free numerical and interaction-logic checks. The test harness uses a lightweight mock DOM and seeded random sampling; it does not replace real browser visual testing.

The 82 LaTeX expressions are authored in `source.html` and compiled with [KaTeX](https://katex.org/) to native MathML embedded in `index.html`. To edit and rebuild the LaTeX source, optionally run `npm install` then `npm run build`. The compiled tutorial requires no runtime dependencies.

GitHub Pages serves the root of `main`, with `index.html` as the entry point and `.nojekyll` to bypass Jekyll processing.

## Further reading

- Richard S. Sutton and Andrew G. Barto, [*Reinforcement Learning: An Introduction*](https://www.incompleteideas.net/book/the-book-2nd.html), 2nd ed.

All experiments are original educational toy models, not empirical claims about real systems or an official course resource.
