# Kiosk

The Kiosk is **one device that everyone uses** to punch, like a tablet on the wall by the entrance. The person stands in front of it, and it recognizes their face. On this tab you create the Kiosks and take care of them.

> An **HR Admin** or someone in **HR** can create, change and deactivate. The **manager** does not see this tab.

## How to open it

- **On the phone:** tap **Kiosk**, at the bottom.
- **On the computer:** click **Kiosk**, on the left side.

They are the same Kiosks of the Web Admin. What you change in one appears in the other.

## The list of Kiosks

1. **Plus (+):** creates a new Kiosk.
2. **Name:** click it to open the Kiosk.
3. **Status:** says how the Kiosk is doing.
4. **Magnifying glass:** searches by name, by status or by type of device.

![The list of Kiosks on the computer, with the numbers 1 to 4](kiosk-list-wide.png)

![The list of Kiosks on the phone, with the numbers 1 to 4](kiosk-list-phone.png)

## Status: what does it mean?

- **Pairing:** it is waiting for you to type the code on the device.
- **Expired:** the code is too old. You need a new one.
- **Active:** it is ready to use.
- **Inactive:** it was deactivated. Nobody can punch on it anymore.

## How to create a Kiosk

Click the **plus (+)** and follow the numbers in the picture. On the phone, it is the same:

1. **Kiosk name:** give it the name of the place, like "Reception".
2. **Company:** the company where the device is.
3. **Employee groups:** who can punch on it. Choose at least one.
4. **Fraud report:** leave it on **Inherit**. It is explained further down.
5. **Time zone:** the time of the place. Leave **Use the company time zone** if the time is the same.
6. **Create kiosk:** click here at the end.

Don't have a group? It is created in the **Web Admin**, in **Employees Group**.

![The screen to create a Kiosk, with the numbers 1 to 6](kiosk-create-wide.png)

## How to connect the device to the Kiosk

After you create it, a **code** appears. It connects the device to the system. This is called **pairing**.

1. On the device, open the Kiosk app.
2. Type the **Company**, exactly as it is on the screen.
3. Type the **Pairing code**.
4. Wait. When the screen shows **Kiosk connected**, click **Done**.

Is the device far away? Click **Copy code** and send it to the person who has the device.

![The window with the Company and the Pairing code](kiosk-pairing.png)

## Did the window with the code close, or did the code expire?

The code works for **1 hour**. Open the Kiosk in the list and look at the **first button**, at the bottom of the screen:

- **Pair**, with a chain: shows the same code again. It only appears on the device where you created the Kiosk.
- **Generate new code**, with an arrow that goes around: makes another code.

The old code **stops working right away**. If the Kiosk is **Pairing**, the system asks if you are sure.

![An Expired Kiosk, with the button to generate a new code at the bottom of the screen](kiosk-expired-wide.png)

## The Kiosk's screen

1. **Data:** the name, the status, the device, the company and the dates.
2. **Administrator code:** the code that opens the settings of the device.
3. **Groups:** who can punch on it.
4. **Employees:** the people in these groups. Drag it up to see them all.
5. **Edit:** changes the name, the company, the groups, the fraud report and the time zone.
6. **Deactivate:** turns the Kiosk off forever.

Did you change something in **Edit**? Click **Save changes** at the end.

![The Kiosk's screen on the computer, with the numbers 1 to 6](kiosk-view-wide.png)

![The Kiosk's screen on the phone, with the numbers 1 to 6](kiosk-view-phone.png)

## Someone can't punch? Check

Look for their name in **Employees**, on the Kiosk's screen:

- **It is not there:** the person is not in any **group** of this Kiosk. Fix it in the **Web Admin**.
- **Yellow dot (No face):** the face is not registered yet. See [Camera](#camera) or [Photo](#photo).
- **Red dot (Blocked):** some rule does not allow it. What is **crossed out** is what is missing. See [Employees](#employees).
- **Green dot (Cleared):** everything is fine. On the device, tap the **logo** and then **Sync**, so it gets the news.

## Administrator code

It is a password with **6 numbers**. It opens the settings **on the device**. Each Kiosk is born with its own.

- **Eye:** shows or hides the code.
- **Two sheets:** copies the code.
- **Arrow that goes around:** makes a new code.

To use it: on the device, tap the **logo**, then **Manage**, and type the code.

> **Don't mix them up!** The **Pairing code** connects the device to the system. The **Administrator code** opens the settings of the device. Only tell it to the people who take care of the Kiosk.

## How to change the administrator code

1. Click the **arrow that goes around**, next to the code.
2. Choose **No expiry** (it always works), **Days** or **Hours**.
3. Did you choose **Days** or **Hours**? Say how many.
4. Click **Generate**. The new code appears.

The old code may still work **for a while**. The window says until when.

![The window to generate a new administrator code](kiosk-code-new.png)

## Fraud report

The Kiosk **always stops** the fraud, like using another person's photo. This option only says if it **tells** the system:

- **Inherit:** this Kiosk does not answer, and the rule of the company and of the groups counts. It is the best one for almost everybody.
- **Off:** does not tell.
- **On:** tells.
- **On, with the position:** tells, and says the place.

The reports appear in the **Web Admin**, in **Punching Fraud**.

## How to deactivate a Kiosk

Use it when the device is broken, lost or will not be used anymore.

1. Open the Kiosk.
2. Click **Deactivate**.
3. Read the message. It says until when the device still works.
4. Click **Deactivate kiosk**.

> **Be careful!** You can't activate it again. To use the device once more, **create a new Kiosk**. The punches already made are **not** deleted.

![The window that asks if you want to deactivate the Kiosk](kiosk-off.png)
