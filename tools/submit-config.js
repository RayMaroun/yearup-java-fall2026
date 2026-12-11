/* Workshop submission window. Ray tells Claude the live workshop and its deadline; Claude edits this file and pushes.
 * Times carry an explicit offset: Eastern is -04:00 until Sat Nov 1 2026, -05:00 from Sun Nov 2 2026 on.
 * Only one workshop is live at a time. Also set the form's close date (Published > Set close date) to the same deadline; the form takes Beirut time (GMT+2). After every change here, bump the ?v= tag on the script line in submit.html, or browsers keep the old copy. Capstones are submitted in Brightspace, never here. */
window.SUBMIT = {
  workshop: "SQL Workshop · PageTurner Bookstore",
  repo:     "pageturner-sql-workshop",      /* example shown in the link box */
  opens:    "2026-12-11T08:30:00-05:00",   /* launched Fri Dec 11 in class */
  deadline: "2026-12-17T10:45:00-05:00",   /* Thu Dec 17, before class starts (5:45 pm Beirut) */
  note:     "Your own repository, public, named pageturner-sql-workshop, with your one .sql file of answers in it. No README and no project board for this workshop.",
  lock:     "2026-12-11",                  /* change this tag to release every stored receipt for the live workshop */
  /* Google Form behind the page: "Workshop Submission - YearUp Fall 2026", published 2026-10-27, responses in the Sheet tab "Submissions". */
  form: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLSd7-DuBhPXJg8p_GymnEAawJPZtRxu6J9rAmfGeyRkd5g-mgw/formResponse",
    name:     "entry.1923989402",
    link:     "entry.495839527",
    workshop: "entry.1902226794"     /* the page sends the live workshop name, so every Sheet row says which workshop it is */
  }
};
