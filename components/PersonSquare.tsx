"use client";

import React from "react";
import "../components/BirthdayCalendar.css";

type PersonSquareProps = {
  name: string;
  color: string;
};

const PersonSquare: React.FC<PersonSquareProps> = ({ name, color }) => {
  return (
    <div
      className="person-square"
      title={name}
      style={{ backgroundColor: color }}
    >
      {name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()}
    </div>
  );
};

export default PersonSquare;
