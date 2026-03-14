import { storeToRefs } from "pinia";
import { useProfileStore } from "../stores/profileStore";

export function useProfile() {
    const store = useProfileStore();
    const { profile, loading } = storeToRefs(store);

    const load = store.fetchProfile;
    const update = store.updateProfile;

    return {
        profile,
        loading,
        load,
        update
    }
}
