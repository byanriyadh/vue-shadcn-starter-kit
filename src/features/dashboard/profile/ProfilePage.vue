<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import type { Ref } from "vue";

import {
  User,
  Mail,
  Phone,
  AtSign,
  CalendarIcon,
  MapPin,
  FileText,
  InfoIcon,
} from "lucide-vue-next";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
  InputGroupText, // Added missing import
} from "@/components/ui/input-group";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  DateFormatter,
  getLocalTimeZone,
  today,
  parseDate,
} from "@internationalized/date";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/lib/utils";
import { onMounted } from "vue";
import Button from "@/components/ui/button/Button.vue"; // Kept Button import
import { RefreshCwIcon, CopyIcon } from "lucide-vue-next"; // Added missing icons
import { useProfile } from "./composables/useProfile";

const defaultPlaceholder = today(getLocalTimeZone());
const date = ref() as Ref<any>;
const isOpen = ref(false);

const { profile, loading, load, update } = useProfile();

const df = new DateFormatter("en-US", {
  dateStyle: "long",
});

const emit = defineEmits(["submit"]);

const form = reactive({
  fullName: "",
  email: "",
  phone: "",
  username: "",
  bio: "",
  dateOfBirth: "",
  gender: "",
  address: "",
});

function handleSubmit() {
  // emit("submit", form) // Original logic
  update(form); // Use store action
}

function handleDateSelect(val: any) {
  date.value = val;
  form.dateOfBirth = val.toDate(getLocalTimeZone()).toISOString();
  isOpen.value = false;
}

// Watch profile changes to update form
watch(profile, (data) => {
  if (data) {
    form.fullName = data.fullName;
    form.email = data.email;
    form.phone = data.phone;
    form.username = data.username;
    form.bio = data.bio;
    form.address = data.address;
    form.gender = data.gender;

    if (data.dateOfBirth) {
      const dob = data.dateOfBirth;
      const dateStr = dob.split("T")[0];
      try {
        if (dateStr) {
          date.value = parseDate(dateStr);
        }
        form.dateOfBirth = dob;
      } catch (e) {
        console.error("Invalid date format", e);
      }
    }
  }
});

// Optional: Use loading state
watch(loading, (val) => {
  console.log("Profile loading:", val);
});

onMounted(() => {
  load();
});
</script>

<template>
  <div class="min-h-screen pb-4">
    <form
      @submit.prevent="handleSubmit"
      class="border rounded-xl p-6 space-y-6"
    >
      <!-- Avatar -->
      <div class="flex justify-center">
        <Avatar class="size-32 border shadow-sm">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      </div>

      <FieldGroup>
        <FieldSet>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Full Name -->
            <Field>
              <FieldLabel :required="true">Full Name</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <User class="size-4" />
                </InputGroupAddon>

                <InputGroupInput
                  v-model="form.fullName"
                  required
                  placeholder="Enter your full name"
                />

                <InputGroupAddon align="inline-end">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger as-child>
                        <InputGroupButton size="icon-xs" class="rounded-full">
                          <InfoIcon class="size-4" />
                        </InputGroupButton>
                      </TooltipTrigger>
                      <TooltipContent>
                        Minimum 2 characters required
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </InputGroupAddon>
              </InputGroup>
            </Field>

            <!-- Username -->
            <Field>
              <FieldLabel :required="true">Username</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <AtSign class="size-4" />
                </InputGroupAddon>

                <InputGroupInput
                  v-model="form.username"
                  required
                  placeholder="Enter username"
                />

                <InputGroupAddon align="inline-end">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger as-child>
                        <InputGroupButton size="icon-xs" class="rounded-full">
                          <InfoIcon class="size-4" />
                        </InputGroupButton>
                      </TooltipTrigger>
                      <TooltipContent> Username must be unique </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </InputGroupAddon>
              </InputGroup>
            </Field>

            <!-- Email -->
            <Field>
              <FieldLabel :required="true">Email</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Mail class="size-4" />
                </InputGroupAddon>

                <InputGroupInput
                  v-model="form.email"
                  type="email"
                  required
                  placeholder="Enter your email"
                />
              </InputGroup>
            </Field>

            <!-- Phone -->
            <Field>
              <FieldLabel>Phone</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Phone class="size-4" />
                </InputGroupAddon>

                <InputGroupInput
                  v-model="form.phone"
                  type="tel"
                  placeholder="Enter phone number"
                />
              </InputGroup>
            </Field>

            <!-- Date of Birth -->
            <Field>
              <FieldLabel>Date of Birth</FieldLabel>

              <Popover v-model:open="isOpen">
                <PopoverTrigger as-child>
                  <Button
                    variant="outline"
                    :class="
                      cn(
                        'w-full justify-start text-left font-normal',
                        !date && 'text-muted-foreground',
                      )
                    "
                  >
                    <CalendarIcon class="mr-2 size-4" />
                    {{
                      date
                        ? df.format(date.toDate(getLocalTimeZone()))
                        : "Pick a date"
                    }}
                  </Button>
                </PopoverTrigger>

                <PopoverContent class="w-auto p-0" align="start">
                  <Calendar
                    v-model="date"
                    :default-placeholder="defaultPlaceholder"
                    layout="month-and-year"
                    initial-focus
                    @update:model-value="handleDateSelect"
                  />
                </PopoverContent>
              </Popover>
            </Field>

            <!-- Gender -->
            <Field>
              <FieldLabel>Gender</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <User class="size-4" />
                </InputGroupAddon>
                <Select class="w-full">
                  <SelectTrigger class="border-0 focus-visible:ring-0 w-full">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="male"> Male </SelectItem>
                      <SelectItem value="Female"> Female </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </InputGroup>
            </Field>
          </div>

          <!-- Address -->
          <Field>
            <InputGroup>
              <InputGroupTextarea id="textarea-code-32" class="min-h-32" />
              <InputGroupAddon align="block-start" class="border-b">
                <InputGroupText
                  class="font-mono font-medium flex gap-2 items-center"
                >
                  <MapPin class="size-4" />
                  Address
                </InputGroupText>
                <InputGroupButton class="ml-auto" size="icon-xs">
                  <RefreshCwIcon />
                </InputGroupButton>
                <InputGroupButton variant="ghost" size="icon-xs">
                  <CopyIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Field>

          <!-- Bio -->
          <Field>
            <InputGroup>
              <InputGroupTextarea id="textarea-code-32" class="min-h-32" />
              <InputGroupAddon align="block-start" class="border-b">
                <InputGroupText
                  class="font-mono font-medium flex gap-2 items-center"
                >
                  <FileText class="size-4" />
                  Bio
                </InputGroupText>
                <InputGroupButton class="ml-auto" size="icon-xs">
                  <RefreshCwIcon />
                </InputGroupButton>
                <InputGroupButton variant="ghost" size="icon-xs">
                  <CopyIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </FieldSet>

        <div class="flex justify-end">
          <Button type="submit"> Save Changes </Button>
        </div>
      </FieldGroup>
    </form>
  </div>
</template>
