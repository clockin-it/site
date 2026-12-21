# Employee

<!-- only: system -->

An employee is **each person** who works at the company. On this screen you register people, change their details and choose how each one clocks in.

> An **HR Admin** can register, change and delete. Someone in **HR** in Brazil can only look. Outside Brazil, they also change the human resources function and the Punching, with the **Edit Configuration** button in the list.

<!-- only: wfs successfactors -->

An employee is **each person** who works at the company. On this screen you see the people and choose how each one clocks in.

<!-- only: wfs -->

> The people come from **{provider}**, another system of your company. You don't register or delete them here. An **HR Admin** changes the photo, the human resources function and the Punching. Someone in **HR** changes the human resources function and the Punching, with the **Edit Configuration** button in the list.

<!-- only: successfactors -->

> The people come from **{provider}**, another system of your company. You don't register or delete them here. An **HR Admin** changes the photo, the human resources function and the Punching. Someone in **HR** can only look.

<!-- end -->

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Employee**.
3. Done! The list of people is open.

![The Employee button, in the menu on the left](employee-open.png)

## The list of people

<!-- only: system -->

1. **Name:** type here to look for someone.
2. **Create:** registers a new person.
3. **Pencil:** changes the person's details.
4. **Eye:** only shows the details, without changing anything.
5. **Trash can:** deletes the person.

<!-- only: wfs -->

1. **Name:** type here to look for someone.
2. **Pencil:** changes what can be changed here.
3. **Eye:** only shows the details, without changing anything.
4. **Edit Configuration:** changes the person's human resources function and Punching.

<!-- only: successfactors -->

1. **Name:** type here to look for someone.
2. **Pencil:** changes what can be changed here.
3. **Eye:** only shows the details, without changing anything.

<!-- end -->

> Above the list there is the **Face AId** tab. It shows the registered faces, for people who clock in with their face.

<!-- only: system -->

![The list of people, with the numbers 1 to 5](employee-list-wide.png)

<!-- only: wfs -->

![The list of people, with the numbers 1 to 4](employee-wfs-list-wide.png)

<!-- only: successfactors -->

![The list of people, with the numbers 1 to 3](employee-successfactors-list-wide.png)

<!-- end -->

<!-- only: system -->

## How to register a person

Click **Create** and fill in the fields. The ones with **\*** are required. Follow the numbers in the picture:

