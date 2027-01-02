# 6. Action Centre

<!-- sections 1-8 written (manual-6 · docs-1106 added Pickups not scheduled · docs-1117 added My tasks · doc-1216b added Health — its own screen, last) · one section per tab, in the order of the tabs -->
<!-- out of this chapter: the work itself stays in its own chapter — sales orders and customers -> chapter 1 · stock adjustments -> chapter 3 · POS -> chapter 5 -->

<a id="action-start"></a>
## What the Action Centre is
<!-- screen: manager-list.html · BUILD 2027-01-02 · ml v1.25 ; ims-chat.js · BUILD 2027-01-01 · chat v1 -->
<!-- who: manager, sales -->

**What it is**
The **Action Centre** collects things to look at: Finalized orders that have not left, sales that went out without stock in the books, unpaid pay-now invoices, POS sales not finished, counter orders, new customers, Freightcom pickups that are not scheduled and orders from the customer portal. It also lists the tasks assigned to you (**My tasks**). It shows them; the work is done on the usual screens.

**Who**
Everyone who works on sales orders can open it. Managers and above: **Mark checked…** on **Sold without stock**.

**When**
Once a day. Sales staff start with **Order follow-up**.

**How**
1. In IMS mode, press **Action Centre** on the menu (after **Inventory ▾**).
2. Press a tab. The red number on a tab is how many are waiting.
   Only tabs with something waiting show in the row, and **Order follow-up** is always there. The others are under **More ▾**, with **Counter orders**. When something comes in, the tab moves out to the row by itself. The numbers are counted again every 2 minutes and when you come back to the window. A **?** means the number could not be read: press the tab to look.
   The **Action Centre** item on the menu also shows a red number: everything waiting in all branches, except **Order follow-up**. It is hidden when nothing waits and refreshes every 2 minutes.
3. **All branches** chooses one branch.
4. Click an order, invoice or customer to open it on its own screen.

