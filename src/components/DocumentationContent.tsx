import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import 'katex/dist/katex.min.css';

const markdownContent = `
# Practical Work: NFA $\\epsilon$-Transition Elimination

> **Third-Year Engineering Students – Cyber Security Gr:01**

A robust tool capable of automatically eliminating epsilon ($\\epsilon$) transitions from Non-deterministic Finite Automata (NFA). This project transforms an NFA with instantaneous moves into an equivalent NFA without them.

<div id="overview"></div>

## 📖 Project Overview

In automata theory, **$\\epsilon$-transitions** allow an automaton to change states without consuming any input symbol. While useful for designing NFAs, they differ from standard DFAs or cleaned NFAs. This tool automates the conversion process using the standard algorithm:

1.  **Symbolize**: Identify explicit transitions vs. epsilon moves.
2.  **Closures**: Compute the $\\epsilon$-closure for every state.
3.  **Union**: Construct new transitions $\\delta'(q, a)$.
4.  **Finalize**: Update the set of final states.

<div id="team"></div>

## 👥 Team Members

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
    <a href="https://github.com/Abdelfatah10" target="_blank" class="bg-white p-6 rounded-2xl text-center border border-slate-200 hover:border-sehatak-teal hover:shadow-sehatak transition-all group block">
        <img src="https://github.com/Abdelfatah10.png" alt="Djaballah Abdelfatah" class="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-slate-100 group-hover:border-sehatak-green transition-all" />
        <h3 class="text-lg font-bold text-slate-800">Djaballah Abdelfatah</h3>
        <p class="text-sm text-slate-500">GROUP 01</p>
        <div class="mt-3 text-sehatak-teal text-sm font-medium">@Abdelfatah10</div>
    </a>
    <a href="https://github.com/mohamed-derardja" target="_blank" class="bg-white p-6 rounded-2xl text-center border border-slate-200 hover:border-sehatak-teal hover:shadow-sehatak transition-all group block">
        <img src="https://github.com/mohamed-derardja.png" alt="Derardja Mohamed" class="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-slate-100 group-hover:border-sehatak-green transition-all" />
        <h3 class="text-lg font-bold text-slate-800">Derardja Mohamed</h3>
        <p class="text-sm text-slate-500">GROUP 01</p>
        <div class="mt-3 text-sehatak-teal text-sm font-medium">@mohamed-derardja</div>
    </a>
    <a href="https://github.com/Achouri-Mohamed-Tahar" target="_blank" class="bg-white p-6 rounded-2xl text-center border border-slate-200 hover:border-sehatak-teal hover:shadow-sehatak transition-all group block">
        <img src="https://github.com/Achouri-Mohamed-Tahar.png" alt="Achouri Mohamed Tahar" class="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-slate-100 group-hover:border-sehatak-green transition-all" />
        <h3 class="text-lg font-bold text-slate-800">Achouri Mohamed Tahar</h3>
        <p class="text-sm text-slate-500">GROUP 01</p>
        <div class="mt-3 text-sehatak-teal text-sm font-medium">@Achouri-Mohamed-Tahar</div>
    </a>
</div>

<div class="text-center my-12">
    <a href="https://github.com/Abdelfatah10/Eliminating-Epsilon-Transitions/tree/main" target="_blank" class="bg-sehatak-gradient text-white px-8 py-4 rounded-full font-bold shadow-sehatak hover:shadow-sehatak-hover transition-all inline-flex items-center gap-3">
        View Project Repository
    </a>
</div>

<div id="logic"></div>

## ⚙️ Architecture & Logic

The transformation follows a rigorous mathematical process to convert an NFA with $\\epsilon$-moves ($M_\\epsilon$) into an equivalent NFA without them ($M'$).

### 1. Mathematical Definitions

Given an NFA $M_\\epsilon = (Q, \\Sigma, \\delta, q_0, F)$, we verify the equivalence by constructing $M' = (Q, \\Sigma, \\delta', q_0, F')$.

#### A. Epsilon Closure ($\\epsilon\\text{-closure}$)
For a state $q$, the $\\epsilon\\text{-closure}(q)$ is the set of states reachable from $q$ taking only $\\epsilon$-transitions (including $q$ itself).

$$ \\epsilon\\text{-closure}(q) = \\{ p \\in Q \\mid q \\xrightarrow{\\epsilon^*} p \\} $$

#### B. New Transition Function ($\\delta'$)
The new transition function eliminates intermediate $\\epsilon$ steps. For every state $q$ and input symbol $a \\in \\Sigma$, the new transition is defined as:

$$ \\delta'(q, a) = \\epsilon\\text{-closure}(\\delta(\\epsilon\\text{-closure}(q), a)) $$

**Interpretation:**
1.  **Start:** Determine all states reachable from $q$ via $\\epsilon$-moves.
2.  **Transition:** From those states, move on input symbol $a$.
3.  **End:** From the resulting states, expand again via $\\epsilon$-moves.

#### C. New Final States ($F'$)
The set of final states is updated to include any state that can reach an original final state purely via $\\epsilon$-transitions.

$$ F' = \\{ q \\in Q \\mid \\epsilon\\text{-closure}(q) \\cap F \\neq \\emptyset \\} $$

### 2. Algorithmic Workflow

The program architecture is strictly divided into 5 sequential modules:

<div class="flex flex-col items-center gap-4 my-10">
    <div class="bg-sehatak-teal text-white px-6 py-3 rounded-full font-bold">▶ Start</div>
    <div class="text-2xl text-slate-300">↓</div>
    <div class="bg-white border-2 border-sehatak-teal/20 p-4 rounded-2xl text-center w-80 shadow-sm">
        <strong class="text-sehatak-teal block mb-1">Task 1:</strong> Read the NFA<br><span class="text-sm text-slate-500">Input states, symbols, transitions</span>
    </div>
    <div class="text-2xl text-slate-300">↓</div>
    <div class="bg-white border-2 border-sehatak-teal/30 p-4 rounded-2xl text-center w-80 shadow-sm">
        <strong class="text-sehatak-teal block mb-1">Task 2:</strong> Calculate ε-closure<br><span class="text-sm text-slate-500">Find reachable states via epsilon</span>
    </div>
    <div class="text-2xl text-slate-300">↓</div>
    <div class="bg-white border-2 border-sehatak-teal/40 p-4 rounded-2xl text-center w-80 shadow-sm">
        <strong class="text-sehatak-teal block mb-1">Task 3:</strong> Compute new transitions<br><span class="text-sm text-slate-500">Apply transformation formula δ'</span>
    </div>
    <div class="text-2xl text-slate-300">↓</div>
    <div class="bg-white border-2 border-sehatak-green/40 p-4 rounded-2xl text-center w-80 shadow-sm">
        <strong class="text-sehatak-green block mb-1">Task 4:</strong> Determine new final states<br><span class="text-sm text-slate-500">Check closure intersection with F</span>
    </div>
    <div class="text-2xl text-slate-300">↓</div>
    <div class="bg-white border-2 border-sehatak-green/60 p-4 rounded-2xl text-center w-80 shadow-sm">
        <strong class="text-sehatak-green block mb-1">Task 5:</strong> Display the Automaton<br><span class="text-sm text-slate-500">Print results and transition table</span>
    </div>
    <div class="text-2xl text-slate-300">↓</div>
    <div class="bg-sehatak-green text-white px-6 py-3 rounded-full font-bold">■ End</div>
</div>

<div id="source-code"></div>

## 💻 Source Code Overview

The solution is implemented in C. Below are the key functions:

### Task 2: Calculate ε-closure

\`\`\`c
void calculate_epsilon_closure(NFA *nfa) {
    for (int state = 0; state < nfa->num_states; state++) {
        int closure[MAX_STATES];
        int closure_count = 1;
        closure[0] = state;

        int changed = 1;
        while (changed) {
            changed = 0;
            int new_count = closure_count;
            for (int i = 0; i < closure_count; i++) {
                int current = closure[i];
                for (int j = 0; j < nfa->epsilon_count[current]; j++) {
                    int next = nfa->epsilon_transitions[current][j];
                    if (!contains_state(closure, new_count, next)) {
                        closure[new_count++] = next;
                        changed = 1;
                    }
                }
            }
            closure_count = new_count;
        }
        // Store closure...
    }
}
\`\`\`

### Task 3: Compute New Transitions

\`\`\`c
void compute_new_transitions(NFA *nfa, int new_transitions[MAX_STATES][MAX_SYMBOLS][MAX_STATES], int new_transition_count[MAX_STATES][MAX_SYMBOLS]) {
    for (int state = 0; state < nfa->num_states; state++) {
        for (int sym_idx = 0; sym_idx < nfa->num_symbols; sym_idx++) {
            // 1. Epsilon closure of starting state
            // 2. Move on symbol
            // 3. Epsilon closure of destinations
            // 4. Store in new_transitions
        }
    }
}
\`\`\`
`;

