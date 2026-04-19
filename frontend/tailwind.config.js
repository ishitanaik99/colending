/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#f4f3ef',
        surface: '#ffffff',
        s2: '#f9f8f5',
        s3: '#f0ede8',
        tx: '#181715',
        tx2: '#6a6860',
        tx3: '#a09e99',
        // Blue
        blue: '#1a5faa',
        bbg: '#e8f1fb',
        btx: '#1a5faa',
        // Green
        green: '#276026',
        gbg: '#e7f4e5',
        gtx: '#276026',
        // Amber
        amber: '#92540a',
        abg: '#fef3e2',
        atx: '#92540a',
        // Red
        red: '#991b1b',
        rbg: '#fee2e2',
        rtx: '#991b1b',
        // Purple
        purple: '#5b21b6',
        pbg: '#ede9fe',
        ptx: '#5b21b6',
        // Teal
        teal: '#0f766e',
        tbg: '#ccfbf1',
        ttx: '#0f766e',
        // Border
        border: '#e5e2db',
      },
      borderRadius: {
        r: '8px',
        rl: '12px',
      },
    },
  },
  plugins: [],
}
