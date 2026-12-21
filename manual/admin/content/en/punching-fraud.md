# Punching Fraud

Fraud is **trying to trick the system** when clocking in. The app and the Kiosk notice it and report it. This screen shows these reports, for you to look and say what happened.

> An **HR Admin** or someone in **HR** can see and answer. Nobody deletes a report. Can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

## The two kinds of fraud

- **Fraud Face:** someone showed a **photo** or a **screen** instead of a real face. The punch was **not** made.
- **Fraud GPS:** the phone said it was in a **fake place**. See in [Time punches](#punching) if the person punched.

> The report is **not a sure thing**. The system can also be wrong. Look at the photo and talk to the person before you decide.

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Punching Fraud**.
3. Done! The list of reports is open.

![The Punching Fraud button, in the menu on the left](punching-fraud-open.png)

## The list of reports

Each row is one report.

1. **Status:** shows only one kind of report, like the ones nobody looked at yet.
2. **Add filter:** also looks by the date.
3. **Columns:** chooses which columns appear.
4. **Export:** downloads the list, to open in a spreadsheet.
5. **Pencil:** answers the report. Outside Brazil it does not appear: use the eye.
6. **Eye:** shows everything about the report.

**Fraud At** is the time it happened. Is the name empty? The Kiosk **did not recognize** who it was.

![The list of reports, with the numbers 1 to 6](punching-fraud-list-wide.png)

## Status: what does it mean?

- **Not Checked:** nobody looked at it yet.
- **False:** you looked, and it was **not** fraud.
- **Suspect:** you are still in doubt.
- **Fraud:** you are sure it was fraud.

## The screen of the report

Click the **eye** to see:

1. **Edit:** answers the report.
2. **Employee:** who the report is about.
3. **Occurrence:** the type, the status and your observation. **Collector** says if it was on the person's phone (**App**) or on the **Kiosk**.
4. **Location and time zone:** the country and the time of the place.
5. **Metadata:** the day and the time it happened.

![The screen of the report, with the numbers 1 to 5](punching-fraud-view-wide.png)

## The evidence

Scroll down the screen to see:

1. **Face:** a low **Liveness** means it looks like a photo, and not a person. **Face score** says how much it looks like the employee.
2. **Photo:** what the camera saw. In the picture, someone showed a phone.
3. **Location:** the **red** dot is where the device was. The **white** circle is the person's [Virtual Fence](#geofence).

In **Fraud GPS**, there is no Face or Photo: only the map.

![The evidence, with the numbers 1 to 3](punching-fraud-proof-wide.png)

## How to answer a report

Open the report with the **eye** and click **Edit**. Follow the numbers in the picture:

1. **Status:** choose what happened.
2. **Observation:** write what you found out. It is required.
3. **Save:** click here at the end.

The answer is only a **note**. It does not make the punch and does not block the person. Made a mistake? Do it again.

![The screen to answer, with the numbers 1 to 3](punching-fraud-edit-wide.png)

## Is the list empty?

Maybe nobody tried to trick the system. But check the **Fraud report** option: if it is **Off**, the device does not tell.

- On the phone, see [Holding](#holding), [Employee](#employee) and [Employees Group](#employees-group).
- On the Kiosk, see [Kiosk](#kiosk).
- To see the **place** too, choose **On, with the position**.

## Do you want it by email?

The system can send one email a day to the **HR Admins**, with the number of reports of the day before. **clockin.it support** turns this on: talk to them.
