# Schedule

The Schedule shows **the days and the hours each person works**. The person sees it in the app and can get reminders of the hours.

Each block of hours is also called a **schedule**. Example: from 08:00 to 12:00 is one schedule. From 13:00 to 17:00 is another.

> An **HR Admin** or someone in **HR** can do everything on this screen. The Schedule **does not stop** anyone from clocking in: it only shows the hours. The time the person really clocked in is in [Time punches](#punching).

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Schedule**.
3. Done! The screen is open.

![The Schedule button, in the menu on the left](schedule-open.png)

<!-- only: wfs -->

## Does the schedule come from {provider}?

Open the schedule of a person. Do you see the message in the picture? Then their schedule comes from **{provider}**, another system of your company.

1. **Blue message:** says that here you **only look**. To change it, change it in **{provider}**.

With the message, the buttons **New schedule**, **Generate schedule** and **Clear the schedule** don't appear.

Don't you see the message? That person's schedule is made here. Follow the rest of this page.

![The schedule of a person with the blue message, at number 1](schedule-wfs-month-wide.png)

<!-- end -->

## Where to start

1. **Employee:** type the name or the personal id to see the schedule of **one person**.
2. **Generate schedule:** makes many days at once, for one or **many people**.
3. **Import from the source system:** brings the schedule from a file.

![The Schedule screen, with the numbers 1 to 3](schedule-start-wide.png)

## One person's schedule

Each square is a day. Each strip is a schedule.

1. **Employee:** whose schedule it is.
2. **Arrows:** change the month. **Today** goes back to the current month.
3. **Select schedules:** picks several, to change or delete together.
4. **Calendar** or **List:** changes the way you see it.
5. **New schedule:** makes one schedule.
6. **Generate schedule:** makes many schedules at once.
7. **Export CSV:** downloads the schedule of the month, to open in a spreadsheet.
8. **Clear the schedule:** deletes many schedules at once.
9. **Filter by status:** shows only what you want to see.

Do you see a **+1** on the strip? The person leaves on the **next day**.

![One person's schedule, with the numbers 1 to 9](schedule-month-wide.png)

## How to make one schedule

Click the **+** of the day, or **New schedule**. Follow the numbers in the picture:

1. **Start day:** the day the person arrives.
2. **Start time:** the time they arrive.
3. **End day:** the day they leave. Do they work at night? Choose the next day.
4. **End time:** the time they leave.
5. **External id:** it is a code for the system. Leave it as it is.
6. **Status:** it is explained below. It can stay as **No status**.
7. **Save:** click here at the end.

Does the person have a lunch break? Make **two schedules**: one before and one after lunch.

> Two schedules of the same person **can't be at the same time**. The system tells you and does not save.

![The window to make one schedule, with the numbers 1 to 7](schedule-form-wide.png)

## Status: what does it mean?

- **No status:** the schedule is valid as usual.
- **Published:** the hours were already announced.
- **Confirmed:** the person said they will come.
- **Cancelled:** the hours are **no longer valid**. They are crossed out, and the person gets no reminder.

## How to change or delete one schedule

1. Click the strip of the schedule.
2. To change it, edit what you want and click **Save**.
3. To delete it, click **Delete** and then **Confirm**.

## How to generate many days

Click **Generate schedule** and follow the numbers in the picture:

1. **Employees:** choose one or more people.
2. **From** and **To:** the first and the last day.
3. **Template:** **Day with a break** has a pause. **Continuous shift** has none. **Night shift** ends on the next day.
4. **Start** and **End:** the times to arrive and to leave.
5. **Work days:** the green ones are for work. The others are days off. Click to change.
6. **Schedule status:** it can stay as **No status**.

![The screen to generate the schedule, with the numbers 1 to 6](schedule-generate-wide.png)

## Check and send

1. **Preview:** see how the schedule will look.
2. **Send:** click here at the end. If you don't send, nothing is saved.

Is there already a schedule at the same time? The new one appears in **orange**. The system **does not send** it and leaves the old one as it is.

> The system **does not know the holidays**. If it is a day off, delete the schedule of that day later.

![The preview of the schedule, with the numbers 1 and 2](schedule-preview-wide.png)

## How to change or delete many together

1. Click the **Select schedules** button.
2. Click each schedule you want.
3. **Edit selection:** changes the time or the status of all of them. Save at the end.
4. **Delete selection:** removes all the chosen ones.

![Three schedules selected, with the numbers 1 to 4](schedule-select-wide.png)

## How to clear the schedule

Click **Clear the schedule** and choose:

1. **The schedules that start in a period:** removes only the days you choose.
2. **The whole schedule:** removes **everything**, even the past months.
3. **Clear:** click here to delete.

> **Be careful!** You can't undo it. If in doubt, click **Export CSV** first to keep a copy of the month.

![The window to clear the schedule, with the numbers 1 to 3](schedule-clear-wide.png)

## How to import from a file

Only use this if your company makes the schedule in **another system**. Ask the person who takes care of it for the file: the screen shows how it must be.

1. **Choose the file:** pick the file on your computer. Nothing changes yet.
2. **Delete the schedules:** leave it as **Only of the employees of the file**.
3. **Check:** the system counts what will be changed, created and deleted.
4. **Apply:** click here to save.

> **Be careful!** In the days of the file, the system **deletes** the schedules that are not in it. With **Of every employee**, even the ones of people who are not in the file are deleted.

![The import screen, with the numbers 1 to 4](schedule-import-wide.png)

<!-- only: system successfactors -->

## Can't change it?

Do you see the message **Schedule synced with WFS**? That person's schedule comes from **WFS**, another system of your company. Change it there.

<!-- end -->

## Where else it appears

The schedule is also on each person's screen. Open it in [Employee](#employee) and click **Schedule**.

Do you want to tell people that the schedule changed? Send a message in [Notifications](#notifications).
