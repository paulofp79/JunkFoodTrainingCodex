"use client";

import { useMemo, useState } from "react";

const JUNK_FOODS = [
  "chips",
  "soda",
  "candy",
  "donut",
  "fried chicken",
  "fries",
  "pizza",
  "burger",
  "ice cream",
  "hot dog"
];

const NOT_JUNK_FOODS = [
  "apple",
  "banana",
  "oatmeal",
  "salad",
  "grilled chicken",
  "brown rice",
  "yogurt",
  "nuts",
  "beans",
  "fish"
];

const normalize = (value) => value.trim().toLowerCase();

export default function Home() {
  const [food, setFood] = useState("");
  const [description, setDescription] = useState("");
  const trimmedDescription = description.trim();

  const result = useMemo(() => {
    const cleaned = normalize(food);
    if (!cleaned) {
      return {
        status: "empty",
        label: "Type a food to get started!",
        detail: "We will check if it looks more like junk or not."
      };
    }

    if (JUNK_FOODS.includes(cleaned)) {
      return {
        status: "junk",
        label: "Mostly Junk",
        detail:
          "This is often high in sugar, salt, or oil. Enjoy occasionally and balance it with whole foods."
      };
    }

    if (NOT_JUNK_FOODS.includes(cleaned)) {
      return {
        status: "not-junk",
        label: "Not Junk",
        detail:
          "Great choice! This is a whole or lightly processed food that fuels your body."
      };
    }

    return {
      status: "unknown",
      label: "Not sure yet",
      detail:
        "Try being more specific (example: " +
        '"grilled chicken" instead of "chicken").' +
        " We aim for simple foods with fewer added sugars and oils."
    };
  }, [food]);

  const badgeStyles = {
    empty: "bg-slate-100 text-slate-600",
    junk: "bg-rose-100 text-rose-700",
    "not-junk": "bg-emerald-100 text-emerald-700",
    unknown: "bg-amber-100 text-amber-700"
  };

  return (
    <main className="px-6 py-10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
            Beginner friendly
          </p>
          <h1 className="text-4xl font-bold text-slate-900">Junk or No</h1>
          <p className="text-base text-slate-600">
            Type a food item and we will give a quick, simple answer about whether
            it is junk food. This is just a friendly guide — balance and portion size
            still matter.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <label className="text-sm font-semibold text-slate-700" htmlFor="food-input">
            Food name
          </label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input
              id="food-input"
              className="flex-1 rounded-lg border border-slate-300 px-4 py-3 text-base text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              placeholder="Try: chips, apple, grilled chicken"
              value={food}
              onChange={(event) => setFood(event.target.value)}
            />
            <button
              type="button"
              onClick={() => {
                setFood("");
                setDescription("");
              }}
              className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Clear
            </button>
          </div>
          <div className="mt-4">
            <label
              className="text-sm font-semibold text-slate-700"
              htmlFor="food-description"
            >
              Short description (optional)
            </label>
            <div className="mt-2 space-y-2">
              <textarea
                id="food-description"
                rows={2}
                maxLength={140}
                className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-base text-slate-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                placeholder="Add a quick note, like how it tastes or how it is cooked."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
              <p className="text-xs text-slate-500">
                {trimmedDescription.length}/140 characters
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-xl bg-slate-50 p-4">
            <span
              className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-sm font-semibold ${
                badgeStyles[result.status]
              }`}
            >
              {result.label}
            </span>
            <p className="text-sm text-slate-600">{result.detail}</p>
            {trimmedDescription ? (
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-600">Your note:</span>{" "}
                {trimmedDescription}
              </p>
            ) : null}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Common junk foods</h2>
            <p className="mt-2 text-sm text-slate-600">
              These are usually deep fried, sugary, or heavily processed.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {JUNK_FOODS.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700"
                    onClick={() => setFood(item)}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Not junk ideas</h2>
            <p className="mt-2 text-sm text-slate-600">
              Mostly whole foods with simple ingredients.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {NOT_JUNK_FOODS.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                    onClick={() => setFood(item)}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">Tips for beginners</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Look for foods with fewer ingredients and less added sugar.</li>
            <li>Choose water or unsweetened drinks instead of soda.</li>
            <li>Balance treats with fruits, veggies, and protein.</li>
          </ul>
        </footer>
      </div>
    </main>
  );
}
