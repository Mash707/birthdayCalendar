"use client";

import React from "react";
import PersonSquare from "@/components/PersonSquare";
import "../components/BirthdayCalendar.css";

type Person = {
  name: string;
  birthday: string;
};

type DayCardProps = {
  day: string;
  people: Person[];
  colors: string[];
};

const DayCard: React.FC<DayCardProps> = ({ day, people, colors }) => {
  return (
    <div className={`day-card ${people.length === 0 ? "day-empty" : ""}`}>
      <div className="day-name">{day.slice(0, 3).toUpperCase()}</div>

      <div className="person-grid">
        {people.map((person, idx) => (
          <PersonSquare
            key={person.name + idx}
            name={person.name}
            color={colors[idx % colors.length]}
          />
        ))}
      </div>
    </div>
  );
};

export default DayCard;
