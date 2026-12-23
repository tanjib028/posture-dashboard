# Posture Monitoring Dashboard

A React dashboard that rates sitting posture from **simulated** distance and light sensor readings, shown as live D3.js charts with alerts.

![Dashboard with live readings and charts](docs/dashboard.png)

## Features

- New simulated light and distance readings every 0.8 seconds
- Posture rated good, average or bad, with a visual alert
- Live charts for light, distance and posture score
- Adjustable thresholds that immediately change the rating
- Session summary based on the last 80 readings

## How the rating works

| Rating | Rule (default thresholds: 30 cm, 30 lux) |
|---|---|
| Bad | Distance or light is below its threshold |
| Average | Either is less than 10 above its threshold |
| Good | Both are at least 10 above their thresholds |

## Run it

Requires Node.js 22.

```bash
npm install
npm run dev
```

`npm test` runs the rating tests and `npm run lint` checks the code.

## Limitations

There is no real sensor yet and readings are not saved. The thresholds are examples, not medical guidance.

## Built with

React, D3.js, React Router, Vite
