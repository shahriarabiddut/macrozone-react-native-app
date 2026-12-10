import AsyncStorage from "@react-native-async-storage/async-storage";

export type Meal = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt: string;
};

const MEALS_KEY = "meals";

// Screens subscribe here so they refresh whenever meals change
type Listener = () => void;
const listeners = new Set<Listener>();

export const subscribeMeals = (listener: Listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const save = async (meals: Meal[]) => {
  await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(meals));
  listeners.forEach((listener) => listener());
};

export const getMeals = async (): Promise<Meal[]> => {
  const data = await AsyncStorage.getItem(MEALS_KEY);
  return data ? JSON.parse(data) : [];
};

export const addMeal = async (
  meal: Omit<Meal, "id" | "createdAt">,
): Promise<Meal> => {
  const meals = await getMeals();
  const newMeal: Meal = {
    ...meal,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  await save([newMeal, ...meals]);
  return newMeal;
};

export const updateMeal = async (
  id: string,
  updates: Omit<Meal, "id" | "createdAt">,
): Promise<void> => {
  const meals = await getMeals();
  await save(
    meals.map((meal) => (meal.id === id ? { ...meal, ...updates } : meal)),
  );
};

export const deleteMeal = async (id: string): Promise<void> => {
  const meals = await getMeals();
  await save(meals.filter((meal) => meal.id !== id));
};

export const clearAllMeals = async (): Promise<void> => {
  await save([]);
};
