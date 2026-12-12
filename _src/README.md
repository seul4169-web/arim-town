# 아림 마을 원본 (만드는 재료)

`index.html`은 이 폴더의 파일들을 합쳐서 만든 결과물입니다. 앱을 고칠 때는 `index.html`을 직접 고치지 말고 여기 원본을 고친 뒤 다시 합칩니다.

## 합치는 순서
1. 이 폴더의 파일을 모두 `/home/claude/`에 복사합니다. (`asm.py`, `merge.py`는 `/tmp/`에 둡니다. 두 스크립트 안의 경로가 `/home/claude/`로 고정돼 있습니다.)
2. `cd /home/claude && python3 /tmp/asm.py && python3 /tmp/merge.py` → `/home/claude/town.html`이 만들어집니다. (꼭 `/home/claude`에서 실행합니다. `merge.py`는 지금 폴더의 `hospital.html`을 읽는데, `_src/hospital.html`에는 진료실 장면이 아직 채워지지 않은 옛 내용이 들어 있습니다.)
3. `town.html`로 저장소의 `index.html`을 만듭니다.
   - `<meta name="viewport" ...>` 한 줄을, 지금 `index.html`의 viewport부터 `<title>` 앞까지의 머리 부분으로 바꿉니다.
   - 끝의 `fromHash();\nTOWN.start();\n</script>` 부터 뒤쪽을, 지금 `index.html`의 `fromHash();\nTOWN.start();\n` 부터 끝까지(서비스 워커 등록 포함)로 바꿉니다. (`index.html`에는 `TOWN.start();` 바로 뒤에 서비스 워커 등록 줄이 있어서 `</script>`가 바로 붙어 있지 않습니다.)
   - 합친 뒤 `git diff index.html`에 고친 줄만 바뀌어 나오는지 확인합니다.
4. `sw.js`의 `arim-town-v숫자`를 1 올립니다. 그림 파일을 더했으면 `CORE` 목록에도 넣습니다.
5. `main`과 `gh-pages` 두 가지에 같은 내용을 올립니다.

## 파일
- `hospital.html`: 대학병원. `/*SCENE-BEGIN*/ … /*SCENE-END*/` 사이는 `asm.py`가 `hosp_scene.js`(+`hosp_enc.js`, `hosp_gen.js`) + `hosp_cases_a.js` + `hosp_cases_b.js` + `hosp_extra.js`로 채웁니다.
- `joriwon.html`: 별관(조리원)
- `town_core.js`: 마을 지도·가게·펫·복습. `/*STUDY*/` 자리에 `town_study.js`(공부방)가 들어갑니다.
- `town_bld.js`, `town_pharm.js`, `town_sync.js`, `town_html.txt`, `town_css.txt`, `town_css_media.txt`
- 그림은 저장소의 `map/` 폴더 (지도 배경·건물·복도·진료실·공부방·가게)

## 지켜야 할 것
- 병원 코드 안에서는 `document.`을 쓰지 않습니다(`$()` 사용). `merge.py`가 검사합니다.
- `family-dashboard/`, `eunjun-town/` 폴더는 다른 앱이므로 건드리지 않습니다.
- 저장소가 공개이므로 아이 사진·가족 코드는 넣지 않습니다.
- 보호자 설정의 "전부 열어서 둘러보기"는 확인용입니다(기록에 저장되지 않음).

## 마을 그림
- 지도와 방 배경은 three.js로 렌더링한 3D 일러스트입니다. 지도 건물은 6개(`MAPK`: h·p·e·v·k + 집)만 그립니다.
- 의대(u)·연구소(l)·보건소(c)는 병원 별관 층의 문으로, 식당(f)·가게(s)는 아림이 집 방 버튼으로 들어갑니다. 이 다섯 곳은 늘 열려 있고 건물 열림 순서에서 빠집니다.

