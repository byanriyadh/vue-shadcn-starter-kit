<script setup lang="ts">
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import Badge from "@/components/ui/badge/Badge.vue";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Star, ArrowUpRight } from "lucide-vue-next";

const topProducts = [
  {
    id: 1,
    name: "Laptop Pro 14",
    category: "Electronics",
    price: 1500,
    sales: 124,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&auto=format&fit=crop&q=60",
    trend: "+12%",
  },
  {
    id: 2,
    name: "Smartphone X10",
    category: "Electronics",
    price: 800,
    sales: 98,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60",
    trend: "+8%",
  },
  {
    id: 3,
    name: "Ergonomic Chair",
    category: "Furniture",
    price: 250,
    sales: 85,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1505797149-43b00fe9ee2c?w=500&auto=format&fit=crop&q=60",
    trend: "+15%",
  },
  {
    id: 4,
    name: "4K Monitor",
    category: "Electronics",
    price: 600,
    sales: 72,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60",
    trend: "+5%",
  },
];
</script>

<template>
  <Card class="lg:col-span-4 p-6 gap-6 border">
    <CardTitle class="flex justify-between items-start">
      <div class="flex flex-col min-h-14">
        <h1 class="text-xl font-normal">Top Selling Products</h1>
        <p
          class="text-xs font-normal text-muted-foreground max-w-sm line-clamp-2"
        >
          Produk dengan performa penjualan tertinggi dan rating terbaik
        </p>
      </div>
      <Badge variant="icon" class="mt-1">
        <Trophy class="text-amber-500" />
      </Badge>
    </CardTitle>
    <CardContent>
      <div class="mt-4 overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-muted-foreground border-b text-left">
              <th class="pb-3 font-medium px-2">Product</th>
              <th class="pb-3 font-medium px-2">Price</th>
              <th class="pb-3 font-medium px-2 text-center">Sales</th>
              <th class="pb-3 font-medium px-2 text-center">Rating</th>
              <th class="pb-3 font-medium px-2 text-right">Trend</th>
            </tr>
          </thead>
          <tbody class="divide-y">
            <tr
              v-for="product in topProducts"
              :key="product.id"
              class="group hover:bg-muted/30 transition-colors"
            >
              <td class="py-3 px-2">
                <div class="flex items-center gap-3">
                  <Avatar class="size-9 rounded-lg border shadow-sm shrink-0">
                    <AvatarImage
                      :src="product.image"
                      :alt="product.name"
                      class="object-cover"
                    />
                    <AvatarFallback
                      class="rounded-lg text-[10px] bg-primary/5 text-primary"
                    >
                      {{ product.name.slice(0, 2).toUpperCase() }}
                    </AvatarFallback>
                  </Avatar>
                  <div class="flex flex-col min-w-0">
                    <span class="font-semibold truncate">{{
                      product.name
                    }}</span>
                    <span class="text-[10px] text-muted-foreground truncate">{{
                      product.category
                    }}</span>
                  </div>
                </div>
              </td>
              <td class="py-3 px-2 font-medium">
                ${{ product.price.toLocaleString() }}
              </td>
              <td class="py-3 px-2 text-center font-bold">
                {{ product.sales }}
              </td>
              <td class="py-3 px-2">
                <div class="flex items-center justify-center gap-1.5">
                  <Star class="size-3 fill-amber-400 text-amber-400" />
                  <span class="font-bold">{{ product.rating }}</span>
                </div>
              </td>
              <td class="py-3 px-2 text-right">
                <Badge
                  variant="outline"
                  class="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-[10px] px-1.5 py-0 h-5"
                >
                  <ArrowUpRight class="size-2.5 mr-1" />
                  {{ product.trend }}
                </Badge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardContent>
  </Card>
</template>
