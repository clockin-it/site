# Company

The Company is **who hires the people**. It is inside a [Brand](#brand).

<!-- only: system -->

> An **HR Admin** can create, change and delete. Someone in **HR** can only look. Can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

<!-- only: wfs successfactors -->

> The companies come from **{provider}**, another system of your company. You don't create or delete them here. An **HR Admin** changes only some details. Someone in **HR** can only look. Can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

<!-- end -->

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Company**.
3. Done! The list of companies is open.

![The Company button, in the menu on the left](company-open.png)

## The list of companies

<!-- only: system -->

1. **Description:** type the name of the company here to look for it.
2. **Create:** makes a new company.
3. **Pencil:** changes the company.
4. **Eye:** shows everything about the company.
5. **Trash can:** deletes the company.

![The list of companies, with the numbers 1 to 5](company-list-wide.png)

<!-- only: wfs -->

1. **Description:** type the name of the company here to look for it.
2. **Pencil:** changes what can be changed here.
3. **Eye:** shows everything about the company.

There is no Create button and no trash can: the company comes from **{provider}**.

![The list of companies, with the numbers 1 to 3](company-wfs-list-wide.png)

<!-- only: successfactors -->

1. **Description:** type the name of the company here to look for it.
2. **Pencil:** changes what can be changed here.
3. **Eye:** shows everything about the company.

There is no Create button and no trash can: the company comes from **{provider}**.

![The list of companies, with the numbers 1 to 3](company-successfactors-list-wide.png)

<!-- end -->

<!-- only: system -->

## How to create a company

Click **Create** and follow the numbers in the picture. The fields with **\*** are required.

1. **Localization:** **BRA** is Brazil. **GLB** is any other country. This field didn't appear? Your company only uses one localization. Go to the next one.
2. **Brand Code:** the brand of the company. Don't have one yet? Create it first in [Brand](#brand).
3. **Company Code** and **Name:** a short code, like "downtown", and the name everyone knows.
4. **Legal Name:** the name on the official papers of the company.
5. **CNPJ/CPF** and **Second Document:** the number of the company. The second one is only needed if you have a **CNO** or a **CAEPF**.
6. **Default responsible CPF:** the CPF of the person responsible for what the system records by itself. Empty, the Holding's is used.
7. **State**, **City**, **Address** and **Postal Code:** where the company is. Choose the State first.
8. **Time Zone:** the time of the place. Leave **The business group's** if the time is the same.
9. **Default language:** the language of the emails. Leave **Inherit from the brand** to use the same as the brand.
10. **Save:** click here at the end. If you don't save, the company does not exist.

Did you choose **GLB**? Fewer fields appear: the brand, the code, the name, the time zone and the language.

> **Check the CNPJ/CPF carefully:** after you save, you can't change it.

![The screen to create a company, with the numbers 1 to 10](company-create-wide.png)

<!-- only: wfs successfactors -->

## Where does a new company come from?

It is created in **{provider}**, and clockin.it copies it from there by itself.

1. Ask the people who take care of **{provider}** for the new company.
2. Wait for the next copy. It is not at the same moment.
3. Look for the company in the list.

Is the company there? Check its **brand** and its **time zone**. You choose them here.

<!-- end -->

## The company's screen

<!-- only: system -->

Click the **eye**, in the list, to see:

1. **Edit:** changes the details.
2. **Delete:** deletes the company.
3. **Legal obligations:** downloads the files the law asks for. It only appears for Brazil.
4. **Basic Information:** the names, the documents, the address, the time zone and the language.
5. **Brand:** the brand of the company.

![The company's screen, with the numbers 1 to 5](company-view-wide.png)

<!-- only: wfs -->

Click the **eye**, in the list, to see:

1. **Edit:** changes what can be changed here.
2. **Basic Information:** the name, the code, the time zone and the language.
3. **Brand:** the brand of the company.

![The company's screen, with the numbers 1 to 3](company-wfs-view-wide.png)

<!-- only: successfactors -->

Click the **eye**, in the list, to see:

1. **Edit:** changes what can be changed here.
2. **Legal obligations:** downloads the files the law asks for.
3. **Basic Information:** the names, the documents, the address, the time zone and the language.
4. **Brand:** the brand of the company.

![The company's screen, with the numbers 1 to 4](company-successfactors-view-wide.png)

<!-- end -->

## How to change a company

<!-- only: system -->

1. In the list, click the company's **pencil**.
2. Change what you want.
3. Click **Save**.

> You can't change a **gray** field here. It is the CNPJ/CPF, or something that comes from another system of your company.

<!-- only: wfs -->

In the list, click the company's **pencil** and follow the numbers in the picture:

1. **Blue message:** says which fields come from **{provider}**. They are **gray**.
2. **Brand Code:** the [Brand](#brand) of the company.
3. **Time Zone:** the time of the place.
4. **Default language:** the language of the emails. Leave **Inherit from the brand** to use the same as the brand.
5. **Save:** click here at the end. If you don't save, nothing changes.

> Do you want to change a **gray** field? Ask the people who take care of **{provider}**. Then the change appears here by itself.

![The screen to change the company, with the numbers 1 to 5](company-wfs-edit-wide.png)

<!-- only: successfactors -->

In the list, click the company's **pencil** and follow the numbers in the picture:

1. **Blue message:** says which fields come from **{provider}**. They are **gray**.
2. **Brand Code:** the [Brand](#brand) of the company.
3. **Default responsible CPF:** the CPF of the person responsible for what the system records by itself. Empty, the Holding's is used.
4. **Time Zone:** the time of the place.
5. **Default language:** the language of the emails. Leave **Inherit from the brand** to use the same as the brand.
6. **Save:** click here at the end. If you don't save, nothing changes.

> Do you want to change a **gray** field? Ask the people who take care of **{provider}**. Then the change appears here by itself.

![The screen to change the company, with the numbers 1 to 6](company-successfactors-edit-wide.png)

<!-- end -->

## Active or inactive?

<!-- only: system -->

At the end of the screen to change it, there is the **Status**:

- **Active:** the company works as usual.
- **Inactive:** **nobody in that company can clock in**. The people stay registered.

> **Be careful!** In Brazil, changing the Status is also recorded in the punching file of the law. Only use **Inactive** when the company has stopped working.

![The screen to change the company, with the Status marked](company-status-wide.png)

<!-- only: wfs successfactors -->

The **Status** comes from **{provider}**. Here it is gray.

- **Active:** the company works as usual.
- **Inactive:** **nobody in that company can clock in**. The people stay registered.

Is the company inactive when it shouldn't be? Talk to the people who take care of **{provider}**.

<!-- end -->

<!-- only: system successfactors -->

## Legal obligations

These are the files the law of Brazil asks for. The accountant or the inspector may ask you for one of them.

1. **Technical Certificate:** the paper that says the system follows the law. Click **Download**.
2. **Start date** and **End date:** the days you want in the AFD and in the report.
3. **Data Source File (AFD):** the punching file the inspector reads. Click **Download**.
4. **Punch report:** all the punches, to open in a spreadsheet. Click **Export CSV**.

In the report, you can choose **just one person**. And in **Fields**, click **Choose** to take out what you don't need.

![The Legal obligations window, with the numbers 1 to 4](company-legal-wide.png)

<!-- end -->

<!-- only: system -->

## How to delete a company

1. In the list, click the company's **trash can**.
2. The system asks if you are sure. Click **Confirm**.

> The system **does not let you** delete a company that has an [Organizational Unit](#organizational-unit) or a [Kiosk](#kiosk). In that case, change the Status to **Inactive**.

![The window that asks if you want to delete the company](company-delete.png)

<!-- end -->

## A punching rule for the whole company

Do you want to give the same rule to everyone in the company? Make an [Employees Group](#employees-group) of the type **Companies** and choose the company in it.
