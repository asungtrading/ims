# 11. Calendar and Analytics

<!-- sections written in docs-1117 · periods, Customers tab, risk, one customer added in docs-1117b · Calendar = dashboard.html (the first IMS screen) · Analytics = analytics.html -->
<!-- out of this chapter: the invoices, payments and bills themselves -> chapters 1 and 2 · My tasks tab -> chapter 6 · theme -> chapter 0 -->

This chapter is for everyone who uses IMS mode. The **Calendar** is the first IMS screen. **Analytics** is only for people with the `analytics` key.

- [The Calendar](#cal-start)
- [Month, Week and Day](#cal-views)
- [What the colours and chips mean](#cal-colors)
- [The Day view](#cal-day)
- [Tasks and notices](#cal-tasks)
- [Analytics](#an-start)
- [The periods](#an-periods)
- [The sales overview](#an-overview)
- [The Customers tab](#an-customers)
- [Customers at risk](#an-risk)
- [One customer](#an-customer)
- [The Products tab](#an-products)
- [The Channels tab](#an-channels)
- [The Website tab](#an-website)
- [What "net sales" means](#an-net-sales)
- [About these numbers](#an-gaps)
- [CSV, Print and PDF](#an-export)
- [The Operations tab](#an-operations)
- [The Reports tab](#an-reports)
- [Pick, preview and download a report](#an-reports-download)
- [Save and share a report](#an-reports-save)
- [Get a report by email on a schedule](#an-reports-schedule)

<a id="cal-start"></a>
## The Calendar
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**What it is**
The **Calendar** shows, day by day, what is due and what was paid:
- customer invoices that are due, and payments received from customers (with the `sales` key)
- supplier bills and charges that are due, and payments made to suppliers (with the `purchasing` key)
- tasks — things people wrote down for a date (everyone)

**Who**
Everyone who can sign in to IMS mode. You see the money parts your keys open. Without `sales` and `purchasing` you see tasks only.

**How**
1. Sign in. IMS opens on the **Calendar**. From another screen, press the Asung logo.
2. Use **‹** and **›** to move, and **Today** to come back to today.
3. **All branches** chooses one branch. It filters the customer side only — supplier bills have no branch.

**Good to know**
- Above the calendar, **Overdue — customers** and **Overdue — suppliers** show everything past its due date, also from months you are not looking at. Press an amount to list them.
- "n unpaid without a due date" counts supplier bills that have no due date, so they cannot sit on a day.
- Amounts in different currencies are shown separately — they are never added together.
- The supplier side shows bills and charges entered in IMS only. Bills from before October 30, 2026 are in QuickBooks.

<!-- SCREENSHOT: cal-start-1 · Calendar month view with overdue line, legend and a few chips -->

<a id="cal-views"></a>
## Month, Week and Day
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**What it is**
The calendar has three views. Choose one in the box next to **Calendar**.

| View | What you see |
|---|---|
| **Month** | The whole month, Sunday to Saturday. The calendar always opens in this view. |
| **Week** | Seven days, larger, nothing shortened |
| **Day** | One day as lists — everything on that day, in full (see [The Day view](#cal-day)) |

**How**
- Press a date number, or an empty spot in a day, to open that day in **Day**.
- **‹** and **›** move by a month, a week or a day, depending on the view.
- **Today** stays in the view you are in and moves to today.

**Good to know**
- The web address keeps the view and the date. You can bookmark it or send it to a colleague.

<a id="cal-colors"></a>
## What the colours and chips mean
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**Colours**
The legend at the top right:

| Colour | Meaning |
|---|---|
| **Paid** | Fully paid |
| **Part paid** | Some paid, some still owed |
| **Not paid** | Nothing paid yet — red border |
| **Overdue** | Past its due date and not fully paid — red border and red background |

**Customer chips**
One chip per day and currency. In bold: how many invoices are still open and how much is left. In grey: "+n paid" — invoices due that day that are already paid. "n overdue" counts the ones past due.
An overdue invoice stays on its own due date — it does not move to today.

**Supplier chips**
One chip per bill or charge, with its amount — and "left …" when part is paid. Press it to open the bill or charge.

**Payment chips**
- **Received** — customer payments received that day. "post-dated" marks a payment dated ahead.
- **Refunded** — refunds to customers that day.
- **Paid out** — payments made to suppliers that day.
- **Paid by deposit** — supplier bills paid that day from a deposit sent earlier (point at it to see which deposits).
- **Deposit sent** — prepayments (deposits) sent to suppliers that day. The part not yet used on a bill shows on the chip as "… unapplied" or "not applied". Deposits are recorded and applied on the supplier's page (see [Supplier deposits](02-purchasing.md#purch-deposits)).

**Good to know**
- Carried-over invoices (from before IMS) are included and marked **Carried over** in the lists.
- Customer credits are not shown as separate chips.
- A customer payment counts for the branch where it was taken.

<a id="cal-day"></a>
## The Day view
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**What it is**
The **Day** view lists everything on one day, in this order. You only see the parts your keys open.

| Part | What it lists |
|---|---|
| **Sales this day** | Net sales, orders, average order and the same day last year — only with the `analytics` key. **GP %** only with the `cost` key too. **With freight etc., before tax** adds freight and other lines. Press **Analytics** to open the full screen |
| **Tasks** | That day's tasks. **+ Task** adds one for that day |
| **Customer invoices due** | Each invoice due that day — **Invoice**, **Bill to**, **Branch**, **Total**, what is left |
| **Payments received** | Each customer payment that day (**Method**) |
| **Refunds** | Each refund that day (shown only when there is one) |
| **Supplier bills and charges due** | Each bill or charge due that day — **Kind**, **Number**, **Due**, **Amount**, **Left**, **State** |
| **Supplier payments** | Each supplier payment that day (**Paid against**, **Discount**) — including bills paid by a deposit |
| **Supplier deposits sent** | Each deposit sent to a supplier that day — **Supplier**, **Deposit**, **Amount**, **Applied** or **Not applied yet** |

**How**
Press a row to open the invoice, bill or charge on its own screen.

**Good to know**
- A long day shows the first 500 rows and says "Showing the first … of …".
- "Sales this day" uses the same meaning of net sales as **Analytics** (see [What "net sales" means](#an-net-sales)).

<!-- SCREENSHOT: cal-day-1 · Day view with Sales this day, Tasks and Customer invoices due -->

<a id="cal-tasks"></a>
## Tasks and notices
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**What it is**
A **task** is a note on a date for one or more people — for example "Customer A promised to pay on Tuesday" or "Delivery to Customer B on Thursday".
A **notice** tells a group something — for example "Dock door closed Friday". Each person who gets it reads it and presses **Got it**.

**Who — tasks**
- Anyone can make a task and give it to anyone — to one person or to several.
- You see the tasks you made and the tasks given to you. Managers and above see everyone's.
- The person who made it, anyone it is given to, and managers can change it or mark it done. On a task with several people, "Anyone on it can mark it done — it is done for everyone."
- Anyone on a task can add people. You can take yourself off; only the person who made it and managers can take someone else off.
- The person who made it and managers can delete it.

**Who — notices**
- Anyone can post a notice.
- The person who posts it is not one of its readers — it does not go to your own list.
- Only the person who posted it and managers can change it, close it, reopen it or delete it. The readers can only press **Got it**.

**How — make a task**
1. Press **+ Task** at the top, or the small **+** next to a date (it fills in that date).
2. **Type** is **Task**.
3. Fill in:
   - **Title** — what needs doing
   - **Date** — and **All day**, or untick it and give a time
   - **Assigned to** — press **+ Add a person…** for each person (up to 20 to start — an admin can change the limit; the list then says "Up to n people"). **×** next to a name takes that person off
   - **Category** — for example Payment promise, Call, Delivery, Other
   - **Linked to** — one thing it is about: a customer, supplier, sales order, purchase order, customer invoice or supplier invoice. Choose the kind, type to search, press the right one
   - **Notes**
   - **Email** — **Email the people newly added** is ticked each time the window opens. "Untick to add them quietly; it still shows on their calendar and My tasks (in WMS too)."
4. Press **Save**.

**How — post a notice**
1. Press **+ Task** at the top, or the small **+** next to a date.
2. For **Type**, choose **Notice** ("tell a group; each person presses Got it"). You choose the type only when you make it — a task cannot become a notice later, or the other way round.
3. Fill in:
   - **Title** — what people need to know
   - **Date** — where the notice sits on the calendar. People see the notice as soon as you post it, even if the date is later
   - **Send to** — pick a group. The number after each group is how many people are in it, not counting you:

     | Group | Who is in it |
     |---|---|
     | **All staff** | Everyone |
     | **Toronto** | Everyone who is not in the Edmonton group — admins and supervisors are always here |
     | **Edmonton** | People who work only in the Edmonton warehouse (not admins or supervisors) |
     | **Warehouse** | People with the **worker** role (warehouse staff), in both branches |
     | **Office** | Everyone who can open IMS screens |

     One person can be in more than one group. A notice goes to one group.
   - **Readers** — when you pick the group, everyone in it shows here by name, for example "12 people get this notice — take anyone off with ×, or add someone, before you save." Press **×** to take someone off, or **+ Add a person…** to add someone from outside the group. There is no limit on the number of readers. If you pick another group, the list starts again from that group
   - **Ends on** — optional. "After this day it leaves the lists of people who have not read it." It must be today or later
   - **Category**, **Linked to** and **Notes** as for a task. Write the whole message in **Notes** — it is shown in full
   - **Email** — **Email everyone in the group** is ticked. It emails the people on the **Readers** list
4. Press **Save**. The message says, for example, "Notice posted to Toronto (12)".

**How — read a notice (Got it)**
1. Open the notice — from the calendar, from **My tasks** in the [Action Centre](06-action-centre.md#action-my-tasks), from **Tasks** in WMS (see [Your tasks in WMS](04-wms.md#wms-tasks)), or from the link in the email.
2. Read it and press **Got it**. The message says "Marked as read".
3. It leaves only your list. The others still see it until they press **Got it** too.

**How — finish, reopen, delete**
1. Press the task or notice on the calendar.
2. On a task, **Mark done** finishes it. A done task is crossed out. **Reopen** opens it again.
3. On a notice, **Close notice** takes it off the lists of everyone who has not read it yet ("Notice closed"). **Reopen notice** opens it again. A notice does not close by itself when everyone has read it.
4. **Delete** removes it after you confirm.

**How — see who has read a notice**
- Open the notice. The person who posted it and managers see, for example, "1 of 3 read · not read yet: Staff C, Staff D", or "everyone has read it". The window also says "Posted by … to …", and "closed by …" or "ended" when that is so.
- On the calendar, the notice shows as **Notice ·** and its title, with the group and how many have read it (for example "Toronto · 1/3 read"). **Notice** is in bold while you have not read it.
- **Notices I posted**, below the calendar, lists your own notices from the last 30 days and any still open: **Notice**, **To**, **Posted**, **Ends**, **Read** (for example **1** / 3), **Not read yet** ("everyone" when all have read it), and whether it is open, closed or ended. Press a title to open it.

**How — change a notice**
1. Open the notice (you posted it, or you are a manager).
2. Change the title, date, **Ends on** or notes. Under **Readers**, press **×** to take someone off, or **+ Add a person…** to add someone. "Each person presses Got it — it leaves only their list. People added now get an email; who has read it stays as it is."
3. Press **Save**. The group stays as it was when the notice was posted.

**Email**
When you add someone else to a task, IMS sends them one email with a link to the task — only to the people newly added, and only when **Email the people newly added** is ticked. The message says "emailed …" after **Save**, or "not emailed" when you untick it. You never get an email for a task you give yourself.
A new notice emails each reader once, when **Email everyone in the group** is ticked. The email has the title, the date, the end date and the full notes, and a link to open it and press **Got it**. When you change a notice, only the readers you add get an email.
If their email address is not a company address, the email has only the link — the title, notes and date stay in IMS.

**Good to know**
- An open task whose date has passed shows in red. A notice never does — it has no due date.
- A closed notice, and a notice whose **Ends on** day has passed, are crossed out on the calendar.
- If you pass a task that someone gave you on to another person, it leaves your calendar after **Save** (unless you made it, or you are a manager) — the message tells you.
- Managers can choose **Everyone's tasks** or **My tasks** at the top.
- Your open tasks and the notices you have not read yet are also on the **My tasks** tab of the [Action Centre](06-action-centre.md#action-my-tasks), and under **Tasks** at the top of WMS screens (see [Your tasks in WMS](04-wms.md#wms-tasks)). Both red numbers count them.
- Managers can change the category list with **Edit list** (**Task categories**). A category in use cannot be deleted — switch it off instead.
- Tasks and notices do not repeat. Make a new one for the next date.

<!-- SCREENSHOT: cal-tasks-1 · New task box with Assigned to, Category and Linked to -->
<!-- SCREENSHOT: cal-tasks-2 · New notice box with Send to, the Readers list and Ends on -->
<!-- SCREENSHOT: cal-tasks-3 · Notices I posted below the calendar -->

<a id="an-start"></a>
## Analytics
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 ; ims-auth.js · BUILD nav v39 -->
<!-- who: manager, admin, accounting -->

**What it is**
**Analytics** shows company-wide sales: by month, by day, year against year, by branch, by brand and by customer. It has seven tabs: **Sales overview**, **Customers**, **Products**, **Channels**, **Website**, **Operations** and **Reports**. It reads all sales history from 2022. **Operations** counts from Nov 1, 2026 (see [The Operations tab](#an-operations)). **Reports** makes Excel and CSV files (see [The Reports tab](#an-reports)).

**Who**
People with the `analytics` key. The key is switched on person by person — admins and supervisors need it switched on too. **GP %** and cost show only to people who also have the `cost` key.
Without the key, the screen says "Analytics is not switched on for you".

**How**
1. In IMS mode, press **Analytics** on the menu (after **Action Centre**).
2. Press a tab.
3. Choose:
   - **Period** — see [The periods](#an-periods). **This month** is chosen when the screen opens (**Operations**: the last 7 days the first time).
   - **Branch** — **All branches** or one branch. **Website** has no branch filter.
   - **Brand** — type the brand's exact name, or leave **All brands**. **Website** and **Operations** have no brand filter.
4. Press **Show**.

**Reports** works differently: the boxes at the top are not there. It has its own period, filters and columns, and you press **Preview** instead of **Show** (see [Pick, preview and download a report](#an-reports-download)).

**Good to know**
- The branch filter covers all branches for everyone — it does not follow the branches you work in.
- The screen keeps each result for 5 minutes. Moving between tabs, or opening a customer and coming back, does not load again. The top right then says "cached · n min ago — Show to refresh". Press **Show** to read fresh numbers.

<a id="an-periods"></a>
## The periods
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**What you see**

| Period | From – to | Compared with |
|---|---|---|
| **This week** | Sunday to today | Last week, Sunday to the same weekday · the same week last year |
| **Last week** | Sunday to Saturday of last week | The week before · the same week last year |
| **This month** | The 1st to today | Last month, the 1st to the same day · last year, the same days |
| **Last month** | All of last month | The month before, all of it · the same month last year |
| **This fiscal year (from Sep 1)** | September 1 to today | The same days one year earlier |
| **Last fiscal year** | September 1 to August 31 | The same days one year earlier |
| **Last 12 months** | The 1st of the month eleven months back, to today | — |
| **This year** | January 1 to today | The same days last year |
| **Last year** | January 1 to December 31 of last year | The same days one year earlier |
| **All history (2022 –)** | The start of the history to today | — |
| **Custom months…** | A from month to a to month | — |
| **Custom dates…** | A from date to a to date — up to 93 days. A longer range is cut to the 93 days that end on the to date, with a note | The same number of days just before · the same days last year |

**Good to know**
- A week starts on Sunday. "The same week last year" is the week 364 days earlier, so it starts on a Sunday too.
- "Today" is today's date in Toronto.
- The fiscal year starts on September 1. **This year** and **Last year** are calendar years.
- Week and month periods count exact dates. Longer periods count whole months; the current month runs to today.
- The comparison lines sit under each number on the period cards — two lines for weeks and months, one line for years. Periods with no comparison show none.

<a id="an-overview"></a>
## The sales overview
<!-- screen: analytics.html · BUILD 2026-12-28 · an v21a -->
<!-- who: manager, admin, accounting -->

**What you see**

| Part | What it shows |
|---|---|
| Period cards | **Total sales**, **Orders**, **Average order** (and **GP %**) for the period you chose. **Total sales** is "CAD + USD sales + freight and service, before tax". Under each number, its comparison lines (see [The periods](#an-periods)) |
| **How total sales is made** | A table in three steps, with a **CSV** button: **Product sales in CAD** − **Credits (returns)** = **1. Net sales, CAD**; + USD sales at the Bank of Canada rate of each day = **2. Net sales incl. USD**; + **Freight, service, surcharge, order discounts** = **3. Total sales**. The charts and tables below use net sales in CAD (line 1) |
| Year to date | Net sales, orders and average order from January 1 to today, against last year to the same date. Not shown when the period is this year — the numbers would be the same as the cards above |
| **Net sales by day** | Shown when the period is about three months or shorter: a bar per day and a line for the same date last year. Weekend bars are faded |
| **Net sales by month** | A bar per month. The bar shades and the legend show which part of the history the month comes from: **2022 – Oct 2025**, **Nov 2025 – Oct 2026** or **IMS (Nov 2026 –)**. The current month is faded |
| **Year against year** | A line per year and a table, month by month. This month is cut to today, with the same days last year under it. "·" means no data |
| **By branch** | Net sales, share, orders and average order per branch |
| **Top brands** | The 20 largest brands, then all other brands together |
| **Sales billed in USD** | USD sales, kept out of the CAD net sales above: **USD product sales** ≈ **In CAD — Bank of Canada rate on each day**, then + **CAD net sales** = **Net sales incl. USD, in CAD**. Freight and other USD lines are noted apart. A table splits it by period of the history. Shown only when there are USD sales |
| **About these numbers** | Gaps in the data and where each period comes from (see [About these numbers](#an-gaps)) |

**How**
- Point at a bar to see its numbers: product sales, credits, net, freight etc., orders (and GP). The box stays on the screen near the edges.

**Good to know**
- Freight and service lines were not kept before November 2025. **Total sales** is compared with an earlier period only when both periods are from November 2025 on. Otherwise the comparison says "without freight" and compares line 2, and line 3 of the table says "no freight kept before Nov 2025".
- **Average order** is CAD net sales ÷ orders.
- **Not recorded** in **By branch** is sales with no branch in the older history — mostly credits. It is not added to Toronto. Its GP % says little.
- Opened on **This month** with all branches, the page first shows numbers counted a little earlier — "Counted at 12:44 · updating…" next to the filters — and replaces them with the current ones a moment later. **Show** always counts again.
- With a brand chosen, **Orders** counts the orders that contain that brand.
- For a week or a month, **By branch** and **Top brands** count the exact dates of the period.

<!-- SCREENSHOT: an-overview-1 · Sales overview with period cards, the How total sales is made table and Net sales by month -->

<a id="an-customers"></a>
## The Customers tab
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**What you see**

| Part | What it shows |
|---|---|
| Four cards | **Customers who bought** · **New customers** (first order ever) · **Returning customers** · **Lost customers** (bought in the comparison period, not in this one) — each against the comparison period |
| **Customers by net sales** | One line per head office, with its stores added in. Columns: **Net sales**, **Before**, **Change**, **Orders**, **Avg order**, (**GP %**), **Last order**. **New** marks a customer whose first order ever is in this period. The top 100, then **All other customers** |
| **Customers at risk** | Customers who usually buy regularly but have gone quiet (see [Customers at risk](#an-risk)) |
| **About these numbers** | Notes for this period, as on the sales overview |

**How**
1. Press the **Customers** tab. Choose the period, branch and brand, and press **Show**.
2. Press ▸ next to a head office to see each of its stores. Press ▾ to close.
3. Press a customer's name to open its page (see [One customer](#an-customer)).
4. Press **CSV** on a card to download it. The customer CSV has a row for each store under its head office.

**Good to know**
- The comparison period is the same as on the sales overview: the first comparison for a week or month (last week, last month), and last year to the same day for a fiscal or calendar year. **Last 12 months**, **All history** and **Custom months…** have none, so **Lost customers** says "needs a comparison period".
- The branch and brand choices apply to the ranking and to the bought, returning and lost counts. **New customers** counts the company's first product order, whatever branch or brand you choose.
- New-customer counts can read high: many orders from before November 2025 are not linked to a customer, so a customer's first linked order can look like a first order.
- Older history lines with no customer show in grey as **(no customer)**. They are not counted as customers.

<!-- SCREENSHOT: an-customers-1 · Customers tab: four cards, Customers by net sales with one head office opened (▾), Customers at risk -->

<a id="an-risk"></a>
## Customers at risk
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**What it is**
A list, worked out for today, of head offices that usually buy regularly but have gone quiet. It is the last card on the **Customers** tab.

**The rule**
A customer is at risk when all three are true:
1. They bought on at least **3 different days** in the last 12 months.
2. The days since their last order are more than **2 ×** their usual gap.
3. It has been at least **30 days** since their last order.

The **usual gap** is the middle value of the days between their order days in the last 12 months (half the gaps are shorter, half are longer). The list is sorted by net sales in the last 12 months, biggest first.

**What you see**
**Last order** · **Days since** · **Usual gap** · **Order days (12 mo)** · **Net sales (12 mo)** (· **GP %**). ▸ shows each store's last order and 12-month sales.

**Good to know**
- The list is for the whole company. The branch and brand choices, and the period, do not change it.
- The list is counted every night. The card title shows when: "counted … (Toronto, nightly)". The **At risk?** card on a customer's page shows the same time.
- Several orders on one day count as one order day.
- The screen shows up to 500 customers; the CSV has the same rows.

<a id="an-customer"></a>
## One customer
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**How**
1. On the **Customers** tab, press a customer's name — in **Customers by net sales**, in **Customers at risk**, or a store under ▸.
2. The customer's page opens in the same tab. Press **← All customers** to go back.
3. Press **Open customer card** to open the customer on the **Customers** screen in a new tab.

**What you see**

| Part | What it shows |
|---|---|
| Top line | The name · "head office · n stores" or "store of …" · **At risk** when the customer is on the risk list |
| First cards | **Net sales**, **Orders**, **Average order** (and **GP %**) for the period, with the same comparison lines as the sales overview |
| Second cards | **First order** (whole company · any branch) · **Last order** (n days ago) · **Usual gap between order days** (median · last 12 months) · **At risk?** |
| Chart | **All history** — net sales by month from the customer's first month. **Selected period** — the chosen period: up to about three months a bar per day with a line for the same date last year, longer periods a bar per month |
| **Brands they buy** | The customer's brands in the period: net sales, share, units (and GP %) |
| **Stores** | For a head office: every store, also stores that did not buy — net sales, before, orders, (GP %), last order ("never" if it never bought) |

**Good to know**
- A head office's page adds up all its stores. A store's page shows that store only — its usual gap and **At risk?** are counted for that store.
- The branch choice applies to the cards, the chart, the brands and the stores. It does not change the first and last order, the usual gap or **At risk?**. There is no brand choice on this page.
- **CSV** works on the chart, the brands and the stores.

<!-- SCREENSHOT: an-customer-1 · One customer: top line with At risk, two rows of cards, All history chart -->

<a id="an-products"></a>
## The Products tab
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**What it is**
The **Products** tab shows which products sell, how much of the sales comes from new products, and which products depend on a few customers or have stopped selling. Choose the period, branch and brand as on the other tabs; **Category** narrows it further.

**New products**
- A product's **launch quarter** is its quarter tag (for example Q3 2026). A product without the tag takes the quarter of its first receipt — such products show "No quarter tag — taken from the first receipt".
- **A product counts as new for** **1 quarter**, **2 quarters** or **4 quarters**, the launch quarter included. Pick one at the top of the tab.
- **New products sold** and **Customers who bought new products** show the new products' share of net sales and how many customers bought them. **Missing launch-quarter tag** lists products sold without a tag.

**What you see**

| Part | What it shows |
|---|---|
| **Products by net sales** | Rank, net sales, share, the period before, the rank before and **GP %** (with the `cost` key). **New** marks a new product. Click a product for its own page |
| **Brands** · **Categories** | The same by brand and by category |
| **Products that rely on a few customers** | Among the top 200 products, those where three customers buy most of it — with the **Biggest customer** |
| **Stopped selling** | Products that sold in the comparison period and not in this one. Pick a week, month or year period — "stopped products are found against the comparison period" |
| **Launch-quarter cohorts** | Net sales of each launch quarter's products, month by month since launch — "all history (the period above does not change this table)" |

**One product**
Click a product to see its net sales by month ("Faded bar = month so far"), the pack sizes it sold in (**Sold (packs)** and **Units (base)**), the branches and the customers who bought it in the period, with their **Last order**.

**Good to know**
- "Units are in base units (packs counted by their size)".
- Product GP counts only the cost that was matched to each sale.

<a id="an-channels"></a>
## The Channels tab
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**What it is**
The **Channels** tab splits net sales by where the sale was made: **Asung web** (asung.ca), **Aone web** (aonebeauty.com), **B2B** (orders entered by staff, counter and service orders), **POS** and **Unknown** (old history that cannot be told apart). The channels add up to the company total.

**What you see**
- A card per channel, with net sales, share and the change against the comparison period.
- **Net sales by month and channel** — the months stacked by channel.
- **By channel** — net sales, share, customers and GP (with the `cost` key) per channel. "Customers are counted once per head office · the total counts each customer once even if they bought in several channels."
- **Aone web** customers: **Customers who bought**, **Repeat buyers** and **Repeat rate**. A repeat buyer bought on Aone web in the period and has two or more Aone web orders in all. New and repeat buyers overlap, so they do not add up to the buyers. Aone customer numbers count from November 1, 2025.

**Aone web detail**
Press **Open Aone detail ›**. It takes a couple of seconds.
- **Aone web buyers by month** — new buyers and buyers who bought before, orders and average order.
- **Median days to 2nd order** and **Came back within … days** — "Share of new customers who placed a second Aone web order within 30, 60 and 90 days · · = not enough days yet." This table covers all history, whatever the filters.
- **Order size**, **Top brands**, **Top products** and **Where buyers are** (by province).

<a id="an-website"></a>
## The Website tab
<!-- screen: analytics.html · BUILD 2026-12-23 · an v17a -->
<!-- who: manager, admin, accounting -->

**What it is**
The **Website** tab shows how people use asung.ca and aonebeauty.com: who visits, what they look at and search for, and who visits without ordering. Pick the store at the top of the tab. The tab has no branch or brand filter. Visits from staff browsers are left out.

**The parts**

| Part | What it shows |
|---|---|
| **Overview** | **Visitors**, **Signed-in visitors**, **Accounts that ordered**, **Page views**, **Product views**, **Searches**, **Added to cart**, checkouts and orders, and **Visitors by day** |
| **Visitors** | Signed-in accounts: their views, cart adds, last order and whether they ordered in the period. Filter **Approved** / **Not approved** and **Never ordered** / **Ordered inside this period**. Click an account for its **Visit history (last 180 days)** |
| **Pages & products** | **Page groups**, **Top pages**, **Brands viewed**, **Products viewed** and **Collections viewed** — with **Bought within 14 days of viewing**. **Who viewed this product** lists the accounts. The page tables come first; over a long period the products follow a few seconds later ("Counting products…") |
| **Searches** | **What people searched for**, and **Searches worth a look** — searches that "Found nothing, or no product was opened after it" |
| **Where** | Accounts **In Canada**, by branch area, **By province** and **Top cities** |
| **Not ordering** | **Visited but did not order**, **Possible price watchers**, **Customers who stopped visiting** and **Customers who never visited** |

**Good to know**
- **One-look visits** are left out of the big numbers, the chart and the page and product lists. A one-look visit is a visitor who is not signed in, came from no other site, opens one or two product or collection pages and does nothing else that day. Most of these look automated. The grey "+n one-look" beside a number is how many were left out. On **Pages & products**, set **One-look visits** to **Counted in** to see the lists with them.
- **Overview** and **Pages & products** over a long period (**This fiscal year**, **Last 12 months**, **This year**, **All history**) open with figures counted early this morning, through yesterday: "Through … · counted …". Press **Show** to count through today. On **Pages & products**, picking one brand counts that brand through the same day, and it takes a few seconds.
- "An order on any channel counts (order date, invoiced or not)." for **Not ordering**.
- **Possible price watchers** are wholesale-approved accounts that view many products on many different days without ordering. Rows marked "Browsing pattern looks automated" or "Browsing pattern may be automated" may be a program, not a person.
- An email shows only for accounts that signed in. Aone web sales themselves are on the **Channels** tab.

<a id="an-net-sales"></a>
## What "net sales" means
<!-- screen: analytics.html · BUILD 2026-12-28 · an v21a -->
<!-- who: manager, admin, accounting -->

**Net sales** = product lines, after line discounts, before tax, in CAD — minus product credits.

**What is left out of net sales**
- Tax — nowhere on this screen.
- Freight, service, surcharge and order-discount lines. They show separately as **Freight, service, surcharge, order discounts**, and are in **3. Total sales** on the sales overview.
- Carried-over invoices (balances brought in when IMS started) — they are not sales.
- The parts of a combo — the combo line counts once.
- Invoices and credits in a currency other than CAD (listed under **About these numbers**).

**Dates**
- A sale counts on its invoice date.
- A credit counts on the credit's date — not on the date of the sale it returns.

**Orders and GP**
- **Orders** = orders with at least one product line. A document with only a credit is not an order.
- **Average order** = net sales ÷ orders.
- **GP %** uses only the sales whose cost is known. Cost is known for all history from 2022; a few sales lines have no cost — see [About these numbers](#an-gaps).

**Product not recorded (old system)**
The old system's sales reports kept some sales lines without a product. They show as one brand line, **Product not recorded (old system)**, from 2022 to October 2025 — about 5.25 million in all. Their sales and cost are exact; the product and brand are not known.

**Good to know**
- The Claude connector's sales summary uses the same meaning, so the two give the same net sales.
- The older history (before November 2025) has no freight lines, so for those months **3. Total sales** has no freight in it.
- **GP %** for several months together leaves the sales with no known cost out of both sides, the same as for one month.

<a id="an-gaps"></a>
## About these numbers
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**What it is**
The last card lists what is missing or different in the data for the period you chose, and a table of where each period comes from (**Period**, **From**, **To**, **What an order is**, **Cost**).

| Code | Meaning |
|---|---|
| `summary_empty` | The history summary is empty — everything before IMS invoices is missing. An admin needs to rebuild the Analytics summary |
| `summary_behind` | The nightly sales summary is behind — the later days are read live, so the figures are correct but the page is slower. An admin needs to check the nightly Analytics job |
| `brand_moved` | A product's brand was changed, so some brand totals from before IMS are still under the earlier brand. Sales totals are correct; only the split by brand is out of date. An admin needs to rebuild the Analytics summary |
| `no_data` | No sales data before this date |
| `cost_missing` | Months with no cost at all — GP is blank for them (cost key only) |
| `cost_partial` | Months where part of the sales has no cost — GP covers only the costed part (cost key only) |
| `old_sku` | History lines whose SKU is not an IMS product — counted under the brand on the line |
| `unrecorded` | Old-system lines kept without a product — shown as **Product not recorded (old system)** (see [What "net sales" means](#an-net-sales)) |
| `no_location` | Documents with no branch — shown as **Not recorded** |
| `usd_orders` | History orders from customers billed in USD — added as they are, not converted |
| `non_cad` | IMS lines in another currency — left out of sales |

**Good to know**
- The day chart lists its own notes under the chart in the same way.
- On the **Customers** tab a note may say that some orders were invoiced across two calendar years. When the range covers whole years such an order is counted once in each year, so the order count may be slightly high. Sales amounts are not affected.
- The time at the top right ("History summary built …") is when the summary of the older history was last rebuilt.

<a id="an-export"></a>
## CSV, Print and PDF
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**How**
- **CSV** on a card downloads that card's table — the same numbers as on the screen. Cost columns are in it only if you have the `cost` key.
- **Print / PDF** prints the whole screen. To make a PDF, choose "Save as PDF" as the printer.

**Good to know**
- Printing is always on white, also in the dark theme.
- **Reports** has no **Print / PDF** button. Download the file and print it from Excel.
- Codes that start with 0 and long numbers such as barcodes stay as they are when you open the CSV in Excel. This is so for every CSV you download from IMS.
- For a long list, or to choose the columns yourself, use [The Reports tab](#an-reports).

<a id="an-operations"></a>
## The Operations tab
<!-- screen: analytics.html · BUILD 2026-12-26 · an v20 -->
<!-- who: manager, admin, accounting -->

**What it is**
**Operations** shows, day by day, what happened in the business: orders coming in, work in the warehouse, changes to orders, money, POS and stock. Each item is a row, each day is a column, and the **Period** column on the right is the whole range. The newest day is on the right, next to **Period**.

**Who**
People with the `analytics` key — also for the lists behind the numbers, which show customer names, amounts and payments. There are no cost columns here.

**How**
1. In **Analytics**, press the **Operations** tab.
2. The first time you open it, the period is the last 7 days. Choose another period if you like — **This week**, **Last week**, **This month**, **Last month** or **Custom dates…**.
3. Choose **Branch** — **All branches** or one branch. There is no brand filter on this tab.
4. Press **Show**.

**What you see**
Six groups, one under the other:

| Group | Items |
|---|---|
| Coming in | **Orders in** · **New and returning customers** · **Web sign-ups and B2B applications** |
| Work | **Confirmed** · **Shipped** · **Open at end of day** · **Backorders** · **Backorder share of orders in** |
| Changes | **Changes after confirm** · **Shipped as first confirmed** · **Merges and splits** |
| Money | **Invoices** · **Credit notes** · **Payments received** |
| POS | **POS** |
| Stock and shipping | **PO receipts** · **Transfers** · **Stock adjustments** · **Freightcom shipments** |

- An item's row shows its first column. Press **▸** to open the rest of its columns (for example **Orders in** by store, or **Open at end of day** by stage). Every item starts closed. **Expand all** and **Collapse all** open or close every item.
- **Orders in**, **Confirmed**, **Shipped** and **Open at end of day** show the value under the count, in green. **Orders**, **Amount** and **Both** above the table choose what you see; it starts on **Both**. Rows without a value stay as they are.
- The value is before tax and after line discounts, in CAD. Freight, charges and order discounts are not in it. USD orders are counted but not in the value — open the row to see **USD orders (not in value)**.
- **Orders in** and **Confirmed** show what those orders are worth now, backorder parts included. **Shipped** shows the value of what went out that day, not of the whole order.
- Rest the pointer on **ⓘ** next to an item to read exactly what it counts.
- Notes under the table say what to keep in mind for the period you chose.

**Open at end of day** counts the warehouse orders still open when the day ended (today: right now), under the same status names **Sales Orders** uses. Press **▸** to see the stages:

| Row | What it means |
|---|---|
| **Confirmed — waiting for stock** | A backorder, pre-order or hold is still open on the order |
| **Confirmed — ready to release** | Nothing is waiting and stock is reserved — the order can be released |
| **Confirmed — no stock reserved** | Nothing is reserved for the order. Many are older backorder orders whose lines a newer order has taken over; IMS closes them overnight once the newer order has shipped |
| **Released to WMS** | Sent to the warehouse, not started |
| **Working** | The warehouse is picking or packing it |
| **Finalized** | Finalized, waiting for **Ship & invoice** |

The six stages add up to **Open orders**. With **Amount** or **Both**, each stage also shows its value: what is on the orders before tax and after line discounts, in CAD. A backorder line that a newer order took over counts in the newer order only. USD orders are counted but left out of the value.

IMS saves this row every night, just after midnight: the orders that were open, their stage, their value and their branch. A saved day does not change afterwards, even when its orders are split, moved to a newer order or sent to another branch. Days before the first saved night, and any night that was missed, show their value in *italic*: it was read from the orders later and can be lower than it was that night. Their counts are not affected.

**The chart beside the table**
Click a row name to chart it: a bar per day and the period total. If the row is opened with **▸**, its breakdown shows as lines. A row with a value has two charts, the count and the value; **Orders** or **Amount** leaves one. Click another row name to chart that one. "Click a row name to chart it · a day's number to see its list."

**The list behind a number**
1. Press a number in a day column (it turns blue when you point at it). A window lists the orders, customers, lines or documents behind it — "Click a blue number to see that day's list."
2. Each row links to its screen (the sales order, invoice, credit note, payment, receipt, transfer, adjustment or customer). The link opens in a new tab, so Analytics stays as it was.
3. The total at the top is the number you pressed. **CSV** downloads the list.
- Press a value to list that day's orders with each order's value. The list behind a count shows the value in its last column too.
- The **Period** column has no list. Zero, empty and "—" cannot be pressed.
- A list shows up to 1,000 rows: "Showing the first 1,000 of …". The total still counts them all.
- The list behind **Open at end of day** has an **Open for (days)** column — how long each order had been open by that day, from the day it was made: **same day** (green), 1 to 3 days (amber), more (red), as on **Sales Orders**. The oldest orders come first.

**Good to know**
- Operations counts from **Nov 1, 2026**. An earlier start is cut: "Counted from Nov 1, 2026 — the IMS has no operations record before that." A period longer than 93 days is cut to the 93 days ending on its last day.
- The numbers are counted when you open the tab. Today's column says **today** and keeps moving: "Today is still in progress — its numbers will keep moving".
- *Italic* in **Open at end of day** means approximate. When only the value is italic, the day was not saved that night: "Value is approximate — read from the orders later, so it can be lower than it was that night". When the count is italic too, the day is before Nov 20: "Approximate — worked out from timestamps (before Nov 20, 2026)".
- "—" means there is no number for that day. **Wholesale approved** is recorded from Dec 7, 2026: "Wholesale approvals are recorded from Dec 7, 2026 — earlier days show —".
- Web sign-ups and wholesale approvals are read from Shopify once a day, early in the morning. Today's account numbers fill in after the next morning: "Sign-ups and wholesale approvals are read from Shopify once a day — account numbers fill in after the next morning's 05:10 read".
- **Wholesale approved** counts asung.ca accounts on the day the wholesale tag was first put on them — by staff or by the sign-up app. Staff accounts and aonebeauty.com accounts are not counted.
- With a branch chosen, an order counts for the branch it is in now. If an order is moved to another branch, the earlier days' branch numbers change; the all-branches total stays the same. **Web sign-ups and B2B applications** have no branch.
- Some days can still change later: **Backorder share of orders in** is counted on the day the order came in, and **Shipped as first confirmed** can move when something happens to an order after it shipped.
- When a newer order takes over a backorder line, its units and value count in the newer order only — also in **Backorder share of orders in**. The number of orders does not change.
- Values are read from the orders as they are now, so a past day's value changes when its orders are edited or a newer order takes over their backorder lines.
- A changed quantity on a line is not recorded yet, so it does not show under **Changes after confirm**.
- **CSV** at the top downloads the whole table, one row per item column.

<a id="an-reports"></a>
## The Reports tab
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**What it is**
**Reports** makes a file for you: pick the columns you need and download them to Excel or CSV. The other tabs are for looking; **Reports** is for taking a list away.

**Who**
People with the `analytics` key. Some parts need one more key. Without it, they are not on the screen at all:

| Key | What it opens |
|---|---|
| `cost` | Cost columns: **COGS**, **Gross profit**, **GP %**, and in **Purchases** the unit cost, **Amount** and **Currency** |
| `purchasing` | The **Purchases** button, and the columns **Received in period (each)** and **Last received** in **Products** |
| `sales` | The backorder columns in **Products** |

**Which report do I need?**

| Button | One line is | Use it when you ask |
|---|---|---|
| **Sales by invoice** | One product on one invoice, with the invoice number, order number and date. A credit is a minus line | When was it bought, and on which invoice? |
| **Sales by customer** | One customer and one product — all invoices in the period added together. Tick **Month** for one line per month | What does this customer buy, and how much? |
| **Products** | One product — what sold in the period, and stock and backorders now | How much does it sell, and how much is left? |
| **Purchases** | One product on one PO (**One line per**: **PO line**), or one product with all its POs together (**Product**) | What did we buy, at what price, and what has not come yet? |

<!-- SCREENSHOT: an-reports-1 · Reports tab: the four report buttons, the filters and the Columns box -->

**Good to know**
- **Net sales** is the same in **Sales by invoice** and **Sales by customer** when you pick the same period and filters and leave **Credits** on **Included as minus lines**. The quantities can differ: **Quantity** takes returned units off, **Qty sold (each)** does not.
- **Quantity** is as on the invoice — a pack stays a pack. Tick **Units (each)** to count single units.
- **Invoice date** is the date of the invoice. On a credit line it is the credit date. **Order date** and **Customer PO** are there too, but not ticked at first. **Customer PO** is empty for sales before November 2025.
- Sales in USD are never added to the CAD numbers. The Excel file lists them on their own sheet, **USD sales**. The CSV file does not have them. In **Purchases**, each currency has its own total line.
- **Received (each)** is blank on POs made between November 2025 and the move to IMS. What arrived on them was not recorded — blank does not mean zero. **known only** beside a total means it adds only what was recorded.
- A line of the type **Cost only** is a cost with no invoice or credit line to sit on, for example stock put back for a credit that was cancelled later. It has no sales. You see it only when a cost column is ticked.
- Sales go back to February 2022. POs from before IMS have no warehouse on record, so picking a warehouse leaves them out.

<a id="an-reports-download"></a>
## Pick, preview and download a report
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**How**
1. In **Analytics**, press **Reports**, then the button of the report you need.
2. Choose what goes in it:
   - **Period** — a named period, or **Pick dates…** for your own dates. In **Purchases** this box is called **Order date**: it looks at the day the PO was made.
   - **Warehouse**, **Brand** and **Supplier** — leave them as they are for everything.
   - **Customer** (the two sales reports) — type two letters or more and pick from the list. A head account brings all its stores; a store brings only that store.
   - **SKUs** — paste a list, one SKU per line, up to 2,000.
   - **Credits** (**Sales by invoice**) — **Included as minus lines**, **Left out** or **Only credits**.
   - **Only products sold in this period** (**Products**) — untick it to add products that only have stock or backorders.
   - **Only what is still to come** (**Purchases**) — ticking it changes a named period to all dates. Pick another period if you want fewer.
3. Under **Columns**, tick what you need. **All** ticks everything; **Usual ones** goes back to the start. Rest the pointer on a column name to read what it counts.
4. Press **Preview**. You see the first 50 lines, and the totals of the whole report above them.
5. Press **Download Excel**. Press **CSV** only when another program needs a CSV file.

**A long period**
**Sales by invoice** and **Sales by customer** read a long period in parts and make one file from them.
- The screen counts along: "Reading part 2 of 6 — …". Keep the tab open until the file is saved.
- **Stop** ends it. No file is made.
- **Preview** then shows only the newest part and says so. The download has the whole period.
- If the file has more lines than one Excel sheet can hold (1,048,576), it goes on in a second sheet. A CSV that long does not open completely in Excel — use **Download Excel**.

**When it does not work**

| The screen says | What to do |
|---|---|
| "Another report is running — waiting for it…" | Wait. One report runs at a time for the whole company, and IMS tries again by itself |
| "Another report is running right now. Try again in a few seconds." | Press the button again a little later |
| "It took too long, so nothing was read. …" | Try again in a minute, or pick a shorter period |
| "This report has … rows and the limit is …" | Pick a shorter period, a brand or a supplier |
| "… SKUs not found: …" | The other SKUs are in the report. Check the ones listed — the full list is in the Excel file |
| "Reports are switched off for now. Try again later." | Try again later |

**Good to know**
- When you change something after a preview, press **Preview** again to see it. A download always uses what is picked now.
- Stock and backorder numbers are the numbers now, not at the end of the period, and can be a few minutes old. The line under the preview says when they were counted: "stock counted …", "backorders counted …".
- The Excel file has a last sheet, **About this report**: the period, the filters, the totals, when it was counted and what each column means.
- Codes that start with 0, long barcodes and French letters stay as they are. In a CSV file such a code is written as `="00123"` so that Excel does not change it. If another program shows it that way, use the Excel file.
- The period and filters stay when you press another report button.

<a id="an-reports-save"></a>
## Save and share a report
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**What it is**
Save the choices you use often, and open them again with one click. Only the choices are saved — the report, period, filters and columns. The numbers are counted again each time.

**How**
1. Pick the report, period, filters and columns.
2. Press **Save this report…**, type a **Name**, and tick **Share with everyone** if your colleagues should see it too.
3. Press **Save report**.
4. To open it later, choose it in **Saved reports**. Yours are under **Mine**; the others are under **Shared by colleagues**.

<!-- SCREENSHOT: an-reports-save-1 · the Saved reports bar with one of your own reports open -->

**Change it**
- **Changed** appears when what is picked no longer matches the saved report. Press **Save changes** to keep it, or **Save as new…** to keep both.
- **Rename / share** changes the name, or switches sharing on or off.
- **Delete** removes it. IMS asks first.
- **Close** closes the saved report. What you picked stays.

**Good to know**
- A named period such as **Last month** always means the day you open it: in March it is February. Dates you picked yourself stay the same.
- A new report is only for you until you tick **Share with everyone**. Shared means everyone who can open **Reports**; **Purchases** reports show only to people with the `purchasing` key.
- Only the person who made a report can change or delete it. To use a colleague's report your own way, open it and press **Save as my own…**.
- If you may not see some of its columns, they are left out: "Some columns are left out because you do not have permission to see them."
- If a customer, supplier, brand or warehouse it filters on was deleted, IMS tells you. Pick it again, or press **Clear this filter**. Until then you cannot preview or download.
- You can keep up to 50 saved reports.

<a id="an-reports-schedule"></a>
## Get a report by email on a schedule
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**What it is**
IMS can email you and your colleagues when it is time to look at a saved report. **The email has the report's name, its dates and a link — never the numbers.** Press the link and the report opens in IMS (you must be signed in).

**How**
1. Open one of your own saved reports and press **Schedule**. For a colleague's report, press **Save as my own…** first.
2. **Send** — **every day**, **on days of the week** or **once a month**. Then the time, in steps of 30 minutes. It is **Toronto time**.
3. **To** — **Me**, and the colleagues you tick. Only people who can open the report are in the list.
4. Press **Send me one now** to see the email first. It goes only to you.
5. Press **Save schedule**. The screen says when the next email goes out.

<!-- SCREENSHOT: an-reports-schedule-1 · the Schedule box with Send, To, Schedule is on and the buttons -->

**What the reader sees**
- The email comes a few minutes after the time you picked.
- The dates are fixed on the day the email goes out. A **Last month** email sent in March always opens February, even if it is opened in April.
- The numbers are counted when the link is opened. If someone opens it late, credits and other changes since then are in it.
- Everyone sees the report with their own keys. **no cost columns** beside a name means that person opens it without the cost columns.
- Do not put anything private in the report's name — it is in the email. An address that is not @asung.ca gets only the link, without the name and dates.

**Stop it**

| You want to | Do this |
|---|---|
| Stop getting a report | **Reports** → **Schedules** → **Stop sending to me**, and press it again to confirm |
| Pause your own schedule | **Schedule** → untick **Schedule is on** → **Save schedule** |
| Remove your own schedule | **Schedule** → **Delete schedule**. The saved report stays |
| Delete the saved report | **Delete**. If it has a schedule, IMS asks again — **Delete both** removes the two together |

**When a schedule is paused**
"Paused" at the top of the **Schedule** box means no email goes out until you fix it.
- "Paused: something this report filters on was deleted. …" — IMS also emails you. Open the report, pick the filter again, press **Save changes**, then open **Schedule**, tick **Schedule is on** and press **Save schedule**.
- "Paused: nobody is left to send it to." — tick **Me** or a colleague, tick **Schedule is on** and press **Save schedule**.

**Good to know**
- One schedule sends at most one email a day. If you change the time after today's email went out, the new time starts the next day.
- **once a month** on day 29, 30 or 31 goes out on the last day of a shorter month.
- A saved report has one schedule. For a second time, save the report under another name. One person can keep 20 schedules, and one schedule can go to 20 people.
- If IMS could not send on time, it still sends within 6 hours. After that it skips that email — **Last** in the **Schedule** box says so.

<!-- rulings: 1325, 1337, 1303, 1305, 1306, 1307, 1308, 1311, 1313, 1314, 1315, 1316, 1317, 1318, 1319, 1320, 1321, 1274, 1275, 1277, 1281, 1282, 1283, 1284, 1285, 1286, 1287, 1288, 1289, 1290, 1291, 1292, 1293, 1294, 1295, 1296, 1297, 1299, 1300, 1301, 1302, 714, 1636, 1637, 1638, 1639, 1708, 1709, 1710, 1736, 1737, 1738, 1739, 1740, 1741, 1742, 1743, 1744, 1745, 1746, 1747, 1748, 1749, 1750, 1755, 1756, 1887, 1888, 1889, 1890, 1891, 1892, 1893, 1894, 1895, 1896, 1897, 1898, 1899, 1900, 1901, 1902, 1903, 1904, 1905, 1906, 1907, 1908, 1909, 1910, 1911, 1912, 1913, 1929, 1930, 1931, 1932, 1933, 1522, 1523, 1524, 1561, 1564, 1567, 1613, 2233, 2234, 2241, 2297, 2299, 2300, 2301, 2303, 2304, 2305, 2306, 2307, 2308, 2309, 2310, 2312 -->