**The tabs**
- [Order follow-up](#action-follow-up)
- [Reply to customers](#action-customer-emails)
- [Enter deposits](#action-deposits)
- [Sold without stock](#action-sold-short)
- [Unpaid at hand-over](#action-unpaid)
- [POS not finished](#action-pos)
- [Counter orders](#action-counter)
- [New customers to review](#action-new-customers)
- [Pickups not scheduled](#action-pickups)
- [My tasks](#action-my-tasks)
- [Portal orders](#action-portal-orders)

<!-- SCREENSHOT: action-start-1 · Action Centre with the tabs and their badges -->

<a id="action-follow-up"></a>
## Order follow-up
<!-- screen: manager-list.html · BUILD 2027-01-02 · ml v1.25 ; ims-chat.js · BUILD 2027-01-01 · chat v1 -->
<!-- who: sales, manager -->

**What shows here**
Orders that are **Finalized** but have not left, with the reason and whose turn it is. This tab opens first.

At the top are four boxes. Press a box to see its list below.

| Box | What is in it |
|---|---|
| **Reply to customers** | Customer emails with no reply seen — see [Reply to customers](#action-customer-emails) |
| **Enter deposits** | Money that came in but is not in IMS — see [Enter deposits](#action-deposits) |
| **Move orders along** | Orders where the next step is ours: ship a paid order, arrange the shipping of an order on terms, send the pro forma, or check an order IMS could not work out |
| **No payment yet** | Orders waiting for the customer's payment |

The first three are **For us to do**. The last one is **Waiting for the customer**.

**Late and Very late**
Late ones come first in each list. Days are business days: weekends and holidays are not counted.

| | Late | Very late |
|---|---|---|
| A customer email | 1 day | 2 days |
| A deposit, or an order where the next step is ours | 2 days | 4 days |
| A customer's payment | 5 days | 10 days |

An order shows in **Move orders along** after 1 day and in **No payment yet** after 3 days. Before that, it is only under **All Finalized**.

The days count from the day the wait began. For **No payment yet**, that is the day the pro forma was last sent to the customer. For a paid order, it is the day the payment was entered. So when you send the pro forma again, the order leaves **No payment yet** and comes back after 3 days if nothing is paid.

- **All Finalized** — every Finalized order that has not left.
- **Put off** — orders with a later date to look again.
- **Mine only** — only the orders assigned to you.
- The tab's red number counts the orders to look at, the customer emails that are waiting and the deposits not entered.

**When**
Open it every morning.

**How**
1. Press **Reply to customers**, then **Enter deposits**, and clear those lists.
2. Press **Move orders along**. The bold line under **What to do** is the next step, and the line below it is the reason. Press **Open order** and do it.
3. Press **No payment yet** and contact the late ones first.
4. Press **Follow up…** (or **Change…**) to record what you did.
5. Choose **Who looks after it**, pick **Look again on**, and write a **Note**. You do not need all three.
6. Press **Save**. With a later date, the order moves to **Put off** and comes back on that day — or sooner if it becomes our turn.

**Good to know**
- **Customer wrote — reply first** — the order has a customer email with no reply. Answer it before you do the next step.
- **The day to look again has come** — someone set this date. Look at the order again.
- **Chat** under the reason is the latest Google Chat message about the order. Press **Read chat** to read the whole conversation (see [Google Chat about an order](01-sales.md#sales-order-chat)). Talking about an order in chat does not take it off this list.
- **Last touched** — who last worked on the order, by chat or email. Orders someone worked on today or on the last business day are lower among equally late ones.
- "IMS is not reading Google Chat right now" — newer messages are missing. Look in Google Chat.
- Payments are only what has been entered in IMS. An e-transfer that came in but is not entered shows in [Enter deposits](#action-deposits). Once the payment is entered, the order moves to **Move orders along**.
- When one customer has several Finalized orders, the money is compared with all of them together ("2 orders together"). A payment made for one order that covers it in full counts for that order only.
- Follow-up notes are for staff. They do not email the customer and do not make a task.
- "… changed this while you had it open" — someone else saved first. Your text stays in the window; press **Save** again to put yours in its place.
- Who can save: everyone who can change sales orders. With view only, there is no **Follow up…** button.

**The morning post in Google Chat**
On business days at 8:30 a.m. branch time, IMS posts a short list in two kinds of rooms:
- **Branch: Toronto** and **Branch: Edmonton** — that branch's orders to follow up and the number of customer emails with no reply. You see the same orders and emails on this tab when you choose the branch.
- **Accounting: E-Transfer Payment** — deposits that are not entered in IMS.

Press an order number to open the order, or **Open the list**. When there is nothing to follow up, there is no post that day. If you reply under the post, write the order number: IMS keeps your reply on that order. A reply with no number is not kept on any order.

<a id="action-customer-emails"></a>
## Reply to customers
<!-- screen: manager-list.html · BUILD 2027-01-02 · ml v1.25 -->
<!-- who: sales, manager -->

**What shows here**
Customer emails with no reply seen. They are in the first box on the **Order follow-up** tab. Late ones come first. Among equally late ones, possible changes and cancellations come first, then emails that say a payment was sent, then the rest. The oldest is first in each.

IMS reads the mail sent to **info@asung.ca**, **info@aonebeauty.com** and **payment@asung.ca**. It does not read your own mailbox.

An email from a customer's saved address shows here even when Gmail put it in Spam. An email from an address that is not saved on any customer and names no order does not show. Look in the Spam folder now and then.

**When**
Every morning, before you ship anything.

**How**
1. Press **Read** to see the start of the email. **Open in Gmail** opens the whole email.
2. Answer in Gmail. **Keep info@asung.ca (or info@aonebeauty.com) in Cc**, so IMS sees your reply. The email then leaves the list by itself in a few minutes.
3. If you called, or replied without info@ in Cc, press **I replied**.
4. If it needs no answer, press **No reply needed**. Pressed by mistake? Press **Undo**.
5. If no order is shown, press **Pick order…** and choose the order.
6. A yellow box says the address is not in the customer's contacts? If the person is from this customer, press **Add to contacts…**, check the name and press **Save**. If not, leave it and answer the email.

**Add to contacts**
- IMS then knows the customer in the next email from this address, even when the email has no order number.
- **Also send invoices and pro formas to this address** is off. Tick it only when this person must get documents. Read the line below it: when nobody is ticked yet, the documents go to the default contact, and ticking only the new address stops that.
- When the order is marked **Guessed**, the customer is a guess too. Check that the person is from that customer. **Save** also marks the order as right. If the order is wrong, press **Not this order** first.
- Not sure who the person is? Call the customer at the phone number in IMS, not the number in the email.

**Good to know**
- **May be a change request** and **Says payment was sent** are only a guess from the words. IMS does not change the order and does not enter the payment. You do that.
- **Guessed** — IMS chose the order from the sender or a nearby number. Press **Yes, this order** or **Not this order**.
- An email shows only when it comes from an address on a customer's contacts, or from someone at a known order. An email from a new address with no order number is not on this list — look in the mailbox too.
- When the customer writes again, the email comes back to the list.
- "IMS is not reading the shared mailboxes right now" — newer emails are missing. Look in the mailbox.
- **Ship & invoice** also warns you when an email about the order is waiting (see [Ship & invoice](01-sales.md#sales-ship-invoice)).

<a id="action-deposits"></a>
## Enter deposits
<!-- screen: manager-list.html · BUILD 2027-01-02 · ml v1.25 ; so.html · BUILD 2027-01-01 · so dep v1 · csv0 · dk2 -->
<!-- who: sales, accounting, manager -->

**What shows here**
Interac e-transfers that came in but have no payment in IMS. They are in the second box on the **Order follow-up** tab. Without a payment in IMS, a paid order keeps waiting.

IMS reads the Interac notice sent to **payment@asung.ca**. It shows the amount, the sender, the date and the reference number. It never enters the payment for you.

A deposit shows after 2 business days if nobody enters it. It shows at once when IMS finds an order for it, or when it still has to be claimed in the bank.

**When**
Every morning.

**How**
1. Check in the bank that the money came in.
2. Press **Enter payment…** next to the order. The order opens with the payment window filled: **Method**, **Amount**, **Paid on** and **Reference**.
3. Check the amount and press **Record payment**. Do not change the reference number. The deposit then leaves the list by itself.
4. If no order is shown, press **Pick order…**, choose the order, then press **Enter payment…**.
5. If the payment is already in IMS, press **Already entered…** and choose the payment.
6. If the money is not for an order, press **Not for an order**.

**One transfer for two orders**
On the first order, type only that order's part of the amount. Then open the second order and enter the rest with the same reference number. Until then the list says how much is left.

**Good to know**
- **May be** — IMS guessed the order from the amount and the name. Check that it is the right order before you enter the payment.
- "named in Google Chat" — staff wrote the order number under the deposit notice in chat. "written in the transfer" — the customer wrote it in the e-transfer.
- "This name has paid before for …" — the same sender paid for that customer before. IMS does not choose the order.
- **Claim it in the bank** — the money is not in the account yet. Someone must accept it before the date shown.
- While the deposit is on this list, its order is not in **No payment yet**. Do not ask the customer to pay again.
- Pressed by mistake? Press **Undo**, or open **Taken off** and press **Put back**.
- If the payment is voided later, the deposit comes back to the list.
- Only Interac e-transfers show here. Cheques, cash, cards and wires do not.
- Deposits from before December 31, 2026 are not on this list.
- "IMS is not reading the shared mailboxes right now" — newer deposits are missing. Look in the bank.

<a id="action-sold-short"></a>
## Sold without stock
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 ; 2026-11-11 · ml v1.6 (Count & check) -->
<!-- who: manager -->

**What shows here**
Sales that sold more than the books showed in that branch. "These sold more than the book showed in that branch — the goods were there, the count was not."

- **Not checked yet** — all of them, however old. The tab's red number counts these.
- **Checked** — the last 30 days, with who checked it, when and the note.

Each row shows **Sold on**, **Order**, **Customer**, **SKU**, **Branch**, **Qty short** and **Cost** (**cost unknown** when IMS has no cost for it).

Each open row has two buttons (managers and above):
- **Count & check…** — "count the shelf, type what you found, and IMS fixes the stock and checks every open line of that SKU in one go". It needs the Stock adjustments key for that branch.
- **Mark checked…** — "the books are already right — it only records that you looked and does not change stock."

**How — Count & check**
1. Click the order number if you want to see the sale. The order opens on **Sales Orders** — this includes POS sales.
2. Press **Count & check…**. The window shows each bin of that SKU in that branch: **Book**, **Picked, not shipped** and **Shelf should be**.
3. Count the shelf and type it in **You counted**. A bin marked "must count — below zero" needs a count. Found it on another shelf? Type the bin and press **+ add bin**. **Note** is optional.
4. Press **Preview**. Read what will change. If you change a count, press **Preview** again.
5. Press **Count & check**. IMS makes and confirms one stock adjustment, then checks the open lines. "It cannot be undone — a mistake is fixed with a new adjustment." If your count matches the book, nothing changes and the lines are only checked.

**How — Mark checked**
1. Count the shelf. If the books are right, press **Mark checked…** and write what you found ("counted, fixed, reason").

**Good to know**
- A checked row shows the adjustment number (ADJ-…) when **Count & check** changed stock.
- No Stock adjustments key for that branch: the window says "You can see this but not change stock here — that needs the Stock adjustments key for …". Use **Mark checked** if the books are right; otherwise ask someone with the key.
- The bin **UNASSIGNED** "(no shelf yet)" is where POS and counter sales take a product that has no bin in that branch. Count it here and put it on its real bin.
- An old row without a bin is shown but "is fixed separately — not by this count".
- "Someone else just checked this line." — close the window and reload the list.
- This is not the same as **Not enough stock** in the warehouse. That one is a picker who could not find the goods (see [WMS Admin](04-wms.md#wms-admin)).

<a id="action-unpaid"></a>
## Unpaid at hand-over
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager, accounting -->

**What shows here**
Invoices of customers whose payment term says pay before or on delivery — for example C.B.S or C.O.D — that still have money owed. "The customer's term says pay before or on delivery …, but the goods went out with money still owed."

Each row shows **Invoice**, **Issued** (and how many days ago), **Customer**, **Term**, **Orders**, **Total**, **Paid · credited** and **Still owed**. The oldest is on top.

**How**
1. Click the invoice number. It opens on **Sales Invoices**.
2. Take the payment and record it (see [Customer payments and deposits](01-sales.md#sales-payments)).

**Good to know**
- "It drops off this list once it is paid."
- The list and its count follow the **Branch** picker — the branch that gave out the goods. With **All branches** a **Branch** column shows. An invoice with no order in IMS (carried over) uses the customer's home branch and says **customer's branch**.

<a id="action-pos"></a>
## POS not finished
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager, sales -->

**What shows here**
POS sales that were confirmed but not finished. "A confirmed POS sale holds its stock until it is finished."

- "not finished — from an earlier day" — these are on top. The tab's red number counts these.
- "today · parked or at the counter" — still being served or parked (see [Park a sale and pick it up again](05-pos.md#pos-park)).

Each row shows **Sale**, **Customer**, **Branch**, **Confirmed** (when and who), **Amount** and **Paid**.

**How**
"Open it on POS to finish it, reopen it, or cancel it on Sales Orders."
1. Click the sale number. It opens on **POS**.
2. Finish it (see [Finish and print the invoice](05-pos.md#pos-finish)), or reopen it and change it.
3. If the customer is not coming back, cancel it on **Sales Orders** (see [Cancel an order](01-sales.md#sales-cancel)).

<a id="action-counter"></a>
## Counter orders
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager -->

**What shows here**
Counter orders of the last 30 days. "Counter orders take stock out without going through the warehouse screens — this list is how a manager sees them."

Each row shows **Order**, **Status**, **Ordered**, **Customer**, **Branch** and **Handed over** (when and who).

**How**
- Click the order number to open it on **Sales Orders**. Handing over is described in [Ship & invoice](01-sales.md#sales-ship-invoice).

**Good to know**
- This tab has no red number. It is a list to look through, not a list of things to fix.
- For an order older than 30 days, search on **Sales Orders**.

<a id="action-new-customers"></a>
## New customers to review
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager -->

**What shows here**
Customers made in IMS that a manager has not reviewed yet. "Customers made by sales start on the default terms (Wholesale · 0% · C.B.S · CAD)."

Each row shows **Customer**, **City**, **Created** (when and who), **Terms now**, **Orders** and **First order**. The oldest is on top.

**How**
1. Press **Open**. The customer opens on **Customers**.
2. Needs the master key: change the terms if needed, and press **Reviewed** › **Mark reviewed** (see [Find or add a customer](01-sales.md#sales-customers)).

**Good to know**
- "Changing a money term counts as reviewed too."
- The customer drops off this list once reviewed.
- **Branch** follows the customer's default warehouse.

<!-- SCREENSHOT: action-new-customers-1 · New customers to review with Terms now and Open -->


<a id="action-pickups"></a>
## Pickups not scheduled
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager, sales -->

**What shows here**
Freightcom bookings made in IMS where the carrier pickup is not confirmed. A pickup can be refused after the order has shipped, and the order screens no longer show it then — this tab is where you see it.

Each row shows **Pickup** (date and ready times), **Orders**, **Customer**, **Carrier**, **What Freightcom says**, **Booked**, **Last checked** and **Tracking**.

**How**
1. Read **What Freightcom says** — for example the carrier refused the pickup.
2. Schedule the pickup on the Freightcom site.
3. Press **Check pickup**. IMS reads the pickup again from Freightcom (nothing is charged) and shows the result.

**Good to know**
- "IMS also checks again every few minutes, and a booking drops off this list once the pickup is confirmed (or 2 days after the pickup date)."
- "Every Freightcom pickup is scheduled." means there is nothing to do.
- Nobody marks a row as checked — a row leaves when the pickup is confirmed.
- No pickups on Saturday or Sunday. A booking made late on Friday is picked up on Monday.
- A warehouse needs a **Contact** and a **Phone** (10 digits) in **Settings** › **Warehouse** › **Edit**, or IMS will not book — carriers refuse a pickup without them.

<!-- SCREENSHOT: action-pickups-1 · Pickups not scheduled with What Freightcom says and Check pickup -->

<a id="action-my-tasks"></a>
## My tasks
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 ; dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: manager, sales -->

**What shows here**
- At the top, notices sent to you that you have not read yet (see [Tasks and notices](11-calendar-analytics.md#cal-tasks)). Each row shows **Posted**, **Notice** (the title and the full text), **From** and **Until** (the end date, if it has one). "Notices sent to you — press Got it once you have read one; it leaves only your list."
- Below, open tasks assigned to you on the [Calendar](11-calendar-analytics.md#cal-tasks): overdue and today first, then the next 30 days. Each row shows **When**, **Task**, **Category**, **Linked to**, **With** (the others on it) and **From** (who gave it to you — "me" if you made it yourself).

**How**
1. Press **Got it** on a notice once you have read it. The row leaves your list.
2. Press **Done** on a task when it is finished. The row leaves the list.
3. Press a title to open it on the **Calendar** — change a task's date, notes or people there.

**Good to know**
- The red number on the tab counts your open tasks dated today or earlier, and the notices you have not read yet (whatever their date). Tasks later than today are listed but not counted.
- A notice also leaves your list when the person who posted it closes it, or when its end date has passed.
- The tab does not depend on the branch you choose — tasks and notices have no branch.
- "No open tasks assigned to you." means there is nothing to do.
- The **Action Centre** needs the `sales` key. Without it, you find your tasks and notices on the **Calendar** — choose **My tasks** there if you see everyone's — or under **Tasks** at the top of WMS screens, if you use WMS.
- The list goes back about two months. A very old open task still counts in the red number — find it on the **Calendar**.

<!-- SCREENSHOT: action-my-tasks-1 · My tasks with an overdue row and the Done button -->
<!-- SCREENSHOT: action-my-tasks-2 · A notice to read with the Got it button above the tasks -->

<a id="action-portal-orders"></a>
## Portal orders
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 ; so.html · BUILD 2026-12-17 · so list v1 · dk2 -->
<!-- who: manager, sales, office -->

**What shows here**
Orders customers placed on the customer portal that are still waiting for staff. Each one is a draft sales order. Each row shows **Placed** (and the portal account), **Customer** (and "bill to …"), **Order** with its status, **Lines** (and how many were **short** when placed), **Your PO number**, **Note** and **Emails**. **merged** means the order was merged with another one.

**How**
1. Press **Open** (or the order number) to open the sales order.
2. Check the lines, prices and stock there, agree any change with the customer, then **Confirm** (manager) or **Decline…** — see [Orders from the customer portal](01-sales.md#sales-portal-orders).

**Good to know**
- The red number on the tab counts the portal orders waiting. The branch you choose narrows the list to that branch's orders.
- **Emails** shows **sent**, or a red tag when an email could not be sent — contact the customer. Under the list, **Emails that could not be sent — last 7 days** lists those problems even for orders that are no longer waiting.
- "No portal orders waiting." means there is nothing to do.

<a id="action-health"></a>
## Health
<!-- screen: system-check.html · BUILD 2026-12-17 · hl v1b ; ims-auth.js · BUILD nav v36 ; wms-admin.html · BUILD wa v1.20 -->
<!-- who: all -->

**What it is**
**Health** lists the things that are broken, out of step or late — for example an email that could not be sent, a QuickBooks document that failed, stock that does not add up, or warehouse work left unfinished. Each item closes by itself once it is fixed.
Health is not the Action Centre: the Action Centre holds day-to-day work that comes up even when everything runs well (new customers, unpaid invoices, tasks). Health holds only what comes from a fault, a mismatch or a delay.

**Who**
Everyone who can sign in. You see the items for your part of the work and your warehouse; admins see every item. Technical items are for IT: admins see them in full; everyone else sees only "IT is looking at n technical items."

**When**
When the **Health** badge on the menu shows a number — and whenever something in IMS looks wrong.

**How**
1. Press **Health** on the menu (after **Analytics**). In WMS, press **Health** at the top of the screen. **Settings ▾** › **System Check** opens the same screen.
2. Read the line at the top: "Monitoring last ran n min ago". Below it are the counts: **Needs action now** (red), **Today** (orange) and **Good to know** (grey).
3. The items come in three groups: **My part**, **Everyone else** (another part of the work) and **IT**. Red items come first.
4. Each item is one line: how urgent, the title, **since** when, and **Open →** (when there is a screen to go to). Red items are open already. Click any other line to open it.
5. Read **What happens** (why it matters) and **To do** (what to do). **For** says whose part it is.
6. Press **Open →** to go to the screen where you fix it. Do the **To do** there.

**The badge**
- The number on **Health** counts the red and orange items you can see. It is red when at least one item is red, and orange when they are all orange. Grey items are not counted.
- The badge refreshes every 2 minutes. The Health screen itself reads again every minute; **Refresh** reads at once.

**Good to know**
- There is no "done" button. When the cause is fixed, the item closes the next time its check runs — most checks run every 5 minutes, some (such as the warehouse checks) once an hour.
- "Monitoring stopped — last ran n min ago (tell IT)": the checks have not run for more than 15 minutes, so the list may be out of date. Tell IT.
- **Technical detail** under an item is shown to admins only.
- **System details (sign-in, access, database)** at the bottom holds what **System Check** used to show (see [System Check](07-settings.md#set-system-check)).
- "Nothing needs attention." means there is nothing for you.

<!-- SCREENSHOT: action-health-1 · Health with the monitoring line, the three counts and a red item open -->

<!-- rulings: 1040, 1041, 1048, 1049, 1050, 1051, 152, 165, 240, 709, 713, 714, 715, 719, 720, 723, 725, 732, 735, 1172, 1173, 1176, 1283, 1293, 1295, 1736, 1737, 1738, 1739, 1740, 1741, 1742, 1743, 1744, 1745, 1746, 1747, 1748, 1749, 1750, 1755, 1756, 2124, 2134, 1822, 1977, 1995 -->
