# Where to start

This page shows **the right order** to register everything, until people clock in. Each box in the drawing is a screen of the system, except the clockin.it App, which each person uses.

## The path

Start at the top and follow the arrows. Click a box to open its explanation.

<!-- only: wfs successfactors -->

Your company uses **{provider}**, another system. The path is the same, but the boxes with **From {provider}** arrive ready: you only check them.

<!-- end -->

<div class="flow">
<section class="flow-part">
<h3>Start</h3>
<ol>
<li><a href="#holding">Holding</a> <span>The biggest box. Everything is inside it.</span> <em>Already there</em></li>
</ol>
</section>
<section class="flow-part">
<h3>Where people work</h3>
<ol>
<li><a href="#brand">Brand</a> <span>The name on the sign of the store.</span> <em class="flow-you">You create it</em></li>
<li><a href="#company">Company</a> <span>Who hires the people.</span>
<!-- only: system -->
<em class="flow-you">You create it</em></li>
<!-- only: wfs successfactors -->
<em>From {provider}</em></li>
<!-- end -->
<li><a href="#organizational-unit">Organizational Unit</a> <span>A part of the company.</span>
<!-- only: system -->
<em>Support creates it</em></li>
<!-- only: wfs successfactors -->
<em>From {provider}</em></li>
<!-- end -->
<li><a href="#department">Department</a> <span>A part of the unit.</span>
<!-- only: system -->
<em>Support creates it</em></li>
<!-- only: wfs successfactors -->
<em>From {provider}</em></li>
<!-- end -->
</ol>
</section>
<section class="flow-part">
<h3>Who works</h3>
<ol>
<li><a href="#employee">Employee</a> <span>Each person who works at the company.</span>
<!-- only: system -->
<em class="flow-you">You create it</em></li>
<!-- only: wfs successfactors -->
<em>From {provider}</em></li>
<!-- end -->
<!-- only: system successfactors -->
<li class="flow-optional"><a href="#schedule">Schedule</a> <span>The days and the hours of work.</span> <em>If you want</em></li>
<!-- only: wfs -->
<li><a href="#schedule">Schedule</a> <span>The days and the hours of work.</span> <em>From {provider} or you create it</em></li>
<!-- end -->
</ol>
</section>
<section class="flow-part">
<h3>The punching rule</h3>
<ol>
<li class="flow-optional"><a href="#geofence">Virtual Fence</a> <span>The place where people can clock in.</span> <em>If you want</em></li>
<li><a href="#employees-group">Employees Group</a> <span>Says how people clock in.</span> <em class="flow-you">You create it</em></li>
</ol>
</section>
<section class="flow-part">
<h3>Where to clock in: one of the two, or both</h3>
<ol>
<li><a href="../app/?lang=en#sign-in">clockin.it App</a> <span>On the phone or the computer of each person.</span> <em>Each person signs in</em></li>
<li data-or="or"><a href="#kiosk">Kiosk</a> <span>One device for everyone.</span> <em class="flow-you">You create it</em></li>
</ol>
</section>
<section class="flow-part">
<h3>Done!</h3>
<ol>
<li><a href="#punching">Time punches</a> <span>See who punched, at what time and where.</span> <em>Just look</em></li>
</ol>
</section>
</div>

## Before you start

