# Department

The Department is a **part of the unit**, like the "Front Counter" inside "Sales". It is where people work. It is inside an [Organizational Unit](#organizational-unit).

<!-- only: system -->

> An **HR Admin** can change it. Someone in **HR** can only look. Can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

<!-- only: wfs successfactors -->

> The departments come from **{provider}**, another system of your company. Here you **only look**. Can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

<!-- end -->

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Department**.
3. Done! The list of departments is open.

![The Department button, in the menu on the left](department-open.png)

## The list of departments

1. **Name:** type here to look for a department.
<!-- only: system -->
2. **Pencil:** changes the department. It only appears for an **HR Admin**.
<!-- only: wfs successfactors -->
2. **Pencil:** opens the department. It only appears for an **HR Admin**.
<!-- end -->
3. **Eye:** shows the department.

![The list of departments, with the numbers 1 to 3](department-list-wide.png)

<!-- only: system -->

## How to ask for a new department

Only **clockin.it support** creates a department. That is why you don't see the Create button.

1. Write down the [Company](#company) and the [Organizational Unit](#organizational-unit) it will be in.
2. Choose a short **code**, like "counter". It can't repeat in the same unit.
3. Choose the **name** everyone knows, like "Front Counter".
4. Talk to clockin.it support.

> **Check the company and the unit carefully!** Once created, the department can no longer change this information.

<!-- only: wfs successfactors -->

## Where does a new department come from?

It is created in **{provider}**, and clockin.it copies it from there by itself.

1. Ask the people who take care of **{provider}** for the new department.
2. Wait for the next copy. It is not at the same moment.
3. Look for the department in the list.

<!-- end -->

## The department's screen

Click the **eye**, in the list, to see:

<!-- only: system -->
1. **Edit:** changes the details.
<!-- only: wfs successfactors -->
1. **Edit:** opens the details. They are **gray**, because they come from **{provider}**.
<!-- end -->
2. **Basic Information:** the name and the code.
3. **Brand:** the brand of the company.
4. **Company:** the company it is in.
5. **Organizational Unit:** the unit it is in.

![The department's screen, with the numbers 1 to 5](department-view-wide.png)

## How to change a department

<!-- only: system -->

In the list, click the department's **pencil** and follow the numbers in the picture:

1. **Company Code:** its company. It is **gray**, because it doesn't change.
2. **Organizational Unit Code:** its unit. It is **gray** too.
3. **Department Code:** the short name for the system.
4. **Name:** the name everyone knows.
5. **Status:** says if the department is working. It is explained below.
6. **Save:** click here at the end. If you don't save, nothing changes.

Are the other fields gray too? They come from **another system** of your company. Change them there.

![The screen to change the department, with the numbers 1 to 6](department-edit-wide.png)

<!-- only: wfs -->

Change it in **{provider}**, not here. Did you click the **pencil**? All the fields are **gray**:

1. **Blue message:** says which fields come from **{provider}**: the company, the unit, the code, the name and the status.

Ask the people who take care of **{provider}** for the change. Then it appears here by itself.

![The department's screen with gray fields and the blue message, at number 1](department-wfs-edit-wide.png)

<!-- only: successfactors -->

Change it in **{provider}**, not here. Did you click the **pencil**? All the fields are **gray**:

1. **Blue message:** says which fields come from **{provider}**: the company, the unit, the code, the name and the status.

Ask the people who take care of **{provider}** for the change. Then it appears here by itself.

![The department's screen with gray fields and the blue message, at number 1](department-successfactors-edit-wide.png)

<!-- end -->

## Active or inactive?

<!-- only: system -->

- **Active:** the department works as usual.
- **Inactive:** nobody in that department can **clock in**. The people stay registered.

Is it **Active** again? The people can clock in again.

> **Be careful!** Do you work in that department? While it is inactive, **you can't log in** either.

<!-- only: wfs successfactors -->

The **Status** comes from **{provider}**.

- **Active:** the department works as usual.
- **Inactive:** nobody in that department can **clock in**. The people stay registered.

<!-- end -->

## How to move a person to another department

<!-- only: system -->

1. Open the person in [Employee](#employee) and click **Edit**.
2. Choose the new **Department**. Is it in another unit? Change the **Organizational Unit** first.
3. Choose the **Manager** again: the system clears that field.
4. Click **Save**.

<!-- only: wfs successfactors -->

Each person's department also comes from **{provider}**. Ask the people who take care of it for the change. Then the new department appears in [Employee](#employee).

<!-- end -->

## How to delete a department

<!-- only: system -->

Only **clockin.it support** deletes a department. That is why you don't see the trash can.

1. Write down the **name** and the **code** of the department.
2. Write down its **company** and its **unit**.
3. Talk to clockin.it support.

> The system **does not let anyone** delete a department that has **people** or **punches**. In that case, change the Status to **Inactive**.

<!-- only: wfs successfactors -->

You can't delete a department here. That is why you don't see the trash can. It comes from **{provider}**: talk to the people who take care of it.

<!-- end -->

## A punching rule for the whole department

Do you want to give the same rule to everyone in the department? Make an [Employees Group](#employees-group) of the type **Departments** and choose the department in it.
