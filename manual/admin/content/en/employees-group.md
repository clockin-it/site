# Employees Group

A group puts **several people** together to give them the **same punching rule**, all at once. You change it in one place and it applies to all of them.

> Example: everyone at the Downtown Store will clock in on the Kiosk. Instead of changing person by person, you make **one group** for the Downtown Store.

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Employees Group**.
3. Done! The list of groups is open.

![The Employees Group button, in the menu on the left](group-open.png)

## The list of groups

1. **Name:** type here to look for a group.
2. **Create:** makes a new group.
3. **Pencil:** changes the group.
4. **Eye:** only shows the group, without changing anything.
5. **Trash can:** deletes the group.

> Only an **HR Admin** can create, change and delete. Someone in **HR** can only look.

![The list of groups, with the numbers 1 to 5](group-list-wide.png)

## How to create a group

Click **Create** and follow the numbers in the picture:

1. **Name:** give it an easy name, like "Downtown Store".
2. **Group type:** choose who is in the group.
3. **Punching Config:** choose the rules of the group.
4. **Save:** click here at the end. If you don't save, the group does not exist.

![The screen to create a group, with the numbers 1 to 4](group-create-wide.png)

## Group type: who is in it?

- **Employees:** the people you choose, one by one.
- **Managers:** the people who **have that manager**. The manager is not in it.
- **Departments**, **Organizational Units**, **Companies** or **Brands:** everyone who works there. See [Department](#department), [Organizational Unit](#organizational-unit), [Company](#company) and [Brand](#brand).
- **All Business Groups:** everyone. You don't need to choose anything else.
- **Multiple:** mixes several types in the same group.

![The Group type options](group-types.png)

## Choose who is in it

1. Did you choose the type? **A new field** appears below it.
2. Click that field.
3. Click who will be in the group. It can be more than one.

> Each person, department, company or brand can only be chosen in **one group**. If it is already in another one, the system tells you and does not save.

![The new field that appears after you choose the type](group-people-wide.png)

## The rules of the group

The Punching Config of the group has **the same options** as the Holding. What you set here applies only to the people in the group:

- **Blue arrow (Inherit):** **it is not set in this group**. The next group of the person counts, if they have another one.
- **Green check (Active):** this setting is **on** in the group.
- **Red X (Inactive):** this setting is **off** in the group.
- **Pencil (Override):** set it here. Choose the option right below.

> Want to know what each option does? It is all explained in [Holding](#holding).

## Who is the boss?

The setting **higher up** in this list counts:

<ol class="ladder">
<li><span><strong><a href="#holding">Holding.</a></strong> <strong>It rules everything.</strong> What is set there applies to everyone.</span></li>
<li><span><strong><a href="#employee">Employee.</a></strong> Applies only to that person, and <strong>beats the group</strong>.</span></li>
<li><span><strong>Employees Group</strong> (this screen). It is used for what is not set in the two above.</span></li>
</ol>

> Changed the group and nothing happened? This option is already set higher up. Look at the **Holding** and then at the **person's** record.

## What if the person is in two groups?

It can happen: John is in his department's group and also in his company's group. The group **closest to the person** counts, the one higher up in this list:

<ol class="ladder ladder-flat">
<li><span>Group of <strong>Employees</strong>, with the person's name</span></li>
<li><span>Group of their <strong>Manager</strong></span></li>
<li><span>Group of the <strong>Department</strong></span></li>
<li><span>Group of the <strong>Organizational Unit</strong></span></li>
<li><span>Group of the <strong>Company</strong></span></li>
<li><span>Group of the <strong>Brand</strong></span></li>
<li><span><strong>All Business Groups</strong></span></li>
</ol>

| Department group | Company group | Can John clock in on the web? |
| --- | --- | --- |
| **✕ Inactive** | ✓ Active | **No.** The department is closer to him. |
| ↓ Inherit | **✓ Active** | **Yes.** It is not set in the department. |

> **Be careful!** The **Holding** screen is the **strongest** of all. The group type **All Business Groups** is the **weakest**: it only counts for what is not set anywhere else. It is great for the general rule, which can have exceptions.

## How to change a group

1. In the list, click the group's **pencil**.
2. Change what you want.
3. Click **Save**.

## How to delete a group

1. In the list, click the group's **trash can**.
2. The system asks if you are sure. Read the warning and confirm.

The people are **not** deleted. They just stop following the rules of that group.

> **Be careful!** The group also says who can use a [Kiosk](#kiosk). If a Kiosk uses the deleted group, people who were only in it **can no longer clock in** on that Kiosk.
