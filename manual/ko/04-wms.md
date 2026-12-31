# 4. WMS (창고)

<!-- sections 1-12 written (manual-4a · 4b) · sections follow the order of the work, not the order of the screens -->

<a id="wms-start"></a>
## WMS 에 들어가기
<!-- screen: ims-auth.js · BUILD nav v36 -->
<!-- who: warehouse, manager -->

**무엇인가**
WMS 는 IMS 의 창고 모드입니다. 화면이 태블릿과 바코드 스캐너에 맞춰져 있습니다: 픽 · 검수 · 포장 · 리시빙 · 재고 옮기기

**어떻게**
1. 평소대로 로그인합니다([로그인](00-getting-started.md#start-sign-in)).
2. IMS 나 POS 도 쓰는 사람이면 Asung 로고 옆의 **WMS** 를 누릅니다.
3. 화면은 탭 한 줄로 있습니다: **Split & Waves** · **Picking** · **Packing** · **Fulfillment** · **Receiving** · **Bin Moves** · **Stock Lookup** · **WMS Admin**. 권한이 있는 것만 보입니다.
4. 첫 화면은 매니저면 **Split & Waves**, 아니면 **Picking** 입니다.
5. **☰ Menu** 에도 같은 화면이 있습니다. 맨 끝의 **Manual** 은 이 매뉴얼을 새 탭에 엽니다.
6. 이름 옆에 **Health** 와 **Tasks** 가 있습니다. **Health** 는 Health 화면을 엽니다 — 빨간 숫자는 내게 보이는 빨강 · 주황 줄 수입니다([Health](06-action-centre.md#action-health)). **Tasks** 는 내게 맡겨진 Task 와 공지를 보여 줍니다(아래).

**스캔하기와 누르기**
- 「스캔한다」는 스캐너를 바코드에 대는 것입니다. 화면이 스캔 칸을 늘 준비해 두므로 먼저 누를 필요가 없습니다.
- 「누른다」는 화면의 단추를 손가락으로 누르는 것입니다.
- 종이 픽리스트에도 바코드가 있습니다. 스캔하면 그 묶음이 화면에 열립니다.

**알아 둘 것**
- WMS 메뉴의 **Warehouse Map** 은 창고 지도를 엽니다 — 재고는 IMS 에서 바로. [창고 지도](#wms-map) 참고.
- WMS 화면에는 **Change Password** 단추가 없습니다. 비밀번호는 IMS 모드 화면에서 바꿉니다.
- **Sign Out** 은 오른쪽 위에 있습니다. 여럿이 쓰는 태블릿에서는 일이 끝나면 로그아웃합니다.

<a id="wms-tasks"></a>
## WMS 에서 내 Task
<!-- screen: ims-auth.js · BUILD nav v36 -->
<!-- who: warehouse -->

**무엇인가**
IMS 달력에서 나에게 맡겨진 Task 와 나에게 온 공지는 WMS 에도 보입니다 — WMS 만 쓰는 사람도 볼 수 있게([Task · 공지](11-calendar-analytics.md#cal-tasks)).

**어떻게**
1. WMS 화면 맨 위의 **Tasks** 를 누릅니다. 빨간 숫자는 오늘까지 해야 하는 내 열린 Task 수에 아직 안 읽은 공지 수를 더한 것입니다. 숫자가 없으면 없습니다.
2. **My tasks** 창에 위에서부터 나옵니다:
   - **Notices to read**(읽을 공지) — 아직 안 읽은 공지마다 제목 · 누가 보냈나 · 올린 날 · 끝나는 날이 있으면 "until …" · 글 전문. 읽고 **Got it** 을 누릅니다. 내 목록에서 내려가고 숫자가 줄어듭니다
   - **My tasks**(내 Task) — 내 열린 Task. 늦은 것과 오늘 것 먼저, 그다음 앞으로 30 일. 끝나면 **Mark done** 을 누릅니다
   - **Recent notices**(최근 공지) — 지난 30 일 동안 나에게 온 공지 중 읽은 것 · 닫힌 것 · 끝난 것. 제목을 누르면 다시 읽습니다
   - **Notices I posted**(내가 올린 공지) — 내가 공지를 올렸다면: 어느 묶음에 보냈나 · "1 of 3 read · not read yet: …"(3 명 중 1 명 읽음 · 아직 안 읽은 사람) 또는 "everyone has read it"(모두 읽음)

**알아 둘 것**
- "A task shared with others is done for everyone once one person marks it done."(여럿이 함께 맡은 Task 는 한 사람이 끝내면 모두에게 끝)
- **Got it** 은 나에게만 해당합니다. 다른 사람 목록에는 그 사람이 **Got it** 을 누를 때까지 남습니다.
- 올린 사람이 공지를 닫거나 끝나는 날이 지나면 **Got it** 을 안 눌러도 내 목록에서 내려갑니다. **Recent notices** 에서는 그대로 보입니다.
- Task 를 만들거나 공지를 올리거나 고치려면 IMS 화면의 달력을 씁니다.

<a id="wms-waves"></a>
## 오더를 묶음과 웨이브로 나누기
<!-- screen: wms-manager.html · BUILD 2026-12-28 · wm v1.7 ; wms-picklist.js -->
<!-- who: manager -->

**무엇인가**
오피스가 **Release to WMS** 를 누르면 오더가 **Split & Waves** 의 **Released to WMS** 아래에 나타납니다. 매니저가 그것을 픽 일로 바꿉니다: 큰 오더는 묶음으로 나누고, 작은 오더는 웨이브로 모읍니다.

**어떻게 — 매니저 이상: 큰 오더 나누기**
1. **Split & Waves** 를 열고 **Split** 을 그대로 둡니다.
2. 왼쪽에서 오더를 고릅니다.
3. **max lines per batch**(묶음당 최대 라인)와 **max units**(최대 수량)를 정합니다. "Both values are ceilings applied together — a batch is cut when adding the next line would exceed either limit."(둘 다 상한 · 다음 라인을 더하면 하나라도 넘을 때 묶음을 자른다) max units 보다 큰 라인 하나는 그 자체로 묶음이 됩니다.
4. **hair & skin care / other** 옆에서 카테고리로 어떻게 나눌지 고릅니다. 오더를 열 때마다 **Auto** 입니다:
   - **Auto** — 작은 오더(15 라인 이하 · 100 개 이하)는 픽리스트 하나로 두고, 큰 오더는 나눕니다.
   - **Separate** — 작은 오더라도 늘 헤어 · 스킨 케어와 나머지를 다른 픽리스트로 나눕니다.
   - **Together** — 큰 오더라도 카테고리로 나누지 않습니다. max lines · max units 에서만 자릅니다.
5. **Preview** 로 묶음을 보고, **Create batches** 를 누르고 확인합니다. 위에서 고른 것을 바꾸면 미리 보기가 다시 그려집니다.
6. 묶음마다 픽리스트가 인쇄됩니다 — 예: `SO-99001-1` · `SO-99001-2`. 픽리스트는 피커에게 어느 묶음을 뽑을지 알리는 지시서입니다: 오더 · 고객 · 배송지 · 존 · 라인 수와 수량 · 바코드 — 라인 하나하나는 없습니다. 보드에 붙입니다. 라인은 패드(**Picking**)로 픽합니다.

**어떻게 — 매니저 이상: 작은 오더를 웨이브로 모으기**
1. **Group** 을 누릅니다.
2. "Tap orders to add them to the wave — up to 10 totes, one warehouse."(오더를 눌러 웨이브에 넣는다 · 토트 10 개까지 · 창고 하나) 오더를 둘 이상 고릅니다.
3. "Selection order = tote number" — 처음 누른 오더가 토트 1 에 들어갑니다.
4. **Create wave** 를 누르고 확인합니다. 웨이브 전체에 픽리스트 한 장이 인쇄됩니다. 예: `W-1025-1`

**알아 둘 것**
- 창고(**All** · TOR · EDM)나 가격 등급(**All tiers**)으로 필터합니다.
- 창고 간 트랜스퍼는 **Transfer** 꼬리표로 나오고 같은 방법으로 나눕니다.
- 검수와 포장은 웨이브의 토트 하나하나를 각각의 오더로 확인합니다.
- **Auto** 에서는 15 라인 이하 · 100 개 이하인 오더는 두 종류가 섞여 있어도 한 묶음으로 둡니다 — 꼬리표 **Mixed**(화면과 픽리스트 바닥글 모두). **Preview** 옆에 "small order — kept together"(작은 오더 · 한 묶음) 또는 "over 15 lines or 100 units — separated"(15 라인 또는 100 개 넘음 · 나눔)가 나옵니다.
- 큰 오더(또는 **Separate**)는 먼저 헤어 · 스킨 케어 라인과 나머지 라인을 다른 묶음으로 나눕니다 — 꼬리표 **Hair & skin care** · **Tools & other**. **Together** 에서는 한 종류만 담긴 묶음은 그 종류의 꼬리표를, 둘 다 담긴 묶음은 **Mixed** 를 받습니다. 그 안에서는 걷는 순서([Bin route](07-settings.md#set-bin-route))대로 놓고 max lines · max units 에서 자릅니다. 동선에 자리가 없는 bin 의 라인(에드먼턴 라인은 모두)은 뒤에 존 · bin 순으로 옵니다.
- 카테고리를 못 읽으면: "Could not read product categories — split by route only (hair & skin care not separated)"(카테고리를 못 읽음 · 동선으로만 나눈다)
- 오더에 한 종류만 있거나 카테고리를 못 읽었으면 단추 셋이 흐리게 꺼집니다 — 고를 것이 없습니다.
- 픽리스트의 **Zones** 는 그 묶음이 지나가는 존을 걷는 순서로 적습니다. 오더의 **Shipping notes** 는 상자 안에 찍힙니다.
- **콤보는 한 묶음에.** 미리 보기에서 한 콤보의 구성품은 함께 묶이고 "for CB-…" 꼬리표가 붙습니다("Part of a combo — kept in one batch with its other items"). 그 덩이는 첫 구성품의 동선 자리에 서고, max lines · max units 를 넘어도 자르지 않습니다. 콤보를 가르는 묶음은 거절됩니다: "CB-99001 on SO-99001 must stay in one split — its items are in splits 1 and 2 — nothing was saved"

<!-- SCREENSHOT: wms-waves-1 · Split: max lines · max units 를 적고 묶음 미리 보기 -->

<a id="wms-picking"></a>
## 오더 픽하기
<!-- screen: wms-picker.html · BUILD 2026-12-30 · pk v1.10 -->
<!-- who: warehouse -->

**무엇인가**
픽은 묶음 하나(오더의 한 부분)나 웨이브 하나(한 동선에 담은 작은 오더 여럿)의 물건을 선반에서 꺼내는 일입니다. 묶음마다 보드에 붙은 종이 픽리스트가 있습니다 — 어느 묶음을 뽑을지 알려 주고, 바코드가 찍혀 있습니다(예: `SO-99001-1` · 웨이브는 `W-1025-1` 같은 꼴). 라인 하나하나의 픽은 패드로 합니다.

**언제**
매니저가 **Split & Waves** 에서 묶음을 만들고 그 픽리스트가 보드에 붙었을 때 — 픽리스트마다 다음에 뽑을 묶음을 알려 줍니다.

**어떻게**
1. **Picking** 을 엽니다. **My In Progress**(내가 하는 중) · **Waiting Batches**(기다리는 묶음) · **Waiting Waves — one route, sort into totes**(기다리는 웨이브)가 보입니다.
2. 보드에서 픽리스트를 떼어 바코드를 스캔합니다(또는 기다리는 묶음의 **Start** 를 누릅니다). 이제 그 묶음은 내 것입니다.
3. 화면은 라인을 하나씩(**Single**) 또는 전부(**List**) 보여 줍니다. 라인마다 bin · 제품 · 사진이 나옵니다.
4. bin 으로 가서 물건을 하나씩 스캔합니다. "single scan = barcode-unit quantity" — 케이스 바코드를 스캔하면 케이스 하나가 통째로 셉니다.
5. 스캔이 안 되는 물건은 **Enter quantity** 를 누르고 수량을 적습니다.
6. **Next →** 로 다음 라인에 갑니다. **← List** 는 묶음 목록으로 돌아갑니다.
7. 모든 라인이 차면 **Pick complete** 를 누릅니다.

**보류와 이어받기**
- **Hold (later)**: "Your progress is saved and the batch returns to the waiting list. You or another worker can resume it later."(한 것은 저장되고 묶음은 기다리는 목록으로 돌아간다 · 나나 다른 사람이 이어서 한다)
- **Resume** 은 내가 보류한 묶음을 다시 엽니다.
- 자리를 비운 사람의 묶음에는 **Take over**(이어받기)가 보입니다. 그 픽리스트를 스캔해도 이어받습니다. 그 사람이 픽한 것은 남습니다.
- 다른 사람이 내 묶음을 가져가면 화면에 "⚠ Ownership changed" 가 나옵니다. **Reload** 를 누릅니다. 그 뒤에 적은 수량은 저장되지 않았습니다.

**물건에 문제가 있을 때**
- **⚑ Wrong location** — 목록에 적힌 자리에 없다. IMS 가 어디서 찾았는지 묻습니다.
- **⚑ Barcode changed** — 물건의 바코드가 다르다.
- **⚑ Image differs** — 사진이 제품과 다르다.
모두 [WMS Admin](#wms-admin) 으로 갑니다. 픽은 계속합니다.

**알아 둘 것**
- 라인은 걷는 순서로 나옵니다([Bin route](07-settings.md#set-bin-route)). 동선에 자리가 없는 bin 의 라인은 맨 뒤에 옵니다.
- **🖨 Print** 는 픽리스트를 다시 찍습니다 — 오더의 **Shipping notes** 와 걷는 순서의 **Zones** 가 함께
- 창고 간 트랜스퍼도 같은 방법으로 픽합니다([창고 간 트랜스퍼](03-inventory.md#stock-transfers)). 오더 번호 자리에 트랜스퍼 번호가, 고객 이름 자리에 도착 창고가 나옵니다.
- "Part of a combo" 표시가 있는 라인도 다른 물건처럼 픽합니다. 콤보는 나중에 맞춥니다.
- **📦 DISPLAY SET** — 맨 위 보라 상자는 그 콤보가 디스플레이 박스 하나로 나간다는 뜻입니다. 구성품은 목록에서 한데 모여 있습니다. 디스플레이 박스를 집고 **박스 바코드**를 찍으면 구성품이 한꺼번에 찹니다. 박스 바코드가 없는 세트는 물건을 하나씩 찍습니다. 선반에 디스플레이 박스가 없으면 낱개로 하나씩 픽합니다.
- 봉한 콤보 박스는 한 번에 찍을 수 있습니다: 박스 바코드가 그 콤보의 구성품 라인을 모두 한꺼번에 채웁니다("✓ BOX … → N items filled"). 그 가운데 한 라인이라도 남은 자리가 없으면 아무것도 채우지 않습니다 — "Box … doesn't fit — some items are already picked. Scan the items one by one"(낱개로 하나씩 찍는다). 박스 바코드가 어떤 낱개의 바코드이기도 하면 그 낱개로 셉니다.

**조심할 것**
- 보드의 픽리스트는 피커에게 어느 묶음이 비어 있는지 보여 줍니다. 픽리스트를 보드에 다시 붙이면 패드의 묶음도 닫습니다(**Hold (later)**). 안 그러면 두 사람이 같은 오더를 픽하게 됩니다.

<!-- SCREENSHOT: wms-picking-1 · Picking Single 화면: bin · 제품 사진 · 스캔 칸 · Hold (later) · Pick complete -->

<a id="wms-pick-short"></a>
## 물건이 모자랄 때
<!-- screen: wms-picker.html · BUILD 2026-12-30 · pk v1.10 ; wms-confirm-modal.js -->
<!-- who: warehouse -->

**무엇인가**
선반에 모자랄 때가 있습니다. 까닭에 따라 할 일이 다릅니다.

| 찾은 것 | 할 일 | 뜻 |
|---|---|---|
| 정해진 bin 은 비었지만 다른 데 있다 | **⇄ Different bin** 을 누르고 **This bin was empty (tell the manager)** 를 체크한 뒤 다른 bin 에서 픽 | 매니저에게 알려진다 · 수량은 다 픽한다 |
| 정말 없다 | **⚠ Not enough stock** 을 누른다 | 재고 문제 — 내 실수가 아니다 · 매니저가 선반을 확인한다 |
| 그래도 모자란 채 끝내야 한다 | **Complete as incomplete** 를 누른다 | 오더는 모자란 채 진행된다 · 오피스가 픽한 만큼 보내고 나머지는 백오더가 된다 |

**어떻게 — 재고가 정말 없을 때**
1. 찾을 수 있는 만큼 픽합니다.
2. 그 라인에서 **⚠ Not enough stock** 을 누릅니다.
3. "Declare NOT ENOUGH STOCK on the shelf? Needed 30, you could only find 18. This is NOT counted as a picker mistake …"(선반 재고 부족을 선언할까? · 픽커 실수로 세지 않는다)에 OK 를 누릅니다.
4. 단추가 **✓ Not enough stock** 으로 바뀝니다. 다시 누르면 선언을 취소합니다.

**어떻게 — 다른 bin 에서 픽하기**
1. 그 라인에서 **⇄ Different bin** 을 누릅니다. **Pick from a different bin** 창에 **Planned**(정해진) bin 과 재고가 있는 다른 bin 이 나옵니다.
2. 정해진 bin 이 비었으면 **This bin was empty (tell the manager)** 를 체크합니다.
3. bin 을 고르거나, "Other bin — type its name" 에 이름을 적고 **Select** 를 누릅니다.
4. **Pick from …** 을 누르고 평소처럼 스캔합니다.

**어떻게 — 모자란 채 끝내기**
1. **Complete as incomplete** 를 누릅니다.
2. 하나도 픽하지 않은 라인이 있거나, 박스를 센 것처럼 보이면(36 이 필요한데 3) 창이 하나 열립니다.
   - **Not on the shelf** — 정말 못 찾은 라인에 누릅니다. **Not enough stock** 으로 선언되어 매니저에게 갑니다.
   - **Fix the count** — 그 라인으로 돌아갑니다. 낱개로 셉니다: 12 개 박스는 1 이 아니라 12 입니다.
   - 그 뒤 **Continue** 를 누르거나 **Go back and check** 로 돌아갑니다.
3. 선언하지 않은 부족 라인이 아직 있으면 창이 모자란 수량을 직접 적게 합니다: "Type the short quantity to enable End". 그 뒤 **End** 단추를 누릅니다.

**예**
SO-99001-1 에 제품 X 가 30 필요합니다. 선반에는 18 이 있습니다. 18 을 픽하고 **⚠ Not enough stock** 을 누른 뒤 **Complete as incomplete** 를 누릅니다. **Ship & invoice** 때 12 는 백오더 오더가 되고, 고객은 받았던 가격을 그대로 유지합니다.

**조심할 것**
- 선언하지 않은 부족은 내 실수로 셉니다. 선반에 정말 모자라면 꼭 **⚠ Not enough stock** 을 누릅니다.
- 라인이 모자라면 **Pick complete** 는 되지 않습니다 — "There are short lines. Press 'Complete as incomplete'."
- 선언하기 전에 계획 칸 전체를 확인합니다. 나중에 팩커가 바로 그 칸에서 모자란 물건을 찾으면 **Not enough stock** 을 선언했어도 픽커 실수로 셉니다.

<a id="wms-packing"></a>
## 뽑은 오더 검수(Packing)
<!-- screen: wms-packer.html · BUILD 2026-12-19 · pa v1.11 ; wms-confirm-modal.js -->
<!-- who: warehouse -->

**무엇인가**
**Packing** 은 픽한 묶음의 물건을 처음부터 다시 스캔해 확인합니다. 기준은 고객이 주문한 수량입니다. 상자 · 팔레트에 담는 것은 그다음 **Fulfillment** 에서 합니다.

**어떻게**
1. **Packing** 을 엽니다. **My In Progress** 와 **Pack Queue**(픽이 끝난 묶음)가 보입니다.
2. 픽리스트를 스캔합니다(또는 묶음을 고릅니다). 이제 그 묶음은 내 것입니다.
3. **Verify: scan a barcode…** 에 물건을 하나씩 스캔합니다. 라인마다 주문 수량을 향해 찹니다. 스캔이 안 되는 물건은 **Enter quantity** 를 누르고 적습니다.
4. 픽이 모자랐으면 화면에 "⚠ Pick incomplete — Find and fill the quantities below from other locations"(다른 자리에서 찾아 채워라)가 나옵니다. 다른 bin 에서 모자란 물건을 가져와 스캔합니다.
5. **Complete pack** 을 누릅니다.
6. 오더의 묶음이 모두 검수되면 IMS 가 그 오더가 "is ready to be finalized" 라고 알립니다 — **Fulfillment** 로 넘어갑니다.

**모자란 라인 채우기 — FOUND IT?**
픽커가 가져온 것보다 더 채우면 IMS 가 **FOUND IT?** 을 묻습니다. **OK** 를 누르면 더하고(**Cancel** 은 아무것도 더하지 않는다), 이어서 **WHERE WAS IT?**(어디 있었나)를 묻습니다:
- **In the planned bin (…)**(계획 칸에 있었다) — 물건이 거기 있었다: 픽커가 놓친 것으로 셉니다.
- **Somewhere else**(다른 곳) — 칸을 알면 스캔하거나 적고, 모르면 비운 채 **Save — somewhere else** 를 누릅니다. 매니저에게 위치 신고가 가고(WMS Admin 의 **Reports**) 픽커 실수로 세지 않습니다.
- **Don't know**(모름) — 예를 들어 다른 사람이 가져왔다. 누구의 실수로도 세지 않고 신고도 가지 않습니다.
- 픽커 실수로 세는 것은 「In the planned bin」 하나뿐입니다. **Somewhere else** 에 적은 칸이 계획 칸이면 계획 칸으로 셉니다 — 적은 칸이 정합니다.
- 라인에 **Found +n** 과 답이 보입니다. 아직 답하지 않은 라인이 있으면 **Complete pack** 때 다시 묻습니다.

**너무 많이 스캔됐을 때**
라인이 넘치면 "⚠ Over-scan — count the items"(물건을 세어라)가 나옵니다. 실제로 있는 것을 세고 그 라인에서 고릅니다:
- **Picker brought extra — N items are here** — 정말 많다. 남는 것을 돌려놓습니다. 픽커 실수로 기록됩니다.
- **I scanned twice — only N are here** — 수량은 맞고 한 번 더 스캔했다. 누구의 실수로도 세지 않습니다.
- 확실하지 않으면 **← Go back and recount**

**알아 둘 것**
- **Search SKU / product…** 로 라인을 빨리 찾습니다. **Clear** 는 검색을 비웁니다.
- **Hold (later)** · **Resume** · 이어받기는 [오더 픽하기](#wms-picking)와 같습니다.
- 선반을 확인한 뒤라면 여기서도 **⚠ Not enough stock** 을 쓸 수 있습니다.
- **픽커**가 라인에 **Not enough stock** 을 선언했으면 단추가 **✓ Declared by picker** 로 보이고 여기서 끌 수 없습니다. 물건을 찾았으면 라인을 채우고 **Complete pack** 을 누릅니다 — 신고는 팩에서 찾은 것(found at pack)으로 닫힙니다: "Declared by the picker — fill the line and complete the pack; the report closes as found at pack".
- **🖨 Print** 는 [오더 픽하기](#wms-picking)처럼 픽리스트를 다시 찍습니다.
- 봉한 콤보 박스는 [오더 픽하기](#wms-picking)처럼 한 번에 찍을 수 있습니다("✓ BOX … → N items verified"). 한 라인이라도 픽한 수를 넘게 되면 거부합니다 — "Box … doesn't fit — some items are already packed or short-picked. Scan the items one by one".

**조심할 것**
- **I scanned twice** 는 정직하게 고릅니다. 픽커가 하지 않은 실수를 덮어쓰지 않게 해 주고, 나에게도 불리하지 않습니다.
- **Complete pack** 을 누를 때 아무도 선언하지 않은 부족 라인이 있으면, 모자란 수량을 직접 적어야 끝낼 수 있습니다.

<!-- SCREENSHOT: wms-packing-1 · Packing 의 "Over-scan — count the items" 고르기 창 -->

<a id="wms-fulfillment"></a>
## 상자 · 팔레트에 담기(Fulfillment)
<!-- screen: wms-fulfillment.html · BUILD 2026-12-24 · fu v1.14 ; wms-packing.js -->
<!-- who: warehouse -->

**무엇인가**
**Fulfillment** 는 검수된 오더를 팔레트와 상자에 담고, 패킹리스트를 찍고, **✓ Finalize order(s)** 로 창고 일을 끝냅니다.

**언제**
오더의 모든 묶음이 **Packing** 에서 검수되어야 여기 나타납니다 — "it appears here when ALL are packed"

**어떻게**
1. **Select orders ▾** 를 누르고 "Orders to ship together"(함께 보낼 오더)를 체크한 뒤 **Start working selected orders** 를 누릅니다. 픽리스트를 스캔해도 됩니다.
2. **+ Pallet** 이나 **+ Box** 를 누릅니다. 짐마다 **L** · **W** · **H** · **Weight** 를 적습니다. **+ Nest box** 는 상자를 팔레트 위에 얹습니다.
3. 제품을 짐에 넣습니다: "Drag, tap, or scan products into a pallet or box."(끌거나 누르거나 스캔한다) 먼저 팔레트나 상자를 눌러 넣을 곳으로 정합니다.
4. 스캔은 두 가지입니다: **Scan qty**(한 번에 하나) 또는 **Move all**(한 번 스캔으로 아직 안 담은 그 제품을 전부). **↩ Undo last scan** 은 마지막 스캔을 되돌립니다.
5. **Unassigned products**(안 담은 제품)가 다 비면 인쇄합니다: **🖨 Box list** · **🖨 Pallet list** · 매장별 **🖨 List** · **🖨 All stores (at once)**
6. 운송사로 보내는 판매 오더면, 보드 아래 **Freight** 칸에서 운임을 견적 · 예약하고, 운송사 라벨을 인쇄해 붙입니다 — [Freightcom — 견적 · 예약 · 라벨](#wms-freightcom). 픽업과 우리 배달은 견적이 필요 없습니다.
7. **✓ Finalize order(s)** 를 누르고 확인합니다. 확인 글에 운임이 나옵니다 — 예: "Freight: BOOKED …"(예약됨) · "Freight: no quote — the office arranges it"(견적 없음 · 오피스가 정한다). "Finalized orders leave the fulfillment board." 이제 오피스가 **Ship & invoice** 를 합니다([Ship & invoice](01-sales.md#sales-ship-invoice)).

**트랜스퍼**([창고 간 트랜스퍼](03-inventory.md#stock-transfers))
- 판매 오더와 트랜스퍼는 함께 작업할 수 없습니다: "A sale and a transfer cannot be on the same workbench — finish or clear one first"
- Finalize 한 트랜스퍼는 바로 떠납니다: "… left for … — in transit"
- 모자란 트랜스퍼는 보낸 만큼으로 닫힙니다 — 백오더를 만들지 않습니다.
- 트랜스퍼의 팔레트는 **전부 아니면 0** 입니다: 팔레트가 하나라도 있으면 뽑은 물건이 모두 팔레트에 있어야 합니다(상자는 팔레트 위에). 팔레트 밖에 남은 물건이 있으면 Finalize 가 거부합니다. 한 팔레트에는 이 트랜스퍼의 물건만 담습니다.
- 트랜스퍼의 **🖨 Pallet list** 는 첫 머리에 받는 창고가 스캔할 큰 라벨로 시작합니다 — 예: **TRF-00002-P2**, "Pallet 2 of 4", 바코드(PLT-…). 찍어서 그 팔레트에 붙입니다. 받는 창고는 팔레트 하나씩 받습니다([PO · 트랜스퍼 받기](#wms-receiving)).
- 트랜스퍼가 떠난 뒤에는 팔레트가 잠깁니다 — 더 담거나 빼지 못합니다.
- **콤보는 통째로만 갑니다.** 한 콤보의 구성품 하나가 모자라면 그 콤보는 가지 않습니다. 뽑은 구성품을 먼저 팔레트에서 내리세요 — 팔레트에 있으면 Finalize 가 되지 않습니다. Finalize 뒤 알림에 나옵니다: "⚠ Combos not sent — one of their items was short, so the whole combo stays" · "↩ PUT BACK — take these off the cart and return them to their bins now"(예: "TRF-00002: SKU-1 × 2 → bin A-01-01 (combo CB-99001 not sent)"). 바로 제자리에 돌려놓습니다.
- 트랜스퍼에서 **✓ Finalize order(s)** 를 누르면 **Carrier**(운송사) · **Tracking (PRO) number**(운송장 번호) · **Expected arrival**(도착 예정일) 창이 뜹니다. 넣지 않아도 됩니다. 넣은 값은 작업대의 모든 트랜스퍼에 들어갑니다. 빈 칸은 지금 값을 그대로 둡니다 — 오피스가 **Transfers** 에서 먼저 넣었을 수 있습니다.

**알아 둘 것**
- 큰 오더는 여는 데 몇 초 걸립니다. 맨 윗줄에 "Loading packed lines 5 / 28"(묶음 28 개 중 5 개째)처럼 나오고, 끝날 때까지 **✓ Finalize order(s)** 는 눌리지 않습니다.
- 짐의 **Delete** 는 그 제품을 안 담은 쪽으로 돌려놓습니다.
- "A box can only go on a pallet."(상자는 팔레트 위에만)
- 사무실이 팩 끝난 오더에서 물건을 빼면 맨 위에 주황색 **📦 Put back (n)** 띠가 나옵니다 — 박스에서 꺼내 제자리 칸에 돌려놓습니다([되돌려 놓기](#wms-put-back)).
- **Freight** 칸 아래의 **Shipping check** 는 오더를 왜 아직 견적 · 예약할 수 없는지와 다음에 할 일을 알려 줍니다([Freightcom — 견적 · 예약 · 라벨](#wms-freightcom)).

<!-- SCREENSHOT: wms-fulfillment-1 · Fulfillment 보드: 팔레트 · 얹은 상자 · Unassigned products -->

<a id="wms-freightcom"></a>
## Freightcom — 견적 · 예약 · 라벨
<!-- screen: wms-fulfillment.html · BUILD 2026-12-24 · fu v1.14 ; so.html · BUILD 2026-12-17 · so list v1 · dk2 -->
<!-- who: warehouse, office -->

**무엇인가**
IMS 가 Freightcom 에서 운임을 받아 오고, 고른 운송사를 예약하고, 운송사 라벨을 저장합니다. 같은 **Freight** 칸이 두 곳에 있습니다: 창고의 **Fulfillment**, 오피스의 **Ship & invoice** 창

**누가 하나**
- **기본은 창고** — **Fulfillment** 에서 **✓ Finalize order(s)** 전에: 견적 · 예약 · 라벨 인쇄
- **오피스** — **Ship & invoice** 에서: 창고가 예약하지 못했을 때, 견적이 틀렸을 때, 배송지가 바뀌었을 때([팩된 오더의 배송지 바꾸기](01-sales.md#sales-change-ship-to))
- 견적 받기 · 요율 고르기: sales · 창고 직원. **Book**(예약) · **Cancel booking**(예약 취소): **Freight booking** 권한이 있는 직원만(supervisor · admin 은 늘 있음). 없으면: "Booking needs the 'Freight booking' permission — ask a supervisor"(supervisor 에게 부탁)
- **라벨은 예약한 사람이 붙입니다.** 오피스가 예약했으면 오피스가 라벨을 들고 창고에 갑니다.

**어떻게 — 견적**
1. 팔레트 · 상자마다 **L** · **W** · **H** · **Weight** 가 있어야 합니다. "N unit(s) without dimensions or weight — fill them in above before quoting"(크기 · 무게 없는 짐 · 위에서 채운다)
2. 옵션을 봅니다: **Residential**(가정집), 팔레트면 **Tailgate**(리프트 게이트) · **Inside delivery**(안까지 배달). 고객 주소의 값으로 시작합니다. 다음에도 쓰려면 **Remember for this address** 를 체크합니다(창고에서 체크하면 오피스에 확인 요청이 갑니다).
3. **Get freight quotes** 를 누릅니다. "Freightcom is still working on the quote…" 면 잠시 뒤 **Check again** 을 누릅니다.
4. 요율 표에 **Carrier** · **Service** · **Days** · **Our cost**(우리 비용) · **Customer freight**(인보이스에 실리는 운임)가 나옵니다. 가장 싼 것 — 또는 고객의 기본 운송사 — 이 먼저 골라져 있습니다. 회색 줄은 못 고릅니다: "customer avoids this carrier"(고객이 피하는 운송사) · "not on the carrier list"(운송사 목록에 없음)
5. 요율을 고르고 **Use this rate** 를 누릅니다.

**어떻게 — 예약**
1. 요율 아래에서 **Pickup date** · **Ready from** · **until** 을 정합니다. 비우면 = 오늘(마감이 지났거나 창고가 닫혔으면 내일), 지금부터, 창고 문 닫을 때까지. 정기 픽업은 시각이 필요 없습니다.
2. **Book shipment** 를 누르고 확인합니다: "This is a real Freightcom booking — Asung is billed (Net Terms) unless it is cancelled."(진짜 예약이다 · 취소하지 않으면 Asung 에 청구된다)
3. 페이지에서 기다립니다. "Freightcom usually takes 10 – 20 seconds · keep this page open"(보통 10 ~ 20 초 · 페이지를 열어 둔다) 아직 진행 중이면 **Check again** 을 누릅니다.
4. 칸이 초록이 됩니다: "✓ Booked with Freightcom — …" · **Tracking** · **BOL** · **Pickup**

**어떻게 — 라벨**
1. 상자: **🖨 Print 4 × 6 label**(또는 **Letter instead**). 팔레트: **🖨 Print label (Letter)**
2. "Labels are not saved yet."(라벨이 아직 저장되지 않음) — **Get labels** 를 누릅니다.
3. 나가기 전에 짐에 라벨을 붙입니다.

**견적 · 예약이 거절될 때 — Shipping check**
1. **Freight** 칸 맨 아래를 봅니다: **Shipping check** 가 막는 것("✕")과 알림("!")을, 줄마다 "→" 뒤에 누를 것과 함께 보여 줍니다.
2. 그대로 하고 다시 합니다. **Fulfillment** 에서는 창고 단추 이름으로 나옵니다(예: **Get quotes again**). "tell the office (Ship & invoice)" 는 다음 단계가 오피스 일이라는 뜻입니다.
- "Do not roll the order back or cancel it to get past this — follow the steps above."(막혔다고 롤백 · 취소하지 말고 위 단계를 따른다)
- IMS 가 아직 모르는 거절이면 그렇다고 나오고, IMS 관리자에게 이미 알림이 갔습니다 — 오더를 그대로 둡니다.
- Claude 에게 "SO-99001 왜 운송 예약이 안 돼?" 라고 물어도 같은 답이 나옵니다.

**예약 취소 — Freight booking 권한**
1. **Cancel booking** 을 누르고 확인합니다. "The carrier and tracking number come off the orders (unless someone changed them). The picked rate stays, so you can book again."(오더의 운송사 · 송장 번호가 빠진다 · 고른 요율은 남아 다시 예약할 수 있다)
2. "Changing the ship-to? Cancel first, then change it — the old quote is dropped and you quote again. If the boxes are already labelled: after booking again, print the new label and replace the old one."(배송지를 바꾸려면 먼저 취소 · 옛 견적은 없어지고 다시 견적 · 라벨을 이미 붙였으면 다시 예약한 뒤 새 라벨로 바꿔 붙인다)

**픽업과 배송 상태**
- "✓ Pickup scheduled — confirmation …" 은 끝난 것입니다. "⚠ Pickup NOT scheduled" 면 Freightcom 사이트에서 픽업을 잡고 **Check pickup** 을 누릅니다. "⏳" 는 Freightcom 이 아직 잡는 중이라는 뜻입니다. IMS 도 몇 분마다 다시 확인합니다. 출고한 뒤에는 [Action Centre › Pickups not scheduled](06-action-centre.md#action-pickups) 에서 봅니다.
- 상태 줄: 가는 중 🚚 · "✓ Delivered"(배송됨) · 노란 문제 줄. IMS 가 스스로 읽습니다. **Check status** 는 지금 Freightcom 에 묻습니다(요금 없음).
- 빨간 띠 "✕ Cancelled on Freightcom": Freightcom 사이트에서 예약이 취소됐습니다. **Mark cancelled in IMS**(Freight booking 권한)를 눌러 IMS 에서도 닫습니다 — "Nothing is sent to Freightcom."(Freightcom 에는 아무것도 보내지 않는다) 그 뒤 다시 예약할 수 있습니다.
- 모든 예약: [Freightcom — 쉽먼트 보드](01-sales.md#sales-freightcom)

**오피스 — Ship & invoice 창에만 있는 것**
- **Edit sizes and weights**(크기 · 무게 고치기) · **Add boxes or pallets**(짐 더하기): 창고가 못 했을 때 짐을 고칩니다. 그 뒤 다시 견적합니다.
- **Fill from the picked rate** 는 고른 요율의 운송사와 고객 운임을 오더에 넣습니다. **Fill carrier · tracking** 은 예약된 운송사와 송장 번호를 넣습니다.
- 한 발송에 오더가 여럿이면: 견적은 이 오더와 체크한 오더만, 상자 · 팔레트를 함께 쓰는 오더는 저절로 체크되고, 견적이 체크한 오더와 같아질 때까지 예약이 멈춥니다([Ship & invoice](01-sales.md#sales-ship-invoice)). **Freight goes on** 에서 운임을 실을 오더 하나를 고릅니다.
- 머리에 누가 견적했는지(**warehouse** · **office**)와, 예약 뒤에는 누가 언제 예약했는지가 나옵니다.
- **Remember the delivery options for this address?**(이 주소의 배송 옵션을 기억할까?) — **Add as a new ship-to address**(새 배송지로 더하기) · **Make it the default ship-to**(기본 배송지로) · **This time only**(이번만)

**알아 둘 것**
- **Freightcom TOR** · **Freightcom EDM** 꼬리표는 어느 계정을 쓰는지 보여 줍니다. 창고에서 정해집니다.
- 토 · 일에는 픽업이 없습니다 — 주말에 걸리는 픽업은 월요일로 옮겨지고, 주말 날짜를 적으면 거부됩니다.
- 창고에 **Contact** 와 **Phone**(10 자리)이 있어야 합니다(**Settings** › **Warehouse** › **Edit**). 없으면 예약이 거부됩니다.
- 고객이 결제 때 배송비를 낸 웹 오더: "the cheapest quote is used, the invoice freight stays as paid"(가장 싼 견적을 쓰고 · 인보이스 운임은 낸 그대로)

**조심할 것**
- 예약 뒤에 짐이 바뀌면: "cancel the booking, then quote and book again"(예약을 취소하고 다시 견적 · 예약)
- 견적 뒤에 작업대의 오더가 바뀌면: "get quotes again"(다시 견적)
- 견적 뒤에 오더가 취소되면 그 견적은 닫힙니다. 남은 오더는 **Get freight quotes** 부터 다시 합니다.

<!-- SCREENSHOT: wms-freightcom-1 · Freight 칸: 요율 표 · 고른 요율 · 예약 줄 -->

<a id="wms-put-back"></a>
## Put back — 오피스가 뺀 물건
<!-- screen: wms-fulfillment.html · BUILD 2026-12-24 · fu v1.14 ; wms-admin.html · BUILD 2026-12-19 · wa v1.21 -->
<!-- who: warehouse -->

**무엇인가**
팩된(**Finalized**) 오더에서 고객이 일부를 원하지 않으면 오피스가 그 물건을 오더에서 뺍니다(**Take off…** — [팩된 오더에서 물건 빼기(Take off)](01-sales.md#sales-take-off)). 물건은 아직 박스 안에 있으므로 창고에 **Put back** 할 일이 생깁니다: 박스에서 꺼내 선반에 돌려놓기

**언제**
띠가 보이면 바로. 그 오더의 Put back 이 모두 끝나기 전에는 오피스가 **Ship & invoice** 를 할 수 없습니다.

**어떻게**
1. **WMS Fulfillment** 맨 위 주황 띠 **📦 Put back (n)** 에 내 창고의 열린 할 일이 나옵니다 — "taken off orders by the office — take them out of the box and put them back on the shelf"(오피스가 오더에서 뺀 것 · 박스에서 꺼내 선반에 돌려놓는다). 눌러서 목록을 엽니다.
2. 줄마다 **Order** · **From box**(박스에 담기지 않았으면 "not in a box") · **To bin** · SKU · 수량(세트면 낱개도) · 사유 · 뺀 사람이 나옵니다.
3. 그 박스에서 꺼내 그 bin 에 둡니다.
4. 돌려놓은 줄을 체크하고, 필요하면 메모를 적고 **✓ Done — put back** 을 누릅니다 — "only after they are out of the box and on the shelf"(박스에서 꺼내 선반에 둔 뒤에만)
- 다른 사람이 그중 하나를 먼저 Done 했으면 아무것도 저장되지 않고 목록을 다시 읽습니다.

**WMS Admin — Put back 탭**
- **Put back** 탭(열린 수 배지)에 열린 할 일이 먼저, 그 뒤 닫힌 것이 나옵니다: 어떻게 닫혔나 · 누가 · 언제 · 메모
- 닫히는 길: 창고가 Done · 오피스 매니저가 확인 후 대신(메모 필수) · 오더를 WMS 에서 되돌림("order rolled back — box unpacked") · 오피스가 빼기를 되돌림(Undo)
- 매니저는 여기서도 열린 줄을 체크해 Done 할 수 있습니다.

**알아 둘 것**
- Put back 은 재고 수를 바꾸지 않습니다 — 물건은 장부에서 빠진 적이 없고 자기 선반으로 돌아갈 뿐입니다.
- Put back 이 열린 동안 오피스가 그 빼기를 **Undo** 하면 할 일은 저절로 닫힙니다 — 물건은 박스에 그대로 둡니다.
- 뺀 것이 있는 오더도 **↩ Undo Finalize** 가 됩니다: 열린 Put back 은 닫히고, 오더는 뺀 것 없이 다시 팩합니다.

<!-- SCREENSHOT: wms-put-back-1 · WMS Fulfillment 의 Put back 띠: From box · To bin · Done -->

<a id="wms-receiving"></a>
## PO · 트랜스퍼 받기
<!-- screen: wms-receiver.html · BUILD 2026-12-23 · rc v2.4b -->
<!-- who: warehouse, manager -->

**무엇인가**
리시빙은 들어온 물건을 PO 나 트랜스퍼와 맞춰 셉니다. 그다음 제자리에 넣습니다([풋어웨이](#wms-putaway)).

**언제**
오피스가 공급처 인보이스를 확정한 PO 만 받을 수 있습니다([공급처 인보이스 넣기](02-purchasing.md#purch-invoice)): "No POs with a confirmed invoice to receive — the office confirms the supplier invoice first."

받기는 시작한 그날 확정까지 끝냅니다 — 오늘 세고 확정할 수 있을 때 시작하고, 창고가 Complete 한 PO 입고는 사무실이 그날 확정합니다.

**어떻게**
1. **Receiving** 을 엽니다. PO 바코드를 스캔하거나, **↻ POs** 를 눌러 고릅니다(예: Supplier B 의 PO-99001). **Start**(또는 **Resume**)를 누릅니다. 팔레트로 온 트랜스퍼는 대신 **팔레트 라벨(PLT-…)** 을 스캔합니다 — 그 팔레트가 열립니다(아래).
   **Start 는 목록을 보여 주기만 합니다** — "not started — counting opens a receipt"(아직 시작 전 — 세면 입고가 열린다). 입고와 RCV 번호는 첫 물건을 셀 때 생깁니다("… opened — counting is saved").
2. 물건을 하나씩 스캔합니다. "box scan = ×factor units" — 상자 바코드는 상자 하나를 통째로 셉니다.
3. 스캔이 안 되면 **Enter quantity** 를 누르고 적습니다.
4. 걷는 순서에 맞게 **PO order** · **SKU** · **Product** · **Zone / Last bin** 으로 정렬합니다.
5. 다 세면 **Putaway →** 를 누릅니다.

**팔레트로 온 트랜스퍼**
1. 보낸 창고의 Pallet list 에 찍힌 팔레트 라벨(PLT-…)을 스캔하거나, 트랜스퍼를 열고 **Choose a pallet** 창에서 팔레트를 고릅니다("… 1 of 4 pallets received" = 받은 팔레트 수).
2. 그 팔레트를 세고 제자리에 넣은 뒤 **Complete** 를 누릅니다: "Complete = pallet … arrives: its counted quantities go into stock now. The other pallets stay in transit until they are received."(이 팔레트가 도착 — 센 수량이 지금 재고에 들어가고, 다른 팔레트는 받을 때까지 운송 중으로 남는다)
3. 팔레트마다 같은 일을 합니다. 순서는 상관없습니다. 마지막 팔레트를 받으면 트랜스퍼가 닫히고, 그래도 모자란 것은 오피스가 **Transfers** 에서 정리합니다.
4. 오피스가 운송 정보를 넣었으면 트랜스퍼 카드와 팔레트 창에 운송사 · PRO 번호 · ETA 가 보입니다(예: "APPS · PRO 12345 · ETA 2026-11-02").

**일어날 수 있는 일**

| 경우 | IMS 의 글 | 결과 |
|---|---|---|
| 한 라인을 기대보다 많이 셌다 | "more than expected … More than the invoice — the extra is put away and the office decides it (off-invoice)"(트랜스퍼: "Only what was sent is taken in — the office decides the rest") 다음 "Count again. If there really are N, type N to confirm" | 다시 세고 **늘어날 총량을 다시 친다** — 같은 총량을 쳐야 저장된다 · 넣어 둔다 · 오피스가 정한다 · 확실하지 않으면 Cancel |
| PO 에 없는 물건 | "not on this PO. Add as OFF-INVOICE …? Put it away as usual — the office accepts or rejects it later." | 같다 |
| 인보이스보다 적다 | "Anything not counted is kept as short — the order stays open so the rest can be received on it later" | 나머지를 받도록 PO 가 열린 채 남는다 |
| 콤보 박스가 보낸 것보다 넘친다 | "Count again. If this box really is extra, type OVER to confirm" | **OVER** 를 쳐야 저장된다 |
| 두 사람이 같은 라인에 적었다 | **Quantity conflict** — **Keep theirs** · **Use mine** · **Recount** | 하나를 고른다 |
| 트랜스퍼 | "Complete = arrival … anything not received stays in transit for the office to settle." | 나머지는 오피스가 **Transfers** 에서 정리한다([창고 간 트랜스퍼](03-inventory.md#stock-transfers)) |

**알아 둘 것**
- **Hold (later)** 와 **Resume** 은 [오더 픽하기](#wms-picking)와 같습니다. 첫 물건을 세기 전에는 맡아 둘 것이 없어 Hold 는 그냥 나가기입니다: "Nothing was counted — no receipt was opened".
- **Putaway →** 와 **⚑** 신고는 먼저 세야 합니다: "Nothing counted yet — nothing to put away" · "Count at least one item first — then you can report".
- **트랜스퍼의 콤보**는 구성품으로 옵니다. 구성품 라인마다 "for CB-…" 가 보입니다. **콤보 박스 바코드**를 한 번 찍으면 구성품마다 콤보 하나분이 한꺼번에 세어집니다("Part of a combo — scan the box barcode to count all 3 items at once"). 콤보 라인 자체는 셀 수 없습니다.
- **⚑** 신고(바코드 · 사진)도 픽과 같습니다.
- 오피스가 물건을 거절하면 라인에 "Rejected — take it off the shelf"(선반에서 빼라)가 나옵니다. 빼고 **Removed** 를 누릅니다.
- 오피스는 같은 입고를 **Purchase Receipts** 에서 봅니다([오피스 입고](02-purchasing.md#purch-receipts)).

**조심할 것**
- 끝내기 전에 들어온 것을 다 셉니다. "Unknown barcode — ask the office to register the product" 는 제품이 아직 등록되지 않았다는 뜻입니다.

<!-- SCREENSHOT: wms-receiving-1 · 리시빙 라인과 "Count again … type N to confirm" 확인 창 -->

<a id="wms-putaway"></a>
## 풋어웨이(제자리에 넣기)
<!-- screen: wms-receiver.html · BUILD 2026-12-23 · rc v2.4b ; wms-admin.html · BUILD 2026-12-19 · wa v1.21 -->
<!-- who: warehouse, manager -->

**무엇인가**
풋어웨이는 받은 물건을 bin 에 넣는 일입니다. "The suggested bin is where this product was last kept."(제안 bin 은 그 제품을 마지막에 둔 곳)

**어떻게**
1. **Putaway →** 뒤에 "Walk the route below and place items at each bin."(아래 경로를 따라 bin 마다 넣는다)
2. 제품마다 **Last bin** 이나 **No last bin** 이 보입니다. 다른 곳에 두려면 **Assign bin**(또는 **Change**)을 누릅니다: "Scan the bin barcode — or pick from the list below". 목록은 걷는 순서입니다([Bin route](07-settings.md#set-bin-route)) — 동선에 자리가 없는 bin 은 뒤에 이름 순으로 옵니다.
3. 물건을 bin 에 넣고 **Placed** 를 누릅니다.
4. 다 넣으면 **Complete** 를 누르고 확인합니다. 창고 쪽 입고가 끝납니다.

**Confirm receipt — 입고 확정 권한이 있는 매니저 이상**
입고가 확정되어야 재고로 셉니다. "This writes the stock ledger and cannot be undone here."(재고 장부에 쓰고 여기서는 되돌릴 수 없다) 세 곳에서 할 수 있습니다:
- 이 화면의 **Confirm receipt** — `wms_receiving_confirm` 권한이 켜진 매니저
- **WMS Admin** › **Receiving** 의 **Confirm into stock** — 같은 권한
- 오피스의 **Purchase Receipts**([오피스 입고](02-purchasing.md#purch-receipts))
창이 PO 가 "stays open"(더 받을 것이 남음)인지 "closes on confirm"(확정하면 닫힘)인지 알려 줍니다.

**조심할 것**
- IMS 가 모르는 bin 이름: "… is not a bin at … — ask the office to add it"(오피스에 bin 을 더해 달라고 한다)
- **← Receiving** 은 세기로 돌아갑니다. **Complete** 뒤에는 매니저만 다시 열 수 있습니다("ask a manager to reopen it").

<!-- SCREENSHOT: wms-putaway-1 · 풋어웨이 경로: Last bin 과 Placed -->

<a id="wms-bin-moves"></a>
## bin 사이 재고 옮기기
<!-- screen: wms-mover.html · BUILD 2026-10-05 · mv v2.3 -->
<!-- who: warehouse -->

**무엇인가**
**Bin Moves** 는 같은 창고 안에서 재고를 bin 에서 bin 으로 옮깁니다.

**어떻게**
1. "Scan the FROM bin"(꺼낼 bin 스캔 · 또는 **List**). **Show what is here** 가 그 bin 의 물건을 보여 줍니다.
2. "Scan the product" 하고 수량을 적은 뒤(**All** 은 전부) **Add to list** — 또는 **Add all in this bin**
3. "Scan the bin you put it in"(넣을 bin 스캔)
4. **Move** 를 누릅니다. IMS 가 이동 번호와 「어디서 → 어디로」를 보여 줍니다. **Start over** 는 목록을 비웁니다.

**알아 둘 것**
- **Recent moves in this warehouse** 에 최근 이동이 보입니다.
- "Picked, not shipped"(픽했지만 안 나감) · "Waiting for pickers"(픽커 대기) 몫은 옮길 수 없습니다.

**조심할 것**
- 옮기려면 사람마다 켜는 Bin moves 권한이 필요합니다: "You can look at bin moves but not make them — moving stock needs the Bin moves key. Ask a manager to switch it on for you."(볼 수는 있지만 옮길 수는 없다 · 매니저에게 켜 달라고 한다)

<a id="wms-stock-lookup"></a>
## 재고 찾아보기
<!-- screen: wms-stock.html · BUILD 2026-12-10 · ws v3 ; ims-label.js · lbl v1b -->
<!-- who: warehouse -->

**무엇인가**
**Stock Lookup** 은 제품이 어디에 얼마나 있는지 보여 줍니다. "Scan or type — both branches are shown."(스캔하거나 적는다 · 두 브랜치가 다 보인다) WMS 에 들어올 수 있는 사람은 누구나 씁니다.

**어떻게**
1. 바코드를 스캔하거나 SKU · 이름을 적습니다.
2. 브랜치마다 bin, **Available**(가용) · **Allocated to sales orders**(판매 오더에 확보) · **Held for transfers out**(나갈 트랜스퍼에 묶임)이 보입니다. 누르면 어느 오더 · 트랜스퍼가 잡고 있는지 나옵니다.
3. **Recent movements** 를 누르면 들어오고 나간 것이 보입니다.

**빈 라벨 스캔 — 이 빈에 무엇이 있나**
1. 랙의 라벨을 스캔하거나(예: `E050102`) 빈 이름을 적습니다. 이름 전체가 같아야 합니다 — 대소문자는 상관없습니다.
2. 빈 · 브랜치와 그 빈의 제품이 모두 보입니다: 사진 · SKU · 이름 · **이 빈의 수량**(많은 순). 같은 빈 이름이 두 브랜치에 다 있으면 내 브랜치가 먼저 나옵니다.
3. 제품을 누르면 그 제품의 전체 재고가 나옵니다. **‹ Back to E050102**(그 빈)를 누르면 돌아갑니다.
- **Show zero stock** 이 켜져 있으면, 그 빈에 있었지만 지금 0 인 제품이 끝에 흐리게 보입니다. 빨간 숫자는 0 보다 작은 것입니다 — 매니저에게 알려 주세요.
- **Nothing in this bin**(이 빈은 비었다)은 빈은 맞는데 비어 있다는 뜻입니다. **inactive bin** 표시는 더 쓰지 않는 빈입니다.
- 제품이 100 개를 넘으면 **Show all** 을 누릅니다.

**📷 Camera — 폰으로 스캔**
폰 · 태블릿에서만 스캔 칸 옆에 **📷 Camera** 단추가 보입니다(컴퓨터에는 없음).
1. **📷 Camera** 를 누릅니다. 카메라가 전체 화면으로 열립니다.
2. 바코드를 네모 안에 맞춥니다. 읽히면 카메라가 저절로 닫히고 그 제품을 찾습니다.
- 읽는 형식: UPC-A · EAN-13 · EAN-8 · Code 128
- 처음에 브라우저가 카메라 허락을 묻습니다. 거절했으면: "Camera permission was denied. Allow the camera for this site in the browser settings, then try again."(브라우저 설정에서 이 사이트의 카메라를 허락하고 다시)
- 손전등 단추는 폰이 지원할 때만 보입니다(아이폰은 보통 없음).
- 블루투스 스캐너보다 느립니다 — 가끔 찾아볼 때 씁니다.

**바코드 라벨 인쇄**
1. 제품의 **Print label** 을 누릅니다.
2. **Barcode**(여럿이면) · **Label size**(라벨 크기) · **Print on the label**(라벨에 찍을 것: **SKU** · **Barcode** · **Barcode number** · **Name** · **Brand**) · **Copies**(장 수)를 고르고 **Print** 를 누릅니다.
3. 컴퓨터에서 처음 찍을 때: 인쇄 창에서 라벨 프린터를 고르고, 용지 = 같은 라벨 번호, 여백 **None**, 배율 100%, 머리글 · 바닥글을 끕니다. 라벨이 옆으로 눕거나 작게 나오면 **Rotate 90° for this printer**(이 프린터는 90° 돌리기)를 체크합니다.
- 화면은 이 컴퓨터에서 마지막으로 고른 크기 · 항목과 돌린 방향을 기억합니다. 다른 컴퓨터에서는 처음 한 번 다시 맞춰 주세요.

**알아 둘 것**
- 찾기가 실패하면 화면이 한 번 더 스스로 해 봅니다. 그래도 실패하면 빨간 칸에 까닭이 나옵니다 — **Try again** 을 누르세요.
- **Value**(금액) 줄은 `cost` 권한이 있는 사람에게만 보입니다.
- "Opening stock from the starting count is not listed as a movement here."(처음 센 기초 재고는 움직임으로 나오지 않는다)
- 오피스는 같은 숫자를 [재고 찾기](03-inventory.md#stock-availability)에서 봅니다.

<a id="wms-map"></a>
## 창고 지도
<!-- screen: wms-map.html · BUILD 2026-12-19 · wm2 v3a -->
<!-- who: warehouse -->

**무엇인가**
**Warehouse Map** 은 창고 바닥을 그리고 칸마다 재고를 IMS 에서 바로 보여 줍니다. WMS 메뉴의 **Warehouse Map** 으로 엽니다(픽할 때는 칸 옆 지도 단추로도). 내가 일하는 창고만 보입니다.

**어떻게**
1. 바닥에는 존이 보입니다. 색이 짙을수록 재고가 있는 칸이 많습니다. 테두리가 빨가면 그 존에 0 아래인 칸이 있습니다. **walk n** 은 그 존이 동선에서 몇 번째인지입니다.
2. 존을 누르면 랙이 동선 순서로 나옵니다(**Name** 을 누르면 이름 순). 랙마다 격자 — 가로가 베이, 세로가 층(높은 층이 위)입니다. 팔렛 · 특수 자리는 랙 아래 칩으로 붙습니다.
3. 칸마다 **선반 수량**이 크게, 품목 수가 작게, 모서리에 동선 번호가 보입니다. 주황 점은 매니저가 볼 실사 · 신고가 기다린다는 뜻입니다.
4. 칸을 누르면 **On shelf**(선반 · 크게), **Book**(장부), **Picked, not shipped**(집었지만 아직 안 나감)과 제품마다 사진 · **NEW**(90 일 안에 등록) · 선반 수량이 보입니다.
5. 칸을 찾으려면 **Find a bin** 에 칸 라벨을 스캔하거나 이름을 적습니다. 폰에서는 **📷** 를 눌러 카메라로 라벨을 읽습니다.
- **On shelf** = 장부 − 집었지만 안 나간 것. [재고 조정](03-inventory.md#stock-adjustments) 화면과 같은 숫자입니다.
- 재고 옮기기는 [bin 사이 재고 옮기기](#wms-bin-moves)에서 합니다 — 칸에서 **Bin Moves ↗** 를 누르세요.

**칸 세기(실사)**
1. 칸을 열고 선반의 제품을 하나씩 셉니다.
2. 화면과 같으면 **✓ Matches**. 다르면 **Count** → 센 수를 적고 **Save count**.
3. 장부에 없는 제품이 선반에 있으면 **+ Found an item** → 스캔 → 수를 적고 **Save count**.
4. 칸이 완전히 비었으면 **Bin is empty**. 장부에 제품이 있으면 그 제품마다 센 수 0 으로 기록됩니다.
5. 이 칸 제품이 다른 칸에 있으면(또는 그 반대) **Wrong place** → 실제 칸을 스캔하거나 적고(모르면 비움) **Report**.
- 세기는 재고를 바꾸지 않습니다. 매니저가 기록마다 확인합니다.
- 칸에는 **Last counted**(마지막으로 센 때), 제품마다 누가 언제 셌는지 보입니다.

**Records — 매니저**
1. 위쪽 **Records** 를 누릅니다(manager · supervisor · admin).
2. **Counts**: 센 수 · 지금 선반 · 차이. **changed** 는 센 뒤 그 칸 재고가 움직였다는 뜻 — 먼저 확인하세요.
3. 확인할 줄을 체크하고 **Make adjustment draft** → 재고 조정 화면이 초안으로 열립니다 — 거기서 확인하고 확정합니다. 초안을 지우면 기록은 다시 **Open** 으로 돌아옵니다.
4. 틀린 기록은 노트 칸에 까닭을 적고 **Dismiss**.
5. **Wrong places**: **Bin Moves ↗** 로 옮긴 뒤 **Moved**. 신고가 틀렸으면 **Dismiss**.
- 실사 기록은 재고 조정 권한이 있어야 처리합니다. 위치 신고는 Bin moves 권한으로도 닫을 수 있습니다.
- 3 일 넘게 열린 기록은 [Health](06-action-centre.md#action-health)에 뜹니다.

**조심**
- 바닥 배치는 Master 권한이 있는 사람만 고칩니다: **Edit layout** → 존 · 구조물을 끌어 옮기고, 파란 모서리를 끌어 크기를 바꾸고, **+ Structure** 로 더하고 → **Save layout**. 다른 사람이 먼저 저장했으면 지도를 다시 엽니다.

<a id="wms-admin"></a>
## WMS Admin
<!-- screen: wms-admin.html · BUILD 2026-12-30 · wa v1.32 -->
<!-- who: manager -->

**무엇인가**
**WMS Admin** 은 창고 매니저 화면입니다. 탭이 열하나입니다: **Status** · **Health** · **Discrepancy** · **Mistakes** · **Receiving** · **Reports** · **Rollback** · **Finalized** · **Stats** · **Trace** · **Put back**. 매니저 이상이 엽니다.

**Rollback — 오더를 한 단계 되돌리기**
"There is no one-click void — undo one stage at a time and check the goods on the shelf at each step."(한 번에 지우는 길은 없다 · 한 단계씩 되돌리며 단계마다 선반의 물건을 확인한다)
1. **Rollback** 을 열고 오더를 찾습니다. **Current stage** 가 지금 단계입니다.
2. 그 단계의 단추를 누릅니다: **↩ Undo Finalize** · **↩ Undo Fulfillment** · **↩ Undo Pack** · **↩ Reset Pick** · **↩ Undo Split**. 웨이브는 **Undo Wave**
3. 창마다 무엇이 지워지는지 적혀 있습니다 — 예: "Undo split for … Deletes ALL batches for this order … The order returns to Released to WMS — the office can recall it from there" OK 를 누릅니다.
4. 오더가 **Released to WMS** 가 될 때까지 되풀이합니다. 그다음 오피스가 **Recall from WMS** 를 누릅니다([오더 되돌리기](01-sales.md#sales-undo)).
- "On a pallet — Undo Fulfillment first."(팔레트에 있다 · 먼저 Undo Fulfillment) · "Finalized — undo finalize first."
- 오피스가 물건을 뺀 오더도 되돌릴 수 있습니다: 열린 Put back 은 닫히고("order rolled back — box unpacked") 뺀 것은 그대로입니다.
- 일부 창고만 맡은 사람은 그 창고의 오더만 보고 되돌립니다.

**Reports — 작업자가 알린 문제**
"wrong location · barcode changed · image differs · not enough stock (from picking, packing and receiving · old WMS records from Jul 20, 2026 included)"
1. **Reports** 를 열고 하나하나 선반에서 확인합니다.
2. 재고 부족이면 **Adjust stock** 이 그 제품의 재고 조정을 엽니다(재고 조정 권한이 있는 사람 · [재고 조정](03-inventory.md#stock-adjustments)).
3. 처리했으면 **Mark resolved** 를 누릅니다.
- 팩에서 난 **Wrong location** 신고에는 **auto · found at packing** 이 붙습니다: 팩커가 계획 칸이 아닌 곳에서 물건을 찾았다는 뜻입니다. 팩커가 칸을 적지 않았으면 **Found: not noted** 가 보입니다 — 계획 칸을 확인하고 재고를 옮기거나 셉니다.
- 목록 위의 **Picking** · **Packing** · **Receiving** 을 누르면 그곳에서 난 신고만 보입니다.
- **old WMS** 가 붙은 신고는 이미 끝난 기록입니다. 열린 신고로 세지 않고 단추도 없습니다.
- 이 자동 신고는 **Stats** 의 **Quality reports by worker** 에 세지 않습니다.

**Receiving — 오피스 확정을 기다리는 입고**
- **Completed — awaiting office confirmation**: **Review** · **Reopen**("Complete is undone and the receipt can be changed again in the receiving screen") · **Confirm into stock**([풋어웨이](#wms-putaway))
- **Off-PO / off-invoice items waiting for a decision**(정할 것을 기다리는 PO 밖 · 인보이스 밖 물건) · **Awaiting putaway**("stock the pickers cannot find" · 픽커가 찾을 수 없는 재고)

**다른 탭**
- **Status** — 진행 중인 오더와 **Live now**: 누가 어떤 묶음을 쥐고 있나. **Release** 는 자리를 비운 사람의 묶음을 한 것은 남긴 채 기다리는 목록으로 돌려놓습니다.
- **Discrepancy** — 작업자별 실수(short pick · over-pick …). **✓ Resolved** 로 닫습니다. **Missed at pick** 은 팩커가 픽커의 계획 칸에서 물건을 찾았다는 뜻입니다 — 놓친 사람과 팩에서 찾은 사람이 함께 보입니다. 2026 년 7 월 20 일부터의 예전 WMS 기록은 **Recently resolved** 에 나옵니다.
- **Mistakes** — 같은 실수를 까닭을 찾기 좋게 모은 화면입니다. 여기서는 닫지 않습니다. 닫는 일은 **Discrepancy** 에서 합니다.
  - 기간 · 창고 · 직원을 고르거나 SKU · 이름 · 오더로 찾습니다. 위의 카드는 실수의 모양이고, 누르면 그 모양만 보입니다.
  - **Not on the shelf** 는 픽커가 하나도 못 찾았고 팩에서 찾았다는 기록도 없는 것입니다 — 그 선반을 셉니다. 여기에는 보이지만 **Stats** 에서는 실수로 세지 않습니다. 회색 이름에 **picked it** 이 붙은 것은 그 오더를 픽한 사람일 뿐이고, 그 줄의 책임자는 없습니다. 그 아래에 **Not enough stock · 이름 at packing** 이 있으면 팩커도 재고가 없다고 선언한 것입니다. **Box or pieces** 는 박스를 하나로 셌거나 12 개씩 더 · 덜 센 것으로 보이는 차이입니다.
  - **By product** 는 되풀이되는 제품부터 보입니다. **People** 이 2 이상이면 사람보다 선반 · 라벨 · 재고 숫자를 먼저 봅니다. 줄을 누르면 오더마다 보입니다.
  - 틀린 라인이 20 이 넘는 오더는 빼고 위에 이름을 적습니다. 다른 실수를 가리지 않게 하기 위해서입니다.
- **Finalized** — Finalize 된 오더의 패킹리스트를 다시 냅니다: **🖨 Print** · **⬇ PDF** · **⬇ CSV** · 목록은 오피스를 기다리는 오더만 보입니다. 이미 Ship & invoice 된 오더의 패킹리스트를 다시 내려면 **Include shipped & invoiced** 를 켭니다 — 그 오더에는 **Fulfilled** 또는 **Shipped** 꼬리표가 붙습니다.
- **Health** — 늘 맞아야 하는 검사. "a red card means the rule broke and needs review" — IMS 관리자에게 알립니다. 같은 검사가 1 시간마다 돌아 **Health** 화면에 뜹니다 — 탭 맨 위 **Health screen →** 이 그 화면으로 갑니다([Health](06-action-centre.md#action-health)).
- **Stats** — 직원마다 한 줄: **Today** · **This week** · **This month** · **All** 또는 고른 날짜의 픽 · 팩 · 입고 · 마무리. 기록은 2026 년 7 월 21 일부터입니다(예전 WMS 기록 포함).
  - 창고를 고르거나 **10 lines or fewer**(10 라인 이하) · **11 or more**(11 라인 이상) 묶음만 볼 수 있습니다. 작은 묶음은 시간당 라인이 늘 더 적게 나오므로 같은 크기끼리 견주세요.
  - 이름을 누르면 같은 크기끼리의 비교와 날짜별 기록이 나옵니다. 날짜를 누르면 묶음 하나하나와, 픽 · 팩 기록이 30 분 넘게 없는 시간이 보입니다. 묶음을 누르면 SKU 줄이 나옵니다: 몇 개를 달라고 했고 몇 개를 픽 · 팩했는지. 둘이 다르면 수가 빨갛습니다. 옛 WMS 의 묶음도 됩니다(2026-07-21 부터). 줄마다 누가 했는지는 2026-08-21 부터만 적혀 있습니다.
  - 이름 아래 **Over time** 은 처음 기록부터 주마다의 흐름입니다: 라인 또는 유닛, 시간, 시간당 라인(전체 · 작은 묶음 · 큰 묶음). 빨간 점은 그 주에 실수가 기록된 오더 수입니다. 최근 온전한 4 주와 그 앞 4 주도 견줍니다. 한 주를 가리키면 그 주의 숫자가 나옵니다.
  - **Fulfill** 은 그 사람이 마무리한 오더 수와 만든 박스 · 팔렛 수입니다. 숫자를 가리키면 패킹 리스트가 있는 오더와 바로 마무리한 오더가 나뉘어 보입니다. 마무리에는 시작 시각이 없어 빠르기는 없습니다.
  - 실수는 오더 수로 셉니다. 한 오더에서 60 라인이 모자랐어도 실수가 있는 오더 하나입니다. **Wrong lines** 가 틀린 라인 수입니다. **Not on the shelf** 는 따로 세고 비율에 넣지 않습니다. 픽커도 팩커도 하나도 못 찾은 것이라 재고 숫자나 자리가 틀렸을 수 있습니다. 한 사람만 유난히 많으면 물건을 찾는 방법을 살펴봅니다.
  - 사람끼리 견줄 때는 **Per 1,000 lines** 를 보세요. 픽 · 팩한 1,000 라인마다 실수가 있는 오더가 몇인지이고, 낮을수록 좋습니다. **Everyone** 줄이 평균이고, 빨간 글자는 평균의 두 배가 넘는다는 뜻입니다. 고른 기간에 1,000 라인이 안 되는 사람은 비율이 나오지 않습니다.
  - **Compare workers over time** 은 최대 여섯 사람을 한 선 그래프로 견줍니다. 이름을 누른 뒤, 시간당 라인(전체 · 작은 묶음 · 큰 묶음) · 시간당 유닛 · 일한 날 하루의 라인이나 시간을 고르세요. 빨간 점은 실수가 있는 오더 수입니다. **Receive** 는 하루에 받은 라인 · 유닛 · 풋어웨이한 라인입니다 — 입고에는 시작 시각이 없어 시간당은 없습니다.
  - 묶음이 3 개보다 적거나 20 분이 안 되면 **Lines/h** 는 비어 있습니다(—).
  - 시간은 시작부터 완료까지에서 Hold 를 뺀 값입니다. Hold 는 2026 년 8 월 24 일부터만 기록돼 있습니다.
  - 기록이 없는 시간이 쉰 시간은 아닙니다. 입고 · 진열 · 정리는 거기에 나오지 않습니다.
- **Trace** — 누가 언제 어디서 그 오더를 다뤘나
- **Put back** — 오피스가 팩된 오더에서 뺀 물건 · 돌려놓을 때까지 박스 안 — [Put back](#wms-put-back)

<!-- SCREENSHOT: wms-admin-1 · Rollback: Current stage 와 Undo 단추 -->

<a id="wms-statuses"></a>
## 상태의 뜻(창고)
<!-- screen: wms-picker.html · BUILD 2026-12-30 · pk v1.10 ; wms-packer.html · BUILD 2026-12-19 · pa v1.11 ; wms-admin.html · BUILD 2026-12-19 · wa v1.21 ; so.html · BUILD 2026-12-17 · so list v1 · dk2 -->
<!-- who: all -->

**판매 오더**

| 창고 화면 | 판매 화면 | 뜻 |
|---|---|---|
| Released to WMS | Released to WMS | **Split & Waves** 에서 기다린다 |
| Working | Working | 픽 · 검수 · 포장 중 |
| Finalized | Finalized | 창고 일 끝 — 오피스가 **Ship & invoice** 할 차례 |
| Shipped | Invoice cancelled | 같은 상태다. 물건은 나갔고, 인보이스가 취소되어 다시 내야 한다 |
| Fulfilled | Fulfilled | 끝 |
| Cancelled | Cancelled | 닫혔다 |

[상태의 뜻](01-sales.md#sales-statuses)도 봅니다.

**트랜스퍼**
Confirmed · Released to WMS · Working · **In transit** · **Receiving** · **Received** · Cancelled
트랜스퍼에는 **Finalized** 가 없습니다. 창고가 Finalize 하면 곧장 **In transit** 이 됩니다.
오피스 화면의 말은 [상태의 뜻](03-inventory.md#stock-statuses)을 봅니다.

<!-- rulings: 835, 843, 850, 851, 852, 853, 854, 855, 856, 1158, 1159, 1160, 1201, 1202, 1041, 1048, 1049, 17, 20, 21, 25, 72, 74, 83, 84, 88, 224, 567, 578, 600, 887, 709, 713, 714, 715, 719, 720, 723, 725, 728, 731, 899, 1709, 1736, 1737, 1738, 1739, 1740, 1741, 1742, 1743, 1744, 1745, 1746, 1747, 1748, 1749, 1750, 1755, 1756, 2009, 2013, 2015, 2016, 2019, 2022, 2118, 2120, 2121, 2124, 2140, 2141, 2236 -->
