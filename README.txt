USER FRONTEND (separate project)
1. Zip extract pannu -> Demo_fullStack_user folder. Idha un Full_Stack_Application folder-kulla (frontend, backend pakkathula) vai.
2. PowerShell: cd Demo_fullStack_user ; npm install ; npm run dev
3. Open: http://localhost:5174  (seller app 5173-la run aagum, rendum onnaa run pannalam)

Pages: /login (Sign In + Sign Up) , /home (sample products, search, category filter, logout)
Backend illa - demo mattum. Backend connect pannum bodhu: src/pages/Login.jsx (submit function) and src/pages/Home.jsx (SAMPLE_PRODUCTS).
vite.config.js-la /api proxy already localhost:5000-ku set.
