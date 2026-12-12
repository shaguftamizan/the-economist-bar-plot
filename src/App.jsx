import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import * as d3 from "d3";

export const data = [
  { count: 6, name: "Hantavirus" },
  { count: 7, name: "Tularemia" },
  { count: 7, name: "Dengue" },
  { count: 9, name: "Ebola" },
  { count: 11, name: "E. coli" },
  { count: 15, name: "Tuberculosis" },
  { count: 17, name: "Salmonella" },
  { count: 18, name: "Vaccinia" },
  { count: 54, name: "Brucella" },
];

const WIDTH = 800;
const RED = "#e5011c";
const BLUE = "#076fa2";
const FONT = "Roboto, sans-serif";

const MARGIN = { top: 24, right: 20, bottom: 4, left: 10 };
const INNER_WIDTH = WIDTH - MARGIN.left - MARGIN.right;
const INNER_HEIGHT = 400;
const LABEL_PAD = 8;

/* ---------------------------- D3 scales ---------------------------- */

// Header line: 2 of 3 equal parts of the full width
const headerScale = d3.scaleLinear().domain([0, 2.5]).range([0, WIDTH]);

// Count -> horizontal position. Domain ends at 55, just above the max count (54)
const x = d3
  .scaleLinear()
  .domain([0, 55])
  .range([0, INNER_WIDTH]);

// Name -> vertical position. Range runs bottom-to-top so the largest bar ends up on top
const y = d3
  .scaleBand()
  .domain(data.map((d) => d.name))
  .range([INNER_HEIGHT, 0])
  .padding(0.4);

// Count < 10 -> blue label placed outside the bar; otherwise white label inside
const labelColor = d3.scaleThreshold().domain([10]).range([BLUE, "#fff"]);
const labelOutside = d3.scaleThreshold().domain([10]).range([true, false]);

// 0 gridline is solid, the others are faint
const gridOpacity = d3.scaleThreshold().domain([1]).range([1, 0.15]);

/* ------------------------------ SVG ------------------------------- */

const Header = () => (
  <svg width={WIDTH} height={12} style={{ display: "block" }}>
    <line x1={10} x2={headerScale(2)} y1={0.5} y2={0.5} stroke={RED} strokeWidth={1} />
    <rect x={10} y={1} width={40} height={10} fill={RED} />
  </svg>
);

const BarPlot = () => (
  <svg
    width={WIDTH}
    height={MARGIN.top + INNER_HEIGHT + MARGIN.bottom}
    role="img"
    aria-label="Bar chart of counts by pathogen"
    style={{ display: "block", fontFamily: FONT }}
  >
    <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
      {x.ticks(11).map((t) => (
        <g key={t}>
          <line
            x1={x(t)}
            x2={x(t)}
            y1={-6}
            y2={INNER_HEIGHT}
            stroke="#000"
            strokeOpacity={gridOpacity(t)}
          />
          <text x={x(t)} y={-12} textAnchor="middle" fontSize={13} fill="#666">
            {t}
          </text>
        </g>
      ))}

      {data.map((d) => (
        <rect
          key={d.name}
          x={x(0)}
          y={y(d.name)}
          width={x(d.count)}
          height={y.bandwidth()}
          fill={BLUE}
        />
      ))}

      {data.map((d) => (
        <text
          key={d.name}
          x={labelOutside(d.count) ? x(d.count) + LABEL_PAD : x(0) + LABEL_PAD}
          y={y(d.name) + y.bandwidth() / 2}
          dominantBaseline="central"
          fontSize={14}
          fontWeight={400}
          fill={labelColor(d.count)}
        >
          {d.name}
        </text>
      ))}
    </g>
  </svg>
);

const EconomistBarChart = () => (
  <>
    <style>{`
      @import url("https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap");
      .econ-root, .econ-root * { font-family: ${FONT}; }
      .econ-root h1, .econ-root p { margin: 0; }
    `}</style>

    <div
      className="econ-root"
      style={{ width: WIDTH, maxWidth: "100%", margin: "0 auto", padding: "24px 0" }}
    >
      <Header />

      <h1 style={{ fontSize: 20, fontWeight: 'bold', marginTop: 5, marginLeft: 10 }}>
        Escape artists
      </h1>
      <p style={{ fontSize: 16, color: "#222", marginTop: 6, marginBottom: 16, marginLeft: 10 }}>
        Number of laboratory-acquired infections, 1970-2021
      </p>

      <BarPlot />

      <p style={{ fontSize: 12, color: "gray", marginTop: 12, marginLeft: 10 }}>
        Sources: Laboratory-Acquired Infection Database; American Biological Safety Association
      </p>
      <p style={{ fontSize: 12, color: "gray", marginTop: 4, marginLeft: 10 }}>
        The Economist
      </p>
    </div>
  </>
);

export default EconomistBarChart;
