# Wi-Fi Placement Lab

Interactive wireless networking course project for EE 582 by Joshua An.

**Live demo:** https://wifi-placement-lab.vercel.app/

## Overview
Explore how router placement, frequency, transmit power, and interior wall attenuation affect modeled Wi-Fi coverage in a 24 m × 16 m office. Compare signal strength, coverage, and weak-signal area using the interactive heatmap and placement optimizer.

## Run locally
Clone the repository, then run `python -m http.server 8000 --directory src` from the repository root and open http://localhost:8000/.

## Files
- `src/index.html` — interface and educational content
- `src/style.css` — visual styling
- `src/app.js` — controls, heatmaps, and charts
- `src/model.js` — propagation and placement optimization model
- `vercel.json` — static deployment configuration

## Technical references
- [Cisco Wireless RF Reference Guide](https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html)
- [ITU-R P.1238: Indoor propagation](https://www.itu.int/rec/R-REC-P.1238/en)

The simulation is educational; its constants are illustrative assumptions rather than a calibrated implementation of ITU-R P.1238 or actual site measurements.
