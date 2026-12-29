/* ===== 2026-12-18: 단서 조합형 진단 =====
   병마다 단서(특징)를 모아 두고, 올 때마다 환자·말투·순서·비슷한 병(보기)을 새로 골라 사례를 만들어요.
   첫 증상(주호소)은 보기의 병들이 함께 가진 것으로 골라서, 첫 문장만 보고는 맞힐 수 없어요. */
const CLUE=(function(){
/* 주호소: s=짧은 이름, v=환자가 하는 말 */
const CC={
 rash:{s:"빨간 발진",v:["몸에 빨간 것이 오돌토돌 났어요.","피부에 빨간 점이 잔뜩 생겼어요.","살갗이 빨갛게 올라왔어요."]},
 itch:{s:"가려움",v:["몸이 너무 가려워요.","자꾸 긁게 돼요. 가려워서 잠을 못 자요.","가려워서 피가 나도록 긁었어요."]},
 blister:{s:"물집",v:["피부에 물집이 생겼어요.","작은 물집이 여기저기 났어요.","물집이 동글동글 생겼어요."]},
 fever:{s:"열",v:["열이 나요.","몸이 뜨끈뜨끈해요.","이마가 펄펄 끓어요."]},
 cough:{s:"기침",v:["기침이 나요.","콜록콜록 기침이 멈추지 않아요.","밤에 기침 때문에 잠을 깨요."]},
 ear:{s:"귀 아픔",v:["귀가 아파요.","귀가 욱신욱신해요.","귀를 자꾸 만지며 울어요."]},
 throat:{s:"목 아픔",v:["목이 아파요.","침 삼킬 때 목이 따가워요.","목이 칼칼하고 아파요."]},
 nose:{s:"콧물",v:["콧물이 나요.","코가 꽉 막히고 콧물이 줄줄 나요.","코를 계속 훌쩍여요."]},
 belly:{s:"배 아픔",v:["배가 아파요.","배가 살살 아파요.","배를 움켜쥐고 아파해요."]},
 vomit:{s:"토하기",v:["토했어요.","속이 울렁거리고 토했어요.","먹은 걸 다 게워 냈어요."]},
 limb:{s:"팔다리 아픔",v:["다친 데가 아파요.","팔다리를 움직이면 아파요.","다친 뒤로 아파서 잘 못 움직여요."]},
 fall:{s:"넘어짐",v:["넘어졌어요.","놀다가 넘어져서 다쳤어요.","쿵 넘어진 뒤로 이상해요."]},
 head:{s:"머리 다침·두통",v:["머리가 아파요.","머리가 지끈지끈해요.","머리를 쿵 부딪쳤어요."]},
 redeye:{s:"빨간 눈",v:["눈이 빨개요.","눈이 아프고 빨개졌어요.","눈이 따끔따끔해요."]},
 blur:{s:"흐린 눈",v:["잘 안 보여요.","글씨가 흐릿하게 보여요.","칠판 글씨가 안 보인대요."]},
 tooth:{s:"이 아픔",v:["이가 아파요.","이가 욱신욱신해요.","밥 먹을 때 이가 아파요."]},
 loose:{s:"흔들리는 이",v:["이가 흔들려요.","앞니가 흔들흔들해요.","이가 이상해요."]},
 shake:{s:"몸 떨림",v:["아이가 갑자기 몸을 떨었어요.","아이가 갑자기 눈이 돌아가고 떨었어요.","갑자기 정신을 잃고 떨었어요."]},
 dizzy:{s:"어지러움",v:["어지러워요.","머리가 핑 돌아요.","힘이 없고 어지러워요."]},
 lump:{s:"볼록 튀어나옴",v:["몸에 뭔가 볼록 났어요.","만지면 볼록한 것이 있어요.","못 보던 것이 볼록 튀어나왔어요."]},
 foot:{s:"발 불편함",v:["걸을 때 발이 불편해요.","발이 이상하대요.","신발을 신으면 발이 싫대요."]},
 mouth:{s:"입안 아픔",v:["입안이 아파요.","밥 먹을 때 입안이 따가워요.","입이 아파서 밥을 안 먹어요."]},
 breath:{s:"숨참",v:["숨쉬기가 힘들어요.","숨이 차요.","숨을 쉴 때 쌕쌕거려요."]}
};
/* 단서: t=진단 회의실 검사, x=진료실 도구(앞에 있는 것부터), g=물어보기 종류, q=물어볼 말, p=있을 때, n=없을 때, s=짧은 이름 */
const F={
 /* 2026-12-24 도감 늘리기: 새 병의 단서 */
 wartDot:{t:"skin",x:["lens","bed"],p:["까끌까끌하고 딱딱한 작은 혹에 까만 점이 콕콕 보여요."],n:"까만 점이 있는 딱딱한 혹은 없어요.",s:"까만 점이 있는 딱딱한 혹"},
 navel:{t:"skin",x:["lens","bed"],p:["살색의 동그란 알갱이 가운데가 배꼽처럼 쏙 들어가 있어요."],n:"가운데가 쏙 들어간 알갱이는 없어요.",s:"배꼽처럼 들어간 알갱이"},
 pusLump:{t:"skin",x:["lens","bed"],p:["빨갛고 뜨끈한 혹 가운데에 노란 고름이 보여요. 누르면 아파요."],n:"고름이 든 혹은 없어요.",s:"노란 고름이 든 뜨끈한 혹"},
 groin:{t:"skin",x:["bed"],p:["사타구니가 힘줄 때 볼록 나왔다가 누우면 쏙 들어가요."],n:"사타구니는 볼록하지 않아요.",s:"누우면 들어가는 사타구니 혹"},
 cry:{t:"ask",g:"mod",q:"언제 더 볼록해져요?",p:["울거나 기침할 때 더 볼록해져요."],n:"언제나 크기가 똑같아요.",s:"울 때 더 볼록해짐"},
 cheek:{t:"skin",x:["bed","lens"],p:["귀 밑 볼이 양쪽 다 퉁퉁 부었어요. 씹을 때 아파해요."],n:"볼은 붓지 않았어요.",s:"귀 밑이 퉁퉁 부은 볼"},
 toePeel:{t:"skin",x:["lens","bed"],p:["발가락 사이가 하얗게 벗겨지고 가려워해요."],n:"발가락 사이는 깨끗해요.",s:"하얗게 벗겨진 발가락 사이"},
 wetSock:{t:"ask",g:"hab",q:"양말과 신발은 어떻게 신어요?",p:["땀에 젖은 양말을 하루 종일 신고 있었어요."],n:"보송보송한 양말로 자주 갈아 신어요.",s:"젖은 양말을 오래 신음"},
 nailIn:{t:"skin",x:["lens","bed"],p:["엄지발톱 모서리가 살을 파고들어 빨갛게 부었어요."],n:"발톱은 살을 파고들지 않았어요.",s:"살을 파고든 발톱"},
 roundCut:{t:"ask",g:"hab",q:"발톱은 어떻게 깎아요?",p:["모서리까지 둥글고 아주 짧게 깎았어요."],n:"발톱은 일자로 알맞게 깎아요.",s:"너무 짧게 깎은 발톱"},
 corn:{t:"skin",x:["lens","bed"],p:["발가락 위에 굳은살이 있고 가운데에 단단한 심이 보여요."],n:"단단한 굳은살은 없어요.",s:"심이 있는 굳은살"},
 tightShoe:{t:"ask",g:"hab",q:"어떤 신발을 신어요?",p:["작아진 신발을 꽉 끼게 신고 다녔어요."],n:"발에 잘 맞는 신발을 신어요.",s:"꽉 끼는 신발"},
 splinter:{t:"skin",x:["lens","bed"],p:["발바닥에 작은 나무 가시가 콕 박혀 있어요."],n:"박힌 가시는 없어요.",s:"발바닥에 박힌 가시"},
 bareFoot:{t:"ask",g:"inj",q:"어떻게 하다가 그랬어요?",p:["맨발로 나무 마루를 뛰어다녔어요."],n:"맨발로 다닌 적은 없어요.",s:"맨발로 뛰어다님"},
 nits:{t:"skin",x:["lens","bed"],p:["머리카락에 하얀 알이 딱 붙어서 안 떨어져요."],n:"머리카락에 붙은 하얀 알은 없어요.",s:"머리카락에 붙은 하얀 알"},
 nightButt:{t:"ask",g:"loc",q:"어디가, 언제 제일 가려워요?",p:["밤에 자려고 누우면 엉덩이가 가려워요."],n:"엉덩이는 가렵지 않아요.",s:"밤에 가려운 엉덩이"},
 tapeEgg:{t:"skin",x:["lens","bed"],p:["엉덩이에 붙였다 뗀 테이프에서 아주 작은 벌레 알이 보여요."],n:"테이프 검사에서 벌레 알은 없어요.",s:"테이프에 붙은 벌레 알"},
 nightLeg:{t:"ask",g:"mod",q:"언제 더 아파요?",p:["밤에만 두 다리가 다 아프고, 아침이면 멀쩡하게 뛰어놀아요."],n:"밤낮없이 늘 아파해요.",s:"밤에만 아프고 아침엔 멀쩡함"},
 legOk:{t:"skin",x:["bed"],p:["다리가 붓거나 빨갛지 않고, 눌러도 아파하지 않아요."],n:"눌러 보면 아파하는 데가 있어요.",s:"겉으로는 멀쩡한 다리"},
 doorPinch:{t:"ask",g:"inj",q:"어떻게 다쳤어요?",p:["방문을 닫다가 문틈에 손가락이 끼었어요."],n:"문틈에 낀 적은 없어요.",s:"문틈에 낀 손가락"},
 blackNail:{t:"skin",x:["bed","lens"],p:["손톱 밑이 까맣게 멍들었어요. 손가락은 잘 움직여요."],n:"손톱 밑에 멍은 없어요.",s:"손톱 밑의 까만 멍"},
 beanNose:{t:"look",x:["light","oto"],p:["한쪽 콧속에 동그란 콩이 끼어 있어요."],n:"콧속에 낀 것은 없어요.",s:"콧속에 낀 콩"},
 oneNose:{t:"ask",g:"loc",q:"콧물은 어느 쪽에서 나와요?",p:["한쪽 코에서만 냄새 나는 콧물이 나요."],n:"양쪽 코에서 똑같이 나와요.",s:"한쪽에서만 나는 콧물"},
 fishBone:{t:"look",x:["light","tongue"],p:["편도 옆에 가느다란 생선 가시가 박혀 있어요."],n:"목 안에 박힌 가시는 없어요.",s:"목에 박힌 가시"},
 ateFish:{t:"ask",g:"eat",q:"아프기 전에 무엇을 먹었어요?",p:["저녁에 생선구이를 먹다가 갑자기 그랬어요."],n:"부드러운 죽만 먹었어요.",s:"생선을 먹은 뒤"},
 oneSore:{t:"look",x:["mirror","light","tongue"],p:["입술 안쪽에 하얗고 동그란 상처가 하나 있어요."],n:"입술 안쪽에 동그란 상처는 없어요.",s:"입술 안쪽의 하얀 상처 하나"},
 tired:{t:"ask",g:"hab",q:"요즘 푹 쉬었어요?",p:["잠을 잘 못 자서 많이 피곤했어요."],n:"잠은 푹 잘 잤어요.",s:"잠이 모자라 피곤함"},
 sunSkin:{t:"skin",x:["lens","bed"],p:["옷으로 안 가린 어깨와 콧등만 빨갛고 따끔거려요."],n:"햇볕을 받은 곳만 빨갛지는 않아요.",s:"햇볕 받은 곳만 빨간 피부"},
 beach:{t:"ask",g:"hab",q:"요즘 무엇을 하며 놀았어요?",p:["선크림을 안 바르고 바닷가에서 하루 종일 놀았어요."],n:"햇볕을 오래 쬔 적은 없어요.",s:"햇볕을 오래 쬠"},
 longCar:{t:"ask",g:"on",q:"아프기 전에 무엇을 했어요?",p:["구불구불한 산길로 차를 오래 탔어요."],n:"차를 탄 적은 없어요.",s:"차를 오래 탐"},
 restOk:{t:"ask",g:"mod",q:"쉬면 어때요?",p:["차에서 내려 바람을 쐬니 금방 괜찮아졌어요."],n:"쉬어도 똑같이 아파요.",s:"내리면 금방 나음"},
 pale:{t:"skin",x:["bed","lens"],p:["얼굴이 하얗고 눈꺼풀 안쪽도 하얘요."],n:"얼굴빛은 발그레해요.",s:"하얀 얼굴과 눈꺼풀"},
 noMeat:{t:"ask",g:"eat",q:"평소에 무엇을 잘 먹어요?",p:["고기와 채소는 안 먹고 우유만 많이 마셔요."],n:"고기와 채소를 골고루 먹어요.",s:"고기와 채소를 안 먹음"},
 redLow:{t:"blood",x:["tubes"],p:["피검사에서 산소를 나르는 빨간 피 세포가 모자라요."],n:"피검사에서 빨간 피 세포는 넉넉해요.",s:"모자란 빨간 피 세포"},
 drift:{t:"look",x:["light"],p:["한쪽 눈동자가 바깥으로 몰려 있어요."],n:"두 눈동자가 나란히 앞을 봐요.",s:"한쪽으로 몰린 눈동자"},
 tilt:{t:"ask",g:"hab",q:"볼 때 어떻게 해요?",p:["한쪽 눈을 감거나 고개를 갸우뚱하고 봐요."],n:"고개를 똑바로 하고 봐요.",s:"고개를 갸우뚱하고 봄"},
 mouthsore:{t:"look",x:["tongue","light","mirror"],p:["입안과 혀에 작은 헌 곳이 여러 개 있어요.","입천장에 하얗게 헌 곳이 몇 개 보여요."],n:"입안은 깨끗해요.",s:"입안의 헌 곳"},
 palm:{t:"skin",x:["lens","bed"],p:["손바닥과 발바닥에 작은 물집이 있어요.","손바닥, 발바닥, 엉덩이에 작은 물집이 콕콕 있어요."],n:"손바닥과 발바닥은 깨끗해요.",s:"손바닥·발바닥 물집"},
 trunk:{t:"skin",x:["lens","bed"],p:["배와 등, 머리카락 속까지 물집이 퍼져 있어요.","가슴과 등에 물집이 가장 많아요."],n:"배와 등에는 물집이 없어요.",s:"배와 등의 물집"},
 crust:{t:"skin",x:["lens","bed"],p:["새 물집, 터진 물집, 딱지가 한꺼번에 섞여 있어요."],n:"딱지는 하나도 없어요.",s:"물집과 딱지가 섞인 모습"},
 mildfev:{t:"temp",x:["thermo"],p:["38.1도예요. 열이 조금 있어요.","37.9도예요. 미열이 있어요."],n:"36.6도예요. 열이 없어요.",s:"열"},
 highfev:{t:"temp",x:["thermo"],p:["39.6도예요! 열이 아주 높아요.","40도예요! 열이 펄펄 끓어요."],n:"37.2도예요. 열이 높지 않아요.",s:"아주 높은 열"},
 friends:{t:"ask",g:"con",q:"주변에 비슷하게 아픈 사람이 있어요?",p:["유치원 같은 반 친구들이 여러 명 똑같이 아파요.","같은 반에 같은 병이 돌고 있대요."],n:"주변에 아픈 사람은 없어요.",s:"같은 반에 도는 병"},
 wheal:{t:"skin",x:["lens","bed"],p:["모기 물린 것처럼 볼록한 빨간 덩어리가 생겼다가 몇 시간 뒤 사라져요."],n:"볼록하게 부푼 덩어리는 없어요.",s:"생겼다 사라지는 볼록한 덩어리"},
 shrimp:{t:"ask",g:"eat",q:"아프기 전에 무엇을 먹었어요?",p:["새우튀김을 먹고 30분쯤 뒤부터 그랬어요.","땅콩이 든 과자를 먹고 금방 그랬어요."],n:"평소에 먹던 음식만 먹었어요.",s:"특별한 음식을 먹은 뒤"},
 dryfold:{t:"skin",x:["lens","bed"],p:["팔꿈치 안쪽과 무릎 뒤 살갗이 거칠고 두꺼워요.","살갗이 바싹 마르고 접히는 곳이 거칠어요."],n:"살갗은 촉촉하고 거친 곳이 없어요.",s:"접히는 곳의 거친 살갗"},
 chronic:{t:"ask",g:"pmh",q:"전에도 이런 적 있어요?",p:["아기 때부터 좋아졌다 나빠졌다 되풀이해요.","몇 해 전부터 자주 그래요."],n:"이번이 처음이에요.",s:"오래전부터 되풀이됨"},
 honey:{t:"skin",x:["lens","bed"],p:["코와 입 둘레에 꿀 같은 노란 딱지가 붙어 있어요."],n:"노란 딱지는 없어요.",s:"꿀 같은 노란 딱지"},
 camp:{t:"ask",g:"on",q:"언제, 어디에서 생겼어요?",p:["어젯밤 풀밭 캠핑장에서 놀고 아침에 생겼어요.","저녁에 놀이터 풀숲에서 놀고 난 뒤 생겼어요."],n:"밖에 나간 적 없이 집에만 있었어요.",s:"밖 풀밭에서 놀고 난 뒤"},
 biteDot:{t:"skin",x:["lens","bed"],p:["빨간 덩어리 가운데에 바늘 자국 같은 작은 점이 있어요. 팔다리처럼 옷 밖으로 나온 곳에만 있어요."],n:"가운데 물린 자국은 없어요.",s:"가운데 물린 자국"},
 sweat:{t:"ask",g:"hab",q:"요즘 어떻게 지냈어요?",p:["두꺼운 내복을 입고 뛰어놀아 땀을 많이 흘렸어요.","더운 방에서 이불을 덮고 땀을 뻘뻘 흘리며 잤어요."],n:"땀을 흘린 적은 없어요.",s:"땀을 많이 흘린 일"},
 tinyDots:{t:"skin",x:["lens","bed"],p:["목과 겨드랑이처럼 땀 차는 곳에 좁쌀 같은 작은 빨간 점이 오밀조밀 있어요."],n:"좁쌀 같은 작은 점은 없어요.",s:"땀 차는 곳의 좁쌀 점"},
 drumRed:{t:"look",x:["oto","light"],p:["고막이 빨갛고 볼록하게 부어 있어요.","고막 뒤에 고름이 차서 불룩해요."],n:"고막은 깨끗해요.",s:"빨갛게 부은 고막"},
 afterCold:{t:"ask",g:"on",q:"언제부터 그랬어요?",p:["사흘 전에 감기에 걸린 뒤부터 그래요.","감기로 콧물이 나다가 어젯밤부터 그래요."],n:"감기에 걸린 적은 없어요.",s:"감기 뒤에 생김"},
 pullEar:{t:"look",x:["oto","light"],p:["귓바퀴를 살짝 잡아당기면 많이 아파해요. 귓구멍이 빨갛게 부었어요."],n:"귓바퀴를 잡아당겨도 아파하지 않아요.",s:"귓바퀴를 당기면 아픔"},
 swim:{t:"ask",g:"hab",q:"요즘 무엇을 하며 놀았어요?",p:["방학이라 날마다 수영장에 다녔어요.","물놀이장에서 매일 잠수 놀이를 했어요."],n:"물놀이를 한 적은 없어요.",s:"날마다 한 물놀이"},
 tonsil:{t:"look",x:["tongue","light"],p:["편도가 빨갛게 붓고 하얀 고름 점이 붙어 있어요."],n:"목 안 편도는 붓지 않았어요.",s:"하얀 점이 붙은 편도"},
 clearNose:{t:"look",x:["tongue","light","oto"],p:["맑은 콧물이 줄줄 나고 재채기를 해요."],n:"맑은 콧물은 없어요.",s:"맑은 콧물"},
 bodyAche:{t:"ask",g:"as",q:"함께 아픈 곳이 있어요?",p:["온몸이 두들겨 맞은 것처럼 쑤시고 머리도 아파요.","팔다리 마디마디가 다 아프대요."],n:"다른 곳은 아프지 않아요.",s:"온몸이 쑤심"},
 fluSwab:{t:"swab",x:["swab"],p:["코 면봉 검사에서 독감 바이러스가 나왔어요."],n:"코 면봉 검사에서 독감 바이러스는 나오지 않았어요.",s:"독감 바이러스 검사 양성"},
 crackle:{t:"steth",x:["steth"],p:["한쪽 폐에서 '부글부글' 거품 소리가 나요."],n:"폐에서 '부글부글' 소리는 안 나요.",s:"폐의 부글부글 소리"},
 lungWhite:{t:"img",x:["viewer","xray","view"],p:["가슴 사진에서 한쪽 폐에 하얀 부분이 보여요."],n:"가슴 사진에서 폐는 깨끗해요.",s:"폐 사진의 하얀 부분"},
 wheeze:{t:"steth",x:["steth","spiro"],p:["숨을 내쉴 때 '쌕쌕' 휘파람 소리가 나요."],n:"'쌕쌕' 소리는 안 나요.",s:"쌕쌕 소리"},
 nightDust:{t:"ask",g:"mod",q:"언제 더 심해져요?",p:["밤이나 먼지 많은 곳, 뛰고 난 뒤에 심해져요.","찬 바람을 쐬거나 달리기를 하면 심해져요."],n:"언제나 비슷해요.",s:"밤·먼지·운동 때 심해짐"},
 bark:{t:"ask",g:"ch",q:"기침 소리는 어때요?",p:["밤에 '컹컹' 강아지 짖는 소리 같은 기침을 해요. 목소리도 쉬었어요."],n:"'컹컹' 소리 나는 기침은 아니에요.",s:"컹컹 기침"},
 yellowNose:{t:"look",x:["oto","light","tongue"],p:["누런 콧물이 열흘 넘게 나오고 코가 꽉 막혔어요."],n:"누런 콧물은 없어요.",s:"열흘 넘은 누런 콧물"},
 sinusImg:{t:"img",x:["viewer","xray"],p:["얼굴 사진에서 코 옆 빈 곳(부비동)이 뿌옇게 차 있어요."],n:"얼굴 사진에서 코 옆 빈 곳은 깨끗해요.",s:"뿌옇게 찬 부비동"},
 sneezeMorning:{t:"ask",g:"mod",q:"언제 더 심해져요?",p:["아침에 일어날 때와 먼지를 털 때 재채기가 쏟아져요.","봄에 꽃가루가 날리면 심해져요."],n:"때를 가리지 않아요.",s:"아침·먼지에 심해지는 재채기"},
 rlq:{t:"ask",g:"loc",q:"배의 어디가 제일 아파요?",p:["배꼽 둘레가 아프다가 오른쪽 아래 배로 옮겨 갔어요."],n:"배 전체가 골고루 살살 아파요.",s:"오른쪽 아래 배로 옮겨 간 아픔"},
 appUsg:{t:"img",x:["usg","us"],p:["초음파에서 충수가 퉁퉁 부어 있어요."],n:"초음파에서 충수는 정상이에요.",s:"초음파에서 부은 충수"},
 bent:{t:"skin",x:["bed"],p:["오른쪽 아래 배를 누르면 '아야!' 하고 걸을 때 몸을 구부려요."],n:"배를 눌러도 크게 아파하지 않아요.",s:"오른쪽 아래 배를 누를 때 아픔"},
 watery:{t:"ask",g:"ch",q:"똥은 어때요?",p:["물 같은 설사를 하루에 여러 번 해요.","묽은 설사를 쫙쫙 해요."],n:"설사는 안 해요.",s:"물 같은 설사"},
 family:{t:"ask",g:"con",q:"같이 먹은 사람도 아파요?",p:["어제 같이 김밥을 먹은 가족이 모두 토하고 배가 아파요."],n:"같이 먹은 가족은 모두 괜찮아요.",s:"같이 먹은 가족도 아픔"},
 hardPoop:{t:"ask",g:"ch",q:"똥은 언제 눴어요?",p:["나흘째 똥을 못 눴어요. 눌 때 딱딱해서 아파요."],n:"똥은 날마다 잘 눠요.",s:"며칠째 못 눈 딱딱한 똥"},
 poopImg:{t:"img",x:["viewer","xray","view"],p:["배 사진에 똥이 가득 차 있어요."],n:"배 사진에 똥이 많이 차 있지 않아요.",s:"배 사진의 가득 찬 똥"},
 jelly:{t:"ask",g:"ch",q:"똥 색깔은 어때요?",p:["딸기잼 같은 피 섞인 똥을 눴어요."],n:"똥에 피는 섞여 있지 않아요.",s:"딸기잼 같은 똥"},
 colic:{t:"ask",g:"mod",q:"아플 때 어떤 모습이에요?",p:["10분마다 다리를 배 쪽으로 당기며 자지러지게 울다가 멈춰요."],n:"계속 비슷하게 칭얼거려요.",s:"울다 멈추다 되풀이"},
 targetUsg:{t:"img",x:["usg","us"],p:["초음파에서 창자가 겹쳐 들어간 과녁 모양이 보여요."],n:"초음파에서 창자는 겹쳐 있지 않아요.",s:"초음파의 과녁 모양"},
 deform:{t:"skin",x:["bed"],p:["팔이 이상하게 휘어 있고 퉁퉁 부었어요."],n:"모양이 휘지는 않았어요.",s:"휘어진 팔"},
 xBreak:{t:"img",x:["viewer","xray","view"],p:["엑스레이에서 뼈에 금이 가 있어요.","엑스레이에서 뼈가 두 동강 나 있어요."],n:"엑스레이에서 뼈는 멀쩡해요.",s:"엑스레이의 부러진 뼈"},
 highFall:{t:"ask",g:"inj",q:"어떻게 다쳤어요?",p:["미끄럼틀 꼭대기에서 떨어지며 손을 짚었어요.","철봉에서 떨어지며 팔로 바닥을 짚었어요."],n:"높은 데서 떨어지지는 않았어요.",s:"높은 데서 떨어짐"},
 twist:{t:"ask",g:"inj",q:"어떻게 다쳤어요?",p:["줄넘기를 하다가 발목을 안쪽으로 삐끗 접질렸어요."],n:"발목을 접질리지는 않았어요.",s:"발목을 접질림"},
 ankle:{t:"skin",x:["bed"],p:["발목 바깥쪽이 볼록 붓고 멍이 들었어요."],n:"발목은 붓지 않았어요.",s:"부은 발목"},
 pulled:{t:"ask",g:"inj",q:"어떻게 다쳤어요?",p:["엄마가 손을 잡고 휙 당긴 뒤부터 팔을 안 써요."],n:"팔을 세게 당긴 적은 없어요.",s:"팔을 휙 당김"},
 armHang:{t:"skin",x:["bed"],p:["팔을 축 늘어뜨리고 움직이려 하지 않아요. 붓거나 휘지는 않았어요."],n:"팔을 잘 움직여요.",s:"축 늘어뜨린 팔"},
 vomitSleepy:{t:"ask",g:"as",q:"다친 뒤에 어땠어요?",p:["머리를 부딪친 뒤 두 번 토하고 자꾸 졸려 해요."],n:"토하지 않고 평소처럼 잘 놀아요.",s:"토하고 자꾸 졸림"},
 bump:{t:"skin",x:["bed","light"],p:["이마에 볼록한 혹이 났어요."],n:"혹은 없어요.",s:"이마의 혹"},
 playsOk:{t:"ask",g:"as",q:"다친 뒤에 어땠어요?",p:["잠깐 울고 나서 토하지 않고 평소처럼 잘 놀아요."],n:"다친 뒤로 기운이 없고 자꾸 졸려 해요.",s:"평소처럼 잘 놂"},
 earwax:{t:"look",x:["oto","light"],p:["귓구멍이 누런 귀지로 꽉 막혀 있어요."],n:"귓구멍에 귀지는 거의 없어요.",s:"꽉 막힌 귀지"},
 hearLess:{t:"ask",g:"as",q:"함께 달라진 것이 있어요?",p:["한쪽 귀로 소리가 먹먹하게 들린대요."],n:"소리는 잘 들린대요.",s:"먹먹하게 들리는 귀"},
 nearBlur:{t:"eye",x:["eyechart"],p:["가까운 책 글씨가 흐리고, 먼 글자는 잘 보여요."],n:"가까운 글씨는 잘 보여요.",s:"가까운 것이 흐림"},
 screen:{t:"ask",g:"hab",q:"요즘 무엇을 오래 해요?",p:["날마다 몇 시간씩 태블릿으로 영상을 봐요."],n:"화면은 거의 안 봐요.",s:"화면을 오래 봄"},
 dryEye:{t:"look",x:["light","lens"],p:["눈이 뻑뻑하고 빨개요. 눈을 감고 쉬면 다시 잘 보여요."],n:"눈은 촉촉해요.",s:"쉬면 나아지는 뻑뻑한 눈"},
 wobble:{t:"look",x:["mirror","light"],p:["부딪친 앞니가 흔들리고 잇몸에서 피가 조금 나요."],n:"잇몸에서 피는 나지 않아요.",s:"부딪친 뒤 흔들리는 앞니"},
 redDis:{t:"look",x:["light","lens"],p:["흰자가 빨갛고 누런 눈곱이 많이 껴요."],n:"눈곱은 없어요.",s:"누런 눈곱"},
 lidBump:{t:"look",x:["light","lens"],p:["눈꺼풀 가장자리에 빨갛게 볼록한 알갱이가 있어요. 누르면 아파요."],n:"눈꺼풀에 볼록한 알갱이는 없어요.",s:"눈꺼풀의 볼록한 알갱이"},
 itchEye:{t:"ask",g:"mod",q:"언제 더 심해져요?",p:["봄에 꽃가루가 날리면 눈이 가렵고 맑은 눈물이 나요."],n:"계절과 상관없어요.",s:"꽃가루 철에 가려운 눈"},
 farBlur:{t:"eye",x:["eyechart"],p:["멀리 있는 글자만 흐릿하게 보여요. 가까운 글자는 잘 보여요."],n:"먼 글자도 잘 보여요.",s:"멀리 있는 것만 흐림"},
 squint:{t:"ask",g:"hab",q:"볼 때 어떻게 해요?",p:["텔레비전을 볼 때 눈을 찡그리고 자꾸 가까이 다가가요."],n:"찡그리지 않고 잘 봐요.",s:"눈을 찡그리고 다가감"},
 sand:{t:"ask",g:"inj",q:"어떻게 하다가 그랬어요?",p:["모래놀이를 하다가 눈을 비빈 뒤부터 그래요."],n:"눈에 뭐가 들어간 적은 없어요.",s:"눈에 모래가 들어감"},
 grain:{t:"look",x:["light","lens"],p:["눈꺼풀을 뒤집어 보니 작은 모래 알갱이가 붙어 있어요."],n:"눈 속에 들어간 알갱이는 없어요.",s:"눈 속 모래 알갱이"},
 hole:{t:"look",x:["mirror","light"],p:["어금니에 까만 구멍이 있어요."],n:"이에 까만 구멍은 없어요.",s:"이의 까만 구멍"},
 sweet:{t:"ask",g:"mod",q:"언제 더 아파요?",p:["사탕이나 찬물을 먹으면 찌릿하게 아파요."],n:"먹을 때도 특별히 더 아프지 않아요.",s:"단것·찬물에 찌릿"},
 noBrush:{t:"ask",g:"hab",q:"이는 언제 닦아요?",p:["자기 전에 양치를 자주 빼먹어요.","아침에만 닦고 밤에는 그냥 자요."],n:"하루 세 번 꼼꼼히 닦아요.",s:"자기 전 양치를 빼먹음"},
 gum:{t:"look",x:["mirror","light"],p:["잇몸이 빨갛게 붓고 칫솔질할 때 피가 나요."],n:"잇몸은 분홍색으로 건강해요.",s:"붓고 피 나는 잇몸"},
 toothImg:{t:"img",x:["xray"],p:["이 엑스레이에서 이 속까지 썩은 그림자가 보여요."],n:"이 엑스레이에서 이 속은 깨끗해요.",s:"이 속까지 썩은 그림자"},
 newTooth:{t:"img",x:["xray"],p:["이 엑스레이에서 흔들리는 이 아래에 새 이가 올라오고 있어요."],n:"이 엑스레이에서 아래에 올라오는 새 이는 없어요.",s:"아래에서 올라오는 새 이"},
 seven:{t:"ask",g:"on",q:"몇 살이에요? 친구들은요?",p:["일곱 살이에요. 친구들도 앞니가 빠지고 있대요."],n:"이가 흔들릴 나이는 아니에요.",s:"이 갈 나이"},
 hitTooth:{t:"ask",g:"inj",q:"어떻게 하다가 그랬어요?",p:["놀이터에서 넘어져 앞니를 바닥에 부딪쳤어요."],n:"부딪친 적은 없어요.",s:"앞니를 부딪침"},
 chip:{t:"look",x:["mirror","light"],p:["앞니 끝이 조금 깨져 있어요."],n:"깨진 이는 없어요.",s:"깨진 앞니"},
 feverShake:{t:"ask",g:"on",q:"떨기 전에 어땠어요?",p:["열이 갑자기 오르던 중에 1분쯤 떨고, 멈춘 뒤 잠깐 자고 나서 잘 놀아요."],n:"열이 나지 않았어요.",s:"열이 오를 때 떨림"},
 eegSpike:{t:"eeg",x:["eegm"],p:["뇌파에 뾰족한 파도가 되풀이돼요."],n:"뇌파는 정상이에요.",s:"뇌파의 뾰족한 파도"},
 repeatShake:{t:"ask",g:"pmh",q:"전에도 이런 적 있어요?",p:["열이 없을 때도 벌써 여러 번 그랬어요."],n:"처음이에요.",s:"열 없이 되풀이됨"},
 oneSide:{t:"ask",g:"loc",q:"머리 어디가 아파요?",p:["머리 한쪽이 쿵쿵 맥박 치듯 아파요."],n:"머리 전체가 띵해요.",s:"한쪽 머리의 쿵쿵 두통"},
 lightHate:{t:"ask",g:"mod",q:"아플 때 무엇이 싫어요?",p:["밝은 빛과 시끄러운 소리가 싫고 토할 것 같아요."],n:"빛이나 소리는 괜찮아요.",s:"빛과 소리가 싫음"},
 famMig:{t:"ask",g:"fam",q:"가족 중에 비슷한 사람이 있어요?",p:["엄마도 똑같은 두통이 자주 있어요."],n:"가족은 두통이 없어요.",s:"가족도 같은 두통"},
 lips:{t:"skin",x:["lens","bed"],p:["입술과 눈두덩이 퉁퉁 붓고 온몸에 두드러기가 났어요."],n:"입술은 붓지 않았어요.",s:"퉁퉁 부은 입술"},
 lowBp:{t:"bp",x:["bp","mon"],p:["혈압이 뚝 떨어져 있어요."],n:"혈압은 정상이에요.",s:"뚝 떨어진 혈압"},
 hotPlay:{t:"ask",g:"on",q:"어디에서 무엇을 했어요?",p:["더운 날 햇볕 아래 운동장에서 두 시간 넘게 뛰어놀았어요."],n:"시원한 곳에 있었어요.",s:"더운 날 오래 뛰어놂"},
 sweatySkin:{t:"skin",x:["bed","lens"],p:["피부가 뜨겁고 땀에 흠뻑 젖어 있어요."],n:"피부는 보송보송해요.",s:"땀에 젖은 뜨거운 피부"},
 noWater:{t:"ask",g:"eat",q:"물은 마셨어요?",p:["물통을 안 가져가서 거의 못 마셨어요."],n:"물은 충분히 마셨어요.",s:"물을 거의 못 마심"},
 sugarLow:{t:"blood",x:["tubes","mon"],p:["피 속 설탕이 아주 낮아요."],n:"피 속 설탕은 정상이에요.",s:"아주 낮은 피 속 설탕"},
 skipMeal:{t:"ask",g:"eat",q:"밥은 먹었어요?",p:["아침을 거르고 점심도 거의 못 먹었어요."],n:"밥은 잘 챙겨 먹었어요.",s:"밥을 거름"}
};
/* 병: n 이름, ds 진료과, cc 주호소, f 단서, tx 치료, why 설명, baby 아기 환자 */
const DZ=[
 {n:"사마귀",ds:["derm"],cc:["lump","foot"],f:["wartDot"],tx:"차갑게 얼려서 떼어 내요",why:"까만 점이 콕콕 보이는 딱딱한 혹은 바이러스가 만든 사마귀예요. 뜯으면 옆으로 옮아요."},
 {n:"물사마귀",ds:["derm","ped"],cc:["lump","itch"],f:["navel","friends"],tx:"뜯지 않고 병원에서 없애요",why:"가운데가 배꼽처럼 쏙 들어간 알갱이는 물사마귀예요. 긁으면 번지니 뜯지 않아요."},
 {n:"종기",ds:["derm","gs"],cc:["lump"],f:["pusLump"],tx:"고름을 빼고 깨끗이 소독해요",why:"균이 털구멍으로 들어가 고름 주머니가 생긴 것이 종기예요. 손으로 짜지 않아요."},
 {n:"탈장",ds:["gs"],cc:["lump"],f:["groin","cry"],tx:"수술로 벌어진 틈을 막아요",why:"배 벽의 틈으로 창자가 볼록 나왔다 들어가는 것이 탈장이에요. 수술로 틈을 막아요."},
 {n:"볼거리",ds:["ped","ent"],cc:["lump","fever","ear"],f:["cheek","mildfev","friends"],tx:"부드러운 음식을 먹고 쉬어요",why:"침을 만드는 침샘이 바이러스 때문에 부으면 볼이 볼록해져요. 예방주사로 막을 수 있어요."},
 {n:"무좀",ds:["derm"],cc:["foot","itch"],f:["toePeel","wetSock"],tx:"곰팡이 잡는 연고를 발라요",why:"축축한 발가락 사이에 곰팡이가 살면 무좀이에요. 발을 씻고 잘 말려요."},
 {n:"파고든 발톱",ds:["derm","gs"],cc:["foot"],f:["nailIn","roundCut"],tx:"발톱 모서리를 살에서 빼 줘요",why:"발톱을 너무 짧고 둥글게 깎으면 살을 파고들어요. 발톱은 일자로 깎아요."},
 {n:"티눈",ds:["derm"],cc:["foot"],f:["corn","tightShoe"],tx:"편한 신발로 바꾸고 심을 빼요",why:"꽉 끼는 신발에 자꾸 눌리면 단단한 심이 생겨요. 발에 맞는 신발을 신어요."},
 {n:"가시 박힘",ds:["er","derm"],cc:["foot"],f:["splinter","bareFoot"],tx:"소독한 핀셋으로 가시를 빼요",why:"맨발로 뛰다 가시가 박혔어요. 깨끗한 핀셋으로 박힌 방향 그대로 빼요."},
 {n:"머릿니",ds:["derm","ped"],cc:["itch"],f:["nits","friends"],tx:"참빗으로 빗고 약 샴푸를 써요",why:"머리카락에 딱 붙은 하얀 알은 머릿니 알이에요. 더러워서가 아니라 옮아서 생겨요."},
 {n:"요충",ds:["ped"],cc:["itch"],f:["nightButt","tapeEgg","friends"],tx:"온 가족이 구충제를 먹어요",why:"요충은 밤에 나와 알을 낳는 작은 벌레예요. 손을 잘 씻고 가족이 함께 약을 먹어요."},
 {n:"성장통",ds:["os","ped"],cc:["limb"],f:["nightLeg","legOk"],tx:"다리를 살살 주물러 줘요",why:"밤에만 두 다리가 아프고 아침이면 멀쩡한 것이 성장통이에요. 크면서 저절로 사라져요."},
 {n:"손톱 밑 멍",ds:["os","er"],cc:["limb"],f:["doorPinch","blackNail"],tx:"차갑게 하고 손을 높이 들어요",why:"문틈에 끼면 손톱 밑 핏줄이 터져 까맣게 멍들어요. 새 손톱이 자라며 밀려 나가요."},
 {n:"콧속에 낀 콩",ds:["ent","er"],cc:["nose"],f:["beanNose","oneNose"],tx:"기구로 콩을 꺼내요",why:"한쪽 코에서만 냄새 나는 콧물이 나면 무언가 끼었을 수 있어요. 손가락으로 파지 않아요."},
 {n:"목에 걸린 가시",ds:["ent","er"],cc:["throat"],f:["fishBone","ateFish"],tx:"긴 핀셋으로 가시를 꺼내요",why:"생선 가시가 걸리면 밥을 꿀꺽 삼키지 말고 병원에서 빼요. 더 깊이 박힐 수 있어요."},
 {n:"입병",ds:["dent","ent","ped"],cc:["mouth"],f:["oneSore","tired"],tx:"입병 연고를 바르고 푹 자요",why:"피곤할 때 입안에 하얗고 동그란 상처가 생기는 것이 입병이에요. 푹 쉬면 나아요."},
 {n:"햇볕 화상",ds:["derm","er"],cc:["rash"],f:["sunSkin","beach"],tx:"시원한 물수건을 대 줘요",why:"햇볕을 오래 쬐면 피부도 데어요. 모자와 선크림이 피부를 지켜 줘요."},
 {n:"차멀미",ds:["ped","er"],cc:["vomit","dizzy"],f:["longCar","restOk"],tx:"먼 곳을 보며 바람을 쐬어요",why:"눈과 귀가 느끼는 흔들림이 서로 달라서 어지러운 것이 멀미예요. 먼 곳을 보면 나아요."},
 {n:"빈혈",ds:["ped"],cc:["dizzy"],f:["pale","noMeat","redLow"],tx:"철이 든 약과 고기를 먹어요",why:"산소를 나르는 빨간 피 세포가 모자라면 얼굴이 하얘지고 어지러워요. 철이 필요해요."},
 {n:"사시",ds:["eye"],cc:["blur"],f:["drift","tilt"],tx:"안대로 약한 눈을 훈련해요",why:"두 눈이 서로 다른 곳을 보는 것이 사시예요. 일찍 찾으면 눈을 튼튼하게 키울 수 있어요."},
 {n:"수족구병",ds:["ped","derm"],cc:["blister","rash","fever","mouth"],f:["mouthsore","palm","mildfev","friends"],tx:"물을 자주 마시며 쉬어요",why:"손·발·입에 함께 물집이 생기면 수족구병이에요. 물을 자주 마시며 쉬면 일주일쯤 뒤 나아요."},
 {n:"수두",ds:["ped","derm"],cc:["blister","itch","rash"],f:["trunk","crust","mildfev","friends"],tx:"긁지 않게 손톱을 깎고 쉬어요",why:"새 물집과 딱지가 섞여 배와 등에 퍼지면 수두예요. 긁지 않게 해요."},
 {n:"두드러기",ds:["alg","derm","er"],cc:["itch","rash"],f:["wheal","shrimp"],tx:"알레르기 약을 먹어요",why:"특별한 음식을 먹은 뒤 볼록한 덩어리가 생겼다 사라지면 두드러기예요."},
 {n:"아토피 피부염",ds:["derm","alg","ped"],cc:["itch","rash"],f:["dryfold","chronic"],tx:"보습제를 하루 여러 번 발라요",why:"접히는 곳 살갗이 거칠고 오래 되풀이되면 아토피 피부염이에요. 촉촉하게 지켜 줘요."},
 {n:"농가진",ds:["derm","ped"],cc:["blister","itch"],f:["honey","friends"],tx:"항생제 연고를 발라요",why:"꿀 같은 노란 딱지는 균이 피부에 들어간 농가진의 단서예요. 손으로 옮기니 손을 잘 씻어요."},
 {n:"벌레 물림",ds:["derm","alg"],cc:["itch","rash"],f:["camp","biteDot"],tx:"시원하게 식히고 긁지 않아요",why:"풀밭에서 논 뒤 옷 밖으로 나온 곳에 물린 자국이 있으면 벌레 물림이에요."},
 {n:"땀띠",ds:["derm","ped"],cc:["itch","rash"],f:["sweat","tinyDots"],tx:"시원하게 하고 땀을 닦아 줘요",why:"땀이 빠져나가지 못하면 땀 차는 곳에 좁쌀 같은 점이 생겨요. 시원하게 해 주면 나아요."},
 {n:"중이염",ds:["ent","ped"],cc:["ear","fever"],f:["drumRed","afterCold","mildfev"],tx:"먹는 항생제를 먹어요",why:"감기 뒤에 고막이 빨갛게 부으면 중이염이에요. 코와 귀는 관으로 이어져 있어요."},
 {n:"외이도염",ds:["ent"],cc:["ear"],f:["pullEar","swim"],tx:"귀에 넣는 약을 써요",why:"물놀이 뒤 귓구멍이 붓고 귓바퀴를 당기면 아프면 외이도염이에요. 귀를 말려 줘요."},
 {n:"귀지 막힘",ds:["ent"],cc:["ear"],f:["earwax","hearLess"],tx:"부드럽게 해서 빼내요",why:"귀지가 귓구멍을 막으면 소리가 먹먹해요. 면봉으로 깊이 후비지 말고 병원에서 빼요."},
 {n:"편도염",ds:["ent","ped"],cc:["throat","fever"],f:["tonsil","highfev"],tx:"목에 맞는 항생제를 먹어요",why:"편도가 붓고 하얀 점이 붙고 열이 높으면 편도염이에요."},
 {n:"감기",ds:["ped","ent"],cc:["nose","cough","throat","fever"],f:["clearNose","mildfev","friends"],tx:"물을 마시고 푹 쉬어요",why:"맑은 콧물, 조금 나는 열은 감기의 모습이에요. 푹 쉬면 스스로 나아요."},
 {n:"독감",ds:["ped","pul"],cc:["fever","cough"],f:["highfev","bodyAche","fluSwab"],tx:"독감 바이러스 약을 먹어요",why:"갑자기 높은 열과 온몸이 쑤시면 독감을 생각해요. 코 면봉 검사로 확인해요."},
 {n:"폐렴",ds:["pul","ped","rad","er"],cc:["cough","fever","breath"],f:["crackle","lungWhite","highfev"],tx:"폐에 맞는 항생제를 맞아요",why:"폐의 부글부글 소리와 사진의 하얀 부분은 폐 속까지 균이 들어간 폐렴의 단서예요."},
 {n:"천식",ds:["pul","alg","er"],cc:["cough","breath"],f:["wheeze","nightDust","chronic"],tx:"흡입기로 숨길을 넓혀요",why:"밤이나 운동 뒤 쌕쌕 소리가 되풀이되면 숨길이 좁아지는 천식이에요."},
 {n:"크룹",ds:["pul","ped","er"],cc:["cough","breath"],f:["bark","mildfev"],tx:"촉촉한 공기를 쐬어 줘요",why:"목소리가 쉬고 컹컹 기침을 하면 목 아래가 부은 크룹이에요."},
 {n:"부비동염(축농증)",ds:["ent"],cc:["nose","head"],f:["yellowNose","sinusImg"],tx:"코를 씻고 약을 먹어요",why:"누런 콧물이 열흘 넘게 나오고 코 옆 빈 곳이 뿌옇게 차면 부비동염이에요."},
 {n:"알레르기 비염",ds:["alg","ent"],cc:["nose"],f:["clearNose","sneezeMorning","chronic"],tx:"코에 뿌리는 약을 써요",why:"열 없이 맑은 콧물과 재채기가 아침·먼지에 되풀이되면 알레르기 비염이에요."},
 {n:"충수염",ds:["gs","rad","er"],cc:["belly","vomit"],f:["rlq","appUsg","bent","mildfev"],tx:"수술로 부은 충수를 떼어 내요",why:"아픔이 오른쪽 아래 배로 옮겨 가고 충수가 부어 있으면 충수염이에요."},
 {n:"장염",ds:["ped","er"],cc:["belly","vomit","fever"],f:["watery","friends","mildfev"],tx:"물을 조금씩 자주 마셔요",why:"물 같은 설사와 토하기는 장에 바이러스가 들어간 장염이에요. 물을 채워 줘요."},
 {n:"식중독",ds:["er","ped"],cc:["vomit","belly"],f:["family","watery"],tx:"물을 마시며 장을 쉬게 해요",why:"같은 음식을 먹은 사람이 함께 아프면 상한 음식 때문인 식중독이에요."},
 {n:"변비",ds:["ped","gs","rad"],cc:["belly"],f:["hardPoop","poopImg"],tx:"물과 채소를 많이 먹어요",why:"똥이 오래 머물면 딱딱해져요. 물과 채소, 움직이기가 도움이 돼요."},
 {n:"장중첩증",ds:["gs","ped","rad"],cc:["belly","vomit"],f:["jelly","colic","targetUsg"],tx:"공기를 넣어 창자를 풀어 줘요",why:"아기가 울다 멈추다 하고 딸기잼 같은 똥을 누면 창자가 겹쳐 들어간 장중첩증이에요.",baby:1},
 {n:"뼈 골절",ds:["os","er","rad"],cc:["limb","fall"],f:["highFall","deform","xBreak"],tx:"깁스로 뼈를 단단히 고정해요",why:"휘고 부은 팔과 엑스레이의 금은 뼈가 부러진 골절이에요. 깁스로 고정하면 다시 붙어요."},
 {n:"발목 염좌",ds:["os","er"],cc:["limb","fall"],f:["twist","ankle"],tx:"쉬면서 얼음찜질을 해요",why:"접질려 부었지만 뼈가 멀쩡하면 인대가 늘어난 염좌예요. 쉬고 차갑게 하고 높이 올려요."},
 {n:"팔꿈치 빠짐",ds:["os","er"],cc:["limb"],f:["pulled","armHang"],tx:"팔꿈치를 살짝 돌려 맞춰요",why:"팔을 휙 당긴 뒤 팔을 안 쓰면 팔꿈치 뼈가 살짝 빠진 거예요. 맞추면 금방 다시 써요."},
 {n:"뇌진탕",ds:["neu","er"],cc:["head","fall"],f:["vomitSleepy","bump"],tx:"푹 쉬며 머리를 지켜봐요",why:"머리를 부딪친 뒤 토하고 졸리면 뇌가 흔들린 뇌진탕이에요. 쉬면서 잘 지켜봐요."},
 {n:"머리 혹(타박상)",ds:["er","neu"],cc:["head","fall"],f:["bump","playsOk"],tx:"차가운 찜질을 해 줘요",why:"혹만 나고 평소처럼 잘 놀면 피부 밑이 부은 타박상이에요. 차갑게 해 줘요."},
 {n:"유행성 결막염",ds:["eye"],cc:["redeye"],f:["redDis","friends"],tx:"손을 자주 씻고 안약을 넣어요",why:"누런 눈곱과 같은 반 친구들이 함께 아프면 옮는 결막염이에요. 수건을 따로 써요."},
 {n:"다래끼",ds:["eye"],cc:["redeye"],f:["lidBump"],tx:"따뜻한 수건을 대 줘요",why:"눈꺼풀 가장자리의 볼록한 알갱이는 기름샘이 막힌 다래끼예요."},
 {n:"알레르기 결막염",ds:["alg","eye"],cc:["redeye","itch"],f:["itchEye","chronic"],tx:"알레르기 안약을 넣어요",why:"꽃가루 철마다 눈이 가렵고 맑은 눈물이 나면 알레르기 결막염이에요."},
 {n:"근시",ds:["eye"],cc:["blur"],f:["farBlur","squint"],tx:"알맞은 안경을 써요",why:"가까운 것은 잘 보이고 먼 것만 흐리면 근시예요. 안경이 도와줘요."},
 {n:"원시",ds:["eye"],cc:["blur"],f:["nearBlur"],tx:"가까운 것을 보는 안경을 써요",why:"먼 것은 잘 보이고 가까운 것이 흐리면 원시예요. 볼록 렌즈 안경이 도와줘요."},
 {n:"눈 피로",ds:["eye"],cc:["blur","redeye"],f:["screen","dryEye"],tx:"화면을 끄고 눈을 쉬게 해요",why:"화면을 오래 보면 눈을 덜 깜빡여 뻑뻑하고 흐려져요. 20분마다 먼 곳을 보며 쉬어요."},
 {n:"눈 이물",ds:["eye","er"],cc:["redeye"],f:["sand","grain"],tx:"깨끗한 물로 씻어 내요",why:"눈에 들어간 모래는 비비지 말고 깨끗한 물로 씻어 내요."},
 {n:"충치",ds:["dent","rad"],cc:["tooth"],f:["hole","sweet","noBrush","toothImg"],tx:"썩은 곳을 긁어 내고 메워요",why:"까만 구멍과 단것에 찌릿한 아픔은 충치예요. 자기 전 양치가 제일 중요해요."},
 {n:"잇몸염",ds:["dent"],cc:["tooth","mouth"],f:["gum","noBrush"],tx:"칫솔질과 치실을 꼼꼼히 해요",why:"잇몸이 붓고 피가 나면 잇몸염이에요. 꼼꼼한 칫솔질로 나아요."},
 {n:"이 깨짐",ds:["dent","er"],cc:["tooth","loose"],f:["hitTooth","chip"],tx:"이 색깔 재료로 깨진 곳을 붙여요",why:"부딪쳐서 깨진 이는 이 색깔 재료로 메워 줄 수 있어요."},
 {n:"앞니 흔들림(다침)",ds:["dent","er"],cc:["loose","tooth"],f:["hitTooth","wobble"],tx:"옆 이에 묶어 단단히 고정해요",why:"부딪쳐 흔들리는 이는 옆 이에 묶어 두면 다시 단단해져요."},
 {n:"젖니 갈이",ds:["dent"],cc:["loose"],f:["seven","newTooth"],tx:"저절로 빠질 때까지 기다려요",why:"아래에서 새 이가 올라오면 젖니가 자연스럽게 흔들려요. 병이 아니에요!"},
 {n:"열성 경련",ds:["neu","ped","er"],cc:["shake","fever"],f:["feverShake","highfev"],tx:"열을 내리고 곁에서 지켜봐요",why:"열이 오를 때 짧게 떨고 금방 괜찮아지면 열성 경련이에요. 커 가며 사라져요.",baby:1},
 {n:"뇌전증",ds:["neu"],cc:["shake"],f:["repeatShake","eegSpike"],tx:"뇌전증 약을 꾸준히 먹어요",why:"열 없이 떨림이 되풀이되고 뇌파에 뾰족한 파도가 보이면 뇌전증이에요. 약으로 막을 수 있어요."},
 {n:"편두통",ds:["neu"],cc:["head","vomit"],f:["oneSide","lightHate","famMig"],tx:"어두운 곳에서 쉬어요",why:"한쪽 머리가 쿵쿵 아프고 빛과 소리가 싫으면 편두통이에요. 가족에게서 닮기도 해요."},
 {n:"아나필락시스",ds:["er","alg"],cc:["breath","rash","itch"],f:["shrimp","lips","wheeze","lowBp"],tx:"에피네프린 주사를 바로 맞아요",why:"음식을 먹고 입술이 붓고 숨이 차고 혈압이 떨어지면 아주 위험한 알레르기예요. 바로 주사를 맞아요."},
 {n:"열탈진",ds:["er","ped"],cc:["dizzy","vomit"],f:["hotPlay","sweatySkin","noWater"],tx:"그늘에 눕히고 물을 줘요",why:"더운 곳에서 오래 뛰고 물을 못 마시면 열탈진이 와요. 시원한 곳에서 물을 채워요."},
 {n:"저혈당",ds:["er","ped"],cc:["dizzy","shake"],f:["skipMeal","sugarLow"],tx:"달콤한 주스를 바로 마셔요",why:"밥을 거르면 피 속 설탕이 모자라 힘이 빠지고 떨려요. 단것을 먹으면 금방 나아요."}
];
const KIDS=[["서준이","m"],["하윤이","f"],["지우","f"],["시우","m"],["서아","f"],["도윤이","m"],["예준이","m"],["하은이","f"],["민재","m"],["채원이","f"],["유나","f"],["건우","m"]];
const jo=(w,a,b)=>{const h=[...String(w)].reverse().find(ch=>ch>="가"&&ch<="힣");return w+(h&&(h.charCodeAt(0)-0xAC00)%28?a:b);};
function rng(seed){let a=seed>>>0;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}
let R=Math.random;
const pk=a=>a[Math.floor(R()*a.length)];
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const has=(d,k)=>d.f.includes(k);
/* 도감에 아직 없는 병인지 */
let GOT={};try{GOT=(JSON.parse(localStorage.getItem("arim-b2-dex")||"null")||{}).c||{};}catch(e){}
const isNew=d=>!GOT[d.n.split("(")[0].trim()];
/* 비슷한 병 고르기: 주호소가 같고, 이 환자에게 없는 단서(가려낼 단서)가 하나 이상 있는 병 */
function rivals(T,cc,n){
  /* 상관없는 병은 보기로 안 내요: 같은 주호소이거나, 비슷한 주호소에 같은 단서가 있는 병만 */
  const ok=DZ.filter(d=>d!==T&&d.tx!==T.tx&&exCands(T,d).length&&(d.cc.includes(cc)||(d.cc.some(c=>T.cc.includes(c))&&d.f.some(k=>has(T,k)))));
  const sc=d=>(d.cc.includes(cc)?4:0)+d.cc.filter(c=>T.cc.includes(c)).length+d.f.filter(k=>has(T,k)).length*1.5+R()*2.2;
  const L=ok.map(d=>[d,sc(d)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);const out=[];
  L.forEach(d=>{if(out.length<n&&!out.some(o=>o.tx===d.tx||o.n===d.n))out.push(d);});return out;}
/* 비슷한 병이 2개 이상 있는 주호소를 골라요 */
const bestCC=T=>{const L=sh(T.cc);return L.find(c=>rivals(T,c,3).length>=2)||L[0];};
const exCands=(T,D)=>{const G=T.f.map(grp);const L=D.f.filter(k=>!has(T,k)&&F[k].n&&!G.includes(grp(k)));return L.length?L:exSame(T,D);};
/* 같은 질문·체온에 다른 답: 이 환자의 대답이 곧 가려낼 단서예요 */
const exSame=(T,D)=>{const G=T.f.map(grp);return D.f.filter(k=>!has(T,k)&&G.includes(grp(k))&&!grp(k).startsWith("k:"));};
/* 비슷한 병마다 가려낼 단서를 한 번만 정해요 (같은 칸끼리 부딪치지 않게) */
let EX=new Map();
function pickEx(T,Ds){EX=new Map();const used=[];Ds.forEach(D=>{const c=exCands(T,D);
  const free=c.filter(k=>T.f.some(t=>grp(t)===grp(k)));if(free.length){EX.set(D,free[0]);return;}
  const k=c.find(k=>used.includes(k))||sh(c).find(k=>!used.some(u=>grp(u)===grp(k)))||c[0];EX.set(D,k);used.push(k);});}
const exc=(T,D)=>EX.get(D)||null;
/* 이 환자의 단서 모음: [단서, 있음/없음] */
/* 같은 칸(체온, 시력, 같은 질문)에 들어가는 단서는 하나만 — 서로 어긋나는 말이 나오지 않게 */
const grp=k=>{const f=F[k];return f.t==="temp"||f.t==="eye"?f.t:(f.t==="ask"?"q:"+f.q:"k:"+k);};
function clues(T,Ds){pickEx(T,Ds);const L=T.f.map(k=>[k,1]);Ds.forEach(D=>{const k=exc(T,D);if(k&&!L.some(x=>x[0]===k)&&!T.f.some(t=>grp(t)===grp(k)))L.push([k,0]);});return L;}
const TQ={temp:"열은 재 봤어요?",look:"눈·코·입 안은 어땠어요?",skin:"몸과 피부는 어땠어요?",img:"찍어 둔 사진은 어때요?",steth:"숨소리는 어땠어요?",eye:"시력 검사는 어땠어요?",eeg:"뇌파 검사는 어땠어요?",swab:"면봉 검사는 어땠어요?",blood:"피검사는 어땠어요?",bp:"혈압은 어땠어요?"};
const ctext=(k,on)=>on?pk(F[k].p):F[k].n;
/* 왜 그 병이 아닐까: 맞는 까닭 1개 + 단서와 어긋나는 까닭 2개(같은 틀이라 글 길이로 알 수 없어요) */
function whyNot(T,D,cc){
  const ek=exc(T,D),sk=D.f.filter(k=>has(T,k)),tk=T.f.filter(k=>!has(D,k));
  const shared=sk.length?F[pk(sk)].s:(D.cc.includes(cc)?CC[cc].s:null),own=F[pk(tk.length?tk:T.f)].s;
  return [`${jo(D.n,"이라면","라면")} '${jo(F[ek].s,"'이","'가")} 있어야 하는데, 이 환자에게는 없어요`,
          shared?`${jo(D.n,"이라면","라면")} '${jo(shared,"'이","'가")} 없어야 하는데, 이 환자에게는 있어요`:`${jo(D.n,"이라면","라면")} '${jo(F[ek].s,"'이","'가")} 없어야 하는데, 이 환자에게는 있어요`,
          `${jo(D.n,"이라면","라면")} '${jo(own,"'이","'가")} 있어야 하는데, 이 환자에게는 없어요`];}
/* 치료 보기: 정답만 길어 보이지 않게, 긴 보기를 하나 꼭 넣어요 */
const txOpt=(T,Ds)=>{const a=sh(Ds),l=x=>x.tx.replace(/\s/g,"").length,m=a.slice().sort((x,y)=>l(y)-l(x))[0];return sh([m].concat(a.filter(x=>x!==m).slice(0,1))).map(x=>x.tx);};
const diffLine=(T,D)=>{const ek=exc(T,D);return ek?`${jo(D.n,"이라면","라면")} '${jo(F[ek].s,"'이","'가")} 있어야 해요. 단서를 다시 봐요 🔎`:"단서를 다시 차근차근 읽어 봐요 🔎";};

/* ---------- 진단 회의실 사례 ---------- */
const DKEEP=["er","rad","ped","ent","eye","dent","derm","alg","gs","os","neu","pul"];
function dxCase(recent){
  R=Math.random;recent=recent||[];
  let pool=DZ.filter(d=>!recent.includes(d.n));if(pool.length<5)pool=DZ;
  /* 도감에 없는 병을 더 자주(열에 일곱 번) */
  {const nw=pool.filter(isNew);if(nw.length&&R()<.7)pool=nw;}
  pool=pool.filter(d=>d.cc.some(c=>rivals(d,c,3).length>=2));
  const T=pk(pool),cc=bestCC(T),Ds=rivals(T,cc,3);
  const L=clues(T,Ds),r={};
  sh(L).forEach(([k,on])=>{const t=F[k].t;r[t]=(r[t]?r[t]+" ":"")+ctext(k,on);});
  if(!r.ask)r.ask=pk(["어제부터 그랬어요.","오늘 아침부터 그랬어요.","이틀 전부터 그랬어요."]);
  const wi=1+Math.floor(R()*Ds.length),W=whyNot(T,Ds[wi-1],cc);
  const d=T.ds.find(x=>DKEEP.includes(x))||"ped";
  return {gen:1,s:pk(CC[cc].v),c:[T.n].concat(Ds.map(x=>x.n)),d:d,r:r,ex:T.why,tx:[T.tx].concat(txOpt(T,Ds)),w:[wi].concat(W),mx:4,
    dxw:Ds.map(D=>diffLine(T,D))};
}
/* ---------- 진료실 환자(하루 단위로 정해져요) ---------- */
function encCases(dept,room,day,n){
  R=rng(day*977+dept.split("").reduce((a,c)=>a*31+c.charCodeAt(0),7));
  const X=k=>(F[k].x||[]).find(x=>room.includes(x));
  const el=DZ.filter(d=>d.ds.includes(dept)&&d.f.some(k=>X(k))&&d.cc.some(c=>rivals(d,c,3).length>=2));if(!el.length){R=Math.random;return [];}
  let order=[];while(order.length<n){const a=sh(el);order=order.concat(a.filter(isNew),a.filter(d=>!isNew(d)));}order=order.slice(0,n);
  const out=order.map((T,i)=>{
    const cc=bestCC(T),Ds=rivals(T,cc,3),L=sh(clues(T,Ds));
    const ex={};L.forEach(([k,on])=>{const x=X(k);if(x&&on&&!ex[x])ex[x]=ctext(k,1);});
    if(!Object.keys(ex).length){const k=T.f.find(k=>X(k));ex[X(k)]=ctext(k,1);}
    const ask=[];const addQ=(g,q,a,why)=>{const o=ask.find(x=>x[1]===q);if(o){o[2]+=" "+a;return;}ask.push([g,q,a,1,why]);};
    L.forEach(([k,on])=>{const f=F[k];
      if(f.t==="ask")addQ(f.g||"as",f.q,ctext(k,on),on?"이 답이 이 병을 가리키는 단서예요.":"이 답으로 비슷한 병 하나를 지울 수 있어요.");
      /* 진찰 도구로 볼 수 없는 단서와, 비슷한 병을 지우는 검사 결과는 보호자·간호사에게 물어서 알아요 */
      else if(!on||!X(k))addQ("as",TQ[f.t]||"다른 검사 결과는 어때요?",ctext(k,on),"먼저 해 둔 검사 결과도 중요한 단서예요.");});
    [["alg","약 알레르기가 있어요?","없어요.",0,"약을 쓰기 전에 꼭 확인해요."],["med","먹는 약이 있어요?","없어요.",0,"먹는 약이 겹치지 않게 확인해요."]].forEach(x=>{if(ask.length<3)ask.push(x);});
    const two=sh(CC[cc].v).slice(0,2),k=pk(KIDS);
    const dxo=[T.n].concat(Ds.map(x=>x.n)),txo=[T.tx].concat(txOpt(T,Ds));
    const c={id:"g"+day+"-"+dept+"-"+i,gen:1,ea:Math.min(4,Math.max(2,ask.filter(x=>x[3]).length)),cc:two,ask:ask,ex:ex,dx:dxo,tx:txo,why:T.why,dxw:{},txw:{}};
    Ds.forEach((D,j)=>{c.dxw[j+1]=diffLine(T,D);});txo.forEach((t,j)=>{if(j){const D=DZ.find(d=>d.tx===t);c.txw[j]=`그건 ${D?jo(D.n,"을","를"):"다른 병을"} 치료하는 방법이에요. 이 환자의 병을 다시 생각해 봐요 💭`;}});
    if(T.baby){c.who="아기 엄마";c.mom=1;}
    return c;});
  R=Math.random;return out;
}
/* 인형 병원: 아림이가 모은 카드(이름 목록) 안에서만 문제를 만들어요 */
function dollCase(names,used){R=Math.random;used=used||{};const sn=d=>d.n.split("(")[0].trim(),P=DZ.filter(d=>names.includes(sn(d)));if(P.length<3)return null;
  const m=Math.min(...P.map(d=>used[sn(d)]||0));
  for(const T of sh(P.filter(d=>(used[sn(d)]||0)===m)).concat(sh(P))){
    const cc=pk(T.cc),show=sh(T.f).slice(0,2),ok=P.filter(d=>d!==T&&d.tx!==T.tx&&!show.every(k=>has(d,k)));if(ok.length<2)continue;
    const Ds=sh(ok).sort((a,b)=>(b.cc.includes(cc)?1:0)-(a.cc.includes(cc)?1:0)).slice(0,2);
    return {n:sn(T),s:pk(CC[cc].v),clues:show.map(k=>pk(F[k].p)),why:T.why,opts:sh([{n:sn(T),ok:1}].concat(Ds.map(D=>{const k=exCands(T,D)[0]||D.f.find(k=>!show.includes(k));return {n:sn(D),tip:`${jo(sn(D),"이라면","라면")} '${jo(F[k].s,"'이","'가")} 있어야 해요. 단서를 다시 봐요 🔎`};}))),
      tx:sh([{t:T.tx,ok:1}].concat(Ds.map(D=>({t:D.tx,tip:`그건 ${jo(sn(D),"을","를")} 고치는 방법이에요. 다시 생각해 봐요 💭`}))))};}
  return null;}
return {dollCase:dollCase,dxCase:dxCase,encCases:encCases,DZ:DZ,F:F,CC:CC};
})();
/* 진료실: 오늘의 생성 환자로 바꿔요 (분만실·신생아실은 그대로) */
setTimeout(function(){try{
  const day=dnum(),D2=st.ed2||{};Object.keys(D2).forEach(k=>{if(/^j:g\d+-/.test(k)&&!k.startsWith("j:g"+day+"-"))delete D2[k];});
  ["er","rad","ped","ent","eye","dent","derm","alg","gs","os","neu","pul"].forEach(id=>{if(!SCN[id]||!ECASE[id])return;
    const L=CLUE.encCases(id,SCN[id].obs.map(o=>o.k),day,6);if(L.length>=3)ECASE[id]=L;});
  try{refresh();}catch(e){}
  /* 도감이 쓰는 목록: 만날 수 있는 병 전부, 진료실 도구 전부 */
  window.HOSPDEX={doll:(a,u)=>CLUE.dollCase(a,u),dz:CLUE.DZ.map(d=>{const id=d.ds.find(x=>DM[x])||"ped";return {n:d.n.split("(")[0].trim(),k:DM[id].e+" "+DM[id].name,f:DM[id].f,w:d.why};}),
    baby:["birth","nb"].flatMap(id=>(ECASE[id]||[]).map(c=>({n:String(c.dx[0]).split("(")[0].trim(),k:DM[id].e+" "+DM[id].name,f:DM[id].f,w:c.why}))),
    tools:()=>{const out=[],S={};D.forEach(d=>{((SCN[d.id]||{}).obs||[]).forEach(o=>{const key=(o.lib?"":d.id+":")+o.k;if(S[key])return;S[key]=1;
      out.push({k:key,e:o.e,n:o.name,w:o.look,at:d.e+" "+d.name,got:ocur(d.id,o.k)>=o.q.length&&o.q.length>0,img:o.lib&&typeof H3D!=="undefined"&&H3D[o.k]?"hosp3d/"+o.k+".webp":""});});});return out;}};
}catch(e){console.warn("clue",e);}},0);
