# 11. 달력과 분석(Calendar · Analytics)

<!-- sections written in docs-1117 · periods, Customers tab, risk, one customer added in docs-1117b · Calendar = dashboard.html (the first IMS screen) · Analytics = analytics.html -->
<!-- out of this chapter: the invoices, payments and bills themselves -> chapters 1 and 2 · My tasks tab -> chapter 6 · theme -> chapter 0 -->

이 장은 IMS 모드를 쓰는 모든 사람을 위한 것입니다. **Calendar**(달력)는 IMS 의 첫 화면입니다. **Analytics**(분석)는 `analytics` 권한이 있는 사람만 엽니다.

화면의 글자(단추 · 칸 · 상태)는 화면 그대로 영어로 적고, 뜻을 한국어로 붙였습니다.

- [달력](#cal-start)
- [Month · Week · Day](#cal-views)
- [색과 칩의 뜻](#cal-colors)
- [Day 보기](#cal-day)
- [Task(할 일) · 공지](#cal-tasks)
- [Analytics](#an-start)
- [기간 목록](#an-periods)
- [매출 개요](#an-overview)
- [Customers 탭(고객)](#an-customers)
- [끊길 위험(Customers at risk)](#an-risk)
- [고객 한 곳](#an-customer)
- [Products 탭(제품)](#an-products)
- [Channels 탭(판매 채널)](#an-channels)
- [Website 탭(웹 방문)](#an-website)
- [「순매출」의 뜻](#an-net-sales)
- [About these numbers(이 숫자에 대해)](#an-gaps)
- [CSV · 인쇄 · PDF](#an-export)
- [Operations 탭(운영)](#an-operations)
- [Reports 탭(리포트 내려받기)](#an-reports)
- [리포트 고르고 내려받기](#an-reports-download)
- [리포트 저장하고 공유하기](#an-reports-save)
- [정한 때에 메일로 받기](#an-reports-schedule)

<a id="cal-start"></a>
## 달력
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**무엇인가**
**Calendar** 는 날마다 무엇이 기한이고 무엇이 결제됐는지 보여 줍니다.
- 기한이 된 고객 인보이스와 고객에게서 받은 결제(`sales` 권한)
- 기한이 된 공급처 청구서 · 비용 청구서와 공급처에 한 지급(`purchasing` 권한)
- Task — 사람이 날짜에 적어 둔 할 일(모두)

**누가**
IMS 모드에 로그인하는 모든 사람. 돈 쪽은 내 권한이 여는 만큼만 보입니다. `sales` 도 `purchasing` 도 없으면 Task 만 보입니다.

**어떻게**
1. 로그인하면 IMS 가 **Calendar** 로 열립니다. 다른 화면에서는 Asung 로고를 누릅니다.
2. **‹** · **›** 로 옮기고, **Today** 로 오늘에 돌아옵니다.
3. **All branches** 에서 브랜치 하나를 고릅니다. 고객 쪽만 거릅니다 — 공급처 청구서에는 브랜치가 없습니다.

**알아 둘 것**
- 달력 위 **Overdue — customers** · **Overdue — suppliers** 는 기한이 지난 것을 전부 보여 줍니다 — 보고 있지 않은 달의 것도. 금액을 누르면 목록이 나옵니다.
- "n unpaid without a due date" 는 기한 날짜가 없어 날에 놓일 수 없는 미지급 공급처 청구서의 수입니다.
- 통화가 다른 금액은 따로 보입니다 — 더하지 않습니다.
- 공급처 쪽은 IMS 에 넣은 청구서 · 비용 청구서만 보입니다. 2026 년 10 월 30 일 전 청구서는 QuickBooks 에 있습니다.

<!-- SCREENSHOT: cal-start-1 · 기한 지남 줄 · 범례 · 칩 몇 개가 있는 달 보기 -->

<a id="cal-views"></a>
## Month · Week · Day
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**무엇인가**
달력에는 보기가 셋 있습니다. **Calendar** 옆 상자에서 고릅니다.

| 보기 | 보이는 것 |
|---|---|
| **Month** | 한 달 전체(일요일 ~ 토요일). 달력은 늘 이 보기로 열립니다 |
| **Week** | 7 일을 크게 · 줄임 없이 |
| **Day** | 하루를 목록으로 — 그날의 모든 것을 다 펼침([Day 보기](#cal-day)) |

**어떻게**
- 날짜 숫자나 날 칸의 빈 곳을 누르면 그날이 **Day** 로 열립니다.
- **‹** · **›** 는 보기에 따라 한 달 · 한 주 · 하루씩 옮깁니다.
- **Today** 는 지금 보기 그대로 오늘로 갑니다.

**알아 둘 것**
- 웹 주소가 보기와 날짜를 기억합니다. 즐겨찾기에 넣거나 동료에게 보낼 수 있습니다.

<a id="cal-colors"></a>
## 색과 칩의 뜻
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**색**
오른쪽 위 범례:

| 색 | 뜻 |
|---|---|
| **Paid** | 다 받음 · 다 냄 |
| **Part paid** | 일부만 |
| **Not paid** | 아직 하나도 — 빨간 테두리 |
| **Overdue** | 기한이 지났는데 다 안 됨 — 빨간 테두리 + 붉은 바탕 |

**고객 칩**
날마다 · 통화마다 칩 하나. 굵은 글씨: 아직 열린 인보이스 수와 남은 금액. 흐린 글씨: "+n paid" — 그날 기한인데 이미 받은 인보이스. "n overdue" 는 기한이 지난 것의 수입니다.
기한이 지난 인보이스는 원래 기한 날짜에 그대로 있습니다 — 오늘로 옮겨 오지 않습니다.

**공급처 칩**
청구서 · 비용 청구서마다 칩 하나와 금액 — 일부를 냈으면 "left …"(남은 금액). 누르면 그 청구서 · 비용 청구서가 열립니다.

**결제 칩**
- **Received** — 그날 고객에게서 받은 결제. "post-dated" 는 날짜를 앞으로 적은 결제입니다.
- **Refunded** — 그날 고객에게 돌려준 환불.
- **Paid out** — 그날 공급처에 낸 지급.
- **Paid by deposit** — 그날 먼저 보낸 선급금으로 갚은 공급처 bill(마우스를 올리면 어느 선급금인지).
- **Deposit sent** — 그날 공급처에 보낸 선급금. 아직 bill 에 쓰지 않은 몫은 칩에 "… unapplied" · "not applied" 로 보입니다. 선급금은 공급처 화면에서 적고 붙입니다([공급처 선급금](02-purchasing.md#purch-deposits)).

**알아 둘 것**
- 이월 인보이스(IMS 전부터 남아 있던 것)도 들어 있고, 목록에 **Carried over** 로 표시됩니다.
- 고객 크레딧은 따로 칩으로 나오지 않습니다.
- 고객 결제는 그 결제를 받은 브랜치로 셉니다.

<a id="cal-day"></a>
## Day 보기
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**무엇인가**
**Day** 보기는 하루의 모든 것을 이 순서로 목록에 펼칩니다. 내 권한이 여는 부분만 보입니다.

| 부분 | 무엇이 나오나 |
|---|---|
| **Sales this day**(그날 매출) | 순매출 · 오더 수 · 평균 오더 · 지난해 같은 날 — `analytics` 권한만. **GP %** 는 `cost` 권한도 있을 때만. **With freight etc., before tax** 는 운임 등을 더한 세전 합계. **Analytics** 를 누르면 분석 화면이 열립니다 |
| **Tasks** | 그날의 Task. **+ Task** 로 그날 Task 를 더합니다 |
| **Customer invoices due** | 그날 기한인 고객 인보이스 — **Invoice** · **Bill to** · **Branch** · **Total** · 남은 금액 |
| **Payments received** | 그날 받은 고객 결제(**Method**) |
| **Refunds** | 그날의 환불(있을 때만) |
| **Supplier bills and charges due** | 그날 기한인 청구서 · 비용 청구서 — **Kind** · **Number** · **Due** · **Amount** · **Left** · **State** |
| **Supplier payments** | 그날의 공급처 지급(**Paid against** · **Discount**) — 선급금으로 갚은 bill 도 |
| **Supplier deposits sent** | 그날 공급처에 보낸 선급금마다 — **Supplier** · **Deposit** · **Amount** · **Applied** 또는 **Not applied yet** |

**어떻게**
줄을 누르면 그 인보이스 · 청구서 · 비용 청구서가 원래 화면에서 열립니다.

**알아 둘 것**
- 줄이 아주 많은 날은 앞 500 줄만 보이고 "Showing the first … of …" 라고 나옵니다.
- 「Sales this day」의 순매출은 **Analytics** 와 같은 뜻입니다([「순매출」의 뜻](#an-net-sales)).

<!-- SCREENSHOT: cal-day-1 · Sales this day · Tasks · Customer invoices due 가 있는 Day 보기 -->

<a id="cal-tasks"></a>
## Task(할 일) · 공지(Notice)
<!-- screen: dashboard.html · BUILD 2026-12-23 · db v11a -->
<!-- who: all -->

**무엇인가**
**Task** 는 날짜에 적어 한 사람이나 여러 사람에게 맡기는 할 일입니다 — 예: "Customer A 가 화요일에 돈 준다고 함" · "목요일 Customer B 배달".
**공지(Notice)** 는 여러 사람에게 알리는 글입니다 — 예: "금요일 도크 문 닫음". 받은 사람은 저마다 읽고 **Got it**(확인)을 누릅니다.

**누가 — Task**
- 누구나 Task 를 만들고 누구에게나 맡길 수 있습니다 — 한 사람에게도, 여럿에게도.
- 내가 만든 것과 나에게 맡겨진 것이 보입니다. 매니저 이상은 모두의 것이 보입니다.
- 만든 사람 · 맡은 사람 누구나 · 매니저 이상이 고치고 끝낼(완료) 수 있습니다. 여럿이 맡은 Task 는 "Anyone on it can mark it done — it is done for everyone."(누구든 끝내면 모두에게 끝)
- 맡은 사람은 누구나 사람을 더할 수 있습니다. 나는 스스로 빠질 수 있고, 다른 사람을 빼는 것은 만든 사람과 매니저 이상만 합니다.
- 지우기는 만든 사람과 매니저 이상만.

**누가 — 공지**
- 누구나 공지를 올릴 수 있습니다.
- 올린 사람은 받는 사람이 아닙니다 — 내 목록에는 오지 않습니다.
- 고치기 · 닫기 · 다시 열기 · 지우기는 올린 사람과 매니저 이상만 합니다. 받은 사람은 **Got it** 만 누릅니다.

**어떻게 — Task 만들기**
1. 위의 **+ Task** 나 날짜 옆 작은 **+** 를 누릅니다(그 날짜가 채워집니다).
2. **Type**(종류)은 **Task** 입니다.
3. 채웁니다:
   - **Title** — 할 일
   - **Date** — 그리고 **All day**(종일), 아니면 체크를 풀고 시각
   - **Assigned to** — 맡을 사람마다 **+ Add a person…** 을 누릅니다(처음 한도는 20 명 — admin 이 바꿀 수 있고, 그러면 목록에 "Up to n people" 이 나옵니다). 이름 옆 **×** 는 그 사람을 뺍니다
   - **Category** — 예: Payment promise · Call · Delivery · Other
   - **Linked to** — 무엇에 대한 일인지 하나: 고객 · 공급처 · 판매 오더 · 발주 · 고객 인보이스 · 공급처 인보이스. 종류를 고르고 · 적어서 찾고 · 맞는 것을 누릅니다
   - **Notes** — 메모
   - **Email** — **Email the people newly added** 는 창을 열 때마다 체크돼 있습니다. "Untick to add them quietly; it still shows on their calendar and My tasks (in WMS too)."(체크를 풀면 메일 없이 맡긴다 — 달력 · My tasks 에는 그대로 · WMS 에도)
4. **Save** 를 누릅니다.

**어떻게 — 공지 올리기**
1. 위의 **+ Task** 나 날짜 옆 작은 **+** 를 누릅니다.
2. **Type** 에서 **Notice** 를 고릅니다("tell a group; each person presses Got it" — 여러 사람에게 알리고 저마다 Got it 을 누른다). 종류는 만들 때만 고릅니다 — 나중에 Task 를 공지로, 공지를 Task 로 바꿀 수 없습니다.
3. 채웁니다:
   - **Title** — 알릴 내용
   - **Date** — 달력에서 공지가 놓이는 자리입니다. 날짜가 뒤여도 올리는 즉시 받는 사람에게 보입니다
   - **Send to**(받는 묶음) — 묶음을 고릅니다. 묶음 뒤 숫자는 나를 뺀 사람 수입니다:

     | 묶음 | 누가 드나 |
     |---|---|
     | **All staff** | 모든 직원 |
     | **Toronto** | Edmonton 묶음이 아닌 사람 모두 — admin · supervisor 는 늘 여기 |
     | **Edmonton** | Edmonton 창고에서만 일하는 사람(admin · supervisor 는 아님) |
     | **Warehouse** | **worker** 역할인 사람(창고 직원) — 두 지점 모두 |
     | **Office** | IMS 화면에 들어갈 수 있는 사람 모두 |

     한 사람이 여러 묶음에 들 수 있습니다. 공지 하나는 묶음 하나로 보냅니다.
   - **Readers**(받는 사람) — 묶음을 고르면 그 묶음 사람들이 이름으로 펼쳐집니다. 예: "12 people get this notice — take anyone off with ×, or add someone, before you save."(12 명이 받는다 — 저장 전에 × 로 빼거나 더할 수 있다). **×** 로 빼고, **+ Add a person…** 으로 묶음 밖 사람을 더합니다. 받는 사람 수에 한도는 없습니다. 묶음을 다시 고르면 명단이 그 묶음으로 새로 바뀝니다
   - **Ends on**(끝나는 날) — 안 적어도 됩니다. "After this day it leaves the lists of people who have not read it."(이 날이 지나면 안 읽은 사람의 목록에서 내려간다) 오늘이나 그 뒤 날짜여야 합니다
   - **Category** · **Linked to** · **Notes** 는 Task 와 같습니다. 알릴 글은 **Notes** 에 다 적습니다 — 잘리지 않고 다 보입니다
   - **Email** — **Email everyone in the group** 이 체크돼 있습니다. **Readers** 명단의 사람들에게 메일이 갑니다
4. **Save** 를 누릅니다. 알림에 예를 들어 "Notice posted to Toronto (12)" 가 나옵니다.

**어떻게 — 공지 읽기(Got it)**
1. 공지를 엽니다 — 달력에서, [Action Centre](06-action-centre.md#action-my-tasks) 의 **My tasks** 에서, WMS 의 **Tasks** 에서([WMS 에서 내 Task](04-wms.md#wms-tasks)), 또는 메일의 링크로.
2. 읽고 **Got it** 을 누릅니다. 알림에 "Marked as read" 가 나옵니다.
3. 내 목록에서만 내려갑니다. 다른 사람에게는 그 사람이 **Got it** 을 누를 때까지 그대로 보입니다.

**어떻게 — 끝내기 · 다시 열기 · 지우기**
1. 달력의 Task 나 공지를 누릅니다.
2. Task 는 **Mark done** 으로 끝냅니다. 끝낸 Task 는 줄이 그어집니다. **Reopen** 은 다시 엽니다.
3. 공지는 **Close notice** 를 누르면 아직 안 읽은 사람 모두의 목록에서 내려갑니다("Notice closed"). **Reopen notice** 는 다시 엽니다. 모두 읽어도 공지는 저절로 닫히지 않습니다.
4. **Delete** 는 확인한 뒤 지웁니다.

**어떻게 — 누가 읽었나 보기**
- 공지를 엽니다. 올린 사람과 매니저 이상에게는 예를 들어 "1 of 3 read · not read yet: Staff C, Staff D"(3 명 중 1 명 읽음 · 아직 안 읽은 사람), 모두 읽었으면 "everyone has read it" 이 보입니다. 창에는 "Posted by … to …"(누가 · 어느 묶음에 올렸나)와, 닫혔거나 끝났으면 "closed by …" · "ended" 도 나옵니다.
- 달력에서 공지는 **Notice ·** 와 제목으로 보이고, 묶음과 읽은 수가 붙습니다(예: "Toronto · 1/3 read"). 내가 아직 안 읽은 공지는 **Notice** 가 굵게 보입니다.
- 달력 아래 **Notices I posted**(내가 올린 공지)에 지난 30 일 것과 아직 열린 것이 나옵니다: **Notice** · **To**(묶음) · **Posted**(올린 날) · **Ends** · **Read**(예: **1** / 3) · **Not read yet**(모두 읽었으면 "everyone") · 열림(open) · 닫힘(closed) · 끝남(ended). 제목을 누르면 열립니다.

**어떻게 — 공지 고치기**
1. 공지를 엽니다(내가 올렸거나 매니저 이상).
2. 제목 · 날짜 · **Ends on** · 메모를 고칩니다. **Readers** 에서 **×** 로 사람을 빼거나 **+ Add a person…** 으로 더합니다. "Each person presses Got it — it leaves only their list. People added now get an email; who has read it stays as it is."(저마다 Got it 을 누르면 그 사람 목록에서만 내려간다 · 지금 더한 사람은 메일을 받는다 · 이미 읽은 기록은 그대로)
3. **Save** 를 누릅니다. 묶음은 올릴 때 고른 그대로 남습니다.

**메일**
다른 사람을 Task 에 더하면 IMS 가 그 사람에게 Task 링크가 든 메일을 한 통 보냅니다 — 새로 더한 사람에게만, **Email the people newly added** 가 체크돼 있을 때만. **Save** 뒤 알림에 "emailed …" 가, 체크를 풀었으면 "not emailed" 가 나옵니다. 나 자신에게 맡긴 Task 는 메일이 오지 않습니다.
새 공지는 **Email everyone in the group** 이 체크돼 있으면 받는 사람마다 한 통씩 보냅니다. 메일에는 제목 · 날짜 · 끝나는 날 · 메모 전문과, 열어서 **Got it** 을 누르는 링크가 있습니다. 공지를 고칠 때는 새로 더한 사람에게만 메일이 갑니다.
받는 주소가 회사 주소가 아니면 메일에는 링크만 있습니다 — 제목 · 메모 · 날짜는 IMS 안에만 있습니다.

**알아 둘 것**
- 날짜가 지난 열린 Task 는 빨갛게 보입니다. 공지는 기한이 없어 빨개지지 않습니다.
- 닫힌 공지와 **Ends on** 날이 지난 공지는 달력에서 줄이 그어집니다.
- 남에게서 받은 Task 를 다른 사람에게 넘기면 **Save** 뒤 내 달력에서 빠집니다(내가 만들었거나 매니저 이상이면 그대로) — 알림이 알려 줍니다.
- 매니저 이상은 위에서 **Everyone's tasks**(모두) · **My tasks**(내 것)를 고릅니다.
- 내 열린 Task 와 아직 안 읽은 공지는 [Action Centre](06-action-centre.md#action-my-tasks) 의 **My tasks** 탭과 WMS 화면 맨 위의 **Tasks** 에도 있습니다([WMS 에서 내 Task](04-wms.md#wms-tasks)). 두 곳의 빨간 숫자 모두 이것을 셉니다.
- 매니저 이상은 **Edit list**(**Task categories**)로 분류 목록을 고칩니다. 쓰고 있는 분류는 지울 수 없습니다 — 대신 끕니다.
- Task 와 공지는 반복되지 않습니다. 다음 날짜에는 새로 만듭니다.

<!-- SCREENSHOT: cal-tasks-1 · Assigned to · Category · Linked to 가 있는 New task 상자 -->
<!-- SCREENSHOT: cal-tasks-2 · Send to · Readers 명단 · Ends on 이 있는 New notice 상자 -->
<!-- SCREENSHOT: cal-tasks-3 · 달력 아래 Notices I posted -->

<a id="an-start"></a>
## Analytics
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 ; ims-auth.js · BUILD nav v39 -->
<!-- who: manager, admin, accounting -->

**무엇인가**
**Analytics** 는 회사 전체 매출을 보여 줍니다: 달마다 · 날마다 · 연도 비교 · 브랜치 · 브랜드 · 고객. 탭은 일곱 — **Sales overview**(매출 개요) · **Customers**(고객) · **Products**(제품) · **Channels**(채널) · **Website**(웹사이트) · **Operations**(운영) · **Reports**(리포트)입니다. 2022 년부터의 판매 이력을 모두 읽습니다. **Operations** 는 2026 년 11 월 1 일부터 셉니다([Operations 탭](#an-operations) 참고). **Reports** 는 Excel · CSV 파일을 만듭니다([Reports 탭](#an-reports) 참고).

**누가**
`analytics` 권한이 있는 사람. 한 사람씩 켭니다 — admin · supervisor 도 켜야 합니다. **GP %** 와 원가는 `cost` 권한도 있는 사람에게만 보입니다.
권한이 없으면 "Analytics is not switched on for you" 가 나옵니다.

**어떻게**
1. IMS 모드 메뉴에서 **Analytics** 를 누릅니다(**Action Centre** 다음).
2. 탭을 누릅니다.
3. 고릅니다:
   - **Period**(기간) — [기간 목록](#an-periods) 참고. 화면을 열면 **This month** 가 골라져 있습니다(**Operations** 는 처음 열 때 지난 7 일).
   - **Branch** — **All branches** 또는 브랜치 하나. **Website** 에는 브랜치 고르기가 없습니다.
   - **Brand** — 브랜드 이름을 정확히 적거나 **All brands** 로 둠. **Website** · **Operations** 에는 브랜드 고르기가 없습니다.
4. **Show** 를 누릅니다.

**Reports** 는 다릅니다: 위의 고르는 칸이 없습니다. 기간 · 필터 · 칸을 탭 안에서 따로 고르고, **Show** 대신 **Preview** 를 누릅니다([리포트 고르고 내려받기](#an-reports-download) 참고).

**알아 둘 것**
- 브랜치 고르기는 누구에게나 모든 브랜치입니다 — 내가 일하는 브랜치 제한을 따르지 않습니다.
- 화면은 결과를 5 분 동안 기억합니다. 탭을 오가거나 고객을 열었다 돌아와도 다시 읽지 않고, 오른쪽 위에 "cached · n min ago — Show to refresh"(n 분 전 결과)가 나옵니다. 새 숫자는 **Show** 를 누릅니다.

<a id="an-periods"></a>
## 기간 목록
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**보이는 것**

| Period | 시작 ~ 끝 | 비교하는 것 |
|---|---|---|
| **This week**(이번 주) | 일요일 ~ 오늘 | 지난주 일요일 ~ 같은 요일 · 지난해 같은 주 |
| **Last week**(지난주) | 지난주 일요일 ~ 토요일 | 그 전 주 · 지난해 같은 주 |
| **This month**(이번 달) | 1 일 ~ 오늘 | 지난달 1 일 ~ 같은 날 · 지난해 같은 날들 |
| **Last month**(지난달) | 지난달 전체 | 그 전 달 전체 · 지난해 같은 달 |
| **This fiscal year (from Sep 1)**(이번 회계연도) | 9 월 1 일 ~ 오늘 | 한 해 전 같은 날들 |
| **Last fiscal year**(지난 회계연도) | 9 월 1 일 ~ 8 월 31 일 | 한 해 전 같은 날들 |
| **Last 12 months**(지난 12 달) | 열한 달 전 그 달 1 일 ~ 오늘 | — |
| **This year**(올해) | 1 월 1 일 ~ 오늘 | 지난해 같은 날들 |
| **Last year**(지난해) | 지난해 1 월 1 일 ~ 12 월 31 일 | 한 해 전 같은 날들 |
| **All history (2022 –)**(전체 이력) | 이력 처음 ~ 오늘 | — |
| **Custom months…**(달 고르기) | 시작 달 ~ 끝 달 | — |
| **Custom dates…**(날짜 고르기) | 시작 날 ~ 끝 날 — 93 일까지. 더 길면 끝 날에서 93 일로 줄이고 알려 줍니다 | 바로 앞 같은 날 수 · 지난해 같은 날들 |

**알아 둘 것**
- 주는 일요일에 시작합니다. 「지난해 같은 주」 는 364 일 전의 주라 그것도 일요일에 시작합니다.
- 「오늘」 은 토론토 날짜입니다.
- 회계연도는 9 월 1 일에 시작합니다. **This year** · **Last year** 는 달력 해입니다.
- 주 · 달 기간은 날짜 그대로 셉니다. 더 긴 기간은 달 단위로 세고, 이번 달은 오늘까지입니다.
- 비교 줄은 기간 카드의 숫자마다 그 밑에 붙습니다 — 주 · 달은 두 줄, 해는 한 줄. 비교가 없는 기간은 없습니다.

<a id="an-overview"></a>
## 매출 개요
<!-- screen: analytics.html · BUILD 2026-12-28 · an v21a -->
<!-- who: manager, admin, accounting -->

**보이는 것**

| 부분 | 무엇을 보여 주나 |
|---|---|
| 기간 카드 | 고른 기간의 **Total sales** · **Orders** · **Average order**(와 **GP %**). **Total sales** 는 "CAD + USD sales + freight and service, before tax"(CAD + USD 판매 + 운임 · 서비스 · 세전)입니다. 숫자마다 그 밑에 비교 줄([기간 목록](#an-periods)) |
| **How total sales is made** | 세 단계 표 · **CSV** 단추: **Product sales in CAD** − **Credits (returns)** = **1. Net sales, CAD** · + USD 판매(그날의 Bank of Canada 환율) = **2. Net sales incl. USD** · + **Freight, service, surcharge, order discounts** = **3. Total sales**. 아래의 그림과 표는 CAD 순매출(1 번 줄)을 씁니다 |
| 연 누계 | 1 월 1 일부터 오늘까지의 순매출 · 오더 · 평균 오더 — 지난해 같은 날까지와 비교. 기간이 올해이면 나오지 않습니다 — 위 카드와 같은 숫자이기 때문입니다 |
| **Net sales by day** | 기간이 석 달쯤 이하일 때: 날마다 막대 + 지난해 같은 날짜의 선. 주말 막대는 흐림 |
| **Net sales by month** | 달마다 막대. 막대 색의 짙기와 범례는 그 달이 이력의 어느 시기에서 왔는지 — **2022 – Oct 2025** · **Nov 2025 – Oct 2026** · **IMS (Nov 2026 –)**. 이번 달은 흐림 |
| **Year against year** | 해마다 선 하나와 달별 표. 이번 달은 오늘까지 잘라 그 밑에 지난해 같은 날까지. "·" 는 자료 없음 |
| **By branch** | 브랜치마다 순매출 · 비율 · 오더 · 평균 오더 |
| **Top brands** | 큰 브랜드 20 개 + 나머지 브랜드 합 |
| **Sales billed in USD** | USD 판매 — 위 CAD 순매출에는 넣지 않습니다: **USD product sales** ≈ **In CAD — Bank of Canada rate on each day**(그날 캐나다 은행 환율), 거기에 + **CAD net sales** = **Net sales incl. USD, in CAD**. 운임 등 다른 USD 줄은 따로 적습니다. 표가 이력의 시기별로 나눕니다. USD 판매가 있을 때만 보입니다 |
| **About these numbers** | 자료의 빈 곳과 시기마다의 출처([About these numbers](#an-gaps)) |

**어떻게**
- 막대에 마우스를 올리면 숫자가 나옵니다: 제품 판매 · 크레딧 · 순매출 · 운임 등 · 오더(와 GP). 화면 끝에서도 상자가 화면 안에 머뭅니다.

**알아 둘 것**
- 운임 · 서비스 줄은 2025 년 11 월 전에는 남아 있지 않습니다. **Total sales** 는 두 기간이 모두 2025 년 11 월 뒤일 때만 앞 기간과 비교합니다. 아니면 비교 줄이 "without freight" 로 2 번 줄을 비교하고, 표의 3 번 줄은 "no freight kept before Nov 2025" 라고 나옵니다.
- **Average order** 는 CAD 순매출 ÷ 오더 수입니다.
- **By branch** 의 **Not recorded** 는 옛 이력에서 브랜치가 없는 판매 — 대부분 크레딧입니다. Toronto 에 더하지 않습니다. 그 줄의 GP % 는 뜻이 약합니다.
- **This month** · 전체 브랜치로 열면 조금 전에 세어 둔 숫자가 먼저 나오고("Counted at 12:44 · updating…" — 12:44 에 센 숫자, 새로 세는 중), 잠시 뒤 지금 숫자로 바뀝니다. **Show** 를 누르면 늘 다시 셉니다.
- 브랜드를 고르면 **Orders** 는 그 브랜드가 든 오더 수입니다.
- 주 · 달 기간이면 **By branch** · **Top brands** 도 그 기간의 날짜 그대로 셉니다.

<!-- SCREENSHOT: an-overview-1 · 기간 카드 · How total sales is made 표 · Net sales by month 가 있는 매출 개요 -->

<a id="an-customers"></a>
## Customers 탭(고객)
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**보이는 것**

| 부분 | 무엇을 보여 주나 |
|---|---|
| 카드 넷 | **Customers who bought**(산 고객) · **New customers**(처음 산 고객) · **Returning customers**(다시 산 고객) · **Lost customers**(비교 기간엔 샀는데 이번엔 안 산 고객) — 모두 비교 기간과 비교 |
| **Customers by net sales** | 본사 한 줄에 매장을 더한 순위. 칸: **Net sales** · **Before**(비교 기간) · **Change** · **Orders** · **Avg order** · (**GP %**) · **Last order**. **New** = 처음 오더가 이 기간에 있는 고객. 위 100 곳 + **All other customers**(나머지 합) |
| **Customers at risk** | 늘 사던 고객인데 뜸해진 곳([끊길 위험](#an-risk)) |
| **About these numbers** | 이 기간의 메모 — 매출 개요와 같은 꼴 |

**어떻게**
1. **Customers** 탭을 누르고 기간 · 브랜치 · 브랜드를 골라 **Show** 를 누릅니다.
2. 본사 옆 ▸ 를 누르면 매장마다 줄이 펼쳐집니다. ▾ 로 접습니다.
3. 고객 이름을 누르면 그 고객 화면이 열립니다([고객 한 곳](#an-customer)).
4. 카드의 **CSV** 로 내려받습니다. 고객 CSV 는 본사 밑에 매장마다 한 줄이 있습니다.

**알아 둘 것**
- 비교 기간은 매출 개요와 같습니다: 주 · 달이면 첫째 비교(지난주 · 지난달), 회계연도 · 달력 해면 지난해 같은 날까지. **Last 12 months** · **All history** · **Custom months…** 는 비교가 없어 **Lost customers** 에 "needs a comparison period"(비교 기간이 필요) 가 나옵니다.
- 브랜치 · 브랜드 고르기는 순위와 산 · 다시 산 · 끊긴 고객 수에 걸립니다. **New customers** 는 무엇을 골랐든 회사 전체에서 그 고객의 첫 제품 오더로 셉니다.
- 처음 산 고객 수는 높게 나올 수 있습니다: 2025 년 11 월 전 오더 상당수가 고객에 이어져 있지 않아, 처음 이어진 오더가 첫 오더처럼 보일 수 있습니다.
- 고객이 없는 옛 이력 줄은 회색 **(no customer)** 한 줄입니다. 고객 수에는 세지 않습니다.

<!-- SCREENSHOT: an-customers-1 · Customers 탭: 카드 넷 · 본사 하나를 펼친(▾) Customers by net sales · Customers at risk -->

<a id="an-risk"></a>
## 끊길 위험(Customers at risk)
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**무엇인가**
늘 꾸준히 사던 본사 중 요즘 뜸해진 곳을 오늘 기준으로 센 목록입니다. **Customers** 탭의 마지막 카드입니다.

**규칙**
셋이 모두 맞으면 끊길 위험입니다:
1. 지난 12 달에 **서로 다른 날 3 일 이상** 샀다.
2. 마지막 오더 뒤 지난 날이 평소 간격의 **2 배**보다 길다.
3. 마지막 오더 뒤 **30 일 이상** 지났다.

**평소 간격**은 지난 12 달 오더 날 사이 간격의 가운데 값(중앙값 — 간격의 반은 이보다 짧고 반은 깁니다)입니다. 목록은 지난 12 달 순매출이 큰 순서입니다.

**보이는 것**
**Last order**(마지막 오더) · **Days since**(지난 날) · **Usual gap**(평소 간격) · **Order days (12 mo)**(12 달 오더 날 수) · **Net sales (12 mo)**(12 달 순매출) · (**GP %**). ▸ 로 매장마다 마지막 오더 · 12 달 매출을 봅니다.

**알아 둘 것**
- 목록은 회사 전체입니다. 브랜치 · 브랜드 고르기와 기간이 바꾸지 않습니다.
- 목록은 밤마다 셉니다. 카드 제목에 센 시각이 "counted … (Toronto, nightly)"(토론토 시각 · 밤마다)로 나옵니다. 고객 화면의 **At risk?** 카드에도 같은 시각이 나옵니다.
- 하루에 오더가 여럿이어도 오더 날은 하루입니다.
- 화면은 500 곳까지 보여 주고, CSV 에도 같은 줄이 있습니다.

<a id="an-customer"></a>
## 고객 한 곳
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**어떻게**
1. **Customers** 탭에서 고객 이름을 누릅니다 — **Customers by net sales** · **Customers at risk** 의 이름이나 ▸ 아래 매장.
2. 같은 탭에서 그 고객 화면이 열립니다. **← All customers** 로 돌아갑니다.
3. **Open customer card** 는 **Customers** 화면의 그 고객을 새 탭으로 엽니다.

**보이는 것**

| 부분 | 무엇을 보여 주나 |
|---|---|
| 맨 위 줄 | 이름 · "head office · n stores"(본사 · 매장 수) 또는 "store of …"(… 의 매장) · 위험 목록에 있으면 **At risk** |
| 첫 카드 줄 | 기간의 **Net sales** · **Orders** · **Average order**(와 **GP %**) — 매출 개요와 같은 비교 줄 |
| 둘째 카드 줄 | **First order**(회사 전체 · 브랜치 무관) · **Last order**(n 일 전) · **Usual gap between order days**(중앙값 · 지난 12 달) · **At risk?** |
| 그래프 | **All history** — 고객의 첫 달부터 달마다 순매출. **Selected period** — 고른 기간: 석 달쯤 이하면 날마다 막대 + 지난해 같은 날짜 선, 더 길면 달마다 막대 |
| **Brands they buy** | 그 기간 고객의 브랜드: 순매출 · 비율 · 수량(와 GP %) |
| **Stores** | 본사일 때: 모든 매장(안 산 매장도) — 순매출 · 비교 · 오더 · (GP %) · 마지막 오더(한 번도 안 샀으면 "never") |

**알아 둘 것**
- 본사 화면은 모든 매장을 더합니다. 매장 화면은 그 매장만 — 평소 간격과 **At risk?** 도 그 매장으로 셉니다.
- 브랜치 고르기는 카드 · 그래프 · 브랜드 · 매장에 걸리고, 첫 · 마지막 오더 · 평소 간격 · **At risk?** 에는 안 걸립니다. 이 화면에는 브랜드 고르기가 없습니다.
- **CSV** 는 그래프 · 브랜드 · 매장 카드에 있습니다.

<!-- SCREENSHOT: an-customer-1 · 고객 한 곳: At risk 가 붙은 맨 위 줄 · 카드 두 줄 · All history 그래프 -->

<a id="an-products"></a>
## Products 탭(제품)
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**무엇인가**
**Products** 탭은 어떤 제품이 팔리는지, 매출의 얼마가 신제품에서 나오는지, 어떤 제품이 고객 몇에게 기대거나 팔리지 않게 됐는지를 보여 줍니다. 기간 · 브랜치 · 브랜드는 다른 탭과 같고, **Category**(카테고리)로 더 좁힙니다.

**신제품**
- 제품의 **출시 분기**는 그 제품의 분기 태그(예: Q3 2026)입니다. 태그가 없으면 첫 입고 분기를 씁니다 — 그런 제품에는 "No quarter tag — taken from the first receipt" 가 붙습니다.
- **A product counts as new for** — **1 quarter** · **2 quarters** · **4 quarters**(출시 분기 포함) 동안 신제품으로 셉니다. 탭 위에서 고릅니다.
- **New products sold** · **Customers who bought new products** 는 신제품의 매출 몫과 산 고객 수입니다. **Missing launch-quarter tag** 는 태그 없이 팔린 제품입니다.

**보이는 것**

| 부분 | 보여 주는 것 |
|---|---|
| **Products by net sales** | 순위 · 순매출 · 몫 · 앞 기간 · 앞 순위 · **GP %**(`cost` 권한). **New** 는 신제품. 제품을 누르면 그 제품 화면 |
| **Brands** · **Categories** | 같은 것을 브랜드별 · 카테고리별로 |
| **Products that rely on a few customers** | 상위 200 제품 가운데 고객 셋이 대부분을 사는 제품 — **Biggest customer**(가장 큰 고객) |
| **Stopped selling** | 비교 기간에는 팔렸고 이번 기간에는 안 팔린 제품. 주 · 달 · 해 기간을 고릅니다 — "stopped products are found against the comparison period" |
| **Launch-quarter cohorts** | 출시 분기마다 그 제품들의 순매출을 출시 뒤 달마다 — "all history (the period above does not change this table)"(전체 이력 · 위 기간과 무관) |

**제품 하나**
제품을 누르면 달별 순매출("Faded bar = month so far" — 흐린 막대 = 이번 달 지금까지) · 팔린 팩 크기(**Sold (packs)** · **Units (base)**) · 브랜치 · 그 기간에 산 고객과 **Last order**(마지막 주문)가 보입니다.

**알아 둘 것**
- "Units are in base units (packs counted by their size)"(수량은 낱개 기준 · 팩은 크기만큼).
- 제품 GP 는 판매마다 맞춘 원가만 셉니다.

<a id="an-channels"></a>
## Channels 탭(판매 채널)
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**무엇인가**
**Channels** 탭은 순매출을 어디서 팔렸는지로 나눕니다: **Asung web**(asung.ca) · **Aone web**(aonebeauty.com) · **B2B**(직원이 넣은 오더 · counter · 서비스 오더) · **POS** · **Unknown**(옛 이력에서 가를 수 없는 것). 채널을 다 더하면 회사 합계입니다.

**보이는 것**
- 채널마다 카드 — 순매출 · 몫 · 비교 기간 대비 변화.
- **Net sales by month and channel** — 달마다 채널을 쌓은 막대.
- **By channel** — 채널마다 순매출 · 몫 · 고객 · GP(`cost` 권한). "Customers are counted once per head office · the total counts each customer once even if they bought in several channels."(고객은 본사 하나로 · 합계는 여러 채널에서 산 고객도 한 번)
- **Aone web** 고객: **Customers who bought**(산 고객) · **Repeat buyers**(다시 산 고객) · **Repeat rate**. 다시 산 고객 = 그 기간에 Aone web 으로 샀고 Aone web 오더가 모두 둘 이상. 새 고객과 다시 산 고객은 겹치므로 더해도 산 고객 수가 되지 않습니다. Aone 고객 숫자는 2025-11-01 부터 셉니다.

**Aone web 상세**
**Open Aone detail ›** 을 누릅니다. 몇 초 걸립니다.
- **Aone web buyers by month** — 달마다 새 고객 · 전에 산 고객 · 오더 · 평균 오더.
- **Median days to 2nd order** · **Came back within … days** — "Share of new customers who placed a second Aone web order within 30, 60 and 90 days · · = not enough days yet."(새 고객 중 30 · 60 · 90 일 안에 두 번째 오더를 낸 몫 · 「·」 = 아직 날이 모자람) 이 표는 거르기와 상관없이 전체 이력입니다.
- **Order size**(오더 크기) · **Top brands** · **Top products** · **Where buyers are**(주별).

<a id="an-website"></a>
## Website 탭(웹 방문)
<!-- screen: analytics.html · BUILD 2026-12-23 · an v17a -->
<!-- who: manager, admin, accounting -->

**무엇인가**
**Website** 탭은 asung.ca 와 aonebeauty.com 을 사람들이 어떻게 쓰는지 보여 줍니다: 누가 오는지, 무엇을 보고 찾는지, 누가 와서 주문하지 않는지. 탭 위에서 스토어를 고릅니다. 이 탭에는 브랜치 · 브랜드 거르기가 없습니다. 직원 브라우저의 방문은 뺍니다.

**부분**

| 부분 | 보여 주는 것 |
|---|---|
| **Overview** | **Visitors**(방문자) · **Signed-in visitors**(로그인 방문자) · **Accounts that ordered**(주문한 계정) · **Page views** · **Product views** · **Searches** · **Added to cart** · 결제 · 주문 · **Visitors by day** |
| **Visitors** | 로그인한 계정 — 본 수 · 장바구니 · 마지막 주문 · 그 기간 주문 여부. **Approved** / **Not approved**, **Never ordered** / **Ordered inside this period** 로 거릅니다. 계정을 누르면 **Visit history (last 180 days)** |
| **Pages & products** | **Page groups** · **Top pages** · **Brands viewed** · **Products viewed** · **Collections viewed** — **Bought within 14 days of viewing**(본 뒤 14 일 안에 삼). **Who viewed this product** 는 본 계정 목록. 페이지 표가 먼저 나오고, 기간이 길면 제품은 몇 초 뒤에 이어서 나옵니다("Counting products…") |
| **Searches** | **What people searched for**(찾은 말) · **Searches worth a look** — "Found nothing, or no product was opened after it"(아무것도 못 찾았거나 찾은 뒤 제품을 열지 않음) |
| **Where** | **In Canada** · 브랜치 지역 · **By province** · **Top cities** 별 계정 |
| **Not ordering** | **Visited but did not order**(왔지만 주문 안 함) · **Possible price watchers**(가격 보러 오는 듯한 계정) · **Customers who stopped visiting**(오지 않게 된 고객) · **Customers who never visited**(한 번도 안 온 고객) |

**알아 둘 것**
- **One-look visits**(한두 페이지만 보고 끝난 방문)는 큰 숫자 · 그래프 · 페이지와 제품 목록에서 뺍니다. 로그인하지 않고, 다른 사이트를 거치지 않고 와서, 제품 · 컬렉션 페이지 한두 개만 열고 그날 다른 일은 하지 않은 방문입니다. 대부분 자동 방문으로 보입니다. 숫자 옆 회색 "+n one-look" 이 빼낸 수입니다. **Pages & products** 에서 **One-look visits** 를 **Counted in** 으로 바꾸면 넣어서 셉니다.
- **Overview** 와 **Pages & products** 의 긴 기간(**This fiscal year** · **Last 12 months** · **This year** · **All history**)은 오늘 새벽에 세어 둔 숫자(어제까지)로 먼저 열립니다: "Through … · counted …". **Show** 를 누르면 오늘까지 다시 셉니다. **Pages & products** 에서 브랜드 하나를 고르면 그 브랜드를 같은 날까지 바로 세며, 몇 초 걸립니다.
- **Not ordering** 에서는 "An order on any channel counts (order date, invoiced or not)."(어느 채널이든 주문 날짜로 · 인보이스 여부 무관).
- **Possible price watchers** 는 도매 승인 계정 가운데 주문 없이 여러 날에 걸쳐 제품을 많이 본 계정입니다. "Browsing pattern looks automated" · "Browsing pattern may be automated" 표시는 사람이 아니라 프로그램일 수 있다는 뜻입니다.
- 이메일은 로그인한 계정만 보입니다. Aone web 매출 자체는 **Channels** 탭에 있습니다.

<a id="an-net-sales"></a>
## 「순매출」의 뜻
<!-- screen: analytics.html · BUILD 2026-12-28 · an v21a -->
<!-- who: manager, admin, accounting -->

**Net sales**(순매출) = 제품 줄 · 줄 할인 뒤 · 세전 · CAD — 에서 제품 크레딧을 뺀 것.

**순매출에서 빠지는 것**
- 세금 — 이 화면 어디에도 없습니다.
- 운임 · 서비스 · 할증 · 오더 할인 줄. **Freight, service, surcharge, order discounts** 로 따로 보이고 매출 개요의 **3. Total sales** 에 들어갑니다.
- 이월 인보이스(IMS 를 시작할 때 들여온 잔액) — 판매가 아닙니다.
- 콤보의 구성품 — 콤보 줄 하나로 한 번만 셉니다.
- CAD 가 아닌 인보이스 · 크레딧(**About these numbers** 에 나옵니다).

**날짜**
- 판매는 인보이스 날짜에 셉니다.
- 크레딧은 크레딧 날짜에 셉니다 — 되돌린 판매의 날짜가 아닙니다.

**오더와 GP**
- **Orders** = 제품 줄이 하나라도 있는 오더. 크레딧만 있는 문서는 오더가 아닙니다.
- **Average order** = 순매출 ÷ 오더 수.
- **GP %** 는 원가를 아는 판매만으로 셉니다. 원가는 2022 년부터 모든 이력에 있고, 원가가 없는 판매 줄이 조금 있습니다 — [About these numbers](#an-gaps).

**Product not recorded (old system)**(옛 시스템 — 제품 기록 없음)
옛 시스템의 판매 보고서에는 제품 없이 남은 판매 줄이 있습니다. 2022 년 ~ 2025 년 10 월, 모두 약 525 만 — 브랜드 표에 **Product not recorded (old system)** 한 줄로 보입니다. 매출과 원가는 정확하고, 어떤 제품 · 브랜드였는지는 모릅니다.

**알아 둘 것**
- Claude 커넥터의 판매 집계도 같은 뜻이라 둘의 순매출이 같습니다.
- 옛 이력(2025 년 11 월 전)에는 운임 줄이 없어서, 그 달들의 **3. Total sales** 에는 운임이 없습니다.
- 여러 달을 합친 **GP %** 도 한 달 때와 같이, 원가를 모르는 판매를 양쪽에서 뺍니다.

<a id="an-gaps"></a>
## About these numbers(이 숫자에 대해)
<!-- screen: analytics.html · BUILD 2026-12-18 · an v14c -->
<!-- who: manager, admin, accounting -->

**무엇인가**
마지막 카드는 고른 기간의 자료에서 빠졌거나 다른 것을 적고, 시기마다 출처 표(**Period** · **From** · **To** · **What an order is** · **Cost**)를 보여 줍니다.

| 코드 | 뜻 |
|---|---|
| `summary_empty` | 옛 이력 요약이 비었다 — IMS 인보이스 전의 것이 모두 빠짐. admin 이 Analytics 요약을 다시 만들어야 한다 |
| `summary_behind` | 밤마다 만드는 매출 요약이 늦다 — 그 뒤 날은 그때그때 읽어 숫자는 맞지만 화면이 느리다. admin 이 밤 Analytics 작업을 확인해야 한다 |
| `brand_moved` | 제품 브랜드를 바꿔 IMS 전 브랜드 합계 일부가 옛 브랜드에 남아 있다. 매출 합계는 맞고 브랜드별 나눔만 낡았다. admin 이 Analytics 요약을 다시 만들어야 한다 |
| `no_data` | 이 날짜 전에는 판매 자료가 없다 |
| `cost_missing` | 원가가 하나도 없는 달 — 그 달의 GP 는 빈칸(`cost` 권한만) |
| `cost_partial` | 판매 일부에 원가가 없는 달 — GP 는 원가 있는 부분만(`cost` 권한만) |
| `old_sku` | SKU 가 IMS 제품이 아닌 이력 줄 — 줄에 적힌 브랜드로 센다 |
| `unrecorded` | 제품 없이 남은 옛 시스템 줄 — **Product not recorded (old system)** 로 보인다([「순매출」의 뜻](#an-net-sales)) |
| `no_location` | 브랜치가 없는 문서 — **Not recorded** 로 보인다 |
| `usd_orders` | USD 로 청구된 고객의 이력 오더 — 바꾸지 않고 그대로 더함 |
| `non_cad` | 다른 통화의 IMS 줄 — 매출에서 뺌 |

**알아 둘 것**
- 날마다 그래프도 그 아래에 자기 메모를 같은 꼴로 적습니다.
- **Customers** 탭에 「두 달력 해에 걸쳐 인보이스된 오더」 알림이 나올 수 있습니다. 범위가 해 전체를 덮으면 그런 오더는 해마다 한 번씩 세어 오더 수가 조금 많을 수 있습니다. 매출 금액은 그대로입니다.
- 오른쪽 위 시각("History summary built …")은 옛 이력 요약을 마지막으로 다시 만든 때입니다.

<a id="an-export"></a>
## CSV · 인쇄 · PDF
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**어떻게**
- 카드의 **CSV** 는 그 카드의 표를 내려받습니다 — 화면과 같은 숫자. 원가 칸은 `cost` 권한이 있을 때만 들어 있습니다.
- **Print / PDF** 는 화면 전체를 인쇄합니다. PDF 로 만들려면 프린터에서 "PDF 로 저장"을 고릅니다.

**알아 둘 것**
- 인쇄는 다크 화면에서도 늘 흰 바탕입니다.
- **Reports** 에는 **Print / PDF** 단추가 없습니다. 파일을 받아 Excel 에서 인쇄합니다.
- 0 으로 시작하는 번호와 바코드 같은 긴 번호는 CSV 를 Excel 에서 열어도 바뀌지 않습니다. IMS 에서 받는 CSV 는 모두 그렇습니다.
- 라인이 많거나 칸을 직접 고르려면 [Reports 탭](#an-reports)을 씁니다.

<a id="an-operations"></a>
## Operations 탭(운영)
<!-- screen: analytics.html · BUILD 2026-12-26 · an v20 -->
<!-- who: manager, admin, accounting -->

**무엇인가**
**Operations** 는 날마다 회사에서 생긴 일을 보여 줍니다: 들어온 오더 · 창고 일 · 오더 고침 · 돈 · POS · 재고. 항목이 줄이고, 날짜가 칸이고, 오른쪽 **Period** 칸이 고른 기간 전체입니다. 가장 최근 날이 오른쪽 **Period** 옆에 있습니다.

**누가**
`analytics` 권한이 있는 사람 — 숫자 뒤 목록도 마찬가지입니다(고객 이름 · 금액 · 결제가 보입니다). 이 탭에는 원가 칸이 없습니다.

**어떻게**
1. **Analytics** 에서 **Operations** 탭을 누릅니다.
2. 처음 열면 기간이 지난 7 일입니다. 다른 기간을 골라도 됩니다 — **This week** · **Last week** · **This month** · **Last month** · **Custom dates…**.
3. **Branch** 를 고릅니다 — **All branches** 또는 브랜치 하나. 이 탭에는 브랜드 고르기가 없습니다.
4. **Show** 를 누릅니다.

**무엇이 보이나**
묶음 여섯이 위아래로 있습니다:

| 묶음 | 항목 |
|---|---|
| Coming in(들어옴) | **Orders in**(들어온 오더) · **New and returning customers**(새 고객 · 다시 온 고객) · **Web sign-ups and B2B applications**(웹 가입 · B2B 신청) |
| Work(일) | **Confirmed**(확정) · **Shipped**(출고) · **Open at end of day**(그날 끝 진행 중) · **Backorders**(백오더) · **Backorder share of orders in**(들어온 오더 중 백오더 몫) |
| Changes(고침) | **Changes after confirm**(확정 뒤 고침) · **Shipped as first confirmed**(처음 확정대로 출고) · **Merges and splits**(합치기 · 나누기) |
| Money(돈) | **Invoices**(인보이스) · **Credit notes**(크레딧 노트) · **Payments received**(받은 결제) |
| POS | **POS** |
| Stock and shipping(재고 · 배송) | **PO receipts**(PO 입고) · **Transfers**(트랜스퍼) · **Stock adjustments**(재고 조정) · **Freightcom shipments**(Freightcom 예약) |

- 항목 줄에는 그 항목의 첫 칸이 보입니다. **▸** 를 누르면 나머지 칸이 열립니다(예: **Orders in** 의 스토어별 · **Open at end of day** 의 단계별). 모든 항목은 닫힌 채로 시작합니다. **Expand all** · **Collapse all** 은 모든 항목을 열거나 닫습니다.
- **Orders in**(들어온 오더) · **Confirmed**(확정) · **Shipped**(출고) · **Open at end of day**(그날 끝 진행 중)는 건수 아래에 금액이 초록색으로 보입니다. 표 위의 **Orders** · **Amount** · **Both** 로 무엇을 볼지 고릅니다. 처음에는 **Both** 입니다. 금액이 없는 줄은 그대로입니다.
- 금액은 세금 전 · 줄 할인 뒤 · CAD 입니다. 운임 · 차지 · 오더 전체 할인은 들어 있지 않습니다. USD 오더는 건수에는 있고 금액에는 없습니다 — 줄을 펼치면 **USD orders (not in value)** 에 그 수가 보입니다.
- **Orders in** · **Confirmed** 의 금액은 그 오더들의 지금 값입니다(백오더로 갈린 몫 포함). **Shipped** 의 금액은 그날 나간 수량의 값입니다 — 오더 전체의 값이 아닙니다.
- 항목 옆 **ⓘ** 에 마우스를 올리면 그 항목이 무엇을 세는지 나옵니다.
- 표 아래 알림 글은 고른 기간에 알아 둘 것을 말합니다.

**Open at end of day** 는 그날이 끝났을 때(오늘은 지금) 아직 열려 있는 창고 오더를 **Sales Orders** 와 같은 상태 이름으로 셉니다. **▸** 를 누르면 단계가 열립니다.

| 줄 | 뜻 |
|---|---|
| **Confirmed — waiting for stock** | 백오더 · 프리오더 · 홀드가 아직 열려 있는 오더 |
| **Confirmed — ready to release** | 기다리는 것이 없고 재고가 잡혀 있는 오더 — 창고로 보낼 수 있습니다 |
| **Confirmed — no stock reserved** | 잡힌 재고가 없는 오더. 줄을 새 오더가 이어받은 옛 백오더 오더가 많고, 새 오더가 출고되면 밤에 IMS 가 닫습니다 |
| **Released to WMS** | 창고로 보냈고 아직 시작하지 않은 오더 |
| **Working** | 창고에서 픽 · 팩 하는 오더 |
| **Finalized** | Finalize 가 끝나고 **Ship & invoice** 를 기다리는 오더 |

여섯 단계를 더하면 **Open orders** 입니다. **Amount** 나 **Both** 를 고르면 단계마다 금액도 보입니다 — 오더에 담긴 값(세금 전 · 줄 할인 뒤 · CAD)입니다. 새 오더가 이어받은 백오더 줄은 새 오더에서만 셉니다. USD 오더는 건수에는 들고 금액에서는 빠집니다.

IMS 는 매일 밤 자정 직후에 이 줄을 저장합니다: 그때 열려 있던 오더와 그 단계 · 금액 · 지점입니다. 저장한 날은 그 뒤에 오더가 갈라지거나, 새 오더로 옮겨 가거나, 다른 지점으로 가도 바뀌지 않습니다. 저장을 시작하기 전 날과 저장을 놓친 날은 금액이 *기울어져* 보입니다: 나중에 오더에서 읽은 값이라 그날 밤보다 작을 수 있습니다. 건수는 영향을 받지 않습니다.

**표 옆 차트**
줄 이름을 누르면 차트가 그려집니다: 날마다 막대 하나와 기간 합계. 그 줄을 **▸** 로 열어 두었으면 나눔 칸이 선으로 보입니다. 금액이 있는 줄은 건수와 금액 차트가 둘 나옵니다. **Orders** 나 **Amount** 를 고르면 하나만 나옵니다. 다른 줄 이름을 누르면 그 줄로 바뀝니다. "Click a row name to chart it · a day's number to see its list."(줄 이름 = 차트 · 날짜 숫자 = 목록)

**숫자 뒤 목록**
1. 날짜 칸의 숫자를 누릅니다(마우스를 올리면 파랗게 바뀝니다). 그 숫자를 만든 오더 · 고객 · 라인 · 문서 목록 창이 열립니다 — "Click a blue number to see that day's list."(파란 숫자를 누르면 그날 목록)
2. 줄마다 그 화면으로 가는 링크가 있습니다(판매 오더 · 인보이스 · 크레딧 노트 · 결제 · 입고 · 트랜스퍼 · 재고 조정 · 고객). 링크는 새 탭에서 열려 Analytics 는 그대로 남습니다.
3. 위의 합계가 누른 숫자입니다. **CSV** 는 목록을 내려받습니다.
- 금액을 누르면 그날의 오더와 오더마다의 금액이 나옵니다. 건수를 눌러 나오는 목록에도 마지막 칸에 금액이 있습니다.
- **Period** 칸은 목록이 없습니다. 0 · 빈칸 · "—" 는 누를 수 없습니다.
- 목록은 1,000 줄까지 보입니다: "Showing the first 1,000 of …". 합계는 전부를 셉니다.
- **Open at end of day** 의 목록에는 **Open for (days)** 칸이 있습니다 — 그날까지 오더가 만든 날부터 며칠째 열려 있었는지: **same day**(초록) · 1 ~ 3 일(호박) · 넘으면(빨강), **Sales Orders** 와 같은 색. 오래된 오더가 위에 옵니다.

**알아 둘 것**
- Operations 는 **2026 년 11 월 1 일**부터 셉니다. 더 이른 시작은 잘립니다: "Counted from Nov 1, 2026 — the IMS has no operations record before that."(11 월 1 일 앞은 기록이 없다) 93 일보다 긴 기간은 끝 날까지의 93 일로 줄어듭니다.
- 숫자는 탭을 열 때 셉니다. 오늘 칸에는 **today** 가 붙고 계속 움직입니다: "Today is still in progress — its numbers will keep moving"(오늘은 아직 진행 중)
- **Open at end of day** 의 *기울어진* 숫자는 근사값입니다. 금액만 기울어졌으면 그날 밤에 저장되지 않은 날입니다: "Value is approximate — read from the orders later, so it can be lower than it was that night"(나중에 읽은 값이라 그날 밤보다 작을 수 있음). 건수까지 기울어졌으면 11 월 20 일 앞입니다: "Approximate — worked out from timestamps (before Nov 20, 2026)"(시각으로 거꾸로 셈)
- "—" 는 그날 숫자가 없다는 뜻입니다. **Wholesale approved**(도매 승인)는 2026 년 12 월 7 일부터 기록합니다: "Wholesale approvals are recorded from Dec 7, 2026 — earlier days show —"
- 웹 가입과 도매 승인은 하루 한 번 이른 아침에 Shopify 에서 읽습니다. 오늘의 계정 숫자는 다음 날 아침에 찹니다: "Sign-ups and wholesale approvals are read from Shopify once a day — account numbers fill in after the next morning's 05:10 read"
- **Wholesale approved** 는 asung.ca 계정에 wholesale 태그가 처음 붙은 날에 셉니다 — 직원이 붙였든 가입 앱이 붙였든 같습니다. 직원 계정과 aonebeauty.com 계정은 세지 않습니다.
- 브랜치를 고르면 오더는 **지금** 있는 브랜치로 셉니다. 오더를 다른 브랜치로 옮기면 지난 날의 브랜치 숫자가 바뀝니다 — 전체 합은 그대로입니다. **Web sign-ups and B2B applications** 는 브랜치가 없습니다.
- 어떤 날은 뒤에 바뀔 수 있습니다: **Backorder share of orders in** 은 오더가 들어온 날에 세고, **Shipped as first confirmed** 는 출고 뒤에 오더에 생긴 일로 옮겨질 수 있습니다.
- 새 오더가 백오더 줄을 이어받으면 그 수량과 금액은 새 오더에서만 셉니다 — **Backorder share of orders in** 도 같습니다. 오더 건수는 바뀌지 않습니다.
- 금액은 오더의 지금 줄에서 읽습니다. 오더를 고치거나 새 오더가 백오더 줄을 이어받으면 지난 날의 금액도 바뀝니다.
- 라인 수량을 고친 것은 아직 기록되지 않아 **Changes after confirm** 에 나오지 않습니다.
- 위의 **CSV** 는 표 전체를 내려받습니다(항목의 칸마다 한 줄).

<a id="an-reports"></a>
## Reports 탭(리포트 내려받기)
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**무엇인가**
**Reports** 는 파일을 만들어 주는 곳입니다. 필요한 칸을 골라 Excel 이나 CSV 로 받습니다. 다른 탭은 보는 곳이고, **Reports** 는 받아 가는 곳입니다.

**누가**
`analytics` 권한이 있는 사람. 몇 가지는 권한이 하나 더 있어야 합니다. 없으면 화면에 아예 나오지 않습니다:

| 권한 | 열리는 것 |
|---|---|
| `cost` | 원가 칸: **COGS**(원가) · **Gross profit**(이익) · **GP %**, **Purchases** 의 단가 · **Amount**(금액) · **Currency**(통화) |
| `purchasing` | **Purchases** 단추, 그리고 **Products** 의 **Received in period (each)**(기간 안에 받은 수량) · **Last received**(마지막으로 받은 날) 칸 |
| `sales` | **Products** 의 백오더 칸 |

**어느 리포트를 쓰나**

| 단추 | 한 줄이 무엇인가 | 이런 것이 궁금할 때 |
|---|---|---|
| **Sales by invoice** | 인보이스 하나의 제품 하나. 인보이스 번호 · 오더 번호 · 날짜가 있습니다. 크레딧은 마이너스 줄 | 언제, 어느 인보이스로 샀나 |
| **Sales by customer** | 고객 하나의 제품 하나 — 기간 안의 인보이스를 모두 더한 것. **Month** 를 켜면 달마다 한 줄 | 이 고객이 무엇을 얼마나 사나 |
| **Products** | 제품 하나 — 기간 안의 판매, 그리고 지금 재고 · 백오더 | 얼마나 팔리고 얼마나 남았나 |
| **Purchases** | PO 하나의 제품 하나(**One line per** 의 **PO line**), 또는 PO 를 모두 더한 제품 하나(**Product**) | 무엇을 얼마에 샀고 무엇이 아직 안 왔나 |

<!-- SCREENSHOT: an-reports-1 · Reports 탭: 리포트 단추 넷 · 필터 · Columns 칸 -->

**알아 둘 것**
- 같은 기간 · 같은 필터이고 **Credits** 를 **Included as minus lines** 로 두면 **Sales by invoice** 와 **Sales by customer** 의 **Net sales**(순매출)는 같습니다. 수량은 다를 수 있습니다: **Quantity** 는 반품을 빼고, **Qty sold (each)** 는 빼지 않습니다.
- **Quantity** 는 인보이스에 적힌 그대로입니다 — 팩은 팩으로 셉니다. 낱개로 보려면 **Units (each)** 를 켭니다.
- **Invoice date** 는 인보이스 날짜입니다. 크레딧 줄은 크레딧 날짜입니다. **Order date**(오더 날짜) · **Customer PO**(고객 PO 번호)도 있지만 처음에는 꺼져 있습니다. 2025 년 11 월 이전 판매는 **Customer PO** 가 비어 있습니다.
- USD 판매는 CAD 숫자에 더하지 않습니다. Excel 파일에는 **USD sales** 시트에 따로 나옵니다. CSV 파일에는 없습니다. **Purchases** 는 통화마다 합계 줄이 따로 있습니다.
- 2025 년 11 월부터 IMS 로 옮기기 전까지 만든 PO 는 **Received (each)**(받은 수량)가 비어 있습니다. 받은 기록이 없는 것이지 0 이 아닙니다. 합계 옆 **known only** 는 기록이 있는 것만 더했다는 뜻입니다.
- **Cost only** 줄은 붙일 인보이스 · 크레딧 라인이 없는 원가입니다(예: 나중에 취소한 크레딧으로 되돌아온 재고). 매출은 없습니다. 원가 칸을 켰을 때만 나옵니다.
- 판매는 2022 년 2 월부터 있습니다. IMS 이전 PO 는 창고 기록이 없어, 창고를 고르면 빠집니다.

<a id="an-reports-download"></a>
## 리포트 고르고 내려받기
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**어떻게**
1. **Analytics** 에서 **Reports** 를 누르고, 필요한 리포트 단추를 누릅니다.
2. 무엇을 담을지 고릅니다:
   - **Period**(기간) — 이름 있는 기간, 또는 **Pick dates…** 로 날짜를 직접. **Purchases** 에서는 이 칸 이름이 **Order date** 입니다: PO 를 만든 날로 봅니다.
   - **Warehouse**(창고) · **Brand**(브랜드) · **Supplier**(공급처) — 전부 보려면 그대로 둡니다.
   - **Customer**(고객 · 판매 리포트 둘) — 두 글자 이상 적고 목록에서 고릅니다. 본사를 고르면 매장이 모두 들어오고, 매장을 고르면 그 매장만 나옵니다.
   - **SKUs** — 목록을 붙여 넣습니다. 한 줄에 SKU 하나, 2,000 개까지.
   - **Credits**(크레딧 · **Sales by invoice**) — **Included as minus lines**(마이너스 줄로 넣기) · **Left out**(빼기) · **Only credits**(크레딧만).
   - **Only products sold in this period**(**Products**) — 끄면 재고나 백오더만 있는 제품도 들어옵니다.
   - **Only what is still to come**(아직 안 온 것만 · **Purchases**) — 켜면 이름 있는 기간이 전체 날짜로 바뀝니다. 줄이려면 기간을 다시 고릅니다.
3. **Columns** 에서 필요한 칸을 켭니다. **All** 은 전부, **Usual ones** 는 처음 상태로. 칸 이름에 마우스를 올리면 무엇을 세는지 나옵니다.
4. **Preview** 를 누릅니다. 첫 50 줄과, 그 위에 리포트 전체의 합계가 나옵니다.
5. **Download Excel** 을 누릅니다. **CSV** 는 다른 프로그램이 CSV 파일을 달라고 할 때만 씁니다.

**긴 기간**
**Sales by invoice** 와 **Sales by customer** 는 긴 기간을 나눠 읽어 파일 하나로 합칩니다.
- 화면에 진행이 나옵니다: "Reading part 2 of 6 — …"(6 조각 가운데 2 번째). 파일이 저장될 때까지 탭을 닫지 않습니다.
- **Stop** 을 누르면 멈춥니다. 파일은 만들어지지 않습니다.
- 이때 **Preview** 는 가장 새 조각만 보여 주고, 그렇다고 알려 줍니다. 내려받은 파일에는 기간 전체가 있습니다.
- Excel 시트 한 장(1,048,576 줄)을 넘으면 둘째 시트로 이어집니다. 그렇게 긴 CSV 는 Excel 에서 끝까지 열리지 않습니다 — **Download Excel** 을 씁니다.

**안 될 때**

| 화면의 글 | 할 일 |
|---|---|
| "Another report is running — waiting for it…" | 기다립니다. 리포트는 회사 전체에서 한 번에 하나만 돌고, IMS 가 스스로 다시 합니다 |
| "Another report is running right now. Try again in a few seconds." | 잠시 뒤 단추를 다시 누릅니다 |
| "It took too long, so nothing was read. …" | 1 분쯤 뒤 다시 하거나 기간을 줄입니다 |
| "This report has … rows and the limit is …" | 기간을 줄이거나 브랜드 · 공급처를 고릅니다 |
| "… SKUs not found: …" | 나머지 SKU 는 리포트에 있습니다. 나온 SKU 를 확인합니다 — 전체 목록은 Excel 파일에 있습니다 |
| "Reports are switched off for now. Try again later." | 나중에 다시 합니다 |

**알아 둘 것**
- 미리 본 뒤에 무엇을 바꿨으면 **Preview** 를 다시 눌러야 보입니다. 내려받기는 늘 지금 고른 대로 합니다.
- 재고 · 백오더는 기간 끝이 아니라 지금 숫자이고, 몇 분 전 값일 수 있습니다. 센 시각은 미리 보기 아래 줄에 나옵니다: "stock counted …" · "backorders counted …".
- Excel 파일의 마지막 시트 **About this report** 에 기간 · 필터 · 합계 · 센 시각 · 칸마다의 뜻이 있습니다.
- 0 으로 시작하는 번호 · 긴 바코드 · 프랑스어 글자는 그대로 지켜집니다. CSV 파일에는 Excel 이 바꾸지 못하게 그런 번호가 `="00123"` 꼴로 들어갑니다. 다른 프로그램에서 그 꼴로 보이면 Excel 파일을 씁니다.
- 다른 리포트 단추를 눌러도 기간과 필터는 그대로 남습니다.

<a id="an-reports-save"></a>
## 리포트 저장하고 공유하기
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**무엇인가**
자주 쓰는 고르기를 저장해 두고 한 번에 다시 엽니다. 저장되는 것은 고른 것뿐입니다 — 리포트 · 기간 · 필터 · 칸. 숫자는 열 때마다 새로 셉니다.

**어떻게**
1. 리포트 · 기간 · 필터 · 칸을 고릅니다.
2. **Save this report…** 를 누르고 **Name**(이름)을 적습니다. 동료도 보게 하려면 **Share with everyone** 을 켭니다.
3. **Save report** 를 누릅니다.
4. 다음에는 **Saved reports** 에서 골라 엽니다. 내 것은 **Mine**, 동료 것은 **Shared by colleagues** 아래에 있습니다.

<!-- SCREENSHOT: an-reports-save-1 · 내 리포트 하나를 연 Saved reports 막대 -->

**고치기**
- 고른 것이 저장한 것과 달라지면 **Changed** 가 나옵니다. **Save changes** 로 덮어쓰거나, **Save as new…** 로 둘 다 남깁니다.
- **Rename / share** 는 이름을 바꾸거나 공유를 켜고 끕니다.
- **Delete** 는 지웁니다. 먼저 묻습니다.
- **Close** 는 저장한 리포트를 닫습니다. 고른 것은 화면에 남습니다.

**알아 둘 것**
- **Last month** 처럼 이름 있는 기간은 여는 날 기준입니다: 3 월에 열면 2 월입니다. 직접 고른 날짜는 그대로입니다.
- 새로 저장한 리포트는 **Share with everyone** 을 켜기 전까지 나만 봅니다. 공유하면 **Reports** 를 열 수 있는 모두에게 나옵니다. **Purchases** 리포트는 `purchasing` 권한이 있는 사람에게만 나옵니다.
- 고치기 · 지우기는 만든 사람만 합니다. 동료 것을 내 식으로 쓰려면 열고 **Save as my own…** 을 누릅니다.
- 내 권한으로 볼 수 없는 칸은 빠집니다: "Some columns are left out because you do not have permission to see them."
- 필터에 쓴 고객 · 공급처 · 브랜드 · 창고가 지워졌으면 IMS 가 알려 줍니다. 다시 고르거나 **Clear this filter**(이 필터 지우기)를 누릅니다. 그전에는 미리 보기 · 내려받기가 되지 않습니다.
- 저장한 리포트는 한 사람이 50 개까지입니다.

<a id="an-reports-schedule"></a>
## 정한 때에 메일로 받기
<!-- screen: analytics.html · BUILD 2026-12-31 · an v28 -->
<!-- who: manager, admin, accounting -->

**무엇인가**
저장한 리포트를 볼 때가 되면 IMS 가 나와 동료에게 메일을 보냅니다. **메일에는 리포트 이름 · 기간 · 링크만 있고 숫자는 없습니다.** 링크를 누르면 IMS 에서 그 리포트가 열립니다(로그인해야 합니다).

**어떻게**
1. 저장한 내 리포트를 열고 **Schedule** 을 누릅니다. 동료 것이면 먼저 **Save as my own…** 을 누릅니다.
2. **Send** — **every day**(날마다) · **on days of the week**(요일마다) · **once a month**(한 달에 한 번). 그다음 시각을 30 분 단위로 고릅니다. **Toronto time**(토론토 시각)입니다.
3. **To**(받는 사람) — **Me**(나)와 동료를 켭니다. 그 리포트를 열 수 있는 사람만 목록에 있습니다.
4. **Send me one now** 를 누르면 메일을 먼저 볼 수 있습니다. 나에게만 옵니다.
5. **Save schedule** 을 누릅니다. 다음 메일이 언제 나가는지 화면에 나옵니다.

<!-- SCREENSHOT: an-reports-schedule-1 · Schedule 칸: Send · To · Schedule is on · 단추들 -->

**받는 사람이 보는 것**
- 메일은 정한 시각의 몇 분 뒤에 옵니다.
- 기간은 메일이 나간 날 기준으로 굳습니다. 3 월에 온 **Last month** 메일은 4 월에 열어도 2 월입니다.
- 숫자는 링크를 여는 때에 셉니다. 늦게 열면 그 사이의 크레딧 등이 들어 있습니다.
- 저마다 자기 권한대로 봅니다. 이름 옆 **no cost columns** 는 그 사람에게 원가 칸이 보이지 않는다는 뜻입니다.
- 리포트 이름은 메일에 그대로 나갑니다 — 이름에 남이 보면 안 되는 것을 적지 않습니다. @asung.ca 가 아닌 주소에는 이름 · 기간 없이 링크만 갑니다.

**그만 받기 · 끄기**

| 하려는 것 | 이렇게 |
|---|---|
| 리포트 메일 그만 받기 | **Reports** → **Schedules** → **Stop sending to me**, 한 번 더 눌러 확인 |
| 내가 만든 예약 멈추기 | **Schedule** → **Schedule is on** 끄기 → **Save schedule** |
| 내가 만든 예약 지우기 | **Schedule** → **Delete schedule**. 저장한 리포트는 남습니다 |
| 저장한 리포트 지우기 | **Delete**. 예약이 있으면 한 번 더 묻습니다 — **Delete both** 를 누르면 둘 다 지워집니다 |

**예약이 멈췄을 때**
**Schedule** 칸 위에 "Paused" 가 나오면, 고칠 때까지 메일이 나가지 않습니다.
- "Paused: something this report filters on was deleted. …"(필터에 쓴 것이 지워짐) — 메일로도 알려 줍니다. 리포트를 열어 필터를 다시 고르고 **Save changes** 를 누릅니다. 그다음 **Schedule** 을 열어 **Schedule is on** 을 켜고 **Save schedule** 을 누릅니다.
- "Paused: nobody is left to send it to."(받을 사람이 없음) — **Me** 나 동료를 켜고, **Schedule is on** 을 켜고 **Save schedule** 을 누릅니다.

**알아 둘 것**
- 예약 하나는 하루에 메일을 한 번만 보냅니다. 오늘 메일이 나간 뒤 시각을 바꾸면 다음 날부터 새 시각입니다.
- **once a month** 를 29 · 30 · 31 일로 하면, 그날이 없는 달에는 마지막 날에 나갑니다.
- 저장한 리포트 하나에 예약은 하나입니다. 다른 때에도 받으려면 다른 이름으로 하나 더 저장합니다. 예약은 한 사람이 20 개까지, 받는 사람은 예약 하나에 20 명까지입니다.
- 제때 보내지 못하면 6 시간 안에는 보냅니다. 그보다 늦으면 그 메일은 건너뜁니다 — **Schedule** 칸의 **Last** 에 나옵니다.

<!-- rulings: 1325, 1337, 1303, 1305, 1306, 1307, 1308, 1311, 1313, 1314, 1315, 1316, 1317, 1318, 1319, 1320, 1321, 1274, 1275, 1277, 1281, 1282, 1283, 1284, 1285, 1286, 1287, 1288, 1289, 1290, 1291, 1292, 1293, 1294, 1295, 1296, 1297, 1299, 1300, 1301, 1302, 714, 1636, 1637, 1638, 1639, 1708, 1709, 1710, 1736, 1737, 1738, 1739, 1740, 1741, 1742, 1743, 1744, 1745, 1746, 1747, 1748, 1749, 1750, 1755, 1756, 1887, 1888, 1889, 1890, 1891, 1892, 1893, 1894, 1895, 1896, 1897, 1898, 1899, 1900, 1901, 1902, 1903, 1904, 1905, 1906, 1907, 1908, 1909, 1910, 1911, 1912, 1913, 1929, 1930, 1931, 1932, 1933, 1522, 1523, 1524, 1561, 1564, 1567, 1613, 2233, 2234, 2241, 2297, 2299, 2300, 2301, 2303, 2304, 2305, 2306, 2307, 2308, 2309, 2310, 2312 -->
