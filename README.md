# Safco website template

The frontend is the themed website. Start it from PowerShell:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

The optional admin/API app is in `backend` and runs on port 4000. It needs a
MongoDB connection and its own environment values; copy `backend/.env.example`
to `backend/.env.local` and fill in your credentials before starting it.

The public Safco logo and category images used by the template are in
`frontend/public/images/`.