## 2026-12 개편 (문제 전면 교체)
- 대학병원은 12개 과 + 별관만 씁니다(hospital.html의 DKEEP). 층은 3·2·1·별관.
- 진료실 환자: hosp_cases_n.js(ECN)가 옛 ECASE를 통째로 바꿉니다(hosp_reform.js). 한 번 진료한 환자는 st.ed2에 남아 다시 오지 않아요. 매주 새 환자는 encs.json.
- 진단 회의실: hosp_dx_n.js(CASES3) + cases.json에서 from이 2026-12-07 이후인 사례만. 본 사례는 다시 안 나와요.
- 건물 퀴즈: town_bld_q.js(NEWQ)를 town_bld.js 안에 넣었고, 기록은 arim-b2-* 키에 새로 쌓여요. packs.json은 id가 2026-12-07 이후인 묶음만 써요.
- 모든 보기는 "정답이 가장 긴 오답보다 2자 넘게 길지 않게" 맞췄어요(아이가 긴 보기를 찍어서). 새 문제를 넣을 때도 글자 수를 검사해요.
- 공부방: 연산은 숫자판, 보기는 읽을 시간 뒤에 열림, 0.9초 안에 누르거나 두 번 틀리면 잠깐 멈춤, 함정 이야기 문제(trap), 책은 한 문장씩 열기.
- asm.py가 hosp_cases_n.js, hosp_dx_n.js, hosp_reform.js도 넣어요. 빌드는 /home/claude에서 합니다.

## 2026-12 개편 2 (할 일 안내 + 남은 문제 교체)
- 첫 화면은 '🗺️ 오늘의 길' 카드 하나(공부방 → 병원 일정 → 오늘의 퀴즈 5문제 → 아림이 집 놀이 → 🎉 별 3개). 지도에는 지금 할 곳에 '오늘 여기!'. 복습·주간 문제·오늘의 환자 카드는 숨기고, 남은 문제 표는 '엄마 아빠가 보는 기록'으로 접었어요.
- 병원 일정의 진료 단계는 층이 아니라 '환자가 남은 진료과 한 곳'(schDept, st.sdd)으로 정하고 그 문에 '오늘 여기!'. 남은 환자가 없으면 그 단계는 건너뛰어요.
- hosp_reform2.js: 안내 데스크 환자 36명(DESKN, st.dk2), 마음 상담 24장면(MINDS2, st.md2)·진료 중 마음 질문 12개, 국제진료센터 낱말 40개·문장 12개, 진료실 도구 문제 49개(기록은 st.o2로 새로). asm.py가 hosp_extra.js 뒤에 붙여요.
- 공부방 영어: 새 낱말 69개(EW3)에서만 문제가 나와요.

## 2026-12 영어 파닉스 (sw v56)
- 영어 소리: `window.enSay`(town_study.js)가 영어 목소리를 직접 골라요(아이패드에서 한국어 목소리로 읽던 문제, 장난감 목소리 빼기). 보통 속도 0.6, 🐢 버튼은 0.42로 두 번. 국제진료센터(hosp_extra.js)도 같은 목소리를 써요.
- 공부방 영어는 단모음 CVC 파닉스 5가지(가운데 소리 고르기 · 듣고 낱말 고르기 · 소리 합쳐 읽기 · 글자 바꾸기 · 가운데 소리 같은 낱말). 낱말은 PH, 배운 모음은 PHV("aeiou")로 줄일 수 있어요. 예전 긴 낱말 문제는 eGenOld로 남겨 두었어요.

## 2026-12-12 병원 일정 고침
- 일정(진료 3·추리 1·마음 1·안내 2)은 순서 상관없이, 일을 마친 순간 schBump로 날짜가 붙은 수(st.s_e/s_x/s_m/s_k)를 올려 저장해요. 앱을 꺼도, 문으로 직접 들어가도 세어져요. 진료는 어느 과에서 해도 세어지고, 추천 과는 환자가 떨어지면 바뀌어요. 특수 방은 잠그지 않아요.
- 병원 '남은 문제' 수에서 빠진 진료과 도구 문제를 뺐어요(LIBUSE).
- 건물 퀴즈는 칸마다 남은 수를 보여 주고, 지금 칸을 다 풀면 남은 칸으로 바로 옮겨요. 순서 맞추기도 '오늘의 퀴즈'에 세어요.
