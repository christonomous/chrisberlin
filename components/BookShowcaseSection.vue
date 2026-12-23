<template>
  <section id="book" class="container mx-auto max-w-4xl px-4 py-12 relative z-10">
    <div
      class="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-base-200/80 to-accent/10 backdrop-blur-md p-6 md:p-8 shadow-xl"
      data-aos="fade-up"
    >
      <div class="relative z-10 space-y-5">
        <div class="flex flex-wrap items-center gap-2">
          <span class="badge badge-primary badge-outline font-mono text-xs px-3 py-2.5">
            Free Open Book · v1.0
          </span>
          <span class="badge badge-ghost font-mono text-xs px-3 py-2.5">
            CC BY-NC-SA 4.0 · EN &amp; DE
          </span>
        </div>

        <div>
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent animate-gradient">
            Code, Capital &amp; Freedom
          </h2>
          <p class="mt-1 text-base md:text-lg font-medium text-base-content/85">
            Financial Sovereignty in the Age of AI
          </p>
        </div>

        <p class="text-sm md:text-base text-base-content/80 leading-relaxed">
          Open research and education on financial sovereignty in a K-shaped AI economy — challenging how we think about money, markets, and participation. Inside: honest math instead of fairy-tale returns, why retail gets trapped, the physics of money, and how open code, disciplined risk management, and global capital markets actually work.
        </p>

        <!-- Direct 1-Click PDF Downloads -->
        <div class="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="https://github.com/christonomous/CodeCapitalFreedom/releases/download/v1.0/Code_Capital_Freedom_v1.0_EN.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-sm md:btn-md bg-gradient-to-r from-primary via-secondary to-accent animate-gradient text-base-100 border-0 rounded-full px-5 shadow-md"
          >
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
            </svg>
            Download Book (EN)
          </a>
          <a
            href="https://github.com/christonomous/CodeCapitalFreedom/releases/download/v1.0/Code_Kapital_Freiheit_v1.0_DE.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-sm md:btn-md btn-outline btn-primary rounded-full px-5"
          >
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
            </svg>
            Buch herunterladen (DE)
          </a>
        </div>

        <!-- Read Online + Contribute on GitHub -->
        <div class="pt-4 border-t border-base-content/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href="https://github.com/christonomous/CodeCapitalFreedom/blob/main/en/00_table_of_contents.md"
              target="_blank"
              rel="noopener noreferrer"
              class="link link-hover text-base-content/75 hover:text-primary font-medium"
            >
              Read Online (EN) →
            </a>
            <a
              href="https://github.com/christonomous/CodeCapitalFreedom/blob/main/de/00_inhaltsverzeichnis.md"
              target="_blank"
              rel="noopener noreferrer"
              class="link link-hover text-base-content/75 hover:text-primary font-medium"
            >
              Online lesen (DE) →
            </a>
          </div>
          <a
            href="https://github.com/christonomous/CodeCapitalFreedom/blob/main/CONTRIBUTING.md"
            target="_blank"
            rel="noopener noreferrer"
            class="link link-hover text-primary font-semibold inline-flex items-center gap-1.5"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            Contribute on GitHub
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
