# Kiosk

The Kiosk is **one device that everyone uses** to clock in, like a tablet on the wall by the entrance. The person stands in front of it, and it recognizes their face. On this screen you create the Kiosks and say who can use each one.

> An **HR Admin** or someone in **HR** can create, change and deactivate.

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Kiosk**.
3. Done! The list of Kiosks is open.

![The Kiosk button, in the menu on the left](kiosk-open.png)

## The list of Kiosks

1. **Name:** type here to look for a Kiosk.
2. **Create:** makes a new Kiosk.
3. **Pencil:** changes the Kiosk.
4. **Eye:** shows everything about the Kiosk.

![The list of Kiosks, with the numbers 1 to 4](kiosk-list-wide.png)

The **Status** column says how the Kiosk is doing:

- **Pairing:** it is waiting for you to type the code on the device.
- **Expired:** the code is too old. You need a new one.
- **Active:** it is ready to use.
- **Inactive:** it was deactivated. Nobody can clock in on it anymore.

## How to create a Kiosk

Click **Create** and follow the numbers in the picture:

1. **Name:** give it the name of the place, like "Front desk".
2. **Company:** the company where the device is.
3. **Employees Groups:** who can clock in on it.
4. **Time Zone:** the time of the place. Leave **Use the company's** if the time is the same.
5. **Fraud report:** leave it on the **blue arrow**. It is explained further down.
6. **Save:** click here at the end. If you don't save, the Kiosk does not exist.

> **Be careful!** Without any group, the Kiosk is created, but **nobody can clock in on it**. Don't have a group yet? See [Employees Group](#employees-group).

![The screen to create a Kiosk, with the numbers 1 to 6](kiosk-create-wide.png)

## How to connect the device to the Kiosk

After you save, a **code** appears. It connects the device to the system. This is called **pairing**.

1. On the device, open the Kiosk app.
2. Type the **Company**, exactly as it is on the screen.
3. Type the **Pairing code**.
4. Wait. When the screen shows **Kiosk connected**, click **Done**.

> Is the device far away? Click **Copy code** and send it to the person who has the device.

![The window with the Company and the Pairing code](kiosk-pairing.png)

## Did the code expire or disappear?

The code works for **1 hour**, and it only appears in that window. If the window closed or the code expired, make another one:

1. In the list, click the Kiosk's **eye**.
2. Click **Generate new code**.
3. Type the new code on the device.

> The old code **stops working right away**. The button only appears while the Kiosk is **Pairing** or **Expired**. If the Kiosk is **Pairing**, the system asks if you are sure: click **Generate new code** again.

![The Generate new code button, on an Expired Kiosk](kiosk-expired-wide.png)

## The Kiosk's screen

Click the **eye**, in the list, to see:

1. **Deactivate:** turns the Kiosk off forever.
2. **Edit:** changes the name, the company, the groups, the time zone and the fraud report.
3. **Basic Information:** the name, the device, the company and the groups.
4. **Administrator code:** the code that opens the settings of the device.
5. **Linked Employees:** the people in the groups of this Kiosk.

