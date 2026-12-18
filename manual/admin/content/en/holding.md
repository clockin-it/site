# Holding

The Holding is the **biggest box**. Inside it are the [brands](#brand), the [companies](#company) and the people. On this screen you see its details and choose **the strongest punching rules in the system**.

> Only an **HR Admin** uses this screen. You are one and can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Holding**.
3. Done! The screen is open.

![The Holding button, in the menu on the left](holding-open.png)

## What is on the screen

1. **Data:** the name, the contact and the time zone.
2. **Punching:** the rules for how people clock in and out.
3. **Edit:** the button to change something.

![The Holding screen, with the numbers 1, 2 and 3](holding-view-wide.png)

## How to change the details

1. Click **Edit**.
2. Click the field you want to change and type.
3. Click **Save**. If you don't save, nothing changes.

What each field is:

- **Name:** the name of the group.
- **Contact Name, Email and Phone:** the person to talk to.
- **Default language:** the language of the emails the system sends. Used when the company and the brand did not choose another.
- **Time Zone:** the time of the place where the group is. Changing it here **does not change** the companies that already exist.
- **Default responsible CPF:** the CPF of the person responsible for what the system records by itself. Only for Brazil.

> You can't change a **gray** field.

![The screen to change the details, with the Save button](holding-data-wide.png)

## Punching Config: who is the boss?

The Punching Config appears in **three places**. If each one says something different, who is the boss? The system asks **from top to bottom** and obeys **the first one that answers**.

<ol class="ladder">
<li><span><strong>Holding</strong> (this screen). Beats all the others. What you choose here applies to <strong>everyone</strong>.</span></li>
<li><span><strong><a href="#employee">Employee.</a></strong> Applies only to that person. It is asked if the Holding did not answer.</span></li>
<li><span><strong><a href="#employees-group">Employees Group.</a></strong> Applies to the people in that group. It is asked if the two above did not answer.</span></li>
</ol>

Nobody answered? Then it is **off**.

> The system asks this question for **each option, one by one**. You can be the boss of one option here and leave the others to the ones below.

## How to answer: arrow, check or X

- **Blue arrow (Inherit):** "I don't answer". The system asks the next one, below.
- **Green check (Active):** "yes, for everyone".
- **Red X (Inactive):** "no, for nobody".

Some options have a **pencil** instead of the check and the X. The pencil (Override) means: "I answer". Click it and choose the answer right below.

![The blue arrow selected](holding-inherit.png "Blue arrow: ask the next one")

![The green check selected](holding-on.png "Green check: yes, for everyone")

![The red X selected](holding-off.png "Red X: no, for nobody")

## Example: can John clock in on the web?

| Holding | Employee (John) | Employees Group | Can John do it? |
| --- | --- | --- | --- |
| **✕ Inactive** | ✓ Active | ✓ Active | **No.** The Holding answered first. |
| ↓ Inherit | **✓ Active** | ✕ Inactive | **Yes.** John's own record was used. |
| ↓ Inherit | ↓ Inherit | **✓ Active** | **Yes.** John's group was used. |
| ↓ Inherit | ↓ Inherit | ↓ Inherit | **No.** Nobody answered: it is off. |

> **Be careful!** A check or an X here goes over what is in each person's record. Use it only when the rule is **the same for everyone**. Not sure? **Don't change anything.** Changing a green check to the blue arrow can turn off clocking in for **everyone**, if nobody below answers.

## The parts of the Punching Config

1. **Geofences:** the places where people can clock in.
2. **Punch Web:** clock in with the internet browser.
3. **Punch Single Collector:** clock in with the app, on the person's own phone.
4. **Kiosk Punch:** clock in on one device that everyone uses.
5. **Save:** keeps everything you changed.

![The Punching Config, with the numbers 1 to 5](holding-punch-wide.png)

## How to change a rule

1. Click **Punching** and then **Edit**.
2. Find the option and click the **arrow**, the **check**, the **X** or the **pencil**.
3. Clicked the pencil? Choose the answer below it.
4. Click **Save**.

> Don't understand an option? Move the mouse over the **?** next to its name: an explanation appears.

## Location mode

It says what the app does with the **place** where the person is.

- **Off:** does not look at the place.
- **Record the location:** keeps the place and lets the person clock in anywhere.
- **Warn outside the geofence:** if the person is far away, it warns and asks if they want to clock in anyway.
- **Block outside the geofence:** if the person is far away, it **does not let them** clock in.

> On the Kiosk this option is called **Geolocation** and is only yes or no: keep the place or not.

![The Location mode options](holding-location.png)

## Geofences

A [geofence](#geofence) is a **circle on the map**: inside it, people can clock in. It only works when the Location mode is **Warn** or **Block outside the geofence**.

- **Inherit:** the next one answers.
- **No geofence:** no place is allowed.
- **Selected geofences:** only the places you select count.

> **Be careful!** "No geofence" does **not** mean "anywhere is fine". With **Block outside the geofence**, nobody can clock in! To let people clock in anywhere, change the Location mode to **Record the location** or **Off**.

![The Geofences options](holding-fences-wide.png)

## FaceAId: recognizing the face

- **No recognition:** does not check the face.
- **Score:** checks the face and keeps only a score, which says how much it looks like the person.
- **Score + biometrics:** checks the face and keeps the score and the face data.

![The FaceAId options](holding-face.png)

## Event Types

- **Automatic:** there is only **one button**, to clock in or out.
- **In Out:** there are **two buttons**, one to go in and one to go out.

> If you choose both types, the **two buttons** appear.

![The Event Types option](holding-events.png)

## Storage Photo Days

It says for **how many days** the person's photo is kept. Use **+** and **-** to choose.

> With **0**, the photo is not kept.

![The Storage Photo Days option, with 30 days](holding-photos.png)

## Fraud report

Fraud is trying to trick the system, like using another person's photo. The app **always stops** the fraud. This option only says if it **tells** the system.

- **Off:** stops it and does not tell.
- **On:** stops it and tells.
- **On, with the position:** stops it, tells and also says the place.

On the Kiosk, after the Holding the one that answers is the **device itself** (on the [Kiosk](#kiosk) screen), not the Employee.

> To see these reports, open [Punching Fraud](#punching-fraud) in the menu on the left.

![The Fraud report options](holding-fraud.png)
