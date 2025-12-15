# OrderDesk – Order Interface

A sleek, modern React web application that serves as a user-friendly ordering interface for a robotic fulfillment system. Customers (or operators) can select from four products, send orders via WebSocket to a robot server, and track real-time status and event logs.

Built with **React 19**, **Vite**, **React Bootstrap**, and **WebSocket** communication.

## Features

- Clean, dark-themed UI with responsive product cards
- Real-time connection status with visual feedback (Online/Offline, Spinner)
- One-click product ordering via WebSocket
- Live event log showing connection status, sent orders, and robot acknowledgments
- Auto-reconnecting WebSocket client
- Product images displayed prominently with consistent styling
- Mobile-friendly layout

## Screenshots

![OrderDesk Interface](src/assets/orderdesk-screenshot.png)


The product images shown in the app are creative 3D renders of QR codes built from toy building blocks (yellow, lime, white, and multicolored bases) – a playful nod to automation and scanning!

## Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Bootstrap 5 + custom dark theme CSS
- **UI Components**: React Bootstrap
- **Communication**: Native WebSocket (reconnecting)
- **Build Tool**: Vite

## Project Structure
src/
├── assets/             # Product images (p001.png – p004.png)
├── App.jsx             # Main application logic and UI
├── App.css             # Custom styling and dark theme
├── main.jsx            # React entry point
├── index.html          # HTML template


## Setup & Running Locally

### Prerequisites

- Node.js (v18 or higher recommended)
- A running robot WebSocket server at `ws://192.168.1.47:8765` (or update the address)

### Installation

```bash
git clone <your-repo-url>
cd robot-test
npm install

Development
npm run dev

Open http://localhost:5173 (or the URL shown in terminal) to view the app.

Preview Production Build
npm run preview

Configuration
Key configuration values are in src/App.jsx:
const SERVER = "ws://192.168.1.47:8765";        // ← Change to your robot server
const TOKEN = "my_secret_robot_password_123";  // ← Authentication token

WebSocket Message Format
The app sends and receives JSON messages like:

Sent (New Order):
{
  "sender_id": "ORDER_UI",
  "event": "NEW_ORDER",
  "payload": { "product": "P001" }
}

Received Examples:
{ "event": "ORDER_RECEIVED", "payload": { "product": "P001" } }
{ "event": "WORKFLOW_COMPLETE", "payload": { "product": "P001" } }