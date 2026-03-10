<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {
  question: string;
  answer: string;
  value: string;
}

// Replace your previous FAQList with SMMBOOSTING FAQ content
const FAQList: FAQProps[] = [
  {
    question: "Rules [Important]",
    answer: `Do Not place several orders for the same link at the same time, wait for the first order to be Completed / Canceled or Partial and Refilled before placing the next one.

In the case your Order has dropped, please wait for us to refill/cancel/Partial before ordering a new one.

After sending orders: I Can't Edit/Change the URL in the system.

If you delete your page/account/video or make it private we cannot refund or refill.

SMMBOOSTINGPH does not guarantee a delivery time for any services.`,
    value: "item-1",
  },
  {
    question: "What is partial status?",
    answer: `Partial Status is when we partially refund the remains of an order.

Example: If you ordered 5000 and only 3000 were delivered, the remaining 2000 will be refunded to your balance.

Partial orders are not eligible for refill.`,
    value: "item-2",
  },
  {
    question: "What is start count?",
    answer: `Start count is the number of followers, likes or views your page currently has when the order begins.

Example: If your Instagram page has 1000 followers when ordering, the start count will be 1000.`,
    value: "item-3",
  },
  {
    question: "Why my order got cancelled?",
    answer: `Sometimes the server has issues and cancels the order automatically.

If that happens, the system automatically refunds the order amount to your balance.`,
    value: "item-4",
  },
  {
    question: "What does Refill / No Refill mean?",
    answer: `If a service includes refill, it means dropped followers/likes will be refilled within the guarantee period.

No Refill services do not include any guarantee if the numbers drop.`,
    value: "item-5",
  },
  {
    question: "What does R30 / R60 / R99 mean?",
    answer: `R30 means 30 days refill guarantee.
R60 means 60 days refill guarantee.
R99 means 99 days refill guarantee.`,
    value: "item-6",
  },
  {
    question: "What does [Non Drop] No Refill mean?",
    answer: `This means the service currently does not drop but it does not include refill guarantee.`,
    value: "item-7",
  },
  {
    question: "Can I get a discount?",
    answer: `We sell services at wholesale prices. Prices are fixed for all users.`,
    value: "item-8",
  },
  {
    question: "How to get YouTube comment link?",
    answer: `Right click the timestamp next to your comment and copy link address.

The link will contain something like:
youtube.com/watch?v=12345&lc=commentID`,
    value: "item-9",
  },
  {
    question: "I placed order with wrong link, can you cancel it?",
    answer: `Orders cannot be edited or cancelled after submission because the system is automated.`,
    value: "item-10",
  },
  {
    question: "What does 'Quantity must be multiple of 100' mean?",
    answer: `The service lot size is 100. You must order 100, 200, 500, 1000 etc.`,
    value: "item-11",
  },
];
</script>

<template>
  <section
    id="faq"
    class="container md:w-[700px] py-24 sm:py-32"
  >
    <div class="text-center mb-8">
      <h2 class="text-lg text-primary text-center mb-2 tracking-wider">FAQS</h2>

      <h2 class="text-3xl md:text-4xl text-center font-bold">
        Common Questions
      </h2>
    </div>

    <Accordion
      type="single"
      collapsible
      class="AccordionRoot"
    >
      <AccordionItem
        v-for="{ question, answer, value } in FAQList"
        :key="value"
        :value="value"
      >
        <AccordionTrigger class="text-left"> {{ question }} </AccordionTrigger>

        <AccordionContent class="whitespace-pre-line">{{ answer }}</AccordionContent>
      </AccordionItem>
    </Accordion>

    <h3 class="font-medium mt-4">
      Still have questions?
      <a href="#" class="text-muted-foreground underline ml-1">
        Contact us
      </a>
    </h3>
  </section>
</template>