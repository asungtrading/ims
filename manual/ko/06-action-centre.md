# 6. Action Centre(할 일 모음)

<!-- sections 1-8 written (manual-6 · docs-1106 added Pickups not scheduled · docs-1117 added My tasks · doc-1216b added Health — its own screen, last) · one section per tab, in the order of the tabs -->
<!-- out of this chapter: the work itself stays in its own chapter — sales orders and customers -> chapter 1 · stock adjustments -> chapter 3 · POS -> chapter 5 -->

<a id="action-start"></a>
## Action Centre 란
<!-- screen: manager-list.html · BUILD 2027-01-02 · ml v1.25 ; ims-chat.js · BUILD 2027-01-01 · chat v1 -->
<!-- who: manager, sales -->

**무엇인가**
**Action Centre** 는 챙겨 볼 것을 모읍니다: Finalized 됐는데 안 나간 오더, 장부에 재고 없이 나간 판매, 덜 받은 즉시 결제 인보이스, 끝내지 않은 POS 판매, counter 오더, 새 고객, 잡히지 않은 Freightcom 픽업, 고객 포털 주문. 나에게 맡겨진 할 일(**My tasks**)도 보입니다. 보여 주기만 하고, 일은 원래 화면에서 합니다.

**누가**
판매 오더를 다루는 사람은 모두 엽니다. 매니저 이상: **Sold without stock** 의 **Mark checked…**

**언제**
하루에 한 번 엽니다. 판매 직원은 **Order follow-up** 부터 봅니다.

**어떻게**
1. IMS 모드의 메뉴에서 **Action Centre** 를 누릅니다(**Inventory ▾** 다음).
2. 탭을 누릅니다. 탭의 빨간 숫자가 기다리는 건수입니다.
   기다리는 것이 있는 탭만 줄에 보이고, **Order follow-up** 은 늘 있습니다. 나머지 탭과 **Counter orders** 는 **More ▾** 안에 있습니다. 새로 생기면 그 탭이 저절로 줄로 나옵니다. 숫자는 2 분마다, 그리고 이 창으로 돌아올 때 다시 셉니다. 숫자 대신 **?** 가 보이면 수를 읽지 못한 것입니다. 탭을 눌러 직접 봅니다.
   메뉴의 **Action Centre** 에도 빨간 숫자가 붙습니다: 모든 브랜치에서 기다리는 것의 합입니다(**Order follow-up** 은 빼고). 기다리는 것이 없으면 숨고, 2 분마다 새로 셉니다.
3. **All branches** 에서 브랜치 하나를 고릅니다.
4. 오더 · 인보이스 · 고객을 누르면 원래 화면에서 열립니다.

