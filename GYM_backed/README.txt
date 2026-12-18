GYM MANAGEMENT SYSTEM - BACKEND

Requirements:
- Java 17
- MySQL
- Maven (or open pom.xml in IntelliJ)

Before running:
1. Create/select database gym_management in MySQL.
2. Open src/main/resources/application.properties.
3. Set spring.datasource.password to your MySQL password, or set DB_PASSWORD environment variable.
4. Open the project in IntelliJ and allow Maven to load dependencies.
5. Run GymManagementSystemApplication.

The project uses 4 entities/tables only:
users, trainers, members, memberships.
Hibernate ddl-auto=update creates/updates the tables; it does not intentionally drop existing data.

Endpoints:
Users:      /users
Trainers:   /trainers
Members:    /members?pageNumber=0&pageSize=5
Memberships:/memberships
Each resource supports POST, GET all, GET by id, PUT by id, DELETE by id.

Relations are plain ids (same style as Task.userId in the lecture project):
- Trainer: {"specialization":"Strength","phone":"010...","userId":1}
- Member:  {"phone":"010...","address":"...","dateOfBirth":"2002-05-10","userId":2,"trainerId":1}   (trainerId is optional)
- Membership: {"membershipType":"Monthly","price":500,"startDate":"2026-12-13","endDate":"2027-01-13","status":"ACTIVE","memberId":1}

Delete rules (DELETE returns 204 No Content):
- Delete membership: just that membership.
- Delete member:     his memberships are deleted first, then the member.
- Delete trainer:    his members stay but lose their trainer, then the trainer is deleted.
- Delete user:       his member/trainer row (and the memberships) are deleted first, then the user.

No Security, DTO, custom Exception package, or Payments table is included.


SECURITY (Spring Security, HTTP Basic, stateless, in-memory users):
Login accounts (password for all: 123456789):
- admin   (ROLE_ADMIN)
- trainer (ROLE_TRAINER)
- member  (ROLE_MEMBER)

Access rules:
- /users/**                -> ADMIN only
- GET /trainers/**         -> ADMIN, TRAINER, MEMBER
- other /trainers/**       -> ADMIN only
- /members/**              -> ADMIN, TRAINER
- /memberships/**          -> ADMIN, TRAINER
- anything else            -> any authenticated user
Send the header Authorization: Basic base64(username:password) with every request.
Note: these login accounts are in memory; the "users" table is not used for login yet.

LOGIN CHECK (used by the Angular frontend):
GET /auth/me -> 200 {"username":"admin","role":"ADMIN"} for valid credentials, 401 otherwise.
Any authenticated user can call it.
