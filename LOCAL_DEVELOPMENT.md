# 🖥️ Running Valentine Website Locally

## Quick Start (5 minutes):

### Step 1: Open Terminal/Command Prompt

**Windows:**
- Press `Win + R`
- Type `cmd` and press Enter

**Mac:**
- Press `Cmd + Space`
- Type `Terminal` and press Enter

**Linux:**
- Press `Ctrl + Alt + T`

### Step 2: Navigate to Your Project

```bash
# Replace this path with where you extracted the valentine-app folder
cd path/to/valentine-app

# Example on Windows:
cd C:\Users\YourName\Downloads\valentine-app

# Example on Mac:
cd ~/Downloads/valentine-app
```

### Step 3: Install Dependencies

```bash
npm install
```

**Wait 1-2 minutes** - this downloads all required packages.

### Step 4: Start the Development Server

```bash
npm run dev
```

You should see:
```
- Local:        http://localhost:3000
- ready started server on 0.0.0.0:3000
```

### Step 5: Open in Browser

1. Open your browser (Chrome, Firefox, Safari)
2. Go to: **http://localhost:3000**
3. You should see your Valentine website! 💕

### Step 6: Test on Your Phone (Same WiFi)

1. Find your computer's local IP address:

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.5)

**Mac/Linux:**
```bash
ifconfig | grep inet
```
Look for something like 192.168.1.5

2. On your phone's browser, go to:
```
http://YOUR-IP-ADDRESS:3000
```
Example: `http://192.168.1.5:3000`

**Important:** Your phone must be on the same WiFi network!

---

## 🛠️ Troubleshooting:

**Error: "npm not found"**
- You need to install Node.js first
- Download from: https://nodejs.org
- Install the LTS version (recommended)
- Restart terminal and try again

**Error: "Cannot find module"**
- Delete `node_modules` folder
- Run `npm install` again

**Port 3000 already in use:**
```bash
npm run dev -- -p 3001
```
Then use: http://localhost:3001

**Can't access from phone:**
- Make sure both devices on same WiFi
- Check firewall settings
- Try `npm run dev -- -H 0.0.0.0`

---

## ⏹️ Stop the Server:

Press `Ctrl + C` in the terminal

---

## 🔄 Making Changes:

1. Edit files in `valentine-app/app/page.js`
2. Save the file
3. Browser automatically refreshes!
4. No need to restart server

---

## 📱 Testing Mobile Issues:

Once running locally, you can:
1. Test on your phone using the IP address method
2. Use Chrome DevTools (F12 → Mobile icon)
3. Make changes and see them instantly!

This is perfect for fixing the Yes button visibility issue!
