import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

export function Faq() {
  const { locale } = useSite();
  const copy = siteCopy[locale].faq;

  return (
    <Section id="faq">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <Reveal className="mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible className="glass rounded-3xl px-6 py-2">
          {copy.items.map((item, i) => (
            <AccordionItem key={item.question} value={item.question} className="border-border">
              <AccordionTrigger className="cursor-pointer text-left text-sm font-medium hover:no-underline sm:text-base">
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{item.question}</span>
                </span>
              </AccordionTrigger>

              <AccordionContent className="pl-7 text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
