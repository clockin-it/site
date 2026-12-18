# Company

The Company is **who hires the people**. In Brazil, each one has its own **CNPJ**. It is inside a [Brand](#brand).

> An **HR Admin** can create, change and delete. Someone in **HR** can only look. Can't find the button? Change the Profile to **Full** in the [User menu](#user-menu).

## How to open it

1. In the menu on the left, click **Register**.
2. Click **Company**.
3. Done! The list of companies is open.

![The Company button, in the menu on the left](company-open.png)

## The list of companies

1. **Description:** type the name of the company here to look for it.
2. **Create:** makes a new company.
3. **Pencil:** changes the company.
4. **Eye:** shows everything about the company.
5. **Trash can:** deletes the company.

![The list of companies, with the numbers 1 to 5](company-list-wide.png)

## How to create a company

Click **Create** and follow the numbers in the picture. The fields with **\*** are required.

1. **Localization:** **BRA** is Brazil. **GLB** is any other country. This field didn't appear? Go to the next one.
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

## The company's screen

Click the **eye**, in the list, to see:

1. **Edit:** changes the details.
2. **Delete:** deletes the company.
3. **Legal obligations:** downloads the files the law asks for. It only appears for Brazil.
4. **Basic Information:** the names, the documents, the address, the time zone and the language.
5. **Brand:** the brand of the company.

![The company's screen, with the numbers 1 to 5](company-view-wide.png)

## How to change a company

1. In the list, click the company's **pencil**.
2. Change what you want.
3. Click **Save**.

> You can't change a **gray** field here. It is the CNPJ/CPF, or something that comes from another system of your company.

## Active or inactive?

At the end of the screen to change it, there is the **Status**:

- **Active:** the company works as usual.
- **Inactive:** **nobody in that company can clock in**. The people stay registered.

> **Be careful!** In Brazil, changing the Status is also recorded in the punching file of the law. Only use **Inactive** when the company has stopped working.

![The screen to change the company, with the Status marked](company-status-wide.png)

## Legal obligations

These are the files the law of Brazil asks for. The accountant or the inspector may ask you for one of them.

1. **Technical Certificate:** the paper that says the system follows the law. Click **Download**.
2. **Start date** and **End date:** the days you want in the AFD and in the report.
3. **Data Source File (AFD):** the punching file the inspector reads. Click **Download**.
4. **Punch report:** all the punches, to open in a spreadsheet. Click **Export CSV**.

In the report, you can choose **just one person**. And in **Fields**, click **Choose** to take out what you don't need.

> Do you want the whole AFD, from the first day? Leave both dates **empty**.

![The Legal obligations window, with the numbers 1 to 4](company-legal-wide.png)

## How to delete a company

1. In the list, click the company's **trash can**.
2. The system asks if you are sure. Click **Confirm**.

> The system **does not let you** delete a company that has an [Organizational Unit](#organizational-unit) or a [Kiosk](#kiosk). In that case, change the Status to **Inactive**.

![The window that asks if you want to delete the company](company-delete.png)

## A punching rule for the whole company

Do you want to give the same rule to everyone in the company? Make an [Employees Group](#employees-group) of the type **Companies** and choose the company in it.
