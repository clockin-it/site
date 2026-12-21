# Time punches

Each time people start or stop working, they clock in or out. Each one of these is called a **punch**. This screen shows **all the punches**: who punched, at what time and where.

> Here you only look: **nobody changes or deletes** a punch. An **HR Admin** or someone in **HR** sees the punches of everyone. A **Manager** sees the ones of their team and their own. See [Signing in](#sign-in).

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Time punches**.
3. Done! The list of punches is open.

![The Time punches button, in the menu on the left](punching-open.png)

## The list of punches

Each row is one punch. The newest one is at the top.

1. **Show Map:** shows on the map where each person punched.
2. **Filters:** shows only what you want to see.
3. **Export:** downloads the punches, to open in a spreadsheet.
4. **Column title:** click it to change the order of the list.
5. **Row:** click it to see everything about the punch.

![The list of punches, with the numbers 1 to 5](punching-list-wide.png)

## What does each column mean?

Don't understand a picture? Put the mouse over it and read its name.

- **Photo** and **Face AId:** the **green check** says the photo or the face was recorded. The **red X** says it was not.
- **Event:** **In** (green arrow), **Out** (red arrow) or **Automatic** (blue robot). Automatic is when there is only one button to clock in.
- **Status:** today it is always **Punched**.
- **Sync:** **Online** means there was internet. **Offline** means there was not: the punch stayed on the device and was sent later.
- **Collector:** what the person used to punch. **App** is their own phone. [Kiosk](#kiosk) is the device that everyone uses. **WEB** is the internet browser.
- **Geofence:** if the person was in the right place. See the colors just below.
- **Registered at:** the time the person punched.
- **Synced at:** the time the punch arrived in the system.

## The colors of the fence

The fence is a circle on the map that shows the area for clocking in and out. See more in [Virtual Fence](#geofence).

- **Green (Inside):** punched inside the fence.
- **Red (Outside):** punched outside the fence. The punch **counts**, but check the place.
- **Blue (Not required):** the system did not ask for the place. This is normal on the Kiosk.
- **Yellow (No location):** the device did not say where it was.
- **Orange (No geofences):** the person has no fence selected.

## How to see it on the map

1. **Show Map:** opens the map. **Hide Map** closes it.
2. **The map:** each pin is a punch, with the color of the fence. The green circle with a number joins punches that are close together: click it to separate them.
3. **Idx:** the number of the pin on the map.

> A punch **without a place** is not on the map. It is still in the list.

![The map next to the list, with the numbers 1 to 3](punching-map-wide.png)

## The short words

With the map open, the list has less room. Some titles get shorter:

| You see | It means |
| --- | --- |
| **Idx** | The number of the punch, in the list and on the map |
| **Evt.** | Event: in, out or automatic |
| **Sts.** | Status |
| **Col.** | Collector: what the person used to punch |
| **Geof.** | Geofence: inside or outside the place |

Some columns go away, like the Photo. Close the map and they come back.

## How to filter

Click **Filters** and choose. The list changes **right away**.

1. **Where the person works:** the brand, the company, the unit or the department.
2. **Manager** and **Employee:** type the name or the personal id. The manager shows their team.
3. **How the punch was made:** the event, the fence, the collector and others. You can choose more than one.
4. **Start Date** and **End Date:** the first and the last day.
5. **Start Hour** and **End Hour:** they only work after you choose the date.
6. **Remove all filters:** shows everything again.
7. **Close:** closes the filters. Your choice still counts.

Each filter you choose appears above the list. To take one off, click its **X**.

![The filters, with the numbers 1 to 7](punching-filters-wide.png)

## The screen of the punch

Click a row in the list, or a pin on the map, to see:

1. **X:** closes it and goes back to the list.
2. **Arrows:** show the previous punch and the next one.
3. **Generation of Proof:** downloads the proof of this punch.
4. **Record:** how the punch was made.
5. **Verification:** the fence, the photo and the face. The **Face AId** score says how much the face looks like the person.
6. **Photo:** click it to see it bigger.
7. **Times:** the time of the punch and the time it arrived in the system.
8. **Map:** the pin is the person. The big circle is the fence.

![The screen of the punch, with the numbers 1 to 8](punching-view-wide.png)

## The photo is not there?

Read what is written in its place:

- **Not recorded:** the punch came without a photo.
- **Awaiting:** the photo has not arrived in the system yet.
- **Not requested by the config:** the punching rule says not to keep photos.
- **Deleted:** the time to keep the photo is over.

> The option **Storage Photo Days** says for how many days the photo is kept. See [Holding](#holding).

## How to download the proof

The proof is a **PDF paper** that shows the person really punched.

1. Open the punch.
2. Click **Generation of Proof**.
3. Wait. The file appears in the downloads of the browser.

> Is the button **gray**? Put the mouse over it to read why. The proof only exists for people who work in **Brazil**.

## How to export

First, filter the list: the file takes **only what is in the filter**. Then click **Export**.

1. **All** or **Choose:** takes all the fields, or only the ones you select.
2. **Fields:** click each one you want. The green ones go to the file.
3. **Export CSV:** downloads the file.

Are there more than 1,000 punches? The system asks first if you want to filter or export them anyway.

![The export window, with the numbers 1 to 3](punching-export-wide.png)

## What does the Manager see?

- The punches **of their team** and **their own**. The others do not appear.
- If a person changed managers, the old punches stay with the **old manager**.
- The proof, only for **their own** punches, and for **3 days**. After that, or for the team, ask **HR**.

## Can't find a punch? Check

1. Is there a **filter** on? The screen remembers the last one you used.
2. Was the device **without internet**? The punch only appears when it connects.
3. **Can** the person clock in? See **Punching** in [Employee](#employee).

> Do you want to know the time the person **should** start? That is in the [Schedule](#schedule). Do you want to **count** the punches of each person? See the [Punching Report](#punching-report).