const DocumentationContent = () => {
  return (
    <div className="prose prose-slate prose-headings:text-slate-800 prose-h1:text-4xl prose-h1:font-black prose-h1:mb-8 prose-h1:pb-4 prose-h1:border-b prose-h1:border-slate-200 prose-h2:text-2xl prose-h2:mt-12 prose-a:text-sehatak-teal prose-a:no-underline hover:prose-a:underline max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex]}
        components={{
          div: (props: React.HTMLProps<HTMLDivElement> & { node?: unknown }) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { node, ...rest } = props;
            const className = typeof rest.className === 'string' ? rest.className : '';
            if (className.includes('grid') || className.includes('flex') || className.includes('text-center')) {
               return <div {...rest} />;
            }
            if (rest.id) {
                return <div {...rest} />
            }
            return <div {...rest} />
          },
          blockquote: (props: React.HTMLProps<HTMLQuoteElement> & { node?: unknown }) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { node, ...rest } = props;
            return <blockquote className="border-l-4 border-sehatak-teal bg-sehatak-teal/5 py-2 px-4 rounded-r-xl italic text-slate-600 my-6" {...rest} />;
          },
          code: (props: React.HTMLProps<HTMLElement> & { node?: unknown, inline?: boolean }) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { node, inline, className, children, ...rest } = props;
            return !inline ? (
              <pre className="bg-slate-900 text-slate-50 p-6 rounded-2xl overflow-x-auto shadow-sehatak">
                 <code className={className} {...rest}>
                  {children}
                </code>
              </pre>
            ) : (
               <code className="bg-slate-100 text-sehatak-teal px-2 py-1 rounded-md font-mono text-sm" {...rest}>
                {children}
              </code>
            );
          }
        }}
      >
        {markdownContent}
      </ReactMarkdown>
    </div>
  );
};

export default DocumentationContent;
