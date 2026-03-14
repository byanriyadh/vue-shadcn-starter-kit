import { defineStore } from "pinia";
import { ref, computed } from "vue";

interface User {
  name: string;
  email: string;
  avatar: string;
}

export const useAuthStore = defineStore("auth", () => {
  const token = ref<string | null>(localStorage.getItem("access_token"));
  const user = ref<User | null>(null);

  // Try to load user from storage if available, or we could decode token
  try {
    const storedUser = localStorage.getItem("user_data");
    if (storedUser) {
      user.value = JSON.parse(storedUser);
    }
  } catch (e) {
    console.error("Failed to load user data", e);
  }

  const isAuthenticated = computed(() => !!token.value);

  function setToken(newToken: string | null) {
    token.value = newToken;
    if (newToken) {
      localStorage.setItem("access_token", newToken);
    } else {
      localStorage.removeItem("access_token");
    }
  }

  function setUser(newUser: User | null) {
    user.value = newUser;
    if (newUser) {
      localStorage.setItem("user_data", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("user_data");
    }
  }

  function login(newToken: string, newUser?: User) {
    setToken(newToken);
    if (newUser) {
      setUser(newUser);
    }
  }

  function logout() {
    setToken(null);
    setUser(null);
    // We might want to redirect here, but usually it's better to let the caller or api interceptor handle the redirection
    // to avoid coupling router too tightly if not needed, but for convenience we can genericise it.
    // For now, let's just clear state.
    window.location.href = "/login";
  }

  return {
    token,
    user,
    isAuthenticated,
    login,
    logout,
    setUser,
  };
});
