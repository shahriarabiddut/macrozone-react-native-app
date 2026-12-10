import { getMeals, Meal, subscribeMeals } from "@/storage/meals";
import { useCallback, useEffect, useState } from "react";

export function useMeals() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const reload = useCallback(async () => {
    const data = await getMeals();
    setMeals((prev) =>
      JSON.stringify(prev) === JSON.stringify(data) ? prev : data,
    );
  }, []);

  useEffect(() => {
    reload();
    return subscribeMeals(reload);
  }, [reload]);

  return { meals, reload };
}
