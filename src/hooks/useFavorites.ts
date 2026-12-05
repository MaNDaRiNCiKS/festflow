import { useMutation, useQuery } from "convex/react";
import { toast } from "sonner";
import { api } from "@convex/_generated/api";
import { useRequireSignIn } from "@/lib/auth";
import type { Festival } from "@/types";

export function useFavorites() {
  const ids = useQuery(api.favorites.ids) ?? [];
  const toggleFavorite = useMutation(api.favorites.toggle);
  const requireSignIn = useRequireSignIn();

  const toggle = async (f: Pick<Festival, "id" | "name">) => {
    if (!requireSignIn()) return;
    try {
      const added = await toggleFavorite({ festivalId: f.id });
      toast.success(added ? "Додано до обраного" : "Видалено з обраного", { description: f.name });
    } catch {
      toast.error("Не вдалося оновити обране", { description: "Перевірте з'єднання і спробуйте ще раз." });
    }
  };
  return { ids, isFavorite: (id: string) => ids.includes(id), toggle };
}
