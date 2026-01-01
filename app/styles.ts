import { MantineProvider, createTheme, MantineColorsTuple } from '@mantine/core';

// ADD MORE COLORS WHEN NEEDED
const myColor: MantineColorsTuple = [
  '#e6ffee',
  '#d3f9e0',
  '#a8f2c0',
  '#7aea9f',
  '#54e382',
  '#3bdf70',
  '#2bdd66',
  '#1bc455',
  '#0bae4a',
  '#00973c'
];

// Tailwind Gray palette as Mantine tuple (50 -> index 0 ... 900 -> index 9)
const grayTailwind: MantineColorsTuple = [
  '#F9FAFB', // 50
  '#F3F4F6', // 100
  '#E5E7EB', // 200
  '#D1D5DB', // 300
  '#9CA3AF', // 400
  '#6B7280', // 500
  '#4B5563', // 600
  '#374151', // 700
  '#1F2937', // 800
  '#111827', // 900
];

// Tailwind Emerald palette as Mantine tuple (50 -> index 0 ... 900 -> index 9)
const emeraldTailwind: MantineColorsTuple = [
  '#ECFDF5', // 50
  '#D1FAE5', // 100
  '#A7F3D0', // 200
  '#6EE7B7', // 300
  '#34D399', // 400
  '#10B981', // 500
  '#059669', // 600
  '#047857', // 700
  '#065F46', // 800
  '#064E3B', // 900
];
const BLACK = "#000000";
export const theme = createTheme({
  colors: {
    myColor,
    grayTailwind,
    emeraldTailwind,
  }
});