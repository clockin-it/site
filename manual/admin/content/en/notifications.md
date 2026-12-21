# Notifications

A notification is **a message that shows up on the person's phone**, like the "new message" of a chat app. On this screen you send a message to one person, to a team or to everybody.

> An **HR Admin** or someone in **HR** can send. Can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Notifications**.
3. Done! The screen is open on **Send notification**.

![The Notifications button, in the menu on the left](notifications-open.png)

At the top of the screen there are two tabs:

- **Send notification:** to send a message.
- **Push events:** shows what changed on the devices that receive messages. **Push** is just another name for notification.

## Who gets the message?

Follow the numbers in the picture:

1. **Employees' app:** check it. The lists appear below.
2. **The whole holding:** turn it on to send to **everybody**. The lists go away.
3. **Lists:** choose by [Brand](#brand), [Company](#company), [Organizational Unit](#organizational-unit), [Department](#department), [Employee](#employee) or [Employees Group](#employees-group).
4. **Managers:** choose a manager to tell that manager's **team**.

![Who gets the message, with the numbers 1 to 4](notifications-who-wide.png)

> **Be careful!** The lists **add up**. If you choose the company Downtown Store and Ana, the **whole** store gets it, and Ana too. Do you want to tell only Ana? Choose only Ana.

## How to tell a team

- The manager does **not** get it. Do you want to tell the manager too? Put the manager's name in **Employees**.
- **Include the whole team below:** when off, only the people who answer directly to the manager get it. When on, everybody below the manager gets it, down to the last one.

## Only one device, or the Kiosk

1. **Employee:** in **Specific devices**, choose the person. Their devices appear.
2. **Devices:** check the device. If it says **does not receive push**, the message does not reach it.
3. **Kiosks:** leave it **unchecked**. The Kiosk does **not show** messages on the screen yet.

![A person's devices and the Kiosks, with the numbers 1 to 3](notifications-devices-wide.png)

## What goes in the message?

Scroll down the screen and follow the numbers in the picture:

1. **Alert:** leave it like this. With **Data only**, **nothing appears** for the person.
2. **Title:** a few words, like "December schedule".
3. **Text:** the message.
4. **Image URL:** the address of a picture on the internet. If you don't have one, leave it empty.
5. **Data:** leave it empty. It is only for the people who make the app.
6. **Send:** click here at the end.

Is the **Send** button faded? Read the sentence next to it: it says what is missing.

![What goes in the message, with the numbers 1 to 6](notifications-message-wide.png)

## Check before you send

After you click **Send**, a window appears. The message has **not gone yet**.

1. Read **who** gets it and **what** the title is.
2. Is it right? Click **Send**. Now it goes.
3. Is it wrong? Click **Cancel** and fix it.

After it is sent, you **can't delete** the message from people's phones.

![The window that asks if you want to send the message](notifications-confirm.png)

## Did it go?

Look at the message that appears at the bottom of the screen:

- **Green:** it is on its way. It arrives in about **30 seconds**.
- **Red:** something went wrong. Read the reason before you try again.
- **Yellow:** the system was busy. Wait a little and send it again. Someone may get it twice.

Is it green? **Don't click Send again**: the message would go one more time. The screen is still filled in, but the message has already gone.

> This screen does **not keep** the messages you sent, and does not say who read them.

## The person didn't get it? Check

1. In the app, in **Settings**, are the **Notifications** on?
2. Does the **phone** let the app show messages? Look in the phone's settings.
3. Does the person use the **browser**? They need to sign in with **Stay connected** and let the browser show messages.
4. Do two people use the **same browser**? If both have notifications on, **neither** of them gets it.
5. Is the person's **Status** set to **Active** in [Employee](#employee)? Someone inactive does not get it.

The app on a **Windows** or **Linux** computer does not receive messages.

## Push events

Each device has an **address** to receive messages, like a house has an address to receive letters. Here it is called **FID**. This list shows what happened to each address. It does **not** show the messages you sent.

1. **Event:** shows only one kind of event.
2. **Add filter:** also looks by the FID, the platform or the date.
3. **Columns:** chooses which columns appear.
4. **Export:** downloads the list, to open in a spreadsheet.

**Collector** is the device. **Individual app** is one person's app. If you see the name of a [Kiosk](#kiosk), click it to open.

![The list of events, with the numbers 1 to 4](notifications-events-wide.png)

## What does each event mean?

- **FID assigned:** the device got an address.
- **Notifications turned on:** the person turned the messages on in the app.
- **Notifications turned off:** the person turned them off. They **don't get** messages anymore.
- **FID transferred with proof:** the address moved from the old sign-in to the new one. Everything is fine.
- **FID invalidated by FCM:** the address stopped working, like when the person deletes the app. If they still use it, they just need to open the app.
- **Old collector without proof** (yellow): the person signed in again, and the system could not confirm the old sign-in.
- **Attempt to take the push** (red): another sign-in tried to use this device's address. The system **did not allow it**.

You don't need to do anything here: the list is only for looking. Nobody changes or deletes an event.
