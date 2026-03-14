<script setup lang="ts">
import UserHeader from "../components/UserHeader.vue";
import UserTable from "../components/UserTable.vue";
import { useUser } from "../composables/useUser";
import UserWidget from "../components/UserWidget.vue";
import { onMounted } from "vue";
const {
  load,
  data,
  meta,
  updateFilters,
  changePage,
  changePageSize,
  getWidget,
  userWidget,
} = useUser();

onMounted(async () => {
  await load();
  await getWidget();
});
</script>

<template>
  <div class="p-4 h-screen">
    <UserHeader />

    <UserWidget :data="userWidget" />

    <UserTable
      :data="data"
      :meta="meta"
      @changePage="changePage"
      @changePageSize="changePageSize"
      @updateFilters="updateFilters"
    />
  </div>
</template>
