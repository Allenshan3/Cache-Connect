# Weekly Status Report

**Project Name: Cache and Connect**  
**Group Name: Group 9**  
**Project Manager: Shafat Hasan**  


---

## Group Selfie
Upload image to `/images/` and link it below:

`![Group Photo](../images/group-selfie.jpg)`

---

## Progress Summary - **Week #1:**  Monday, Oct 27 -  Sunday, Nov 2

** What we completed this week:**  
- Set up the project repository on GitHub.
- Created the initial project structure.
- Set up the development environment.
- Vision of what our project should look like
- Sketched User flow
- Defined initial features and functionalities.

** Issues / blockers encountered:**  
- Map API limits/pricing and mobile performance.
- Reliable geocache data sources; may start with user-generated pins.
- Weather and trail conditions data feasibility

** Goals for next week:**  
-  Explore API's
-  Pick map library
-  Map displays
-  Running splash page
-  Implement auth
-  Work on features and functionality

---

## Progress Summary - **Week #2:**  Monday, Nov 3 -  Sunday, Nov 9

** What we completed this week:**  
- Created the splash page
- Got the theme and colors down
- Implemented the authentication page
- Implemented the get started page
- Implemented the sign up page

** Issues / blockers encountered:**  
-  Make sure its in the proper format for submission
-  Keep everything responsive and quick

** Goals for next week:** 
-  Work on the functionaliity of the web pages 
-  Make sure the pages are responsive
-  Testing different cases

---

## Progress Summary - **Week #3:**  Monday, Nov 10 -  Sunday, Nov 16

** What we completed this week:**  
- Finished up main components for the website
- Finished up the front end components
- Added the map to function as intended with event placements

** Issues / blockers encountered:**  
- Had trouble making the pin add the event and locatiion to the map
-  

** Goals for next week:**  
- Fully finish and polish the website 
- Work on the backend
- Improve the user experience

Contributions:
Allen Shan - 
Worked on the Unauthenticated page
Added add/edit components for events


Derek Li - 
Helped finish and polish the unauthenticated page
Helped convert files to react components

Ryan Main - 
Worked on Sign in and Sign up pages\
Created forms
Helped convert files to react components

Shafat Hasan - 
Created the splash page
Worked on making the map update events such as pin placement and deletion

---

## Progress Summary - **Final Week:**  Monday, Nov 17 -  Sunday, Nov 23

** What we completed this week:**  
- Finished the whole website
- Worked on the backend
- Connected database
- Fully Tested

** Issues / blockers encountered:**  
- Issues with delete and insert button not refreshing page
- Issues with the sign out button

** Video preparation plans:**  
- The person whos database is connected to the project will demo it in the video
- Go through all features thoroughly and display the functionality of the web page
- Show all buttons and map features
- Pre-demo checklist: env configured, dev server running, test account created
- Scripted walkthrough:
  1. Brief intro and goals of Cache & Connect
  2. Show unauthenticated homepage listing events (`GET /api/items`)
  3. Attempt `/add-event`
  4. Sign up / sign in, then create a new event via form (map pin)
  5. Edit the created event; then delete it and confirm refresh
  6. Quick API view: demonstrate `POST/PUT/DELETE` requiring auth
  7. Sign out; verify navbar updates and protected route blocks again
  
** Presentation preparation plans:**  
- Create slides for each functional component
- Include an architecture diagram: React client → API routes → MongoDB
- Add screenshots of `Sign In/Up`, Unauthenticated list, Add/Edit/Delete flows
- Timing plan: 8–10 minutes total; each member 1–2 minutes speaking
- Assign speakers: Overview, Tech stack/architecture, Features/demo, Challenges/Future
- Rehearsal schedule: two practice runs; final dry run day before presentation
- Q&A prep: common questions on authentication, middleware, and data model

---

