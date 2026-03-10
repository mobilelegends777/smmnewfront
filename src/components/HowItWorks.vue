<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface HowItWorksProps {
  badgeTitle: string;
  title: string;
  description: string;
  image: string;
}

const HowItWorksList: HowItWorksProps[] = [
  {
    badgeTitle: "Start",
    title: "Register & Login",
    description:
      "Sign up for an account quickly and securely, giving you access to all SMMBoostingPH tools and features to start managing campaigns immediately.",
    image: "roboto.png",
  },
  {
    badgeTitle: "Top Up",
    title: "Add Funds to Your Account",
    description:
      "Keep your Account running smoothly by topping up. Choose payment Method and add funds securely and boost your Social Media Accounts and maximize your social media impact.",
    image: "runner.png",
  },
  {
    badgeTitle: "Discover",
    title: "Plan Your Campaigns",
    description:
      "Set your goals, choose target audiences, and design campaigns that maximize reach, engagement, and brand visibility.",
    image: "runner.png",
  },
  {
    badgeTitle: "Results",
    title: "Make Every Penny Count",
    description:
      "Monitor your campaign performance in real-time. See how your funds and efforts translate into reach, engagement, and conversions, and make data-driven improvements.",
    image: "pacheco.png",
  },
];
</script>

<template>
  <section
    id="HowItWorks"
    class="container py-24 sm:py-32"
  >
    <div class="text-center mb-8">
      <h2 class="text-lg text-primary text-center mb-2 tracking-wider">
        How It Works
      </h2>

      <h2 class="text-3xl md:text-4xl text-center font-bold">
        Step-by-Step Process
      </h2>
    </div>

    <div class="lg:w-[80%] mx-auto relative">
      <div
        v-for="(
          { badgeTitle, title, description, image }, index
        ) in HowItWorksList"
        :key="title"
        :class="[
          'flex mb-8 items-center',
          { ' flex-row-reverse': index % 2 !== 0 },
        ]"
      >
        <Card class="h-full bg-transparent border-0 shadow-none">
          <CardHeader>
            <div class="pb-4">
              <Badge>{{ badgeTitle }}</Badge>
            </div>

            <CardTitle>
              {{ title }}
            </CardTitle>
          </CardHeader>

          <CardContent class="text-muted-foreground w-[80%]">
            {{ description }}
          </CardContent>
        </Card>

        <img
          :src="image"
          :alt="`Image describing ${title} `"
          className="w-[150px]  md:w-[250px] lg:w-[300px] mx-auto -scale-x-100 "
        />
        <div
          :class="[
            '-z-10 absolute right-0 w-44 h-72  lg:w-64 lg:h-80 rounded-full bg-primary/15 dark:bg-primary/10 blur-3xl',
            {
              'left-0': index % 2 !== 0,
            },
          ]"
        ></div>
      </div>
    </div>
  </section>
</template>
