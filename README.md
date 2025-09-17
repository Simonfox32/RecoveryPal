# Recovery Pal 🎮🖌️  
*Interactive coordination games for stroke recovery*  

## Overview  
**Recovery Pal** is an interactive rehabilitation tool built with [p5.js](https://p5js.org/).  
It is designed to help **stroke survivors** rebuild fine motor skills, coordination, and reaction time through engaging mini-games.  

The program features three main game categories, each with multiple difficulty levels:  
- **Sketch Master** 🖊️ – follow paths with precision to improve hand control.  
- **Key Rush** ⌨️ – timed typing challenges to build speed, focus, and coordination.  
- **Dungeon Hero** 🏰 – obstacle navigation games to improve reaction speed and decision-making.  

The goal is to provide a **fun, low-stress environment** for practicing essential skills that aid in recovery.  

---

## Features  
- ✅ Interactive game menu with images and large text for accessibility  
- ✅ Three different games, each with 3 difficulty levels  
- ✅ Visual feedback and restart options for easy replay  
- ✅ Designed with **rehabilitation and cognitive engagement** in mind  

---

## How to Run  

1. Make sure you have **p5.js** installed or linked in your HTML project.  
   - Download: [p5js.org/download](https://p5js.org/download/)  
   - Or add via CDN in your HTML file:  
     ```html
     <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.4.0/p5.js"></script>
     ```

2. Place the following files in the same folder:  
   - `sketch.js` (the main game logic)  
   - Images:  
     - `Landing Page-5 (1).jpg`  
     - `skelly.png`  
     - `apv2.png`  
     - `haunted-dungeon-game-background_7814-475.jpg`  

3. Create an `index.html` file to load the sketch:  
   ```html
   <!DOCTYPE html>
   <html>
   <head>
     <meta charset="utf-8">
     <title>Recovery Pal</title>
     <script src="p5.js"></script>
     <script src="sketch.js"></script>
   </head>
   <body>
   </body>
   </html>
