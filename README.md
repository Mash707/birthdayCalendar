# 🎂 Birthday Calendar

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-blue)](https://birthday-calendar-n5xe-f298ns24g-mash707s-projects.vercel.app/)

A simple **React + TypeScript** app that organizes birthdays into a weekly calendar view.  
Paste a JSON list of people with their birthdays, choose a year, and the app will calculate on which weekday each birthday falls.

## ✨ Features

- 📅 **Dynamic Year Selection** – Pick any year and birthdays are recalculated instantly.
- 🧮 **Day of the Week Calculation** – Uses JavaScript `Date` objects and `.getDay()` to determine weekdays.
- 👤 **Person Squares** – Displays initials inside colored squares.
- 🎨 **Responsive Layout** – CSS Grid + Flexbox for clean, adaptive design.
- 📝 **JSON Input** – Paste JSON to instantly generate the calendar.
- 🔄 **Sorted by Age** – Birthdays within a day are sorted youngest → oldest.

---

## 🛠 Tech Stack

- React / Next.js  
- TypeScript  
- CSS Grid & Flexbox  
- Vercel (deployment)

---

## 📂 Project Structure

```plaintext
birthday-calendar/
├── app/
│   ├── page.tsx          # Main entry page
│   ├── css_battle_1/     # Example CSS battle design (spiral)
│   ├── css_battle_2/     # Example CSS battle design (waves)
├── components/
│   ├── BirthdayCalendar.tsx      # Calendar grid component
│   ├── DayCard.tsx               # Individual day card
│   ├── PersonSquare.tsx          # Person square for birthdays
│   ├── BirthdayCalendar.css      # Custom CSS styles
├── public/               # Static assets
├── README.md             # Project documentation
└── package.json          # Dependencies & scripts
