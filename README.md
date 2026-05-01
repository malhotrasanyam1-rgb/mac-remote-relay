# Mac Remote Relay

A lightweight WebSocket relay server deployed in the cloud that connects your MacBook and iPhone for remote control from anywhere in the world.

## How It Works

1. Mac agent connects to this relay with type=mac
2. iPhone client connects with type=phone
3. Relay forwards screen frames from Mac to iPhone
4. Relay forwards commands from iPhone to Mac

## Live URL

wss://mac-remote-relay-production.up.railway.app

## Tech Stack

- Node.js
- ws WebSocket library
- Hosted on Railway

## Part Of The Mac Remote System

- mac-remote-relay — this repo, cloud relay
- iphone-remote-client — iPhone web app
- iphone-remote — Mac agent on your MacBook