**탭**
- [Order follow-up](#action-follow-up)(안 나간 오더 챙기기)
- [Reply to customers](#action-customer-emails)(고객에게 답하기)
- [Enter deposits](#action-deposits)(입금 적기)
- [Sold without stock](#action-sold-short)(재고 없이 나감)
- [Unpaid at hand-over](#action-unpaid)(건넸는데 덜 받음)
- [POS not finished](#action-pos)(끝내지 않은 POS)
- [Counter orders](#action-counter)(counter 오더)
- [New customers to review](#action-new-customers)(확인할 새 고객)
- [Pickups not scheduled](#action-pickups)(잡히지 않은 픽업)
- [My tasks](#action-my-tasks)(내 할 일)
- [Portal orders](#action-portal-orders)(포털 주문)

<!-- SCREENSHOT: action-start-1 · 탭과 배지가 있는 Action Centre -->

<a id="action-follow-up"></a>
## Order follow-up(안 나간 오더 챙기기)
<!-- screen: manager-list.html · BUILD 2027-01-02 · ml v1.25 ; ims-chat.js · BUILD 2027-01-01 · chat v1 -->
<!-- who: sales, manager -->

**여기 뜨는 것**
**Finalized** 됐는데 아직 안 나간 오더입니다. 까닭과 누구 차례인지가 함께 보입니다. Action Centre 를 열면 이 탭이 먼저 열립니다.

맨 위에 칸이 넷 있습니다. 칸을 누르면 그 목록이 아래에 보입니다.

| 칸 | 들어 있는 것 |
|---|---|
| **Reply to customers**(고객에게 답하기) | 답이 안 보이는 고객 메일 — [고객에게 답하기](#action-customer-emails) |
| **Enter deposits**(입금 적기) | 들어왔는데 IMS 에 안 적힌 돈 — [입금 적기](#action-deposits) |
| **Move orders along**(오더 진행하기) | 다음 일이 우리에게 있는 오더: 입금된 오더 내보내기 · 외상 조건 오더의 배송 잡기 · 프로포마 보내기 · IMS 가 가려내지 못한 오더 확인하기 |
| **No payment yet**(아직 입금 없음) | 고객의 입금을 기다리는 오더 |

앞의 셋은 **For us to do**(우리가 할 일), 마지막 하나는 **Waiting for the customer**(고객을 기다림)입니다.

**Late 와 Very late**
목록마다 늦은 것이 맨 위에 옵니다. 날수는 영업일입니다. 주말과 휴일은 세지 않습니다.

| | Late(늦음) | Very late(많이 늦음) |
|---|---|---|
| 고객 메일 | 1 일 | 2 일 |
| 입금 · 다음 일이 우리에게 있는 오더 | 2 일 | 4 일 |
| 고객의 입금 | 5 일 | 10 일 |

오더는 **Move orders along** 에 1 일 뒤, **No payment yet** 에 3 일 뒤에 뜹니다. 그 전에는 **All Finalized** 에만 있습니다.

날수는 기다림이 시작된 날부터 셉니다. **No payment yet** 은 프로포마를 고객에게 마지막으로 보낸 날부터, 입금된 오더는 결제를 적은 날부터입니다. 그래서 프로포마를 다시 보내면 **No payment yet** 에서 빠졌다가, 3 일이 지나도 입금이 없으면 다시 뜹니다.

- **All Finalized**(전부) — 아직 안 나간 Finalized 오더 전부입니다.
- **Put off**(미룬 것) — 다시 볼 날이 아직 안 된 오더입니다.
- **Mine only**(내 것만) — 나에게 맡겨진 오더만 봅니다.
- 탭의 빨간 숫자는 볼 오더와 답을 기다리는 고객 메일, 안 적힌 입금을 함께 셉니다.

**언제**
매일 아침 엽니다.

**어떻게**
1. **Reply to customers** 를 눌러 답하고, **Enter deposits** 를 눌러 입금을 적습니다.
2. **Move orders along** 을 누릅니다. **What to do** 아래의 굵은 글이 다음에 할 일이고, 그 밑이 까닭입니다. **Open order** 를 눌러 그 일을 합니다.
3. **No payment yet** 을 눌러 늦은 오더의 고객부터 연락합니다.
4. 한 일을 남기려면 **Follow up…**(이미 적은 것이 있으면 **Change…**)를 누릅니다.
5. **Who looks after it**(담당)을 고르고, **Look again on**(다시 볼 날)을 정하고, **Note**(메모)를 적습니다. 셋을 다 채우지 않아도 됩니다.
6. **Save** 를 누릅니다. 뒤 날짜를 정하면 **Put off** 로 갔다가 그날 돌아옵니다. 그 전에 우리 차례가 되면 더 일찍 돌아옵니다.

**알아 둘 것**
- **Customer wrote — reply first**(고객이 썼음, 답부터) — 답하지 않은 고객 메일이 있는 오더입니다. 다음 일을 하기 전에 먼저 답합니다.
- **The day to look again has come**(다시 볼 날이 됨) — 누군가 이 날짜를 적어 두었습니다. 오더를 다시 봅니다.
- 까닭 아래의 **Chat** 은 그 오더에 대해 구글 챗에 올라온 마지막 글입니다. **Read chat** 을 누르면 대화 전체를 봅니다([오더의 구글 챗](01-sales.md#sales-order-chat)). 챗에서 이야기했다고 오더가 목록에서 빠지지는 않습니다.
- **Last touched**(마지막으로 손댐) — 챗이나 이메일로 그 오더를 마지막에 챙긴 사람입니다. 늦은 정도가 같으면 오늘이나 지난 영업일에 누가 챙긴 오더가 아래에 있습니다.
- "IMS is not reading Google Chat right now"(지금 챗을 못 읽음) — 새 글이 빠져 있습니다. 구글 챗에서 직접 봅니다.
- 입금은 IMS 에 적힌 것만 셉니다. 들어왔는데 적히지 않은 e-transfer 는 [입금 적기](#action-deposits)에 뜹니다. 결제를 적으면 그 오더는 **Move orders along** 으로 옮겨집니다.
- 한 고객에게 Finalized 오더가 여럿이면 돈을 모두 합쳐 견줍니다("2 orders together"). 오더 하나를 지정해 다 낸 돈은 그 오더에만 셉니다.
- 여기 적는 것은 직원끼리 보는 것입니다. 고객에게 이메일이 가지 않고, 할 일(task)도 만들지 않습니다.
- "… changed this while you had it open"(여는 동안 다른 사람이 바꿈) — 다른 사람이 먼저 저장했습니다. 내가 쓴 글은 창에 그대로 있습니다. 내 것으로 바꾸려면 **Save** 를 다시 누릅니다.
- 저장할 수 있는 사람: 판매 오더를 바꿀 수 있는 사람 모두. 보기 권한만 있으면 **Follow up…** 단추가 없습니다.

**아침에 구글 챗에 올라오는 글**
영업일마다 그 지점 시각 오전 8:30 에 IMS 가 짧은 목록을 올립니다.
- **Branch: Toronto** · **Branch: Edmonton** — 그 지점에서 챙길 오더와 답이 안 보이는 고객 메일의 수입니다. 화면에서 그 브랜치를 고르면 같은 오더와 메일이 보입니다.
- **Accounting: E-Transfer Payment** — IMS 에 안 적힌 입금입니다.

오더 번호를 누르면 그 오더가, **Open the list**(목록 열기)를 누르면 목록이 열립니다. 챙길 것이 없는 날에는 글이 올라오지 않습니다. 그 글에 답글을 달 때는 오더 번호를 적습니다. 그러면 IMS 가 그 오더에 답글을 남깁니다. 번호가 없는 답글은 어느 오더에도 남지 않습니다.

<a id="action-customer-emails"></a>
## Reply to customers(고객에게 답하기)
<!-- screen: manager-list.html · BUILD 2027-01-02 · ml v1.25 -->
<!-- who: sales, manager -->

**여기 뜨는 것**
답이 보이지 않는 고객 메일입니다. **Order follow-up** 탭의 첫 칸에 있습니다. 늦은 것이 맨 위에 옵니다. 늦은 정도가 같으면 바꾸거나 취소해 달라는 것 같은 메일이 먼저, 돈을 보냈다는 메일이 다음, 나머지가 그다음입니다. 각각 오래된 것부터입니다.

IMS 는 **info@asung.ca** · **info@aonebeauty.com** · **payment@asung.ca** 로 온 메일을 읽습니다. 직원 개인 메일함은 읽지 않습니다.

고객에 저장된 주소에서 온 메일은 Gmail 이 스팸함에 넣었어도 여기에 뜹니다. 어느 고객에도 저장되지 않은 주소에서 왔고 오더 번호도 없는 메일은 뜨지 않습니다. 스팸함을 가끔 직접 봅니다.

**언제**
매일 아침, 물건을 내보내기 전에 봅니다.

**어떻게**
1. **Read** 를 누르면 메일 앞부분이 보입니다. **Open in Gmail** 은 메일 전체를 엽니다.
2. Gmail 에서 답합니다. **참조(Cc)에 info@asung.ca(또는 info@aonebeauty.com)를 그대로 둡니다.** 그래야 IMS 가 답장을 봅니다. 몇 분 뒤 목록에서 저절로 사라집니다.
3. 전화로 답했거나 info@ 를 참조에 넣지 않고 답했으면 **I replied** 를 누릅니다.
4. 답할 필요가 없으면 **No reply needed** 를 누릅니다. 잘못 눌렀으면 **Undo** 를 누릅니다.
5. 오더가 안 보이면 **Pick order…** 를 눌러 오더를 고릅니다.
6. 고객 연락처에 없는 주소라는 노란 상자가 보이면 확인합니다. 그 고객의 사람이 맞으면 **Add to contacts…**(연락처에 더하기)를 눌러 이름을 확인하고 **Save** 를 누릅니다. 아니면 그대로 두고 메일에 답합니다.

**연락처에 더하기**
- 더하면 다음부터 이 주소로 온 메일은 오더 번호가 없어도 어느 고객인지 알아봅니다.
- **Also send invoices and pro formas to this address**(인보이스와 프로포마도 이 주소로 보내기)는 꺼져 있습니다. 문서를 받아야 하는 사람일 때만 체크합니다. 그 아래 글을 읽습니다: 아직 아무도 체크되지 않았으면 문서는 기본 연락처로 갑니다. 새 주소만 체크하면 기본 연락처로는 더 이상 가지 않습니다.
- 오더에 **Guessed**(짐작)가 붙어 있으면 고객도 짐작한 것입니다. 그 고객의 사람이 맞는지 확인합니다. **Save** 를 누르면 그 오더도 맞다고 함께 적힙니다. 오더가 틀리면 먼저 **Not this order** 를 누릅니다.
- 누구인지 확실하지 않으면 메일에 적힌 번호가 아니라 IMS 에 있는 고객 전화번호로 전화합니다.

**알아 둘 것**
- **May be a change request**(바꿔 달라는 글일 수 있음)와 **Says payment was sent**(돈을 보냈다고 함)는 낱말로 짐작한 것입니다. IMS 는 오더를 바꾸거나 입금을 적지 않습니다. 직원이 합니다.
- **Guessed**(짐작) — 보낸 사람이나 비슷한 번호를 보고 오더를 골랐습니다. **Yes, this order** 나 **Not this order** 를 누릅니다.
- 고객 연락처에 있는 주소에서 왔거나 아는 오더와 이어지는 메일만 뜹니다. 처음 보는 주소에서 오더 번호 없이 온 메일은 이 목록에 없습니다 — 메일함도 봅니다.
- 고객이 다시 쓰면 목록에 돌아옵니다.
- "IMS is not reading the shared mailboxes right now"(지금 메일함을 못 읽음) — 새 메일이 빠져 있습니다. 메일함에서 직접 봅니다.
- **Ship & invoice** 도 그 오더에 기다리는 메일이 있으면 알려 줍니다([Ship & invoice](01-sales.md#sales-ship-invoice)).

<a id="action-deposits"></a>
## Enter deposits(입금 적기)
<!-- screen: manager-list.html · BUILD 2027-01-02 · ml v1.25 ; so.html · BUILD 2027-01-01 · so dep v1 · csv0 · dk2 -->
<!-- who: sales, accounting, manager -->

**여기 뜨는 것**
돈은 들어왔는데 IMS 에 결제가 적히지 않은 Interac e-transfer 입니다. **Order follow-up** 탭의 둘째 칸에 있습니다. 결제를 적지 않으면, 고객이 돈을 낸 오더가 계속 입금을 기다립니다.

IMS 는 **payment@asung.ca** 로 온 Interac 알림 메일을 읽습니다. 금액 · 보낸 사람 · 날짜 · 참조 번호를 보여 줍니다. 결제를 대신 적지는 않습니다.

아무도 적지 않으면 영업일 2 일 뒤에 뜹니다. IMS 가 어느 오더 돈인지 찾았거나, 은행에서 아직 받기를 눌러야 하는 것은 바로 뜹니다.

**언제**
매일 아침 봅니다.

**어떻게**
1. 은행에서 돈이 들어왔는지 확인합니다.
2. 오더 옆의 **Enter payment…**(결제 적기)를 누릅니다. 오더가 열리고, 결제 창에 **Method** · **Amount** · **Paid on** · **Reference** 가 채워져 있습니다.
3. 금액을 확인하고 **Record payment** 를 누릅니다. 참조 번호는 바꾸지 않습니다. 그러면 그 입금은 목록에서 저절로 사라집니다.
4. 오더가 안 보이면 **Pick order…**(오더 고르기)로 오더를 고른 뒤 **Enter payment…** 를 누릅니다.
5. 결제가 이미 IMS 에 있으면 **Already entered…**(이미 적음)를 눌러 그 결제를 고릅니다.
6. 오더 돈이 아니면 **Not for an order**(오더 돈 아님)를 누릅니다.

**한 번에 보낸 돈이 오더 둘의 것일 때**
첫 오더에는 그 오더 몫의 금액만 적습니다. 그다음 둘째 오더를 열어 나머지를 같은 참조 번호로 적습니다. 다 적을 때까지 목록에 남은 금액이 보입니다.

**알아 둘 것**
- **May be**(일 수 있음) — 금액과 이름을 보고 IMS 가 짐작한 오더입니다. 맞는 오더인지 확인한 뒤 결제를 적습니다.
- "named in Google Chat"(챗에 적힘) — 직원이 챗의 입금 알림 아래에 오더 번호를 적었습니다. "written in the transfer"(송금 글에 적힘) — 고객이 e-transfer 에 번호를 적었습니다.
- "This name has paid before for …"(전에 이 고객 것으로 낸 이름) — 같은 사람이 전에 그 고객의 돈을 냈습니다. 오더는 IMS 가 고르지 않습니다.
- **Claim it in the bank**(은행에서 받기) — 아직 계좌에 들어오지 않은 돈입니다. 적힌 날짜 전에 은행에서 받아야 합니다.
- 이 목록에 입금이 있는 동안 그 오더는 **No payment yet** 에 없습니다. 고객에게 돈을 다시 달라고 하지 않습니다.
- 잘못 눌렀으면 **Undo** 를 누르거나, **Taken off**(내린 것)를 열어 **Put back**(되돌리기)을 누릅니다.
- 나중에 그 결제를 취소하면 입금이 목록에 돌아옵니다.
- Interac e-transfer 만 뜹니다. 수표 · 현금 · 카드 · 은행 송금(wire)은 뜨지 않습니다.
- 2026 년 12 월 31 일보다 앞의 입금은 이 목록에 없습니다.
- "IMS is not reading the shared mailboxes right now"(지금 메일함을 못 읽음) — 새 입금이 빠져 있습니다. 은행에서 직접 봅니다.

<a id="action-sold-short"></a>
## Sold without stock(재고 없이 나감)
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 ; 2026-11-11 · ml v1.6 (Count & check) -->
<!-- who: manager -->

**여기 뜨는 것**
그 브랜치의 장부보다 많이 나간 판매입니다. "These sold more than the book showed in that branch — the goods were there, the count was not."(장부보다 많이 나갔다 — 물건은 있었고 숫자가 틀렸다)

- **Not checked yet**(아직 확인 안 함) — 오래된 것까지 전부. 탭의 빨간 숫자가 이것을 셉니다.
- **Checked**(확인함) — 최근 30일. 누가 · 언제 · 메모가 함께 나옵니다.

줄마다 **Sold on** · **Order** · **Customer** · **SKU** · **Branch** · **Qty short**(모자란 수량) · **Cost** 가 나옵니다(IMS 에 원가가 없으면 **cost unknown**).

확인 안 된 줄마다 단추가 둘 있습니다(매니저 이상):
- **Count & check…**(세고 확인) — "count the shelf, type what you found, and IMS fixes the stock and checks every open line of that SKU in one go"(선반을 세어 적으면 IMS 가 재고를 고치고 그 SKU 의 열린 줄을 한 번에 확인한다). 그 브랜치의 Stock adjustments 권한이 필요합니다.
- **Mark checked…**(확인함) — "the books are already right — it only records that you looked and does not change stock."(장부가 이미 맞다 — 봤다는 기록만 남기고 재고는 안 바꾼다)

**어떻게 — Count & check**
1. 판매를 보려면 오더 번호를 누릅니다. **Sales Orders** 에서 그 오더가 열립니다 — POS 판매도 같습니다.
2. **Count & check…** 를 누릅니다. 창에 그 브랜치의 그 SKU bin 마다 **Book**(장부) · **Picked, not shipped**(픽했지만 안 나감) · **Shelf should be**(선반에 있어야 할 수)가 나옵니다.
3. 선반을 세어 **You counted** 에 적습니다. "must count — below zero"(0 아래 — 꼭 센다) 표시가 있는 bin 은 꼭 적어야 합니다. 다른 선반에서 찾았으면 bin 을 적고 **+ add bin** 을 누릅니다. **Note** 는 적지 않아도 됩니다.
4. **Preview** 를 누르고 바뀔 것을 읽습니다. 센 수를 바꾸면 **Preview** 를 다시 누릅니다.
5. **Count & check** 를 누릅니다. IMS 가 재고 조정 하나를 만들고 확정한 뒤 열린 줄을 확인합니다. "It cannot be undone — a mistake is fixed with a new adjustment."(되돌릴 수 없다 — 실수는 새 조정으로) 센 수가 장부와 같으면 재고는 안 바뀌고 확인만 됩니다.

**어떻게 — Mark checked**
1. 선반을 셉니다. 장부가 맞으면 **Mark checked…** 를 누르고 찾은 것을 적습니다("counted, fixed, reason" — 셌다 · 고쳤다 · 까닭).

**알아 둘 것**
- **Count & check** 로 재고가 바뀌었으면 확인된 줄에 조정 번호(ADJ-…)가 나옵니다.
- 그 브랜치의 Stock adjustments 권한이 없으면 창에 "You can see this but not change stock here — that needs the Stock adjustments key for …"(볼 수는 있지만 재고는 못 바꾼다) 가 나옵니다. 장부가 맞으면 **Mark checked** 를 쓰고, 아니면 권한 있는 사람에게 부탁합니다.
- bin **UNASSIGNED** "(no shelf yet)"(아직 선반 없음)는 그 브랜치에 bin 이 없는 제품을 POS · counter 로 팔 때 빠지는 자리입니다. 여기서 세어 실제 bin 으로 옮깁니다.
- bin 없는 옛 줄은 보이기만 합니다: "is fixed separately — not by this count"(따로 고친다 — 이 셈으로는 아님)
- "Someone else just checked this line."(다른 사람이 방금 확인했다) — 창을 닫고 목록을 다시 엽니다.
- 창고의 **Not enough stock** 과는 다릅니다. 그것은 픽커가 물건을 찾지 못한 것입니다([WMS Admin](04-wms.md#wms-admin)).

<a id="action-unpaid"></a>
## Unpaid at hand-over(건넸는데 덜 받음)
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager, accounting -->

**여기 뜨는 것**
결제 조건이 「물건을 받기 전이나 받을 때 낸다」인 고객 — 예: C.B.S · C.O.D — 의 인보이스 중 아직 남은 돈이 있는 것입니다. "The customer's term says pay before or on delivery …, but the goods went out with money still owed."(결제 조건은 즉시 결제인데 남은 돈이 있는 채 나갔다)

줄마다 **Invoice** · **Issued**(며칠 전인지도) · **Customer** · **Term** · **Orders** · **Total** · **Paid · credited** · **Still owed** 가 나옵니다. 가장 오래된 것이 위에 옵니다.

**어떻게**
1. 인보이스 번호를 누릅니다. **Sales Invoices** 에서 열립니다.
2. 결제를 받고 적습니다([고객 결제와 선수금](01-sales.md#sales-payments)).

**알아 둘 것**
- "It drops off this list once it is paid."(다 받으면 목록에서 빠진다)
- 목록과 숫자는 **Branch** 고르기를 따릅니다 — 물건을 내준 브랜치입니다. **All branches** 이면 **Branch** 칸이 나옵니다. IMS 에 오더가 없는 인보이스(이월)는 고객의 기본 브랜치이고 **customer's branch** 라고 적힙니다.

<a id="action-pos"></a>
## POS not finished(끝내지 않은 POS)
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager, sales -->

**여기 뜨는 것**
확정했지만 끝내지 않은 POS 판매입니다. "A confirmed POS sale holds its stock until it is finished."(확정된 POS 판매는 끝날 때까지 재고를 잡고 있다)

- "not finished — from an earlier day"(전날부터 안 끝남) — 위에 옵니다. 탭의 빨간 숫자가 이것을 셉니다.
- "today · parked or at the counter"(오늘 · 잠시 두었거나 계산대에 있음) — 아직 받는 중이거나 잠시 둔 것([판매를 잠시 두고 다시 잡기](05-pos.md#pos-park))

줄마다 **Sale** · **Customer** · **Branch** · **Confirmed**(언제 · 누가) · **Amount** · **Paid** 가 나옵니다.

**어떻게**
"Open it on POS to finish it, reopen it, or cancel it on Sales Orders."(POS 에서 열어 끝내거나 다시 열고, 취소는 Sales Orders 에서)
1. 판매 번호를 누릅니다. **POS** 에서 열립니다.
2. 끝내거나([끝내고 인보이스 인쇄하기](05-pos.md#pos-finish)), 다시 열어 바꿉니다.
3. 고객이 돌아오지 않으면 **Sales Orders** 에서 취소합니다([오더 취소](01-sales.md#sales-cancel)).

<a id="action-counter"></a>
## Counter orders(counter 오더)
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager -->

**여기 뜨는 것**
최근 30일의 counter 오더입니다. "Counter orders take stock out without going through the warehouse screens — this list is how a manager sees them."(counter 오더는 창고 화면을 거치지 않고 재고를 내보낸다 — 매니저는 이 목록으로 본다)

줄마다 **Order** · **Status** · **Ordered** · **Customer** · **Branch** · **Handed over**(언제 · 누가) 가 나옵니다.

**어떻게**
- 오더 번호를 누르면 **Sales Orders** 에서 열립니다. 건네는 걸음은 [Ship & invoice](01-sales.md#sales-ship-invoice) 에 있습니다.

**알아 둘 것**
- 이 탭에는 빨간 숫자가 없습니다. 고칠 것의 목록이 아니라 훑어보는 목록입니다.
- 30일보다 오래된 오더는 **Sales Orders** 에서 찾습니다.

<a id="action-new-customers"></a>
## New customers to review(확인할 새 고객)
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager -->

**여기 뜨는 것**
IMS 에서 만들었고 매니저가 아직 확인하지 않은 고객입니다. "Customers made by sales start on the default terms (Wholesale · 0% · C.B.S · CAD)."(sales 가 만든 고객은 기본 조건으로 시작한다)

줄마다 **Customer** · **City** · **Created**(언제 · 누가) · **Terms now**(지금 조건) · **Orders** · **First order** 가 나옵니다. 가장 오래된 것이 위에 옵니다.

**어떻게**
1. **Open** 을 누릅니다. **Customers** 에서 그 고객이 열립니다.
2. master 권한 필요: 필요하면 조건을 바꾸고 **Reviewed** › **Mark reviewed** 를 누릅니다([고객 찾기 · 더하기](01-sales.md#sales-customers)).

**알아 둘 것**
- "Changing a money term counts as reviewed too."(돈 조건을 바꾸면 그것도 확인으로 친다)
- 확인하면 목록에서 빠집니다.
- **Branch** 는 고객의 기본 창고를 따릅니다.

<!-- SCREENSHOT: action-new-customers-1 · Terms now 와 Open 이 있는 New customers to review -->


<a id="action-pickups"></a>
## Pickups not scheduled(잡히지 않은 픽업)
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 -->
<!-- who: manager, sales -->

**여기 뜨는 것**
IMS 에서 예약한 Freightcom 발송 가운데 운송사 픽업이 확인되지 않은 것입니다. 픽업은 오더가 출고된 뒤에 거절될 수도 있고, 그때는 오더 화면에 더는 보이지 않습니다 — 그것을 보는 곳이 이 탭입니다.

줄마다 **Pickup**(날짜 · 준비 시각) · **Orders** · **Customer** · **Carrier** · **What Freightcom says**(Freightcom 이 말하는 것) · **Booked** · **Last checked**(마지막 확인) · **Tracking** 이 나옵니다.

**어떻게**
1. **What Freightcom says** 를 읽습니다 — 예: 운송사가 픽업을 거절했다.
2. Freightcom 사이트에서 픽업을 잡습니다.
3. **Check pickup** 을 누릅니다. IMS 가 Freightcom 에서 픽업을 다시 읽어(요금 없음) 결과를 보여 줍니다.

**알아 둘 것**
- "IMS also checks again every few minutes, and a booking drops off this list once the pickup is confirmed (or 2 days after the pickup date)."(IMS 도 몇 분마다 다시 확인하고, 픽업이 확인되면(또는 픽업 날 2 일 뒤) 목록에서 빠진다)
- "Every Freightcom pickup is scheduled." 는 할 일이 없다는 뜻입니다.
- 줄을 「확인함」 으로 표시하는 단추는 없습니다 — 픽업이 확인되면 빠집니다.
- 토 · 일에는 픽업이 없습니다. 금요일 늦게 예약하면 월요일에 가져갑니다.
- 창고에 **Contact** 와 **Phone**(10 자리)이 있어야 예약됩니다(**Settings** › **Warehouse** › **Edit**). 없으면 IMS 가 예약을 막습니다 — 운송사가 연락처 없는 픽업을 거절하기 때문입니다.

<!-- SCREENSHOT: action-pickups-1 · What Freightcom says 와 Check pickup 이 있는 Pickups not scheduled -->

<a id="action-my-tasks"></a>
## My tasks(내 할 일)
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 ; dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: manager, sales -->

**여기 나오는 것**
- 맨 위에는 나에게 온 공지 중 아직 안 읽은 것이 나옵니다([Task · 공지](11-calendar-analytics.md#cal-tasks)). 줄마다 **Posted**(올린 날) · **Notice**(제목과 글 전문) · **From**(보낸 사람) · **Until**(끝나는 날 — 있을 때만)이 보입니다. "Notices sent to you — press Got it once you have read one; it leaves only your list."(나에게 온 공지 — 읽었으면 Got it · 내 목록에서만 내려간다)
- 그 아래는 [달력](11-calendar-analytics.md#cal-tasks)에서 나에게 맡겨진 열린(Open) Task 입니다. 기한이 지난 것 · 오늘 것이 먼저, 그다음 앞으로 30 일입니다. 줄마다 **When**(날짜) · **Task**(제목) · **Category**(분류) · **Linked to**(연결 대상) · **With**(함께 맡은 사람) · **From**(맡긴 사람 — 내가 만들었으면 "me")이 보입니다.

**어떻게**
1. 공지를 읽었으면 그 줄의 **Got it** 을 누릅니다. 줄이 내 목록에서 빠집니다.
2. 일을 끝냈으면 Task 줄의 **Done** 을 누릅니다. 줄이 목록에서 빠집니다.
3. 제목을 누르면 **Calendar** 에서 열립니다 — Task 의 날짜 · 메모 · 담당자는 거기서 바꿉니다.

**알아 둘 것**
- 탭의 빨간 숫자는 날짜가 오늘이거나 지난 열린 Task 수에, 아직 안 읽은 공지 수(날짜와 상관없이)를 더한 것입니다. 오늘 뒤의 Task 는 목록에는 있지만 세지 않습니다.
- 올린 사람이 공지를 닫거나 끝나는 날이 지나도 내 목록에서 빠집니다.
- 브랜치 고르기와 상관없습니다 — Task 와 공지에는 브랜치가 없습니다.
- "No open tasks assigned to you." 는 할 일이 없다는 뜻입니다.
- **Action Centre** 는 `sales` 권한이 있어야 열립니다. 없으면 내 할 일과 공지는 **Calendar** 에서 봅니다(모두의 Task 가 보이면 거기서 **My tasks** 를 고릅니다) — WMS 를 쓰면 WMS 화면 맨 위의 **Tasks** 에서도 볼 수 있습니다.
- 목록은 두 달쯤 전까지 봅니다. 아주 오래된 열린 Task 는 빨간 숫자에는 세지만 목록에 없을 수 있습니다 — **Calendar** 에서 찾습니다.

<!-- SCREENSHOT: action-my-tasks-1 · 지난 줄과 Done 단추가 있는 My tasks -->
<!-- SCREENSHOT: action-my-tasks-2 · Task 위에 Got it 단추가 있는 읽을 공지 -->

<a id="action-portal-orders"></a>
## Portal orders(포털 주문)
<!-- screen: manager-list.html · BUILD 2026-12-28 · ml v1.14 ; so.html · BUILD 2026-12-17 · so list v1 · dk2 -->
<!-- who: manager, sales, office -->

**여기 나오는 것**
손님이 고객 포털에서 낸 주문 가운데 아직 직원을 기다리는 것. 하나하나가 draft 세일즈 오더입니다. 줄마다 **Placed**(낸 시각 · 포털 계정) · **Customer**("bill to …") · **Order**(오더와 상태) · **Lines**(줄 수 · 낼 때 모자랐던 **short** 수) · **Your PO number** · **Note** · **Emails** 가 나옵니다. **merged** 는 다른 오더와 합쳐졌다는 뜻입니다.

**어떻게**
1. **Open**(또는 오더 번호)을 눌러 세일즈 오더를 엽니다.
2. 거기서 줄 · 가격 · 재고를 보고, 바꿀 것은 손님과 정한 뒤 **Confirm**(manager) 하거나 **Decline…** 합니다 — [고객 포털에서 들어온 오더](01-sales.md#sales-portal-orders).

**알아 둘 것**
- 탭의 빨간 숫자는 기다리는 포털 주문 수입니다. 브랜치를 고르면 그 브랜치 오더만 보입니다.
- **Emails** 는 **sent**(보냄) 또는 메일이 나가지 못했을 때 빨간 꼬리표입니다 — 손님에게 연락합니다. 목록 아래 **Emails that could not be sent — last 7 days** 에는 이미 기다림에서 빠진 오더의 메일 문제도 나옵니다.
- "No portal orders waiting." 은 할 일이 없다는 뜻입니다.

<a id="action-health"></a>
## Health(상태 점검)
<!-- screen: system-check.html · BUILD 2026-12-17 · hl v1b ; ims-auth.js · BUILD nav v36 ; wms-admin.html · BUILD wa v1.20 -->
<!-- who: all -->

**무엇인가**
**Health** 는 고장 난 것 · 서로 안 맞는 것 · 늦어진 것을 모아 보여 줍니다 — 예를 들어 보내지 못한 메일, QuickBooks 로 못 간 문서, 맞지 않는 재고, 끝나지 않은 창고 작업. 고쳐지면 줄은 저절로 닫힙니다.
Health 는 Action Centre 와 다릅니다: Action Centre 는 다 제대로 돌아도 생기는 매일의 일(새 손님 · 안 받은 돈 · Task)을 담고, Health 는 고장 · 어긋남 · 늦음 때문에만 생기는 것을 담습니다.

**누가**
로그인한 사람 누구나. 내 몫의 일과 내 창고의 줄이 보입니다 · admin 은 모든 줄을 봅니다. 기술 줄은 IT 몫입니다: admin 은 전부 보고, 그 밖의 사람에게는 "IT is looking at n technical items."(IT 가 기술 항목 n 개를 보고 있음)만 보입니다.

**언제**
메뉴의 **Health** 배지에 숫자가 보일 때 — 그리고 IMS 에서 무언가 이상해 보일 때.

**어떻게**
1. 메뉴의 **Health**(**Analytics** 다음)를 누릅니다. WMS 에서는 화면 맨 위의 **Health** 를 누릅니다. **Settings ▾** › **System Check** 도 같은 화면을 엽니다.
2. 맨 위 줄 "Monitoring last ran n min ago"(감시가 n 분 전에 돌았음)를 봅니다. 그 아래가 수입니다: **Needs action now**(빨강 · 지금 손봐야 함) · **Today**(주황 · 오늘 안에) · **Good to know**(회색 · 알고만 있으면 됨).
3. 줄은 세 묶음입니다: **My part**(내 몫) · **Everyone else**(다른 몫의 일) · **IT**. 빨강이 먼저 옵니다.
4. 줄 하나 = 급한 정도 · 제목 · **since**(언제부터) · **Open →**(갈 화면이 있을 때). 빨강 줄은 이미 펼쳐져 있습니다. 다른 줄은 누르면 펼쳐집니다.
5. **What happens**(왜 문제인가)와 **To do**(할 일)를 읽습니다. **For** 는 누구 몫인지입니다.
6. **Open →** 을 누르면 고칠 화면으로 갑니다. 거기서 **To do** 를 합니다.

**배지**
- **Health** 의 숫자 = 내게 보이는 빨강 + 주황 줄 수입니다. 빨강이 하나라도 있으면 빨간 배지, 모두 주황이면 주황 배지입니다. 회색은 세지 않습니다.
- 배지는 2 분마다 새로 읽습니다. Health 화면은 1 분마다 다시 읽고, **Refresh** 는 바로 읽습니다.

**알아 둘 것**
- 「끝냄」 단추는 없습니다. 원인을 고치면 그 점검이 다음에 돌 때 줄이 닫힙니다 — 대부분 5 분마다, 일부(창고 점검 등)는 1 시간마다 돕니다.
- "Monitoring stopped — last ran n min ago (tell IT)": 점검이 15 분 넘게 안 돌았다는 뜻 — 목록이 낡았을 수 있습니다. IT 에 알립니다.
- 줄 아래 **Technical detail**(기술 정보)은 admin 에게만 보입니다.
- 맨 아래 **System details (sign-in, access, database)** 에는 예전 **System Check** 내용이 있습니다([System Check](07-settings.md#set-system-check)).
- "Nothing needs attention."(볼 것 없음)은 내 몫이 없다는 뜻입니다.

<!-- SCREENSHOT: action-health-1 · 감시 줄 · 수 셋 · 펼친 빨간 줄이 있는 Health -->

<!-- rulings: 1040, 1041, 1048, 1049, 1050, 1051, 152, 165, 240, 709, 713, 714, 715, 719, 720, 723, 725, 732, 735, 1172, 1173, 1176, 1283, 1293, 1295, 1736, 1737, 1738, 1739, 1740, 1741, 1742, 1743, 1744, 1745, 1746, 1747, 1748, 1749, 1750, 1755, 1756, 2124, 2134, 1822, 1977, 1995 -->
