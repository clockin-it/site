# Sync

The Kiosk keeps the **people** and their **faces** on the device. It also keeps the **punches** that it has not sent yet. To sync is to **exchange the news** with the company's system.

> **Anyone** can sync, without a code. People who have the [Administrator code](#admin) can do it again whenever they want.

## What goes and what comes

- **Comes to the device:** who joined the company, who left and the new faces.
- **Goes to the company:** the punches made without internet.

The **punches** go by themselves. The **people** and the **faces** don't: someone has to sync.

## When should you sync?

- HR **registered** a person or a face.
- HR **changed** the groups of this Kiosk.
- Someone is registered, but the Kiosk **doesn't recognize** them.

The first time, the Kiosk does it by itself, right after [connecting the device](#pairing).

## How to sync without the code

1. On the camera screen, tap the **logo**, in the top corner.
2. Tap **Sync**.
3. Wait. With many people, it can take a few minutes.
4. Did you read **Employees synced**? Tap **OK**.

While the window is open, nobody can [clock in](#punching). Choose a quiet time.

![The Kiosk brings the people and the faces](sync-running.png)

## What the window shows

1. **Employees:** how many people are new, changed or left.
2. **Faces:** how many faces arrived or left.
3. **Green check mark:** the device is the same as the system.
4. **OK:** closes the window. By itself, it closes in **45 seconds**.

![The window after the sync, with the numbers 1 to 4](sync-done.png)

## Sync unavailable

Someone synced a short while ago. Without the code, you have to wait **5 minutes** between one time and the next. The window says how long is left.

- **OK:** closes it. Try later.
- **Unlock:** asks for the code and lets you do it now.

![The notice that you have to wait](sync-wait.png)

## How to sync with the code

Open the settings with the [Administrator code](#admin) and tap the **three little lines**. The [menu](#settings) has two buttons:

- **Sync FaceAIds database:** brings the people and the faces. A **FaceAId** is a registered face.
- **Sync punches:** sends the saved punches now. A **punch** is each time someone clocked in or out.

Did you do it less than 5 minutes ago? The Kiosk asks if you really want to.

![The question about syncing again](sync-confirm.png)

## What is the Full sync?

It **deletes** all the faces from the device and brings everything again. Only use it if the normal one didn't work.

> **Be careful!** Until it ends, the Kiosk **doesn't recognize anyone**. It needs a good internet connection.

The **Full sync** only appears for people who used the code. It can be done every **10 minutes**.

## Were the punches sent?

After **Sync punches**, a notice appears:

- **Punches sent to the server:** everything went.
- **No pending punches:** there was nothing to send.
- **…has not reached the server yet:** some punch stayed. The notice says why, like no internet.

![The notice that a punch has not been sent yet](sync-pending.png)

> **Be careful!** A punch saved for more than **30 days** is not sent anymore. Connect the device to the internet before that.

## Didn't it work? Check

- **Could not sync:** the device has no internet. Check it and try again.
- **Sync cancelled:** someone tapped **Cancel**. What has already arrived stays. Do it again to bring the rest.
- **It synced, but the person is not recognized:** is their face registered? Are they in a **group** of this Kiosk? HR can see this in the **Web Admin** or in the **Admin App**.
