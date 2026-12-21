# Organizational Unit

The Organizational Unit is a **part of the company**, like "Sales" or "Stockroom". It is inside a [Company](#company), and the departments are inside it. See [Department](#department).

<!-- only: system -->

> An **HR Admin** can change it. Someone in **HR** can only look. Can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

<!-- only: wfs successfactors -->

> The units come from **{provider}**, another system of your company. Here you **only look**. Can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

<!-- end -->

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Organizational Unit**.
3. Done! The list of units is open.

![The Organizational Unit button, in the menu on the left](unit-open.png)

## The list of units

1. **Name:** type here to look for a unit.
<!-- only: system -->
2. **Pencil:** changes the unit. It only appears for an **HR Admin**.
<!-- only: wfs successfactors -->
2. **Pencil:** opens the unit. It only appears for an **HR Admin**.
<!-- end -->
3. **Eye:** shows the unit.

![The list of units, with the numbers 1 to 3](unit-list-wide.png)

<!-- only: system -->

## How to ask for a new unit

Only **clockin.it support** creates a unit. That is why you don't see the Create button.

1. Write down the [Company](#company) the unit will be in.
2. Choose a short **code**, like "sales". It can't repeat in the same company.
3. Choose the **name** everyone knows, like "Sales".
4. Talk to clockin.it support.

> **Check the company carefully!** Once created, the unit can't move to another company.

<!-- only: wfs successfactors -->

## Where does a new unit come from?

It is created in **{provider}**, and clockin.it copies it from there by itself.

1. Ask the people who take care of **{provider}** for the new unit.
2. Wait for the next copy. It is not at the same moment.
3. Look for the unit in the list.

<!-- end -->

## The unit's screen

Click the **eye**, in the list, to see:

<!-- only: system -->
1. **Edit:** changes the details.
<!-- only: wfs successfactors -->
1. **Edit:** opens the details. They are **gray**, because they come from **{provider}**.
<!-- end -->
2. **Basic Information:** the name and the code.
3. **Brand:** the brand of the company.
4. **Company:** the company the unit is in.

![The unit's screen, with the numbers 1 to 4](unit-view-wide.png)

## How to change a unit

<!-- only: system -->

In the list, click the unit's **pencil** and follow the numbers in the picture:

1. **Company Code:** the company of the unit. It is **gray**, because it doesn't change.
2. **Organizational Unit Code:** the short name for the system.
3. **Name:** the name everyone knows.
4. **Status:** says if the unit is working. It is explained below.
5. **Save:** click here at the end. If you don't save, nothing changes.

Are the other fields gray too? They come from **another system** of your company. Change them there.

![The screen to change the unit, with the numbers 1 to 5](unit-edit-wide.png)

<!-- only: wfs -->

Change it in **{provider}**, not here. Did you click the **pencil**? All the fields are **gray**:

1. **Blue message:** says which fields come from **{provider}**: the company, the code, the name and the status.

Ask the people who take care of **{provider}** for the change. Then it appears here by itself.

![The unit's screen with gray fields and the blue message, at number 1](unit-wfs-edit-wide.png)

<!-- only: successfactors -->

Change it in **{provider}**, not here. Did you click the **pencil**? All the fields are **gray**:

1. **Blue message:** says which fields come from **{provider}**: the company, the code, the name and the status.

Ask the people who take care of **{provider}** for the change. Then it appears here by itself.

![The unit's screen with gray fields and the blue message, at number 1](unit-successfactors-edit-wide.png)

<!-- end -->

## Active or inactive?

<!-- only: system -->

- **Active:** the unit works as usual.
- **Inactive:** nobody in that unit can **clock in**. The people stay registered.

Is it **Active** again? The people can clock in again.

> **Be careful!** Do you work in that unit? While it is inactive, **you can't log in** either.

<!-- only: wfs successfactors -->

The **Status** comes from **{provider}**.

- **Active:** the unit works as usual.
- **Inactive:** nobody in that unit can **clock in**. The people stay registered.

<!-- end -->

## How to move a person to another unit

<!-- only: system -->

1. Open the person in [Employee](#employee) and click **Edit**.
2. Choose the new **Organizational Unit**.
3. Choose the **Department** and the **Manager** again: the system clears both.
4. Click **Save**.

<!-- only: wfs successfactors -->

Each person's unit also comes from **{provider}**. Ask the people who take care of it for the change. Then the new unit appears in [Employee](#employee).

<!-- end -->

## How to delete a unit

<!-- only: system -->

Only **clockin.it support** deletes a unit. That is why you don't see the trash can.

1. Write down the **name** and the **code** of the unit.
2. Write down its **company**.
3. Talk to clockin.it support.

> The system **does not let anyone** delete a unit that has departments. In that case, change the Status to **Inactive**. See [Department](#department).

<!-- only: wfs successfactors -->

You can't delete a unit here. That is why you don't see the trash can. It comes from **{provider}**: talk to the people who take care of it.

<!-- end -->

## A punching rule for the whole unit

Do you want to give the same rule to everyone in the unit? Make an [Employees Group](#employees-group) of the type **Organizational Units** and choose the unit in it.
