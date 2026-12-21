# Holding

The Holding is the **biggest box**. Inside it are the brands, the companies and the employees. See [Brand](#brand), [Company](#company) and [Employee](#employee). On this screen you see its details and choose **the strongest punching rules in the system**.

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
- **Time Zone:** the time of the place where the group is.
- **Default responsible CPF:** the CPF of the person responsible for what the system records by itself. Only for Brazil.

> You can't change a **gray** field.

![The screen to change the details, with the Save button](holding-data-wide.png)

## Punching Config: who is the boss?

The Punching Config appears in **three places**. If each one is set in a different way, the setting **higher up** in this list counts:

<ol class="ladder">
<li><span><strong>Holding</strong> (this screen). <strong>It rules everything.</strong> What is set here applies to all the employees.</span></li>
<li><span><strong><a href="#employee">Employee.</a></strong> Applies only to that person, and <strong>beats the group</strong>. It is used for what is not set in the Holding.</span></li>
<li><span><strong><a href="#employees-group">Employees Group.</a></strong> Applies to the people in that group. It is used for what is not set in the two above.</span></li>
</ol>

> This is true for **each option, one by one**. You can set one option here and leave the others to the Employee or to the group.

## How to set it: arrow, check or X

- **Blue arrow (Inherit):** **it is not set here**. What is set in the Employee or in the group counts.
- **Green check (Active):** this setting is **on**.
- **Red X (Inactive):** this setting is **off**.

Some options have a **pencil** instead of the check and the X. The pencil (Override) means: set it here. Click it and choose the option right below.

![The blue arrow selected](holding-inherit.png "Blue arrow: not set here")

![The green check selected](holding-on.png "Green check: the setting is on")

![The red X selected](holding-off.png "Red X: the setting is off")

## Example: can John clock in on the web?

| Holding | Employee (John) | Employees Group | Can John do it? |
| --- | --- | --- | --- |
| **✕ Inactive** | ✓ Active | ✓ Active | **No.** The Holding rules everything. |
| ↓ Inherit | **✓ Active** | ✕ Inactive | **Yes.** John beats the group. |
| ↓ Inherit | ↓ Inherit | **✓ Active** | **Yes.** John's group was used. |
| ↓ Inherit | ↓ Inherit | ↓ Inherit | **No.** It is not set anywhere. |

> **Be careful!** A check or an X here goes over what is in each person's record. Use it only when the rule is **the same for everyone**. Not sure? **Don't change anything.** Changing a green check to the blue arrow can turn off clocking in for **everyone**, if it is not set in the Employee or in the group.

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
3. Clicked the pencil? Choose the option below it.
4. Click **Save**.

> Don't understand an option? Move the mouse over the **?** next to its name: an explanation appears.

## Location mode

It says if the app looks at **where the person is** when they clock in. The geofence is the circle on the map that shows the area for clocking in and out. You draw it in [Virtual Fence](#geofence).

- **Off:** the person clocks in anywhere. The system **does not know** where they were.
- **Record the location:** the person clocks in anywhere. The system **keeps** where they were, and does not check the geofence.
- **Warn outside the geofence:** inside the geofence, it works as usual. Outside it, the warning **Outside the allowed area** appears, and the person **chooses**: **Record anyway** or **Cancel**.
- **Block outside the geofence:** inside the geofence, it works as usual. Outside it, the punch **is not made**. The person needs to go to the area for clocking in and out.

In **Warn** and **Block**, the system also keeps where the person was when the punch was made.

> **Warn** and **Block** need a geofence that is set, in **Geofences**. If everything there is on **Inherit**, there is no geofence to check, and the person clocks in anywhere.

> On the Kiosk this option is called **Geolocation** and is only yes or no: keep the place or not.

![The Location mode options](holding-location.png)

## Geofences

A geofence is a **circle on the map**: inside it, people can clock in. You draw it in [Virtual Fence](#geofence). It only works when the Location mode is **Warn** or **Block outside the geofence**.

- **Inherit:** it is not set here. The geofences of the Employee or of the group count.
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

On the Kiosk, after the Holding, what is set in the **device itself** counts (on the [Kiosk](#kiosk) screen), and not what is set in the Employee.

> To see these reports, open [Punching Fraud](#punching-fraud) in the menu on the left.

![The Fraud report options](holding-fraud.png)
