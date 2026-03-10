<script setup lang="ts">
// No need for team data anymore. We'll define service cards instead.

interface ServiceProps {
  icon: string; // could map to an icon component later
  title: string;
  description: string;
}

const services: ServiceProps[] = [
  {
    icon: "capstone",
    title: "Capstone Systems",
    description: "Tailored academic and project solutions.",
  },
  {
    icon: "web",
    title: "Web Development",
    description: "Modern, responsive, and scalable websites.",
  },
  {
    icon: "seo",
    title: "SEO Services",
    description: "Boost your online visibility and rankings.",
  },
  {
    icon: "premium",
    title: "Premium Accounts",
    description: "Access to exclusive tools and resources.",
  },
];
</script>

<template>
  <section id="aboutus" class="container lg:w-[75%] py-24 sm:py-32">
    <!-- About Header -->
    <div class="text-center mb-12">
      <h2 class="text-lg text-primary mb-2 tracking-wider">About SMMBoostingPH</h2>
      <p class="text-xl text-muted-foreground max-w-3xl mx-auto">
        At SMMBoostingPH, we are dedicated to providing innovative digital solutions across the Philippines and beyond. With main servers strategically located in different countries, we ensure fast, reliable, and secure services for our clients.
      </p>
    </div>

    <!-- Services Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
      <div
        v-for="service in services"
        :key="service.title"
        class="bg-muted/60 dark:bg-card p-6 rounded-lg shadow hover:shadow-lg transition-all"
      >
        <div class="mb-4">
          <!-- You can replace this with icon components -->
          <div class="w-12 h-12 bg-primary/20 text-primary flex items-center justify-center rounded-full">
            {{ service.icon }}
          </div>
        </div>
        <h3 class="font-bold text-lg mb-2">{{ service.title }}</h3>
        <p class="text-muted-foreground">{{ service.description }}</p>
      </div>
    </div>

    <!-- SMM Section -->
    <div class="text-center max-w-3xl mx-auto">
      <h2 class="text-2xl md:text-3xl font-bold mb-4">Social Media Marketing</h2>
      <p class="text-xl text-muted-foreground">
        We also specialize in social media marketing to help your business grow. From running effective ads to creating impactful campaigns, we maximize your brand’s reach and engagement. Our mission is simple: empowering businesses and individuals to succeed in the digital world.
      </p>
    </div>
  </section>
</template>