1. Open the Web Admin. See how in [Signing in](#sign-in).
2. Change the Profile to **Full**, in the [User menu](#user-menu). In Basic, some buttons are missing, like Brand and Company.
3. In the menu on the left, click **Register**. The screens of the Web Admin are there.

![The menu on the left in the Full profile, with all the buttons](user-menu-left-full.png)

## Where people work

It is like one box inside another. That is why the order matters: the Company needs a Brand, and the Department needs an Organizational Unit.

<!-- only: system -->

1. [Holding](#holding): it already exists when you sign in. You don't need to change anything in it to start.
2. [Brand](#brand): create the first one. Do you have more than one store name? Create a brand for each.
3. [Company](#company): create it and choose its brand.
4. [Organizational Unit](#organizational-unit): ask **clockin.it support**. Only they create it.
5. [Department](#department): ask support too. Ask for both **together**, so you don't wait twice.

<!-- only: wfs successfactors -->

1. [Holding](#holding): it already exists when you sign in. You don't need to change anything in it to start.
2. [Brand](#brand): it **does not come** from {provider}. Do you need one more? Create it here.
3. [Company](#company): it arrives from {provider}. Check its **brand** and its **time zone**: you choose them here.
4. [Organizational Unit](#organizational-unit): it arrives from {provider}. Just check it.
5. [Department](#department): it arrives from {provider}. Just check it.

<!-- end -->

## Who works

<!-- only: system -->

6. [Employee](#employee): register each person and choose where they work. Leave **Punching** on **Enabled** for those who clock in.
7. [Schedule](#schedule): make it if you want people to see their hours in the app. Without a schedule, they clock in just the same.

> Register **the managers first**. This way, you can already choose the **Manager** of the other people.

<!-- only: wfs successfactors -->

6. [Employee](#employee): the people arrive from {provider}. Check that **Punching** is **Enabled** for those who clock in.
<!-- only: wfs -->
7. [Schedule](#schedule): does it come from {provider}? Then here you **only look**: to change it, change it in {provider}. It doesn't? **You create it** here. Without a schedule, people clock in just the same.
<!-- only: successfactors -->
7. [Schedule](#schedule): make it if you want people to see their hours in the app. Without a schedule, they clock in just the same.

<!-- end -->

## The punching rule

8. [Virtual Fence](#geofence): make it if people can only clock in at one place. It comes **before** the group, because you choose the fence in the group.
9. [Employees Group](#employees-group): create a group and turn on the way to clock in: **Punch Web**, **Punch Single Collector** (the person's phone) or **Kiosk Punch**.

Did you make a fence? In the group, choose **both things**: the fence, in **Geofences**, and what happens outside it, in **Location mode**. If one is missing, the fence does not work.

Is the rule the same for everyone? Make just one group, of the type **All Business Groups**.

> **Careful!** Don't skip step 9. At the start, everything is **off**: without a rule, **nobody clocks in**, even with everything registered.

## Where to clock in

10. [clockin.it App](../app/?lang=en#sign-in): each person signs in with their own account, on the phone or in the browser. The first time, they create a password. The code goes to the **email** in their record.
11. [Kiosk](#kiosk): create the Kiosk, choose the **group** from step 9 and connect the device. Register the **face** of each person too: that is how it knows who they are.

## Did it work?

12. [Time punches](#punching): ask someone to clock in and look for their name in the list. Is it there? Everything is ready!

Do you want to see who has not clocked in yet? Open the [Punching Report](#punching-report).

## Something new? Don't start over

<!-- only: system -->

- **A new person:** do only step 6. If the place where they work already has a group, the rule already applies to them. Do they use the Kiosk? Register their **face** too.
- **A new department:** start at step 5.
- **A new company:** start at step 3.
- **One more device:** do only step 11.

<!-- only: wfs successfactors -->

- **A new person:** they arrive from {provider}. If the place where they work already has a group, the rule already applies to them. Do they use the Kiosk? Register their **face** too.
- **A new company:** it arrives from {provider}. Check the brand and the time zone, in step 3, and the rule, in step 9.
- **One more device:** do only step 11.

<!-- end -->

## Someone can't clock in? Check this

- Is their **Punching** set to **Enabled**? See step 6.
- Is their rule **on**? See step 9. It is, and they still can't clock in? Look at the [Holding](#holding): what is set there beats the group.
- Are they, their department, their unit and their company **active**?
- Is it on the Kiosk? They need to be in the **group** of the Kiosk and have their **face** registered. See [Kiosk](#kiosk).
