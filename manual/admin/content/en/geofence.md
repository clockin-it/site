# Virtual Fence

A fence is a **circle on the map**. Inside it, the person can clock in. On this screen you draw the circles, one for each workplace.

> An **HR Admin** or someone in **HR** can create, change and delete.

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Virtual Fence**.
3. Done! The map and the list of fences are open.

![The Virtual Fence button, in the menu on the left](geofence-open.png)

## The map and the list

1. **Name:** type here to look for a fence.
2. **Create:** makes a new fence.
3. **Pencil:** changes the fence.
4. **Eye:** shows the fence, without changing anything.
5. **Trash can:** deletes the fence.

On the map, a **green** circle is active and a **red** one is inactive. The number on the map is the same as in the list.

![The map with four fences and the list, with the numbers 1 to 5](geofence-list-wide.png)

## How to create a fence

Click **Create** and follow the numbers in the picture:

1. **Name:** give it the name of the place, like "Downtown Store".
2. **Description:** write something that helps you remember. It is not required.
3. **Draw Area:** makes the circle on the map. See how right below.
4. **Save:** click here at the end. If you don't save, the fence does not exist.

> Before you draw, find the place on the map: drag the map with the mouse and use the **+** to get closer.

![The screen to create a fence, with the numbers 1 to 4](geofence-create-wide.png)

## How to draw the circle

1. Click **Draw Area**.
2. Press the mouse button **in the middle of the place** and hold it.
3. Drag to the side. The circle grows.
4. Let go of the button. Done, the circle is ready!

After drawing, you can adjust:

1. **Radius:** the size of the circle, in **meters**, from the middle to the edge.
2. **Insert Coordinates from a URL:** open the place on Google Maps, copy the link **from the bar at the top of the browser** and paste it here. The circle appears in the middle of that map, with 100 meters. The short link, from the Share button, does not work.
3. **Redesign:** changes the circle for another one, which you draw again.

![The fence drawn on the map, with the numbers 1 to 3](geofence-circle-wide.png)

## I created the fence. Is it working now?

**Not yet!** The fence does nothing by itself. Someone needs to use it:

1. Open the **Punching Config** of the [Holding](#holding), of the [Employee](#employee) or of the [Employees Group](#employees-group).
2. In **Geofences**, choose **Selected geofences** and select your fence.
3. In **Location mode**, choose **Warn outside the geofence** or **Block outside the geofence**. It appears twice: in **Punch Web** and in **Punch Single Collector**. Set both.
4. Click **Save**.

> There, the fence is called a **geofence**. It is **the same thing**. And there are **two** settings: **which** place, and **what to do** outside it. If one is missing, the fence does not work.

![The Geofences options, in the Punching Config](holding-fences-wide.png)

## What happens outside the fence?

| Location mode | Inside the fence | Outside the fence |
| --- | --- | --- |
| **Off** | Clocks in. | Clocks in. Nobody looks at the place. |
| **Record the location** | Clocks in. | Clocks in. The place is kept. |
| **Warn outside the geofence** | Clocks in. | Warns. The person chooses if they clock in anyway. |
| **Block outside the geofence** | Clocks in. | **Does not clock in.** |

> Did you choose several fences? The person only needs to be **inside one** of them.

![The Location mode options](holding-location.png)

## Who is the boss?

The setting **higher up** in this list counts:

<ol class="ladder">
<li><span><strong><a href="#holding">Holding.</a></strong> <strong>It rules everything.</strong> What is set there applies to everyone.</span></li>
<li><span><strong><a href="#employee">Employee.</a></strong> Applies only to that person, and <strong>beats the group</strong>.</span></li>
<li><span><strong><a href="#employees-group">Employees Group.</a></strong> It is used for what is not set in the two above.</span></li>
</ol>

The fences **do not add up**. If the Employee has the "Downtown Store" fence and the group has the "Warehouse" fence, only the **Downtown Store** counts.

> **Be careful!** "No geofence" does **not** mean "anywhere is fine". With **Block outside the geofence**, nobody can clock in!

## How to turn off a fence

Use it when the place closed, but you want to keep the fence.

1. In the list, click the fence's **pencil**.
2. In **Status**, choose **Inactive**.
3. Click **Save**.

> **Be careful!** An inactive fence **does not count**. If all the fences chosen for the person are inactive, it is the same as "No geofence". With **Block outside the geofence**, they **can't clock in anywhere**.

![The Status field, on the screen to change the fence](geofence-status.png)

## How to delete a fence

1. In the list, click the fence's **trash can**.
2. The system asks if you are sure. Click **Confirm**.

> The system **does not let you** delete a fence that is **in use** in a Punching Config. First take the fence out of there. Then come back and delete it.

![The window that asks if you want to delete the fence](geofence-delete.png)

## What about the Kiosk?

The [Kiosk](#kiosk) **does not block** by the fence: it stays in its place. The **Location mode** only counts when people clock in on **their own phone** and on the **web**.

But the fence still helps you check. With the **Geolocation** of the Kiosk Punch active, the punch on the Kiosk shows **Inside** or **Outside**. See how in [Kiosk](#kiosk).

## Who clocked in outside the fence?

See [Time punches](#punching): the **Geofence** column says if each person was inside or outside.
