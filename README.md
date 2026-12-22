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
### Set-Up
1. From root, run `docker compose up -d` to start MongoDB. Do this *before* starting the API.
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
The API creates a sample user, Joe, with ten aircraft on start-up with the following log-in details:
- **Username:** `Joe`
- **Password:** `Password123!`