![The Kiosk's screen, with the numbers 1 to 5](kiosk-view-wide.png)

At the end of the screen are this Kiosk's **Push events**. See what they mean in [Notifications](#notifications).

## Who can clock in?

Look at the **little dot** next to the name, in **Linked Employees**:

- **Green (Cleared):** can clock in on this Kiosk.
- **Yellow (No facial biometrics):** their face is not registered yet.
- **Red (Blocked):** some rule does not let them.

## The Situation column

Each drawing tells one thing about the person. **Green** means it is right. **Red and crossed out** is what is missing. Put the mouse over it to read its name. Follow the numbers in the picture:

1. **Syncable:** the Kiosk gets the person. It is only green when 2, 3, 5 and 6 are right. If it is crossed out (**Not syncable**), the person does not appear on the device.
2. **Punch-in enabled:** the person clocks in. If it is crossed out (**Punch-in disabled by the company**), change it in [Employee](#employee).
3. **Kiosk configured:** the **Kiosk Punch** is on for them in the Punching Config. If it is crossed out (**Kiosk not configured**), the [Holding](#holding) decides first, then the Employee, then the group.
4. **Has facial biometrics:** their face is registered. If it is crossed out (**No facial biometrics**), register the face in the **Face AId** tab, on the [Employee](#employee) screen.
5. **Active:** the person is active. If it is gray, with the "not allowed" drawing (**Inactive**), the person is inactive, or their department, unit, company, brand or holding is.
6. **Active contract:** the person is hired. **Yellow** (**Registered**): they are not hired yet; check their **Hired At**. **Red**: they were dismissed or deleted.

In the picture, **Maria** only has 4 crossed out: her face is missing, and her dot is yellow. **Pedro** has 1 and 3 crossed out: the Kiosk Punch is not on for him.

![The people of the Kiosk, with the numbers 1 to 6 on the Situation drawings](kiosk-people-wide.png)

## Someone can't clock in? Check this

1. Are they in one of the Kiosk's **groups**? See [Employees Group](#employees-group).
2. Is their **Punching** set to **Enabled**? See [Employee](#employee).
3. Is **Kiosk Punch** on for them? The [Holding](#holding) rules first, then the Employee, then the group.
4. Is their **face** registered? Look at the **Face AId** tab, on the [Employee](#employee) screen.
5. Did you just fix it? On the device, tap the **logo** and then **Sync**. This way it gets the news.

## Administrator code

It is a password with **6 numbers**. It opens the menu and the settings **on the device**. Each Kiosk has its own.

1. **Eye:** shows or hides the code.
2. **Copy code:** copies it so you can paste it somewhere else.
3. **Generate new administrator code:** changes the code.

To use it: on the device, tap the **logo**, then **Manage**, and type the code.

> **Don't mix them up!** The **Pairing code** connects the device to the system. The **Administrator code** opens the settings of the device. Only tell it to the people who take care of the Kiosk.

![The Administrator code, with the numbers 1 to 3](kiosk-code-wide.png)

## How to change the administrator code

1. Click **Generate new administrator code**.
2. Choose **No expiration** (it always works) or **Expires in** (it works for some time).
3. Did you choose **Expires in**? Say how many **Hours** or **Days**.
4. Click **Generate**. The new code appears.

> The old code may still work **for a while**, until the device updates itself over the internet. With a term of **0**, the code is born expired and opens nothing.

![The window to generate a new administrator code](kiosk-code-new.png)

## Fraud report

The Kiosk **always stops** the fraud, like using another person's photo. This option only says if it **tells** the system. The reports appear in [Punching Fraud](#punching-fraud).

- **Blue arrow (Inherit):** **it is not set in this Kiosk**. The next one in the list below counts.
- **Pencil (Override):** set it here. Choose **Off**, **On** or **On, with the position**.

The setting **higher up** in this list counts:

<ol class="ladder">
<li><span><strong><a href="#holding">Holding.</a></strong> <strong>It rules everything.</strong> What is set there applies to all the Kiosks.</span></li>
<li><span><strong>Kiosk</strong> (this screen). It is used if it is not set in the Holding.</span></li>
<li><span><strong>Groups linked to the Kiosk.</strong> If there are several, the <strong>most complete</strong> report counts.</span></li>
<li><span>The group <strong>All Business Groups</strong>, of the screen <strong><a href="#employees-group">Employees Group.</a></strong> It is the weakest.</span></li>
</ol>

Is it not set anywhere? Then it stays **off**.

> In the list, **Inherit (on)** means: it is not set in this Kiosk, and what counts is "on", which came from another place in the list.

## The Kiosk does not block by the fence

The Kiosk stays in its place. That is why it **never blocks** a punch because of the [Virtual Fence](#geofence). It also does not show a fence warning to the person.

The **Geolocation** option of the Kiosk Punch says if the device sends its place with the punch:

- **Inactive:** the place is not kept. In [Time punches](#punching), the fence shows **Not required**.
- **Active:** the place is kept, and the system checks the fence **of the person**. In [Time punches](#punching), the punch shows **Inside** or **Outside**.

> Is Geolocation set to **Active**? Choose for these people the fence of the Kiosk's place. If their fence is somewhere else, every punch on the Kiosk shows **Outside**.

## How to deactivate a Kiosk

Use it when the device is broken, lost or will not be used anymore.

1. Open the Kiosk with the **eye**.
2. Click **Deactivate**.
3. Read the warning and click **Deactivate** again.

> **Be careful!** You can't activate it again. To use the device once more, **create a new Kiosk**. The punches already made are **not** deleted: they are still in [Time punches](#punching).

![The window that asks if you want to deactivate the Kiosk](kiosk-off.png)
