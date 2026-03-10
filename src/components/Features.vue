<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Paintbrush,
  MessageCircle,
  TabletSmartphone,
  BadgeCheck,
  Goal,
  PictureInPicture,
  MousePointerClick,
  Newspaper,
} from "lucide-vue-next";

interface FeaturesProps {
  icon: string;
  title: string;
  description: string;
}

const featureList: FeaturesProps[] = [
  {
    icon: "tabletSmartphone",
    title: "Mobile Friendly",
    description:
      "Ensure your content looks and performs perfectly on any device, giving your audience a seamless experience wherever they engage.",
  },
  {
    icon: "badgeCheck",
    title: "Social Proof",
    description:
      "Showcase testimonials, reviews, and user engagement to build credibility and influence potential customers through social validation.",
  },
  {
    icon: "goal",
    title: "Targeted Content",
    description:
      "Deliver the right message to the right audience with tailored content that resonates and drives meaningful interactions.",
  },
  {
    icon: "pictureInPicture",
    title: "Strong Visuals",
    description:
      "Use eye-catching images, videos, and graphics to capture attention and make your brand stand out in crowded social feeds.",
  },
  {
    icon: "mousePointerClick",
    title: "Clear CTA",
    description:
      "Guide your audience toward action with compelling and straightforward calls-to-action that drive clicks and conversions.",
  },
  {
    icon: "newspaper",
    title: "Clear Headline",
    description:
      "Craft headlines that immediately convey value and spark interest, encouraging users to engage with your content.",
  },
];

const iconMap: Record<
  string,
  | typeof TabletSmartphone
  | typeof BadgeCheck
  | typeof Goal
  | typeof PictureInPicture
  | typeof Paintbrush
  | typeof MousePointerClick
  | typeof MessageCircle
  | typeof Newspaper
> = {
  tabletSmartphone: TabletSmartphone,
  badgeCheck: BadgeCheck,
  goal: Goal,
  pictureInPicture: PictureInPicture,
  paintbrush: Paintbrush,
  mousePointerClick: MousePointerClick,
  messageCircle: MessageCircle,
  newspaper: Newspaper,
};
</script>

<template>
  <section
    id="features"
    class="container py-24 sm:py-32"
  >
    <h2 class="text-lg text-primary text-center mb-2 tracking-wider">
      Features
    </h2>

    <h2 class="text-3xl md:text-4xl text-center font-bold mb-4">
      What Makes Us Different
    </h2>

    <h3 class="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatem
      fugiat, odit similique quasi sint reiciendis quidem iure veritatis optio
      facere tenetur.
    </h3>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="{ icon, title, description } in featureList"
        :key="title"
      >
        <Card class="h-full bg-background border-0 shadow-none">
          <CardHeader class="flex justify-center items-center">
            <div
              class="bg-primary/20 p-2 rounded-full ring-8 ring-primary/10 mb-4"
            >
              <component
                :is="iconMap[icon]"
                class="size-6 text-primary"
              />
            </div>

            <CardTitle>
              {{ title }}
            </CardTitle>
          </CardHeader>

          <CardContent class="text-muted-foreground text-center">
            {{ description }}
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>

<style lang="less" scoped></style>
