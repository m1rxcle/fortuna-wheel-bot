import { meals } from "../src/constants/app.constant"

export type MealCategory = (typeof meals)[number]["id"]