1. **Photo:** a photo of the person's face. It is not required.
2. **Name** and **Email** of the person.
3. **Personal Id:** their number at the company. Next to it is the **Position**, the job they do.
4. **National Identification:** it is the **CPF**. It only appears in Brazil.
5. **Human resources function:** says if the person takes care of HR in the system.
6. **Hired At:** the day they started. **Dismissed At** is the last day of work; leave it empty.
7. **Company**, [Organizational Unit](#organizational-unit) and [Department](#department): where they work. Choose **in this order**.
8. **Manager:** who their boss is.
9. **Punching:** says if they clock in.

At the end of the screen, click **Save**.

> **Check** the Personal Id and the National Identification carefully: after saving, you can't change them.

![The screen to register a person, with the numbers 1 to 9](employee-create-wide.png)

<!-- only: wfs successfactors -->

## Where does a new person come from?

They are registered in **{provider}**, and clockin.it copies them from there by itself.

1. Ask the people who take care of **{provider}** to register the person.
2. Wait for the next copy. It is not at the same moment.
3. Look for the person in the list.

## How to change a person's details

In the list, click the person's **pencil** and follow the numbers in the picture:

<!-- only: wfs -->

1. **Punching:** how they clock in. It is explained below.
2. **Blue message:** says which fields come from **{provider}**. They are **gray**.
3. **Photo:** a photo of the person's face.
4. **Human resources function:** says if the person takes care of HR in the system.
5. **Save:** click here at the end. If you don't save, nothing changes.

> Do you want to change a **gray** field, like the name, the email or the department? Ask the people who take care of **{provider}**. Then the change appears here by itself.

![The screen to change a person, with the numbers 1 to 5](employee-wfs-edit-wide.png)

<!-- only: successfactors -->

1. **Punching:** how they clock in. It is explained below.
2. **Blue message:** says which fields come from **{provider}**. They are **gray**.
3. **Photo:** a photo of the person's face.
4. **Others Identifications:** it can stay empty.
5. **Human resources function:** says if the person takes care of HR in the system.
6. **Save:** click here at the end. If you don't save, nothing changes.

> Do you want to change a **gray** field, like the name, the email or the department? Ask the people who take care of **{provider}**. Then the change appears here by itself.

![The screen to change a person, with the numbers 1 to 6](employee-successfactors-edit-wide.png)

<!-- end -->

## Human resources function

- **None:** the person does not take care of HR. This is normal for almost everyone.
- **Human Resources:** sees the people and changes some things.
- **Human Resources Administrator:** registers, changes and deletes.

> **Be careful!** Only choose Administrator for people who take care of the system.

![The Human resources function options](employee-hr.png)

## Punching: does the person clock in or not?

Not everyone needs to clock in. The **Punching** field says if **this person** does:

- **Enabled:** they clock in.
- **Disabled:** they **don't clock in** anywhere: not on the web, not on the phone, not on the Kiosk. In the app, they can only look.

<!-- only: wfs successfactors -->

This field comes from **{provider}**. Is it wrong? Talk to the people who take care of **{provider}**.

<!-- end -->

Do you want to see who is enabled and who has already clocked in? See the [Punching Report](#punching-report).

> **Don't mix it up** with the **Punching Config**, which says **where** the person clocks in: **Punch Web**, **Punch Single Collector** or **Kiosk Punch**. It only works for people who are **Enabled** here.

## The person's screen

<!-- only: system -->

1. **Data:** who they are and where they work.
2. **Punching:** how they clock in.
3. [Schedule](#schedule): the days and hours they work.
4. **Edit:** changes the details.
5. **Delete:** deletes the person.
6. **Generation of Proof:** makes the proof of their punches. It only appears for Brazil.

<!-- only: wfs -->

1. **Data:** who they are and where they work.
2. **Punching:** how they clock in.
3. [Schedule](#schedule): the days and hours they work.
4. **Edit:** changes what can be changed here.

<!-- only: successfactors -->

1. **Data:** who they are and where they work.
2. **Punching:** how they clock in.
3. [Schedule](#schedule): the days and hours they work.
4. **Edit:** changes what can be changed here.
5. **Generation of Proof:** makes the proof of their punches.

<!-- end -->

> You may also see the button **Create account** or **Reset password**. It makes a **temporary password** for you to give to the person. The password appears **only once**: copy it before closing. <!-- See how the person uses it in [Signing in](#sign-in). -->

<!-- only: system -->

![The person's screen, with the numbers 1 to 6](employee-view-wide.png)

<!-- only: wfs -->

![The person's screen, with the numbers 1 to 4](employee-wfs-view-wide.png)

<!-- only: successfactors -->

![The person's screen, with the numbers 1 to 5](employee-successfactors-view-wide.png)

<!-- end -->

## Punching Config just for this person

Use it when **one person** needs a rule that is different from the others.

1. Open the person and click **Punching**.
2. Click **Edit**.
3. Choose the **arrow**, the **check**, the **X** or the **pencil** for each option.
4. Click **Save**.

> The options are the same as in the Holding, except the Fraud report of the Kiosk. See what each one does in [Holding](#holding).

![The person's Punching Config](employee-punch-wide.png)

## Who is the boss?

The setting **higher up** in this list counts:

<ol class="ladder">
<li><span><strong><a href="#holding">Holding.</a></strong> <strong>It rules everything.</strong> What is set there applies to everyone.</span></li>
<li><span><strong>Employee</strong> (this screen). Applies only to this person, and <strong>beats the group</strong>.</span></li>
<li><span><strong><a href="#employees-group">Employees Group.</a></strong> It is used for what is not set in the two above.</span></li>
</ol>

Example: John's group does **not** clock in on the web, but John needs to.

| Holding | Employee (John) | Employees Group | Can John do it? |
| --- | --- | --- | --- |
| ↓ Inherit | **✓ Active** | ✕ Inactive | **Yes.** John beats the group. |
| **✕ Inactive** | ✓ Active | ✕ Inactive | **No.** The Holding rules everything. |

> Changed it here and nothing happened? Check two things: is the person's **Punching** Enabled? In the **Holding**, is this option on the **blue arrow**?

## When the person leaves the company

<!-- only: system -->

1. Click **Edit**.
2. In **Dismissed At**, put the last day of work.
3. Click **Save**.

> **Don't delete** people who left: this way the history is kept. The system does not even let you delete someone who already has records, such as the ones in [Time punches](#punching).

<!-- only: wfs successfactors -->

The last day of work comes from **{provider}**. You don't need to do anything here.

1. The people who take care of **{provider}** put the last day of work there.
2. After the next copy, it appears here, in **Dismissed At**.

<!-- end -->
