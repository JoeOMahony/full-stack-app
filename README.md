# Full-Stack App
**Module:** Web App Development 2   
**Weight:** 60%       
**Due:** Sunday 3rd January 23:59
## Submitter Details
**Name:** Joe O'Mahony    
**Student Number:** 21788075    
**Course:** B.Sc. in Software Systems Development    
**Term:** Year 4 Semester 1    
## Details
### About 
AeroView is a full-stack MERN app for logging spotted aircraft. Users sign up or log in with JWT authentication to view, add, edit, and delete their own aircraft records (such as registration number, airline, model, operator category, date spotted, and notes). It uses a MUI frontend, React Query for API requests, and a per-user favourites list stored in MongoDB.
### YouTube Video Demonstration
**Link:** [YouTube](https://www.youtube.com/watch?v=BvRSBSBRHAI)
### Requirements
- Node.js: 20.19 or later in version 20, or 22.12 and above.
- Docker with Compose v2 or later ([Docker Desktop](https://www.docker.com/products/docker-desktop/) includes both).
- Free ports: 27017 (MongoDB), 8080 (API) and 5173 (React app).
### Set-Up
1. **Before starting the API**, run `docker compose up -d` from the root directory to bring MongoDB up (`-d` is an optional *detached* flag which prevents capturing your terminal).
2. Change directory to `aeroview-api/` and run `npm install`.
3. Add a `.env` file to `aeroview-api/` as:
```
PORT=8080
MONGO_DB=mongodb://127.0.0.1:27017/aeroview
SECRET='mysecret'
NODE_ENV=development
```
4. Run `npm run dev` and ensure port 8080.
5. Change directory to `aeroview/` and run `npm install`, then `npm run dev`.
6. Sign-up for an account or log-in with the seeded sample below.
#### Sample Account
The API creates a sample user, Joe, with ten aircraft the first time it starts with the following log-in details:
- **Username:** `Joe`
- **Password:** `Password123!`
### Tear Down
1. Press `Ctrl + C` in both terminals to stop the React app and the API.
2. From the root directory, run `docker compose down` to stop and remove the MongoDB container. Your data is kept for next time.
3. To delete the aircraft data as well, run `docker compose down -v` instead. This removes every account and aircraft. The seeder data will still be added again the next time the API starts.
### API Endpoints
Everything under `/api/aircraft` needs a token (`Authorization: BEARER <token>`) and only works with the logged-in user's own aircraft.
 
| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| `POST` | `/api/users?action=register` | Sign-up and get a one hour token | `201` |
| `POST` | `/api/users` | Log-in and get a one hour token | `200` |
| `GET` | `/api/aircraft` | Get all of the user's aircraft | `200` |
| `GET` | `/api/aircraft/:id` | Get one aircraft | `200` |
| `POST` | `/api/aircraft` | Add an aircraft | `201` |
| `PUT` | `/api/aircraft/:id` | Update an aircraft | `200` |
| `DELETE` | `/api/aircraft/:id` | Delete an aircraft and remove it from favourites | `204` |
| `GET` | `/api/aircraft/list` | Get the user's favourites | `200` |
| `POST` | `/api/aircraft/list` | Add a favourite (`{ aircraftId }`) | `201` |
| `PUT` | `/api/aircraft/list` | Replace the favourites list (`{ aircraftIds }`) , or clear it with an empty array | `200` |
| `DELETE` | `/api/aircraft/list/:aircraftId` | Remove a favourite | `200` |
