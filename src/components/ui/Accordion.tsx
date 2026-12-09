// Adapted from shadcn/ui Accordion, listed at https://docs.21st.dev/%40shadcn/components/accordion.
// MIT license: docs/SHADCN-UI-LICENSE.md.
import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

const Accordion = AccordionPrimitive.Root;
const AccordionItem = AccordionPrimitive.Item;
const AccordionTrigger = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header asChild>
    <h4>
      <AccordionPrimitive.Trigger ref={ref} className={["experience-toggle", className].filter(Boolean).join(" ")} {...props}>
        {children}
        <ChevronDown className="experience-chevron" size={18} aria-hidden="true" />
      </AccordionPrimitive.Trigger>
    </h4>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Content ref={ref} className={["experience-details", className].filter(Boolean).join(" ")} {...props} />
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
