# Affinix Lead Intelligence

A polished, clickable desktop-first SaaS prototype for a UK motor-dealership AI intelligence and communication layer.

This is a local visual prototype only. It uses mock data, simulated AI recommendations, simulated compliance routing and placeholder integrations. It does not connect to a CRM/DMS, email provider, finance system, telephone system, database or real AI API.

## Requirements on Mac

1. Install Node.js 20 LTS or newer:

   ```bash
   brew install node
   ```

   If you do not have Homebrew, install it from https://brew.sh first.

2. Open Terminal and move into this project:

   ```bash
   cd /Users/danambro/Documents/Codex/2026-06-13/create-this-as-a-local-runnable
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the app:

   ```bash
   open http://localhost:3000
   ```

## Build Check

Run a production build:

```bash
npm run build
```

## Prototype Workflow

- Open **Today** and select a customer from **Requires Attention Now**.
- In **Enquiries**, switch filters and open any enquiry card.
- Select one of the three communication strategies.
- Edit a suggested message, copy it, or simulate sending it.
- For Sarah Jones, open **Compliance Review** and approve or reject the Business Manager review item.
- In **Follow-ups**, complete or snooze activities.
- In **Manager View**, open action items for finance review or re-engaged customers.
- In **Dealership DNA**, change communication and sales settings, then return to an enquiry to see recommendations adapt.
- In **Integrations**, view future integration placeholders marked as prototype only.
