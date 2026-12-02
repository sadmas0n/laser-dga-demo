import FooterSection from "@/components/ui/footer";
import { createRoot } from "react-dom/client";
import Demo from "@/components/ui/demo";
import { Button } from "@/components/ui/saa-s-template";
function App() {
  return (
    <>
      <main>
        <Demo />
        <div className="mx-auto max-w-5xl space-y-14 px-6 py-16">
          <section id="getting-started" className="scroll-mt-28">
            <h2 className="mb-4 text-3xl font-medium">Getting started</h2>
            <p className="leading-7 text-neutral-700">
              The supplied React template is integrated with TypeScript,
              Tailwind CSS and a shadcn-compatible component structure. It also
              powers the dedicated TCIM MAYAK product page.
            </p>
            <a
              className="mt-6 inline-flex min-h-11 items-center rounded bg-[#c51b25] px-5 text-white"
              href="./tcim-mayak.html"
            >
              Open TCIM MAYAK
            </a>
          </section>
          <section id="components" className="scroll-mt-28">
            <h2 className="mb-4 text-3xl font-medium">Components</h2>
            <p className="leading-7 text-neutral-700">
              Navigation, Hero and the inline Button are reusable exports from
              the integrated component. The product page passes its own content,
              original images, navigation and language controls.
            </p>
            <code className="mt-5 block overflow-x-auto rounded bg-neutral-100 p-4 text-sm">
              components/ui/saa-s-template.tsx
            </code>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                variant="brand"
                onClick={() => location.assign("./tcim-mayak.html")}
              >
                Open product page
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  document.getElementById("documentation")?.scrollIntoView()
                }
              >
                View setup
              </Button>
              <Button
                variant="gradient"
                className="border border-neutral-300"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Back to top
              </Button>
            </div>
          </section>
          <section id="documentation" className="scroll-mt-28">
            <h2 className="mb-4 text-3xl font-medium">Documentation</h2>
            <p className="leading-7 text-neutral-700">
              Run npm ci, npm run dev and npm run typecheck. The import alias @
              points to the project root. Component placement and setup
              instructions are documented in docs/REACT-SETUP.md.
            </p>
            <a
              className="mt-5 inline-flex min-h-11 items-center underline"
              href="./index.html"
            >
              Return to Laser DGA
            </a>
          </section>
        </div>
      </main>
      <FooterSection />
    </>
  );
}
createRoot(document.getElementById("template-app")!).render(<App />);
