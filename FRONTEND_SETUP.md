\# RentPro Frontend Setup and Run Guide



\## Frontend Root

C:\\Users\\Staphoni\\RentPro\\backend\\rentpro-frontend



\## Backend Root

C:\\Users\\Staphoni\\RentPro\\backend



\## Stack

\- Next.js

\- React

\- TypeScript

\- Tailwind CSS

\- App Router



\## Required Environment File



Create or confirm this file exists:



.env.local



With this value:



NEXT\_PUBLIC\_API\_URL=http://localhost:3000



\## Install Dependencies



\### Frontend

cd /d C:\\Users\\Staphoni\\RentPro\\backend\\rentpro-frontend

npm install



\### Backend

cd /d C:\\Users\\Staphoni\\RentPro\\backend

npm install



\## Run the Project



\### Start backend

cd /d C:\\Users\\Staphoni\\RentPro\\backend

npm run start:dev



Backend URL:

http://localhost:3000



\### Start frontend

cd /d C:\\Users\\Staphoni\\RentPro\\backend\\rentpro-frontend

npm run dev



Frontend URL:

http://localhost:3001



\## Important Rule

Always confirm working directory:

cd



\## Protected Routes

src/components/shared/ProtectedRoute.tsx



Roles:

\- tenant

\- admin

\- landlord



\## Auth Storage

src/lib/auth.ts



Keys:

\- rentpro\_access\_token

\- rentpro\_refresh\_token

\- rentpro\_user\_role



\## API Helper

src/lib/api.ts



Handles:

\- token injection

\- refresh on 401

\- upload handling



\## Upload Flow



POST /documents/upload  

GET /documents/file/:filename  



Storage:

C:\\Users\\Staphoni\\RentPro\\backend\\uploads



\## Known Routes



Tenant:

\- /tenant

\- /tenant/profile

\- /tenant/progress

\- /tenant/rental-history

\- /tenant/documents

\- /tenant/verifications

\- /tenant/insurance

\- /tenant/score



Admin:

\- /admin

\- /admin/audit-log

\- /admin/fraud-review

\- /admin/users

\- /admin/queue

\- /admin/fraud-case



Landlord:

\- /landlord



Upload test:

\- /upload-test



\## Phase S Completed



\- Loading states added

\- Empty states added

\- Error states added

\- Success messages added

\- Upload validation added

\- Route guards implemented

\- Role-based protection added

\- Refresh-token handling added

\- Upload component cleaned



\## Recovery Commands



Restart backend:

cd /d C:\\Users\\Staphoni\\RentPro\\backend

npm run start:dev



Restart frontend:

cd /d C:\\Users\\Staphoni\\RentPro\\backend\\rentpro-frontend

npm run dev

