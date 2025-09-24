"use client";

import React, { useState, useEffect } from "react";
import DayCard from "@/components/DayCard";
import "../components/BirthdayCalendar.css";

type Person = {
  name: string;
  birthday: string;
};

const colors = ["#545D79", "#8AB721", "#C77D99", "#78CAE3", "#E64A33"];
const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const BirthdayCalendar: React.FC = () => {
  const [birthdays, setBirthdays] = useState<Person[]>([]);
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [calendarData, setCalendarData] = useState<Record<string, Person[]>>(
    {}
  );

  const handleJSONChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const parsed: Person[] = JSON.parse(e.target.value);
      setBirthdays(parsed);
    } catch {
      console.error("Invalid JSON");
    }
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setYear(parseInt(e.target.value));
  };

  useEffect(() => {
    const data: Record<string, Person[]> = {};
    daysOfWeek.forEach((day) => (data[day] = []));

    birthdays.forEach((person) => {
      const birthday = new Date(person.birthday);
      const birthDateThisYear = new Date(
        year,
        birthday.getMonth(),
        birthday.getDate()
      );
      const day = daysOfWeek[birthDateThisYear.getDay()];
      data[day].push(person);
    });

    daysOfWeek.forEach((day) => {
      data[day].sort((a, b) => {
        const ageA = year - new Date(a.birthday).getFullYear();
        const ageB = year - new Date(b.birthday).getFullYear();
        return ageA - ageB;
      });
    });

    setCalendarData(data);
  }, [birthdays, year]);

  return (
    <div className="birthday-calendar">
      <div className="calendar-grid">
        {daysOfWeek.map((day) => (
          <DayCard
            key={day}
            day={day}
            people={calendarData[day] || []}
            colors={colors}
          />
        ))}
      </div>
      <div className="input-row">
        <textarea
          placeholder="Paste JSON here"
          onChange={handleJSONChange}
        ></textarea>

        <select value={year} onChange={handleYearChange}>
          {Array.from(
            { length: new Date().getFullYear() - 1999 },
            (_, i) => 2000 + i
          ).map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default BirthdayCalendar;
