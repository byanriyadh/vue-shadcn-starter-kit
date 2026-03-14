<script setup lang="ts">
import { User } from "lucide-vue-next";
import ProfilePage from "../../profile/ProfilePage.vue";
import ConfigHeader from "../components/ConfigHeader.vue";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
</script>

<template>
  <div class="p-4 h-screen">
    <ConfigHeader />
      <Tabs default-value="account">
        <TabsList>
          <TabsTrigger value="account"><User/> Profile</TabsTrigger>
        </TabsList>
        <TabsContent value="account" class="w-full">
          <ProfilePage/>
        </TabsContent>
      </Tabs>
  </div>
</template>
