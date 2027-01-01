/* --- 3D 이모지(Fluent Emoji 3D, MIT): 화면의 이모지를 같은 3D 그림으로 바꿔요. 기기마다 모양이 달라지지 않아요 --- */
(function(){
  const MAP={"⛅":"26c5","🍊":"1f34a","🐄":"1f404","🕯️":"1f56f","🕯":"1f56f","🙈":"1f648","🦒":"1f992","🫗":"1fad7","🍦":"1f366","🍮":"1f36e","🥨":"1f968","🌶️":"1f336","🌶":"1f336","🧈":"1f9c8","🧈️":"1f9c8","📄":"1f4c4","📄️":"1f4c4","🩻":"1fa7b","🩻️":"1fa7b","🥣":"1f963","🥣️":"1f963","🌿":"1f33f","🌿️":"1f33f","🤲":"1f932","🤲️":"1f932","🧦":"1f9e6","🧦️":"1f9e6","🏛️":"1f3db","🏛":"1f3db","🧒":"1f9d2","🧒️":"1f9d2","🙏":"1f64f","🙏️":"1f64f","⛄":"26c4","⛄️":"26c4","👞":"1f45e","👞️":"1f45e","📍":"1f4cd","📍️":"1f4cd","⏰":"23f0","⏰️":"23f0","🌸":"1f338","🌸️":"1f338","🍱":"1f371","🍱️":"1f371","🩺":"1fa7a","🩺️":"1fa7a","🚶":"1f6b6","🚶️":"1f6b6","🍞":"1f35e","🍞️":"1f35e","🔘":"1f518","🔘️":"1f518","⛲":"26f2","⛲️":"26f2","👁️":"1f441","👁":"1f441","📚":"1f4da","📚️":"1f4da","👉":"1f449","👉️":"1f449","🚲":"1f6b2","🚲️":"1f6b2","🧑‍🦱":"1f9d1-200d-1f9b1","🦷":"1f9b7","🦷️":"1f9b7","☀️":"2600","☀":"2600","👸":"1f478","👸️":"1f478","☎️":"260e","☎":"260e","🚐":"1f690","🚐️":"1f690","🥅":"1f945","🥅️":"1f945","🌾":"1f33e","🌾️":"1f33e","🎀":"1f380","🎀️":"1f380","📊":"1f4ca","📊️":"1f4ca","💨":"1f4a8","💨️":"1f4a8","👵":"1f475","👵️":"1f475","🐌":"1f40c","🐌️":"1f40c","🚗":"1f697","🚗️":"1f697","💦":"1f4a6","💦️":"1f4a6","🦈":"1f988","🦈️":"1f988","👴":"1f474","👴️":"1f474","🧴":"1f9f4","🧴️":"1f9f4","👩":"1f469","👩️":"1f469","🪺":"1faba","🪺️":"1faba","💉":"1f489","💉️":"1f489","6️⃣":"36-20e3","6⃣":"36-20e3","🍼":"1f37c","🍼️":"1f37c","😟":"1f61f","😟️":"1f61f","🙆":"1f646","🙆️":"1f646","🐻":"1f43b","🐻️":"1f43b","🍝":"1f35d","🍝️":"1f35d","🔁":"1f501","🔁️":"1f501","🍋":"1f34b","🍋️":"1f34b","🧑‍⚕️":"1f9d1-200d-2695","🧑‍⚕":"1f9d1-200d-2695","⭕":"2b55","⭕️":"2b55","🟤":"1f7e4","🟤️":"1f7e4","🏷️":"1f3f7","🏷":"1f3f7","❄️":"2744","❄":"2744","🍲":"1f372","🍲️":"1f372","🔢":"1f522","🔢️":"1f522","8️⃣":"38-20e3","8⃣":"38-20e3","✈️":"2708","✈":"2708","🔄":"1f504","🔄️":"1f504","👕":"1f455","👕️":"1f455","👗":"1f457","👗️":"1f457","🔟":"1f51f","🔟️":"1f51f","🕸️":"1f578","🕸":"1f578","🖼️":"1f5bc","🖼":"1f5bc","🧑‍🦽":"1f9d1-200d-1f9bd","🧱":"1f9f1","🧱️":"1f9f1","3️⃣":"33-20e3","3⃣":"33-20e3","🐈":"1f408","🐈️":"1f408","🪢":"1faa2","🪢️":"1faa2","🦺":"1f9ba","🦺️":"1f9ba","🚁":"1f681","🚁️":"1f681","🍎":"1f34e","🍎️":"1f34e","🍜":"1f35c","🍜️":"1f35c","🥜":"1f95c","🥜️":"1f95c","🌰":"1f330","🌰️":"1f330","📝":"1f4dd","📝️":"1f4dd","🌀":"1f300","🌀️":"1f300","📈":"1f4c8","📈️":"1f4c8","🚒":"1f692","🚒️":"1f692","🐰":"1f430","🐰️":"1f430","〰️":"3030","〰":"3030","😣":"1f623","😣️":"1f623","🌧️":"1f327","🌧":"1f327","📹":"1f4f9","📹️":"1f4f9","🥺":"1f97a","🥺️":"1f97a","🫀":"1fac0","🫀️":"1fac0","🐨":"1f428","🐨️":"1f428","🥁":"1f941","🥁️":"1f941","😲":"1f632","😲️":"1f632","😋":"1f60b","😋️":"1f60b","🥚":"1f95a","🥚️":"1f95a","🔒":"1f512","🔒️":"1f512","✂️":"2702","✂":"2702","🔬":"1f52c","🔬️":"1f52c","💅":"1f485","💅️":"1f485","🗣️":"1f5e3","🗣":"1f5e3","📸":"1f4f8","📸️":"1f4f8","💩":"1f4a9","💩️":"1f4a9","🥢":"1f962","🥢️":"1f962","🎓":"1f393","🎓️":"1f393","✏️":"270f","✏":"270f","🛁":"1f6c1","🛁️":"1f6c1","🔦":"1f526","🔦️":"1f526","😢":"1f622","😢️":"1f622","🧼":"1f9fc","🧼️":"1f9fc","🏟️":"1f3df","🏟":"1f3df","🖍️":"1f58d","🖍":"1f58d","📋":"1f4cb","📋️":"1f4cb","🍚":"1f35a","🍚️":"1f35a","⛵":"26f5","⛵️":"26f5","🛴":"1f6f4","🛴️":"1f6f4","🌅":"1f305","🌅️":"1f305","🫁":"1fac1","🫁️":"1fac1","🧲":"1f9f2","🧲️":"1f9f2","🍙":"1f359","🍙️":"1f359","🍇":"1f347","🍇️":"1f347","🤔":"1f914","🤔️":"1f914","🎧":"1f3a7","🎧️":"1f3a7","🐕":"1f415","🐕️":"1f415","🤰":"1f930","🤰️":"1f930","🔊":"1f50a","🔊️":"1f50a","➡️":"27a1","➡":"27a1","▶":"25b6","▶️":"25b6","👾":"1f47e","👾️":"1f47e","🥬":"1f96c","🥬️":"1f96c","🧳":"1f9f3","🧳️":"1f9f3","🕳️":"1f573","🕳":"1f573","🍳":"1f373","🍳️":"1f373","🌈":"1f308","🌈️":"1f308","🎒":"1f392","🎒️":"1f392","⏱️":"23f1","⏱":"23f1","🧘":"1f9d8","🧘️":"1f9d8","🙅‍♀️":"1f645-200d-2640","🙅‍♀":"1f645-200d-2640","🚂":"1f682","🚂️":"1f682","🎵":"1f3b5","🎵️":"1f3b5","5️⃣":"35-20e3","5⃣":"35-20e3","🏃‍♀️":"1f3c3-200d-2640","🏃‍♀":"1f3c3-200d-2640","💥":"1f4a5","💥️":"1f4a5","👜":"1f45c","👜️":"1f45c","⚠️":"26a0","⚠":"26a0","🪑":"1fa91","🪑️":"1fa91","🌱":"1f331","🌱️":"1f331","🐸":"1f438","🐸️":"1f438","🌌":"1f30c","🌌️":"1f30c","🟢":"1f7e2","🟢️":"1f7e2","🛌":"1f6cc","🛌️":"1f6cc","🌕":"1f315","🌕️":"1f315","🦴":"1f9b4","🦴️":"1f9b4","⚙️":"2699","⚙":"2699","😊":"1f60a","😊️":"1f60a","🐴":"1f434","🐴️":"1f434","📐":"1f4d0","📐️":"1f4d0","🙋":"1f64b","🙋️":"1f64b","⚪":"26aa","⚪️":"26aa","🙉":"1f649","🙉️":"1f649","🐼":"1f43c","🐼️":"1f43c","🚧":"1f6a7","🚧️":"1f6a7","👍":"1f44d","👍️":"1f44d","🐯":"1f42f","🐯️":"1f42f","🦇":"1f987","🦇️":"1f987","🤕":"1f915","🤕️":"1f915","🚭":"1f6ad","🚭️":"1f6ad","🔑":"1f511","🔑️":"1f511","🍰":"1f370","🍰️":"1f370","🍒":"1f352","🍒️":"1f352","🍽️":"1f37d","🍽":"1f37d","⛸️":"26f8","⛸":"26f8","⛰️":"26f0","⛰":"26f0","🐱":"1f431","🐱️":"1f431","😨":"1f628","😨️":"1f628","🩹":"1fa79","🩹️":"1fa79","🍫":"1f36b","🍫️":"1f36b","🥕":"1f955","🥕️":"1f955","⚫":"26ab","⚫️":"26ab","🎗️":"1f397","🎗":"1f397","🚚":"1f69a","🚚️":"1f69a","🌩️":"1f329","🌩":"1f329","👨‍🔬":"1f468-200d-1f52c","🧯":"1f9ef","🧯️":"1f9ef","⚔️":"2694","⚔":"2694","🍂":"1f342","🍂️":"1f342","🐘":"1f418","🐘️":"1f418","🚩":"1f6a9","🚩️":"1f6a9","🐳":"1f433","🐳️":"1f433","💗":"1f497","💗️":"1f497","☕":"2615","☕️":"2615","🦠":"1f9a0","🦠️":"1f9a0","🔡":"1f521","🔡️":"1f521","📏":"1f4cf","📏️":"1f4cf","😁":"1f601","😁️":"1f601","😤":"1f624","😤️":"1f624","🍬":"1f36c","🍬️":"1f36c","🎩":"1f3a9","🎩️":"1f3a9","🧑‍🍳":"1f9d1-200d-1f373","👩‍🍳":"1f469-200d-1f373","📟":"1f4df","📟️":"1f4df","✨":"2728","✨️":"2728","🤗":"1f917","🤗️":"1f917","🥵":"1f975","🥵️":"1f975","🐑":"1f411","🐑️":"1f411","🍪":"1f36a","🍪️":"1f36a","🆕":"1f195","🆕️":"1f195","👓":"1f453","👓️":"1f453","🛟":"1f6df","🛟️":"1f6df","🦘":"1f998","🦘️":"1f998","🚑":"1f691","🚑️":"1f691","🔎":"1f50e","🔎️":"1f50e","🛗":"1f6d7","🛗️":"1f6d7","🧔":"1f9d4","🧔️":"1f9d4","🌼":"1f33c","🌼️":"1f33c","🍓":"1f353","🍓️":"1f353","🧸":"1f9f8","🧸️":"1f9f8","📦":"1f4e6","📦️":"1f4e6","🧬":"1f9ec","🧬️":"1f9ec","⬇️":"2b07","⬇":"2b07","🌉":"1f309","🌉️":"1f309","🔨":"1f528","🔨️":"1f528","📺":"1f4fa","📺️":"1f4fa","❌":"274c","❌️":"274c","🐣":"1f423","🐣️":"1f423","💛":"1f49b","💛️":"1f49b","🫘":"1fad8","🫘️":"1fad8","🚢":"1f6a2","🚢️":"1f6a2","🌷":"1f337","🌷️":"1f337","☔":"2614","☔️":"2614","🧫":"1f9eb","🧫️":"1f9eb","🐾":"1f43e","🐾️":"1f43e","🍩":"1f369","🍩️":"1f369","🦶":"1f9b6","🦶️":"1f9b6","⛑️":"26d1","⛑":"26d1","🏘️":"1f3d8","🏘":"1f3d8","🍭":"1f36d","🍭️":"1f36d","😮‍💨":"1f62e-200d-1f4a8","🥞":"1f95e","🥞️":"1f95e","🔇":"1f507","🔇️":"1f507","👏":"1f44f","👏️":"1f44f","🪁":"1fa81","🪁️":"1fa81","🧢":"1f9e2","🧢️":"1f9e2","🗺️":"1f5fa","🗺":"1f5fa","💔":"1f494","💔️":"1f494","💺":"1f4ba","💺️":"1f4ba","🐿️":"1f43f","🐿":"1f43f","🥦":"1f966","🥦️":"1f966","🪴":"1fab4","🪴️":"1fab4","🔴":"1f534","🔴️":"1f534","🦑":"1f991","🦑️":"1f991","👧":"1f467","👧️":"1f467","😷":"1f637","😷️":"1f637","🚽":"1f6bd","🚽️":"1f6bd","🌤️":"1f324","🌤":"1f324","🦛":"1f99b","🦛️":"1f99b","📳":"1f4f3","📳️":"1f4f3","🛒":"1f6d2","🛒️":"1f6d2","🧵":"1f9f5","🧵️":"1f9f5","💪":"1f4aa","💪️":"1f4aa","🏥":"1f3e5","🏥️":"1f3e5","🌂":"1f302","🌂️":"1f302","👄":"1f444","👄️":"1f444","🫖":"1fad6","🫖️":"1fad6","🚆":"1f686","🚆️":"1f686","🖊️":"1f58a","🖊":"1f58a","🔓":"1f513","🔓️":"1f513","↕️":"2195","↕":"2195","✍️":"270d","✍":"270d","🌙":"1f319","🌙️":"1f319","🙌":"1f64c","🙌️":"1f64c","💤":"1f4a4","💤️":"1f4a4","🐦":"1f426","🐦️":"1f426","🚫":"1f6ab","🚫️":"1f6ab","🌋":"1f30b","🌋️":"1f30b","👦":"1f466","👦️":"1f466","📅":"1f4c5","📅️":"1f4c5","🍌":"1f34c","🍌️":"1f34c","🛋️":"1f6cb","🛋":"1f6cb","🧣":"1f9e3","🧣️":"1f9e3","💆":"1f486","💆️":"1f486","🍈":"1f348","🍈️":"1f348","💮":"1f4ae","💮️":"1f4ae","🚰":"1f6b0","🚰️":"1f6b0","1️⃣":"31-20e3","1⃣":"31-20e3","✋":"270b","✋️":"270b","👀":"1f440","👀️":"1f440","🛍️":"1f6cd","🛍":"1f6cd","💧":"1f4a7","💧️":"1f4a7","😆":"1f606","😆️":"1f606","🐤":"1f424","🐤️":"1f424","🧪":"1f9ea","🧪️":"1f9ea","☁️":"2601","☁":"2601","🏃":"1f3c3","🏃️":"1f3c3","❤️":"2764","❤":"2764","😪":"1f62a","😪️":"1f62a","😬":"1f62c","😬️":"1f62c","🧠":"1f9e0","🧠️":"1f9e0","👆":"1f446","👆️":"1f446","🦊":"1f98a","🦊️":"1f98a","🛎️":"1f6ce","🛎":"1f6ce","🥗":"1f957","🥗️":"1f957","🏭":"1f3ed","🏭️":"1f3ed","🍄":"1f344","🍄️":"1f344","🌬️":"1f32c","🌬":"1f32c","👩‍⚕️":"1f469-200d-2695","👩‍⚕":"1f469-200d-2695","👣":"1f463","👣️":"1f463","🔔":"1f514","🔔️":"1f514","🌡️":"1f321","🌡":"1f321","🧷":"1f9f7","🧷️":"1f9f7","🪞":"1fa9e","🪞️":"1fa9e","🚶‍♀️":"1f6b6-200d-2640","🚶‍♀":"1f6b6-200d-2640","👋":"1f44b","👋️":"1f44b","💯":"1f4af","💯️":"1f4af","◀":"25c0","◀️":"25c0","✊":"270a","✊️":"270a","⚽":"26bd","⚽️":"26bd","🍆":"1f346","🍆️":"1f346","🤸":"1f938","🤸️":"1f938","🤱":"1f931","🤱️":"1f931","🦁":"1f981","🦁️":"1f981","🧀":"1f9c0","🧀️":"1f9c0","🦌":"1f98c","🦌️":"1f98c","🐛":"1f41b","🐛️":"1f41b","🖥️":"1f5a5","🖥":"1f5a5","🤒":"1f912","🤒️":"1f912","📷":"1f4f7","📷️":"1f4f7","🚌":"1f68c","🚌️":"1f68c","👂":"1f442","👂️":"1f442","↔️":"2194","↔":"2194","🌵":"1f335","🌵️":"1f335","🤢":"1f922","🤢️":"1f922","🧭":"1f9ed","🧭️":"1f9ed","😴":"1f634","😴️":"1f634","🚨":"1f6a8","🚨️":"1f6a8","🏡":"1f3e1","🏡️":"1f3e1","🍑":"1f351","🍑️":"1f351","🏅":"1f3c5","🏅️":"1f3c5","🛏️":"1f6cf","🛏":"1f6cf","🐍":"1f40d","🐍️":"1f40d","🌊":"1f30a","🌊️":"1f30a","🌯":"1f32f","🌯️":"1f32f","🔥":"1f525","🔥️":"1f525","🥤":"1f964","🥤️":"1f964","🐋":"1f40b","🐋️":"1f40b","🏠":"1f3e0","🏠️":"1f3e0","🤖":"1f916","🤖️":"1f916","🥝":"1f95d","🥝️":"1f95d","🩸":"1fa78","🩸️":"1fa78","💎":"1f48e","💎️":"1f48e","🩼":"1fa7c","🩼️":"1fa7c","🛝":"1f6dd","🛝️":"1f6dd","🪨":"1faa8","🪨️":"1faa8","☢️":"2622","☢":"2622","🌍":"1f30d","🌍️":"1f30d","🚪":"1f6aa","🚪️":"1f6aa","🦀":"1f980","🦀️":"1f980","🦟":"1f99f","🦟️":"1f99f","🦆":"1f986","🦆️":"1f986","🪥":"1faa5","🪥️":"1faa5","🌳":"1f333","🌳️":"1f333","🕷️":"1f577","🕷":"1f577","🧺":"1f9fa","🧺️":"1f9fa","😭":"1f62d","😭️":"1f62d","🧰":"1f9f0","🧰️":"1f9f0","🔪":"1f52a","🔪️":"1f52a","🦿":"1f9bf","🦿️":"1f9bf","🛡️":"1f6e1","🛡":"1f6e1","👅":"1f445","👅️":"1f445","🔩":"1f529","🔩️":"1f529","♨️":"2668","♨":"2668","🥩":"1f969","🥩️":"1f969","🐟":"1f41f","🐟️":"1f41f","🐐":"1f410","🐐️":"1f410","🎉":"1f389","🎉️":"1f389","🦽":"1f9bd","🦽️":"1f9bd","📬":"1f4ec","📬️":"1f4ec","⛺":"26fa","⛺️":"26fa","🎁":"1f381","🎁️":"1f381","🚿":"1f6bf","🚿️":"1f6bf","♥":"2665","♥️":"2665","🥶":"1f976","🥶️":"1f976","🐧":"1f427","🐧️":"1f427","👑":"1f451","👑️":"1f451","🐷":"1f437","🐷️":"1f437","🍕":"1f355","🍕️":"1f355","🎂":"1f382","🎂️":"1f382","🍅":"1f345","🍅️":"1f345","⬜":"2b1c","⬜️":"2b1c","🌟":"1f31f","🌟️":"1f31f","➕":"2795","➕️":"2795","🙆‍♂️":"1f646-200d-2642","🙆‍♂":"1f646-200d-2642","🥛":"1f95b","🥛️":"1f95b","🟡":"1f7e1","🟡️":"1f7e1","👶":"1f476","👶️":"1f476","🪟":"1fa9f","🪟️":"1fa9f","⭐":"2b50","⭐️":"2b50","🐔":"1f414","🐔️":"1f414","🦋":"1f98b","🦋️":"1f98b","😌":"1f60c","😌️":"1f60c","🎶":"1f3b6","🎶️":"1f3b6","🐶":"1f436","🐶️":"1f436","🐹":"1f439","🐹️":"1f439","🚀":"1f680","🚀️":"1f680","🔤":"1f524","🔤️":"1f524","⚗️":"2697","⚗":"2697","💭":"1f4ad","💭️":"1f4ad","🕶️":"1f576","🕶":"1f576","🌞":"1f31e","🌞️":"1f31e","🤧":"1f927","🤧️":"1f927","💖":"1f496","💖️":"1f496","🌹":"1f339","🌹️":"1f339","🎈":"1f388","🎈️":"1f388","🧊":"1f9ca","🧊️":"1f9ca","🐢":"1f422","🐢️":"1f422","🫧":"1fae7","🫧️":"1fae7","👛":"1f45b","👛️":"1f45b","💡":"1f4a1","💡️":"1f4a1","🫙":"1fad9","🫙️":"1fad9","🙂":"1f642","🙂️":"1f642","👨":"1f468","👨️":"1f468","⚖️":"2696","⚖":"2696","🙅":"1f645","🙅️":"1f645","🦵":"1f9b5","🦵️":"1f9b5","↪":"21aa","↪️":"21aa","🌑":"1f311","🌑️":"1f311","❤️‍🩹":"2764-200d-1fa79","❤‍🩹":"2764-200d-1fa79","🔗":"1f517","🔗️":"1f517","🚻":"1f6bb","🚻️":"1f6bb","⚡":"26a1","⚡️":"26a1","🖐️":"1f590","🖐":"1f590","👃":"1f443","👃️":"1f443","🧃":"1f9c3","🧃️":"1f9c3","🪙":"1fa99","🪙️":"1fa99","🎨":"1f3a8","🎨️":"1f3a8","✅":"2705","✅️":"2705","💊":"1f48a","💊️":"1f48a","🍉":"1f349","🍉️":"1f349","🐀":"1f400","🐀️":"1f400","🌫️":"1f32b","🌫":"1f32b","📱":"1f4f1","📱️":"1f4f1","🔍":"1f50d","🔍️":"1f50d","💓":"1f493","💓️":"1f493","🤝":"1f91d","🤝️":"1f91d","😮":"1f62e","😮️":"1f62e","🎃":"1f383","🎃️":"1f383","👇":"1f447","👇️":"1f447","🌏":"1f30f","🌏️":"1f30f","🧩":"1f9e9","🧩️":"1f9e9","🥄":"1f944","🥄️":"1f944","🌴":"1f334","🌴️":"1f334","🧽":"1f9fd","🧽️":"1f9fd","📖":"1f4d6","📖️":"1f4d6","📞":"1f4de","📞️":"1f4de","🧑‍🏫":"1f9d1-200d-1f3eb","👨‍👧":"1f468-200d-1f467","👨‍⚕️":"1f468-200d-2695","👨‍👩‍👧":"1f468-200d-1f469-200d-1f467","👩‍👧":"1f469-200d-1f467","🔵":"1f535","🔵️":"1f535","🫲":"1faf2","🫲️":"1faf2","☂":"2602","☂️":"2602","😄":"1f604","😄️":"1f604","😠":"1f620","😠️":"1f620","🍖":"1f356","🍖️":"1f356","🎤":"1f3a4","🎤️":"1f3a4","🧑":"1f9d1","🧑️":"1f9d1","🦎":"1f98e","🦎️":"1f98e","☝":"261d","☝️":"261d","🍯":"1f36f","🍯️":"1f36f","💇":"1f487","💇️":"1f487","🥫":"1f96b","🥫️":"1f96b","🎅":"1f385","🎅️":"1f385","🍟":"1f35f","🍟️":"1f35f","🪮":"1faae","🪮️":"1faae","🧶":"1f9f6","🧶️":"1f9f6","⛏":"26cf","⛏️":"26cf","🧥":"1f9e5","🧥️":"1f9e5","🏜":"1f3dc","🏜️":"1f3dc","😰":"1f630","😰️":"1f630","🎄":"1f384","🎄️":"1f384","🌲":"1f332","🌲️":"1f332","🙇":"1f647","🙇️":"1f647","📌":"1f4cc","📌️":"1f4cc","🥉":"1f949","🥉️":"1f949","🗑":"1f5d1","🗑️":"1f5d1","😞":"1f61e","😞️":"1f61e","🛷":"1f6f7","🛷️":"1f6f7","👪":"1f46a","👪️":"1f46a","🚕":"1f695","🚕️":"1f695","🩴":"1fa74","🩴️":"1fa74","🥲":"1f972","🥲️":"1f972","🟣":"1f7e3","🟣️":"1f7e3","❔":"2754","❔️":"2754","🛖":"1f6d6","🛖️":"1f6d6","🏊":"1f3ca","🏊️":"1f3ca","🔭":"1f52d","🔭️":"1f52d","🥾":"1f97e","🥾️":"1f97e","🧻":"1f9fb","🧻️":"1f9fb","🦾":"1f9be","🦾️":"1f9be","🤏":"1f90f","🤏️":"1f90f","🙁":"1f641","🙁️":"1f641","🛑":"1f6d1","🛑️":"1f6d1","😩":"1f629","😩️":"1f629","😵":"1f635","😵️":"1f635","🔧":"1f527","🔧️":"1f527","🏆":"1f3c6","🏆️":"1f3c6","🎣":"1f3a3","🎣️":"1f3a3","🥇":"1f947","🥇️":"1f947","🫳":"1faf3","🫳️":"1faf3","💫":"1f4ab","💫️":"1f4ab","🥈":"1f948","🥈️":"1f948","🐝":"1f41d","🐝️":"1f41d","📢":"1f4e2","📢️":"1f4e2","🧹":"1f9f9","🧹️":"1f9f9","🔋":"1f50b","🔋️":"1f50b","🪵":"1fab5","🪵️":"1fab5","🐜":"1f41c","🐜️":"1f41c","👫":"1f46b","👫️":"1f46b","🪭":"1faad","🪭️":"1faad","❓":"2753","❓️":"2753","😡":"1f621","😡️":"1f621","🕒":"1f552","🕒️":"1f552","🦜":"1f99c","🦜️":"1f99c","😳":"1f633","😳️":"1f633","👐":"1f450","👐️":"1f450","😥":"1f625","😥️":"1f625","🤐":"1f910","🤐️":"1f910","🐙":"1f419","🐙️":"1f419","😓":"1f613","😓️":"1f613","😔":"1f614","😔️":"1f614","🍤":"1f364","🍤️":"1f364","🧤":"1f9e4","🧤️":"1f9e4","🏫":"1f3eb","🏫️":"1f3eb","😖":"1f616","😖️":"1f616","🟥":"1f7e5","🟥️":"1f7e5","🤍":"1f90d","🤍️":"1f90d","🎎":"1f38e","🎎️":"1f38e","💐":"1f490","💐️":"1f490","🐮":"1f42e","🐮️":"1f42e","🩰":"1fa70","🩰️":"1fa70","🦸":"1f9b8","🦸️":"1f9b8","🦄":"1f984","🦄️":"1f984","🧚":"1f9da","🧚️":"1f9da","🪄":"1fa84","🪄️":"1fa84"};
  const keys=Object.keys(MAP).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));
  const RE=new RegExp("("+keys.join("|")+")","gu"),TEST=new RegExp("("+keys.join("|")+")","u");
  const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,OPTION:1,TITLE:1,NOSCRIPT:1};
  const src=e=>"emo/"+MAP[e]+".webp";
  window.EMO={src:e=>MAP[e]?src(e):null};
  function svgText(t){const s=t.textContent.trim();if(!s||!MAP[s])return false;
    const fs=parseFloat(t.getAttribute("font-size")||getComputedStyle(t).fontSize)||16,x=parseFloat(t.getAttribute("x")||0),y=parseFloat(t.getAttribute("y")||0),an=t.getAttribute("text-anchor");
    const w=fs*1.15,i=document.createElementNS("http://www.w3.org/2000/svg","image");
    i.setAttribute("href",src(s));i.setAttribute("width",w);i.setAttribute("height",w);
    i.setAttribute("x",an==="middle"?x-w/2:(an==="end"?x-w:x));i.setAttribute("y",y-w*.85);
    if(t.getAttribute("class"))i.setAttribute("class",t.getAttribute("class"));if(t.getAttribute("style"))i.setAttribute("style",t.getAttribute("style"));
    t.replaceWith(i);return true;}
  function run(root){
    if(!root)return;
    if(root.nodeType===3){fix(root);return;}
    if(root.nodeType!==1||SKIP[root.nodeName])return;
    if(root.namespaceURI==="http://www.w3.org/2000/svg"){root.querySelectorAll?(root.nodeName==="text"?[root]:root.querySelectorAll("text")).forEach(svgText):0;return;}
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode;if(!p||SKIP[p.nodeName]||p.closest&&p.closest("svg"))return 2;return TEST.test(n.nodeValue)?1:2;}});
    const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(fix);
    root.querySelectorAll&&root.querySelectorAll("svg text").forEach(svgText);
  }
  function fix(n){const v=n.nodeValue;if(!v||!TEST.test(v))return;const p=n.parentNode;if(!p||SKIP[p.nodeName])return;
    if(p.namespaceURI==="http://www.w3.org/2000/svg"){if(p.nodeName==="text")svgText(p);return;}
    const f=document.createDocumentFragment();let last=0;v.replace(RE,(m,_,i)=>{if(i>last)f.appendChild(document.createTextNode(v.slice(last,i)));
      const im=document.createElement("img");im.className="emo";im.src=src(m);im.alt=m;im.draggable=false;f.appendChild(im);last=i+m.length;return m;});
    if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));p.replaceChild(f,n);}
  let q=[],sch=false;
  const flush=()=>{sch=false;const L=q;q=[];L.forEach(run);};
  const mo=new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==="characterData")q.push(m.target);else m.addedNodes.forEach(n=>q.push(n));});if(!sch){sch=true;requestAnimationFrame(flush);}});
  const start=()=>{run(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true});};
  if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
})();
/* --- 반짝 피규어 캐릭터: three.js로 한 번 그려 두고(캐시) 그림으로 씀. 준비 전에는 예전 그림이 보여요 --- */
window.FIG=window.FIG||(function(){
  const W=128,H=192,cache={},opts={},queue=[];let T=null,R=null,state=0;
  const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return "f"+(h>>>0).toString(36);};
  const img=(u,b)=>`<image href="${u}" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}"/>`;
  function load(){if(state)return;state=1;try{const t=document.createElement("canvas").getContext("webgl");if(!t){state=3;return;}}catch(e){state=3;return;}
    const s=document.createElement("script");s.src="three.min.js";s.onload=()=>{try{T=window.THREE;R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(2);R.setSize(W,H);R.setClearColor(0x000000,0);R.outputColorSpace=T.SRGBColorSpace;state=2;pump();}catch(e){state=3;}};s.onerror=()=>{state=3;};document.head.appendChild(s);}
  let busy=false;
  function pump(){if(busy||state!==2)return;busy=true;const step=()=>{const k=queue.shift();if(!k){busy=false;return;}
      try{cache[k]=bake(opts[k]);document.querySelectorAll('[data-fk="'+k+'"]').forEach(g=>{const b=g.getAttribute("data-bx").split(",").map(Number);g.innerHTML=img(cache[k],b);});}catch(e){}
      setTimeout(step,0);};step();}
  function bake(o){
    const sc=new T.Scene(),cam=new T.PerspectiveCamera(22,W/H,.1,50);cam.position.set(1.6,.55,11.2);cam.lookAt(0,-.1,0);
    sc.add(new T.HemisphereLight(0xffffff,0xffe6ee,.95));const d=new T.DirectionalLight(0xffffff,2);d.position.set(3,5,4);sc.add(d);const d2=new T.DirectionalLight(0xffffff,.7);d2.position.set(-4,2,3);sc.add(d2);
    const M=c=>new T.MeshPhysicalMaterial({color:c,roughness:.3,clearcoat:1,clearcoatRoughness:.15});
    const g=new T.Group();sc.add(g);
    const add=(geo,c,p,s,r)=>{const m=new T.Mesh(geo,typeof c==="object"?c:M(c));m.position.set(p[0],p[1],p[2]);if(s)m.scale.set(s[0],s[1],s[2]);if(r)m.rotation.set(r[0],r[1],r[2]);g.add(m);return m;};
    const sph=(r,a,b)=>new T.SphereGeometry(r,40,28,0,Math.PI*2,a||0,b||Math.PI);
    const of=o.of||0,isCoat=o.coat&&!of;let skin=o.skin||"#ffd9c2",hc=o.hc||"#3a2722",top=o.coat?"#ffffff":(o.shirt||"#5aa9e6"),inner=o.inner||(o.coat?(o.shirt&&o.shirt!=="#ffffff"?o.shirt:"#ff9ec0"):top),pants=o.pants||(o.coat?skin:"#56657a");
    /* 2026-12 옷 갈아입기: 1 수술복 2 간호사복 3 원피스 4 산타 옷 */
    if(of===1){top="#62c3ad";pants="#62c3ad";}if(of===2){top="#ffc0d4";pants=skin;}if(of===3){top=inner;pants=skin;}if(of===4){top="#e2443c";pants="#e2443c";}
    /* 2026-12-24 도감 선물 옷: 5 꽃 드레스 6 공주 드레스 7 구급대원 8 우주복 9 발레복 10 한복 11 무지개 원피스 */
    if(of>=5){top={5:"#ffc4dc",6:"#b79cf0",7:"#f2702e",8:"#f2f6fb",9:"#ffa9c9",10:"#ffe08a",11:"#ff8fb0"}[of]||top;pants=of===7?"#2c3a55":of===8?"#f2f6fb":of===9?"#ffe4ee":skin;}
    const star=(r,c,p,rot)=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.PI/2,q=i%2?r*.48:r;s[i?"lineTo":"moveTo"](Math.cos(a)*q,Math.sin(a)*q);}return add(new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelSize:.03,bevelThickness:.03}),c,p,null,rot);};
    const flower=(p,c,k)=>{k=k||1;for(let i=0;i<5;i++){const a=i/5*Math.PI*2;add(sph(.08*k),c,[p[0]+Math.cos(a)*.1*k,p[1]+Math.sin(a)*.1*k,p[2]]);}add(sph(.07*k),"#ffd24d",[p[0],p[1],p[2]+.06*k]);};
    const heart=(k,c,p)=>{const s=new T.Shape();s.moveTo(0,-.5);s.bezierCurveTo(-.9,.1,-.5,.75,0,.32);s.bezierCurveTo(.5,.75,.9,.1,0,-.5);return add(new T.ExtrudeGeometry(s,{depth:.25,bevelEnabled:true,bevelSize:.06,bevelThickness:.06}),c,p,[k,k,k]);};
    const by=-1.05,hy=.62;
    add(new T.CylinderGeometry(.5,.74,1.15,32),top,[0,by,0]);
    if(isCoat)add(new T.CylinderGeometry(.16,.28,1.1,24),inner,[0,by,.42],[1,1,.42]);
    if(of===1)add(new T.ConeGeometry(.2,.32,3),"#4aa891",[0,by+.42,.47],[1,1,.3],[0,0,Math.PI]);
    if(of===2||of===3)add(new T.CylinderGeometry(.66,1.02,.55,40),top,[0,by-.42,0]);
    if(of===2){add(new T.BoxGeometry(.5,.12,.06),"#ffffff",[0,by+.2,.55]);add(new T.BoxGeometry(.12,.5,.06),"#ffffff",[0,by+.2,.55]);}
    if(of===3){add(new T.TorusGeometry(.62,.05,8,40),"#ffffff",[0,by-.12,0],null,[Math.PI/2,0,0]);add(sph(.1),"#ffffff",[0,by+.25,.55]);}
    if(of===4){add(new T.TorusGeometry(.76,.12,10,40),"#ffffff",[0,by-.55,0],null,[Math.PI/2,0,0]);add(new T.TorusGeometry(.66,.07,8,40),"#2b2a33",[0,by-.12,0],null,[Math.PI/2,0,0]);add(new T.BoxGeometry(.24,.2,.08),"#f3c24b",[0,by-.12,.68]);[.15,.4].forEach(y=>add(sph(.06),"#ffffff",[0,by+y,.53]));}
    if(of===5){add(new T.CylinderGeometry(.6,1.12,.75,40),top,[0,by-.36,0]);add(new T.TorusGeometry(1.1,.06,8,48),"#ffffff",[0,by-.72,0],null,[Math.PI/2,0,0]);for(let i=0;i<9;i++){const a=i/9*Math.PI*2;flower([Math.sin(a)*1.02,by-.55,Math.cos(a)*1.02],i%2?"#ff7fa8":"#ffffff");}flower([0,by+.28,.56],"#ff7fa8");}
    if(of===6){add(new T.CylinderGeometry(.52,1.28,1,48),top,[0,by-.42,0]);add(new T.TorusGeometry(1.27,.07,8,56),"#f3c24b",[0,by-.9,0],null,[Math.PI/2,0,0]);add(new T.TorusGeometry(.56,.06,8,40),"#f3c24b",[0,by+.05,0],null,[Math.PI/2,0,0]);[-1,1].forEach(k=>add(sph(.27),"#d9c8ff",[k*.56,by+.36,0]));heart(.22,"#ff6fa5",[0,by+.3,.5]);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;add(sph(.06),"#fff3b8",[Math.sin(a)*.95,by-.45,Math.cos(a)*.95]);}}
    if(of===7){[-.32,.02].forEach(y=>add(new T.TorusGeometry(y<0?.71:.65,.055,8,40),"#eef7a6",[0,by+y,0],null,[Math.PI/2,0,0]));add(new T.CylinderGeometry(.16,.16,.06,24),"#ffffff",[.24,by+.3,.52],null,[Math.PI/2,0,0]);add(new T.BoxGeometry(.18,.06,.05),"#e2443c",[.24,by+.3,.57]);add(new T.BoxGeometry(.06,.18,.05),"#e2443c",[.24,by+.3,.57]);}
    if(of===8){add(new T.TorusGeometry(.5,.12,12,40),"#5aa9e6",[0,by+.56,0],null,[Math.PI/2,0,0]);add(new T.BoxGeometry(.6,.36,.14),"#cfd9e6",[0,by+.05,.6]);["#e2443c","#f3c24b","#3fb58f"].forEach((c,i)=>add(sph(.065),c,[-.18+i*.18,by+.08,.69]));star(.1,"#5aa9e6",[.28,by+.38,.5]);add(new T.TorusGeometry(.73,.06,8,40),"#5aa9e6",[0,by-.5,0],null,[Math.PI/2,0,0]);}
    if(of===9){const tu=c=>new T.MeshPhysicalMaterial({color:c,roughness:.5,transparent:true,opacity:.82,side:T.DoubleSide});add(new T.CylinderGeometry(.62,1.32,.16,48,1,true),tu("#ffd3e3"),[0,by-.2,0]);add(new T.CylinderGeometry(.62,1.22,.26,48,1,true),tu("#ffb9d3"),[0,by-.28,0]);add(new T.CylinderGeometry(.62,1.08,.36,48,1,true),tu("#ffe6ef"),[0,by-.36,0]);add(new T.TorusGeometry(.62,.05,8,40),"#ffffff",[0,by-.1,0],null,[Math.PI/2,0,0]);}
    if(of===10){add(new T.CylinderGeometry(.56,1.2,1.12,48),"#e2446b",[0,by-.36,0]);add(new T.CylinderGeometry(.5,.62,.5,32),"#ffe08a",[0,by+.33,0]);[-1,1].forEach(k=>add(new T.BoxGeometry(.1,.5,.05),"#ffffff",[k*.12,by+.36,.56],null,[-.12,0,k*.42]));add(new T.BoxGeometry(.12,.75,.05),"#3b6fd8",[.1,by-.12,.78],null,[-.35,0,.1]);add(new T.BoxGeometry(.12,.6,.05),"#3b6fd8",[-.07,by-.06,.76],null,[-.35,0,-.12]);for(let i=0;i<7;i++){const a=(i-3)*.38;flower([Math.sin(a)*1.12,by-.72,Math.cos(a)*1.12],"#ffd9e4",.8);}}
    if(of===11)["#ff6b6b","#ffa94d","#ffe066","#69db7c","#4dabf7","#b197fc"].forEach((c,i)=>add(new T.CylinderGeometry(.6+i*.1,.7+i*.1,.15,48),c,[0,by-.02-i*.135,0]));
    /* 특별 소품: 1 요정 날개 2 나비 날개 3 요술봉 4 하트 가방 5 진주 목걸이 6 망토 */
    const sp=o.sp||0;
    if(sp===1||sp===2){const wm=c=>new T.MeshPhysicalMaterial({color:c,roughness:.15,transparent:true,opacity:sp===1?.72:.95,clearcoat:1});[-1,1].forEach(k=>{add(sph(.62),wm(sp===1?"#bfeaff":"#ff9a3d"),[k*.92,by+.5,-.55],[.62,1.05,.1],[0,0,-k*.6]);add(sph(.45),wm(sp===1?"#e6d5ff":"#ffc94d"),[k*.95,by-.28,-.55],[.7,.95,.1],[0,0,k*.75]);if(sp===2){add(sph(.16),"#7a3fa0",[k*1.08,by+.66,-.48],[1,1.2,.3]);add(sph(.11),"#7a3fa0",[k*1.03,by-.3,-.48],[1,1,.3]);}else add(sph(.06),"#ffffff",[k*1.1,by+.72,-.47]);});}
    if(sp===3){add(new T.CylinderGeometry(.045,.045,.95,12),"#ffffff",[.95,by+.02,.2],null,[0,0,-.25]);star(.27,"#ffd24d",[1.08,by+.55,.17],[0,0,-.2]);}
    if(sp===4){heart(.52,"#ff6fa5",[.62,by-.42,.55]);add(new T.TorusGeometry(.62,.03,8,40,Math.PI),"#e24a80",[.1,by-.1,.42],[1,1.1,1],[0,0,-.5]);}
    if(sp===5)for(let i=0;i<13;i++){const a=(i-6)*.24;add(sph(.075),"#fffaf2",[Math.sin(a)*.56,by+.46-Math.cos(a)*.16,Math.cos(a)*.5]);}
    if(sp===6){add(new T.CylinderGeometry(.5,1.15,1.35,40,1,true,Math.PI*.55,Math.PI*.9),new T.MeshPhysicalMaterial({color:"#d6336c",roughness:.4,clearcoat:.6,side:T.DoubleSide}),[0,by-.08,-.05]);add(sph(.1),"#f3c24b",[0,by+.52,.46]);}
    if(o.belly)add(sph(.48),top,[0,by-.1,.32],[1,.9,.8]);
    const arm=new T.CapsuleGeometry(.15,.5,8,16);add(arm,top,[-.64,by+.05,0],null,[0,0,.33]);add(arm,top,[.64,by+.05,0],null,[0,0,-.33]);
    add(sph(.14),skin,[-.79,by-.28,0]);add(sph(.14),skin,[.79,by-.28,0]);
    const leg=new T.CylinderGeometry(.14,.14,.38,16);add(leg,pants,[-.22,by-.74,0]);add(leg,pants,[.22,by-.74,0]);
    add(sph(.19),o.coat?"#e8688a":"#3b3f4a",[-.22,by-.95,.06],[1,.6,1.3]);add(sph(.19),o.coat?"#e8688a":"#3b3f4a",[.22,by-.95,.06],[1,.6,1.3]);
    if(o.acc===4){add(new T.TorusGeometry(.46,.15,12,32),"#e8504f",[0,by+.58,0],null,[Math.PI/2,0,0]);add(new T.BoxGeometry(.24,.55,.1),"#e8504f",[.25,by+.25,.52],null,[0,0,.12]);add(new T.BoxGeometry(.25,.07,.11),"#3fb58f",[.27,by+.15,.53],null,[0,0,.12]);}
    if(o.acc===1){add(new T.TorusGeometry(.3,.035,8,32,Math.PI),"#7d8ea3",[0,by+.42,.36],null,[0,0,Math.PI]);add(sph(.08),"#9aa9ba",[0,by+.05,.5]);}
    add(sph(1.05),skin,[0,hy,0]);
    const hs=o.hs==null?4:o.hs;
    add(sph(1.1,0,Math.PI*.5),hc,[0,hy+.02,-.02],null,[-.55,0,0]);add(sph(1.07),hc,[0,hy-.05,-.22],[1,1,.9]);
    if(hs===0){add(sph(.42),hc,[-.86,hy-.35,-.05],[.75,1.15,.8]);add(sph(.42),hc,[.86,hy-.35,-.05],[.75,1.15,.8]);}
    if(hs===1){add(new T.CapsuleGeometry(.62,1.1,8,20),hc,[0,hy-.75,-.55],[1.25,1,.6]);add(sph(.4),hc,[-.86,hy-.4,-.05],[.7,1.3,.8]);add(sph(.4),hc,[.86,hy-.4,-.05],[.7,1.3,.8]);}
    if(hs===2){[-1,1].forEach(k=>{add(sph(.3),hc,[k*1.08,hy-.45,-.12],[.85,1.3,.85]);add(sph(.1),"#ff6fa5",[k*1.0,hy-.05,-.05]);});}
    if(hs===3){add(new T.CapsuleGeometry(.24,.7,8,16),hc,[0,hy+.2,-1.05],null,[-.5,0,0]);add(sph(.1),"#ff6fa5",[0,hy+.62,-.85]);}
    if(hs===5){for(let i=0;i<14;i++){const a=i/14*Math.PI*2;add(sph(.3),hc,[Math.cos(a)*1.0,hy+.15+Math.sin(a)*.75,-.25+Math.abs(Math.sin(a))*-.1]);}[[-.5,1.05],[0,1.15],[.5,1.05]].forEach(p=>add(sph(.3),hc,[p[0],hy+p[1]-.1,.35]));}
    if(hs===6){add(sph(.42),hc,[0,hy+1.12,-.15]);add(new T.TorusGeometry(.3,.07,8,24),"#ff6fa5",[0,hy+.86,-.12],null,[Math.PI/2,0,0]);}
    if(o.acc===3||(o.long&&o.acc==null)){add(new T.ConeGeometry(.2,.34,24),"#e8688a",[.44,hy+.95,.2],null,[0,0,Math.PI/2]);add(new T.ConeGeometry(.2,.34,24),"#e8688a",[.74,hy+.88,.2],null,[0,0,-Math.PI/2]);add(sph(.09),"#ff9ec0",[.59,hy+.92,.22]);}
    /* 모자: 1 산타 2 간호사 3 수술 4 왕관 5 털모자 */
    const ht=o.hat||0;
    if(ht===1){const c=add(new T.ConeGeometry(.82,1.35,36),"#e2443c",[.12,hy+1.28,-.05],null,[0,0,-.32]);add(new T.TorusGeometry(.92,.2,14,40),"#ffffff",[0,hy+.72,-.02],[1,1,1],[Math.PI/2-.08,0,0]);add(sph(.22),"#ffffff",[.55,hy+1.86,-.05]);}
    if(ht===2){add(new T.BoxGeometry(1.05,.42,.22),"#ffffff",[0,hy+1.02,.32],null,[-.35,0,0]);add(new T.BoxGeometry(.28,.08,.04),"#e8504f",[0,hy+1.05,.46],null,[-.35,0,0]);add(new T.BoxGeometry(.08,.28,.04),"#e8504f",[0,hy+1.05,.46],null,[-.35,0,0]);}
    if(ht===3){add(sph(1.15,0,Math.PI*.52),"#62c3ad",[0,hy+.06,-.04],null,[-.4,0,0]);add(new T.TorusGeometry(1.06,.07,8,40),"#4aa891",[0,hy+.35,.12],null,[Math.PI/2-.4,0,0]);}
    if(ht===4){add(new T.CylinderGeometry(.62,.58,.38,8,1,true),new T.MeshPhysicalMaterial({color:"#f3c24b",metalness:.6,roughness:.25,clearcoat:1,side:T.DoubleSide}),[0,hy+1.12,0]);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;add(new T.ConeGeometry(.1,.26,12),"#f3c24b",[Math.cos(a)*.6,hy+1.43,Math.sin(a)*.6]);}add(sph(.11),"#e8504f",[0,hy+1.12,.62]);}
    if(ht===5){const bc=o.inner||"#8ec5ff";add(sph(1.14,0,Math.PI*.5),bc,[0,hy+.08,-.02],null,[-.3,0,0]);add(new T.TorusGeometry(1.06,.16,12,40),"#ffffff",[0,hy+.3,.1],null,[Math.PI/2-.3,0,0]);add(sph(.3),"#ffffff",[0,hy+1.28,-.25]);}
    /* 도감 선물 모자: 6 화관 7 토끼 귀 8 고양이 귀 9 유니콘 뿔 10 왕리본 11 티아라 12 구급 헬멧 */
    if(ht===6){add(new T.TorusGeometry(1,.07,8,48),"#6fbf73",[0,hy+.55,-.02],null,[Math.PI/2-.3,0,0]);for(let i=0;i<11;i++){const a=i/11*Math.PI*2;flower([Math.sin(a)*1.03,hy+.57+Math.cos(a)*.3*-1+.0,Math.cos(a)*1.0],["#ff8fb0","#ffffff","#c9a7ff","#ffc56b"][i%4],1.25);}}
    if(ht===7)[-1,1].forEach(k=>{add(new T.CapsuleGeometry(.2,.62,8,20),"#ffffff",[k*.42,hy+1.28,-.05],[1,1,.6],[0,0,-k*.16]);add(new T.CapsuleGeometry(.1,.46,8,16),"#ffb3cb",[k*.42,hy+1.27,.07],[1,1,.5],[0,0,-k*.16]);});
    if(ht===8)[-1,1].forEach(k=>{add(new T.ConeGeometry(.34,.6,4),hc,[k*.62,hy+1.02,.0],[1,1,.6],[0,Math.PI/4*0,-k*.32]);add(new T.ConeGeometry(.19,.36,4),"#ffa3bb",[k*.61,hy+1,.17],[1,1,.4],[0,0,-k*.32]);});
    if(ht===9){add(new T.ConeGeometry(.22,1,24),"#ffe08a",[0,hy+1.36,.28],null,[.2,0,0]);[["#ff9ec0",.08],["#8ec5ff",.28],["#b79cf0",.46]].forEach(x=>add(new T.TorusGeometry(.17-x[1]*.2,.035,8,24),x[0],[0,hy+1.0+x[1],.22+x[1]*.2],null,[Math.PI/2+.2,0,0]));[-1,1].forEach(k=>add(new T.ConeGeometry(.17,.36,20),"#ffffff",[k*.55,hy+1.02,.05],null,[0,0,-k*.3]));flower([-.32,hy+.95,.42],"#ff9ec0",1.2);flower([.32,hy+.95,.42],"#c9a7ff",1.2);}
    if(ht===10){[-1,1].forEach(k=>add(new T.ConeGeometry(.42,.68,28),"#ff5c93",[k*.42,hy+1.12,.25],[1,1,.5],[0,0,k*Math.PI/2]));add(sph(.2),"#ff8fb5",[0,hy+1.12,.32]);}
    if(ht===11){add(new T.TorusGeometry(.86,.05,10,48,Math.PI),new T.MeshPhysicalMaterial({color:"#e8edf5",metalness:.6,roughness:.2,clearcoat:1}),[0,hy+.62,.12],null,[-1.15,0,0]);[-.5,-.25,0,.25,.5].forEach((x,i)=>{const h=.42-Math.abs(x)*.45;add(new T.ConeGeometry(.12,h+.1,4),"#eef3fb",[x,hy+.98+h*.3,.62-Math.abs(x)*.25]);add(sph(.07),["#8ec5ff","#ff9ec0","#ff5c93","#ff9ec0","#8ec5ff"][i],[x,hy+1.03+h*.75,.62-Math.abs(x)*.25]);});}
    if(ht===12){add(sph(1.17,0,Math.PI*.5),"#f2702e",[0,hy+.14,-.04],null,[-.22,0,0]);add(new T.TorusGeometry(1.14,.07,8,48),"#ffffff",[0,hy+.24,.02],null,[Math.PI/2-.22,0,0]);add(new T.BoxGeometry(.34,.1,.08),"#ffffff",[0,hy+.86,.9],null,[-.75,0,0]);add(new T.BoxGeometry(.1,.34,.08),"#ffffff",[0,hy+.86,.9],null,[-.75,0,0]);}
    const ex=.32,ey=hy-.13,ez=.98,wb=new T.MeshBasicMaterial({color:0xffffff});
    [-1,1].forEach(k=>{add(sph(.15),"#2a1e1c",[k*ex,ey,ez-.03],[1,1.15,.5]);add(sph(.05),wb,[k*ex-.04,ey+.06,ez+.05]);});
    if(o.sad)[-1,1].forEach(k=>add(new T.BoxGeometry(.24,.05,.05),"#3b2f2f",[k*ex,ey+.27,ez-.06],null,[0,0,k*.35]));
    if(o.acc===2)[-1,1].forEach(k=>add(new T.TorusGeometry(.2,.03,8,24),"#444a55",[k*ex,ey,ez+.06]));
    [-1,1].forEach(k=>add(sph(.14),"#ffa3bb",[k*.55,hy-.36,.8],[1,.55,.35]));
    if(o.mask)add(new T.BoxGeometry(.75,.36,.2),"#bfe3ff",[0,hy-.42,.93]);
    else add(new T.TorusGeometry(.08,.024,6,20,Math.PI),"#c4566e",[0,o.sad?hy-.47:hy-.4,.98],null,[0,0,o.sad?0:Math.PI]);
    const sh=new T.Mesh(new T.CircleGeometry(.95,32),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.14}));sh.rotation.x=-Math.PI/2;sh.position.y=-2.12;sc.add(sh);
    if([1,4,7,9].includes(ht)){g.scale.setScalar(.86);g.position.y=-.29;}
    g.rotation.y=o.ry==null?-.18:o.ry;
    R.render(sc,cam);const u=R.domElement.toDataURL("image/png");
    sc.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material)x.material.dispose();});
    return u;
  }
  /* fb: 준비 전 보일 예전 그림, b: [x,y,w,h] 그림 자리 */
  function wrap(o,b,fb){const s=JSON.stringify(o),k=hash(s);opts[k]=o;
    if(cache[k])return `<g data-fk="${k}" data-bx="${b.join(",")}">${img(cache[k],b)}</g>`;
    if(state!==3){if(!queue.includes(k))queue.push(k);if(state===0)setTimeout(load,300);else setTimeout(pump,30);}
    return `<g data-fk="${k}" data-bx="${b.join(",")}">${fb}</g>`;}
  return {wrap:wrap,ready:()=>state===2};
})();
/* 마을 공통: 복습 · 설명하기 미션 · 몸 미션 */
(function(){
  const g=id=>document.getElementById(id);
  const day=()=>{const n=new Date();return Math.floor((n.getTime()-n.getTimezoneOffset()*60000)/86400000);};
  let M={log:{},rvDay:0,rv:0,talk:{},bodyDay:0,body:0,open:{},newly:"",spent:0,inv:{},park:[]};
  const STEP=40,BLD=[];
  const pts=()=>Object.values(window.PTS||{}).reduce((a,b)=>a+(b||0),0);
  try{window.ARIM_PV=sessionStorage.getItem("arim-pv")==="1"||/[?&#]preview/.test(location.href);}catch(e){}
  const isOpen=k=>!!window.ARIM_PV||k==="home"||k==="a"||"culf".includes(k)&&k.length===1||k==="h"||k==="j"||k==="p"||k==="s"||k==="k"||M.open[k]!==undefined;
  function unlock(){
    const nx=BLD.find(b=>M.open[b.key]===undefined&&!"culf".includes(b.key));if(!nx)return;
    const opened=Object.values(M.open);
    if(!opened.length){M.open[nx.key]=pts();M.newly=nx.key;save();return;}
    if(pts()>=Math.max(...opened)+STEP){M.open[nx.key]=pts();M.newly=nx.key;save();}
  }

  try{const v=JSON.parse(localStorage.getItem("arim-meta")||"null");if(v)M=Object.assign(M,v);}catch(e){}
  const save=()=>{try{localStorage.setItem("arim-meta",JSON.stringify(M));}catch(e){}};
  const BANK={};
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const PR=["기억하고 있었네! 🌟","역시 아림 박사님! 🩺","머릿속에 쏙 들어 있었구나! 🧠","복습 대장이야! 💖"];
  const BODY=["제자리 뛰기 20번을 하고, 가슴에 손을 대서 심장이 얼마나 빨라졌는지 느껴 보기","비누로 손 씻기! '생일 축하 노래'를 두 번 부르는 동안 씻기","숨을 크게 5번 들이쉬고 내쉬면서, 배가 볼록해지는지 손으로 느껴 보기","한 발로 서서 10까지 세기. 반대쪽 발도!","내 몸에서 구부러지는 곳(관절)을 10군데 찾아서 움직여 보기","오늘 먹은 채소와 과일을 세어서 엄마 아빠에게 말하기","엄마나 아빠 가슴에 귀를 대고 심장 소리 듣기","거울을 보면서 윗니, 아랫니, 어금니까지 꼼꼼히 양치하기","물 한 컵을 천천히 마시고, 물이 몸속 어디로 가는지 말해 보기","손목에 손가락을 대고 콩닥콩닥 맥박 찾아보기","기지개를 쭉 켜고, 고양이처럼 등을 둥글게 말았다 펴기 5번","눈을 감고 한 발로 서 보기. 눈을 떴을 때와 무엇이 다른지 말하기","엄마 아빠와 손바닥 밀기 놀이 하고, 어느 근육에 힘이 들어갔는지 찾기","먼 곳(창밖)을 20초 동안 바라보며 눈 쉬게 하기"];
  function hold(btn,cb){let t=null;const stop=()=>{clearTimeout(t);t=null;btn.classList.remove("holding");};
    btn.addEventListener("pointerdown",e=>{e.preventDefault();btn.classList.add("holding");t=setTimeout(()=>{stop();SFX("stamp");cb();},1500);});
    ["pointerup","pointerleave","pointercancel"].forEach(ev=>btn.addEventListener(ev,stop));
    btn.addEventListener("contextmenu",e=>e.preventDefault());}
  function getQ(id){const b=BANK[id.split(":")[0]];return b?b(id):null;}
  function cands(){
    const t=day(),a=[];
    for(const id in M.log){const e=M.log[id];if(e.d>=t||!getQ(id))continue;
      let pr=-1;
      if(e.w>0&&(!e.r||t-e.r>=2))pr=0; else if(!e.r)pr=1; else if(t-e.r>=7&&(e.n||0)<3)pr=2;
      if(pr>=0)a.push([pr,-e.d,Math.random(),id]);}
    a.sort((x,y)=>x[0]-y[0]||x[1]-y[1]||x[2]-y[2]);
    return a.slice(0,3).map(x=>x[3]);
  }
  /* 복습 */
  let R=null;
  function openReview(){const ids=cands();if(!ids.length)return;R={ids,i:0,w:0};g("rv").classList.add("on");drawR();}
  function drawR(){
    const c=g("rvc");
    if(R.i>=R.ids.length){
      M.rvDay=day();M.rv++;save();SFX("fanfare");
      c.innerHTML=`<h2>🔁 복습 완료!</h2><div class="qq">어제까지 배운 걸 잘 기억하고 있어요.<br>복습 별 ⭐ 하나를 받았어요!</div><button class="hbtn" id="rvClose">마을로 가기 🏘️</button>`;
      g("rvClose").onclick=()=>{g("rv").classList.remove("on");R=null;homeDraw();};return;}
    const id=R.ids[R.i],it=getQ(id),q=it.q;R.w=0;
    c.innerHTML=`<h2>🔁 오늘의 복습 ${R.i+1} / ${R.ids.length}</h2><div class="lab">${it.label}에서 배웠어요</div><div class="qq">${q[0]}</div>
      <div class="opts">${shuffle([1,2,3]).map(k=>`<button class="opt" data-k="${k}">${q[k]}</button>`).join("")}</div>
      <div class="msg" id="rvmsg"></div>
      <div class="ans" id="rvans"><div class="pr"></div><p>${q[4]}</p><button class="btn" id="rvNext">${R.i+1<R.ids.length?"다음 문제 →":"복습 끝내기 ⭐"}</button></div>
      <button class="skip" id="rvSkip">나중에 하기</button>`;
    g("rvSkip").onclick=()=>{g("rv").classList.remove("on");R=null;homeDraw();};
    g("rvNext").onclick=()=>{R.i++;drawR();};
    c.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
      if(b.classList.contains("wrong")||b.classList.contains("right"))return;
      const e=M.log[id];
      if(b.dataset.k==="1"){
        b.classList.add("right");c.querySelectorAll(".opt").forEach(x=>{if(x!==b)x.remove();});
        e.r=day();e.n=R.w?0:(e.n||0)+1;if(!R.w&&e.w>0)e.w--;save();
        g("rvmsg").textContent="";g("rvSkip").style.display="none";
        const a=g("rvans");a.querySelector(".pr").textContent=R.w?"이제 알았지? 다음에 또 만나자! 💪":PR[Math.floor(Math.random()*PR.length)];a.classList.add("show");
      }else{R.w++;e.w=(e.w||0)+1;save();b.classList.add("wrong");g("rvmsg").textContent="음, 다시 떠올려 볼까? 💭";}
    });
  }
  /* 설명하기 미션 */
  function openTalk(k,name,prompts,cb){
    const c=g("tkc");
    c.innerHTML=`<h2>🗣️ 설명하기 미션</h2><div class="lab">${name}</div>
      <div class="qq">오늘 배운 걸 엄마 아빠에게 선생님처럼 설명해 줘!</div>
      <ul>${prompts.map(p=>`<li>${p}</li>`).join("")}<li>제일 신기했던 건 뭐였어?</li></ul>
      <button class="holdbtn" id="tkOk"><span>👨‍👩‍👧 설명을 들은 엄마 아빠가 2초 동안 꾹 눌러 주세요</span></button>
      <button class="skip" id="tkSkip">나중에 하기</button>`;
    g("tk").classList.add("on");
    g("tkSkip").onclick=()=>g("tk").classList.remove("on");
    hold(g("tkOk"),()=>{M.talk[k]=day();save();g("tk").classList.remove("on");cb&&cb();homeDraw();});
  }

  /* 꾸미기 가게와 공원 */
  const SHOP=[["flower","🌷","꽃밭",4],["tree","🌳","나무",5],["bench","🪑","쉼터 벤치",6],["lamp","💡","가로등",8],["balloon","🚰","음수대",8],["post","🧼","손 씻는 곳",10],["bike","🚲","자전거",10],["duck","🦆","오리 연못",12],["dog","🐕","산책 강아지",15],["cat","🏃","운동 트랙",18],["fountain","⛲","분수",20],["bus","🚌","건강 검진 버스",20],["play","🛝","놀이터",25],["tent","❤️‍🩹","심장 충격기",25],["amb","🚑","구급차",30],["cafe","🩸","헌혈 버스",35],["heli","🚁","닥터 헬기",40],["wheel","🧘","체조 광장",45],["rainbow","🌈","무지개",50]];
  const SI=Object.fromEntries(SHOP.map(x=>[x[0],x])),SLOTS=15;
  [["pet_chick","병아리",25],["pet_ham","햄스터",25],["pet_dog","강아지",30],["pet_cat","고양이",30],["pet_rab","토끼",35],["pet_panda","판다",45]].forEach(p=>{SI[p[0]]=[p[0],"🐾",p[1],p[2],"pet"];});
  const bal=()=>pts()-(M.spent||0);
  const placed=id=>M.park.filter(x=>x===id).length,spare=id=>(M.inv[id]||0)-placed(id);
  const three=(ans,c)=>{const r=[ans];for(const v of shuffle(c)){if(v>=0&&!r.includes(v))r.push(v);if(r.length===3)break;}let k=1;while(r.length<3){if(!r.includes(ans+k))r.push(ans+k);k++;}return shuffle(r);};
  (window.PLN=window.PLN||{}).s="shop";(window.PBG=window.PBG||{}).s="#fff0cf";
  const sp=document.createElement("div");sp.className="place";sp.id="ps";
  sp.innerHTML=`<button class="backhome" onclick="goPlace('a')">← 🏠 아림이 집</button><header class="bh"><h1 style="color:#c98209">🛍️ 꾸미기 가게</h1><img class="banner" src="map/in_shop.webp" alt=""><div class="prog"><span class="rank" id="shBal"></span><span id="shHave"></span></div></header><main><div class="stamps" style="margin:0 0 10px">문제를 풀어 모은 별로 물건을 사서, 마을 공원에 놓아 봐!</div><div class="shopgrid" id="shGrid"></div><div class="stamps" style="margin:18px 0 10px">🐾 아림이를 따라다니는 친구를 데려와 봐!</div><div class="shopgrid" id="shPets"></div></main>`;
  document.body.insertBefore(sp,g("rv"));
  function drawShop(){
    g("shBal").textContent="⭐ 쓸 수 있는 별 "+bal();
    g("shHave").textContent="🎁 가진 물건 "+Object.values(M.inv).reduce((a,b)=>a+b,0)+"개";
    g("shGrid").innerHTML=SHOP.map(x=>`<button class="sitem${bal()<x[3]?" poor":""}" data-id="${x[0]}"><div class="e">${x[1]}</div><div class="n">${x[2]}</div><div class="p">⭐ ${x[3]}</div>${M.inv[x[0]]?`<div class="own">${M.inv[x[0]]}개 있음</div>`:""}</button>`).join("");
    const sb=g("sBal");if(sb)sb.textContent="⭐ 쓸 수 있는 별 "+bal();
    g("shPets").innerHTML=PETS.map(p=>{const own=M.pets&&M.pets[p[0]],act=own&&M.pet===p[0];return `<button class="sitem pet${act?" act":""}${!own&&bal()<p[2]?" poor":""}" data-id="${p[0]}"><svg viewBox="-3 -9 34 37" class="petpic">${petSvg(p[0])}</svg><div class="n">${p[1]}</div><div class="p">${act?"💗 함께 다니는 중":(own?"데려가기":"⭐ "+p[2])}</div></button>`;}).join("");
  }
  g("shPets").addEventListener("click",e=>{const b=e.target.closest(".sitem");if(!b)return;const id=b.dataset.id;
    if(M.pets[id]){M.pet=M.pet===id?"":id;save();SFX("pop");drawShop();}else buy(id);});
  g("shGrid").addEventListener("click",e=>{const b=e.target.closest(".sitem");if(b)buy(b.dataset.id);});
  function buy(id){
    const it=SI[id],P=it[3],B=bal(),c=g("tkc");g("tk").classList.add("on");
    const close=()=>{g("tk").classList.remove("on");drawShop();};
    if(B<P){
      const need=P-B,o=three(need,[need+1,need-1,need+2,P]);
      c.innerHTML=`<h2>${it[1]} ${it[2]}</h2><div class="lab">가격 ⭐ ${P} · 내 별 ⭐ ${B}</div><div class="qq">별이 모자라요!<br><b>몇 개를 더 모아야 살 수 있을까?</b></div><div class="pick3">${o.map(v=>`<button class="opt" data-v="${v}">${v}개</button>`).join("")}</div><div class="msg" id="bmsg"></div><div class="ans" id="bans"><div class="pr">맞아요! ${P} - ${B} = ${need}</div><p>별 ${need}개를 더 모으면 살 수 있어요. 문제를 풀러 가 볼까?</p><button class="btn" id="bok">알겠어요</button></div><button class="skip" id="bskip">닫기</button>`;
      c.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(b.classList.contains("wrong"))return;if(Number(b.dataset.v)===need){b.classList.add("right");g("bans").classList.add("show");g("bmsg").textContent="";}else{b.classList.add("wrong");g("bmsg").textContent="음, 다시 세어 볼까? 💭";}});
      g("bok").onclick=close;g("bskip").onclick=close;return;
    }
    let q,o,ans,ex;
    if(B<=20){ans=B-P;o=three(ans,[ans+1,ans-1,ans+2,P]).map(v=>[v+"개",v===ans]);q=`별 ${B}개 중에서 ${P}개를 쓰면<br><b>몇 개가 남을까?</b>`;ex=`${B} - ${P} = ${ans}`;}
    else if(P<10){ans=10-P;o=three(ans,[ans+1,ans-1,P]).map(v=>[v+"개",v===ans]);q=`별 10개 묶음 하나를 냈어요.<br><b>거스름 별은 몇 개일까?</b>`;ex=`10 - ${P} = ${ans}`;}
    else{const t=Math.floor(P/10),u=P%10,f=(a,b)=>"🔟 묶음 "+a+"개"+(b?" + ⭐ 낱개 "+b+"개":"");
      const cs=[[t,u]];[[u||t+1,t],[t+1,u],[t-1>0?t-1:t+2,u],[t,u+1]].forEach(x=>{if(cs.length<3&&!cs.some(y=>y[0]===x[0]&&y[1]===x[1])&&x[0]>0)cs.push(x);});
      o=shuffle(cs).map(x=>[f(x[0],x[1]),x[0]===t&&x[1]===u]);q=`별 ${P}개를 내려고 해요.<br><b>10개 묶음과 낱개를 어떻게 내면 될까?</b>`;ex=`${P}은 10이 ${t}개`+(u?`, 1이 ${u}개`:"")+"예요.";}
    c.innerHTML=`<h2>${it[1]} ${it[2]} 사기</h2><div class="lab">가격 ⭐ ${P} · 내 별 ⭐ ${B}</div><div class="qq">${q}</div><div class="opts">${o.map((x,i)=>`<button class="opt" data-i="${i}">${x[0]}</button>`).join("")}</div><div class="msg" id="bmsg"></div>
      <div class="ans" id="bans"><div class="pr">계산 성공! ${it[1]} ${it[2]}을(를) 샀어요 🎉</div><p>${ex}</p><button class="btn" id="bpark">${it[4]==="pet"?"마을에서 만나러 가기":"공원에 놓으러 가기"}</button> <button class="btn soft" id="bmore">더 구경하기</button></div><button class="skip" id="bskip">사지 않기</button>`;
    c.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
      if(b.classList.contains("wrong")||g("bans").classList.contains("show"))return;
      if(o[Number(b.dataset.i)][1]){b.classList.add("right");M.spent=(M.spent||0)+P;if(it[4]==="pet"){M.pets[id]=1;M.pet=id;}else M.inv[id]=(M.inv[id]||0)+1;save();SFX("coin");g("bskip").style.display="none";g("bmsg").textContent="";g("bans").classList.add("show");drawShop();}
      else{b.classList.add("wrong");g("bmsg").textContent="음, 다시 계산해 볼까? 💭";}});
    g("bmore").onclick=close;g("bskip").onclick=close;
    g("bpark").onclick=()=>{close();goPlace("home");const pc=g("map");pc&&pc.scrollIntoView({block:"center"});};
  }
  function drawPark(){
    const pc=g("parkCard");if(!pc)return;
    while(M.park.length<SLOTS)M.park.push("");
    const have=SHOP.filter(x=>spare(x[0])>0).length;
    pc.innerHTML=`<h3>🌳 아림 공원</h3>${have?"빈 칸을 눌러서 물건을 놓아 봐!":"가게에서 물건을 사면 여기에 놓을 수 있어요."}<div class="park">${M.park.map((x,i)=>`<button class="slot${x?" full":""}" data-i="${i}">${x&&SI[x]?SI[x][1]:"＋"}</button>`).join("")}</div>`;
    pc.querySelectorAll(".slot").forEach(b=>b.onclick=()=>slot(Number(b.dataset.i)));
  }
  function slot(i){
    const c=g("tkc"),cur=M.park[i],av=SHOP.filter(x=>spare(x[0])>0);g("tk").classList.add("on");
    const close=()=>{g("tk").classList.remove("on");drawMap();};
    c.innerHTML=`<h2>🌳 공원 꾸미기</h2><div class="qq">${cur?"이 자리의 "+SI[cur][1]+" "+SI[cur][2]+"을(를) 바꿀까?":"여기에 무엇을 놓을까?"}</div>
      ${av.length?`<div class="pick3">${av.map(x=>`<button class="opt" data-id="${x[0]}">${x[1]}<div style="font-size:12px">${spare(x[0])}개</div></button>`).join("")}</div>`:`<div class="lab">놓을 수 있는 물건이 없어요.</div>`}
      ${cur?`<button class="btn soft" id="ptake">치우기 (보관함으로)</button>`:""} <button class="btn line" id="pshop">🛍️ 가게 가기</button><button class="skip" id="pskip">닫기</button>`;
    c.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{M.park[i]=b.dataset.id;save();close();});
    const tk=g("ptake");if(tk)tk.onclick=()=>{M.park[i]="";save();close();};
    g("pshop").onclick=()=>{close();goPlace("s");};g("pskip").onclick=close;
  }
  /* ===== 입체 마을 지도 · 캐릭터 · 효과음 ===== */
  /* 효과음 (파일 없이 소리 합성) */
  let AC=null;
  const tone=(f,t0,d,type,v)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type=type||"triangle";o.frequency.value=f;
    gn.gain.setValueAtTime(0,AC.currentTime+t0);gn.gain.linearRampToValueAtTime(v||.16,AC.currentTime+t0+.015);gn.gain.exponentialRampToValueAtTime(.001,AC.currentTime+t0+d);
    o.connect(gn);gn.connect(AC.destination);o.start(AC.currentTime+t0);o.stop(AC.currentTime+t0+d+.03);};
  const SND={ok:()=>{tone(660,0,.12);tone(880,.1,.18);},no:()=>{tone(196,0,.16,"sine",.2);tone(165,.12,.2,"sine",.2);},
    stamp:()=>{tone(120,0,.12,"sine",.3);tone(1047,.1,.25);tone(1319,.22,.3);},fanfare:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,i*.13,.22));tone(1319,.55,.4);},
    coin:()=>{tone(988,0,.08,"square",.08);tone(1319,.07,.22,"square",.08);},pop:()=>{tone(520,0,.07,"sine",.12);},tick:()=>{tone(740,0,.06,"triangle",.1);}};
  let lastS={};
  function SFX(n){if(M.mute||!SND[n])return;const now=Date.now();if(lastS[n]&&now-lastS[n]<180)return;lastS[n]=now;
    try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();}if(AC.state==="suspended")AC.resume();SND[n]();}catch(e){}}
  window.SFX=SFX;
  document.addEventListener("pointerdown",()=>{try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C();}if(AC&&AC.state==="suspended")AC.resume();}catch(e){}},{passive:true});
  function watchSounds(){
    new MutationObserver(ms=>{for(const m of ms){
      if(m.type==="attributes"){const el=m.target,was=(m.oldValue||"").split(" "),has=c=>el.classList.contains(c)&&!was.includes(c);
        if(el.classList.contains("opt")||el.classList.contains("slot")){if(has("right"))SFX("ok");else if(has("wrong"))SFX("no");}
        else if(el.classList.contains("ans")&&has("show"))SFX("ok");
        else if(el.classList.contains("room")&&has("done"))setTimeout(()=>SFX("stamp"),260);
        else if(el.classList.contains("tbtn")){if(has("used"))SFX("tick");else if(has("shake"))SFX("no");}
      }else{
        if(m.target.classList&&m.target.classList.contains("msg")&&m.target.textContent)SFX("no");
        m.addedNodes.forEach(nd=>{if(nd.nodeType===1&&(nd.classList.contains("result")||nd.querySelector&&nd.querySelector(".result")))SFX("ok");});
      }}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class"],attributeOldValue:true});
  }
  function drawSnd(){const b=g("snd");if(b)b.textContent=M.mute?"🔇":"🔊";}
  g("snd").onclick=()=>{M.mute=!M.mute;save();drawSnd();if(!M.mute)SFX("pop");};

  /* 캐릭터 */
  const AV={hair:["단발","긴 머리","양갈래","포니테일","숏컷","곱슬 머리","똥머리"],hc:["#2b2220","#5a3a22","#8a5a33","#c98a4b","#e7c46a","#f29bbd","#7cc4f0"],skin:["#ffe0c7","#f6cfa8","#e8b88f"],coat:["#ff9ec0","#7fd1b9","#8ec5ff","#b79cf0","#ffcf6b","#e8504f","#ffffff"],acc:["없음","청진기","안경","리본","목도리"],of:["👩‍⚕️ 의사 가운","🟢 수술복","💗 간호사복","👗 원피스","🎅 산타 옷","🌸 꽃 드레스","👸 공주 드레스","🚑 구급대원 옷","🚀 우주복","🩰 발레복","🎎 한복","🌈 무지개 원피스"],sp:["없음","🧚 요정 날개","🦋 나비 날개","🪄 요술봉","💗 하트 가방","🤍 진주 목걸이","🦸 망토"],hat:["없음","🎅 산타 모자","➕ 간호사 모자","🟢 수술 모자","👑 왕관","🧶 털모자","💐 꽃 화관","🐰 토끼 귀","🐱 고양이 귀","🦄 유니콘 뿔","🎀 왕리본","💎 티아라","⛑️ 구급 헬멧"]};
  if(!M.av)M.av={hair:0,hc:0,skin:0,coat:0,acc:1};if(M.av.of==null)M.av.of=0;if(M.av.hat==null)M.av.hat=0;if(M.av.sp==null)M.av.sp=0;
  /* 도감 선물 상자에서 나오는 것: 옷 5~, 모자 6~, 특별 소품 1~ */
  const GF0={of:5,hat:6,sp:1},gLock=(k,i)=>GF0[k]!=null&&i>=GF0[k]&&!(window.DEX&&DEX.has&&DEX.has(k+i))&&M.av[k]!==i;
  let AVRY=null;
  function avatar(a,ry){const o={hs:a.hair,hc:AV.hc[a.hc]||AV.hc[0],skin:AV.skin[a.skin],coat:1,inner:AV.coat[a.coat]||AV.coat[0],acc:a.acc};if(a.of)o.of=a.of;if(a.hat)o.hat=a.hat;if(a.sp)o.sp=a.sp;if(ry!=null)o.ry=ry;return FIG.wrap(o,[1.5,-4,57,86],avatarOld(a));}
  function avatarOld(a){
    const H=AV.hc[a.hc],S=AV.skin[a.skin],C=AV.coat[a.coat],S2=shade(S,.88),ln=' stroke="#0000002e" stroke-width=".8"';
    let x=`<ellipse cx="31" cy="81" rx="17" ry="3.2" fill="#000" opacity=".14"/>`;
    if(a.hair===1)x+=`<rect x="14" y="10" width="32" height="40" fill="${H}"${ln}/>`;
    if(a.hair===0)x+=`<rect x="15" y="10" width="30" height="24" fill="${H}"${ln}/>`;
    if(a.hair===2)x+=`<rect x="8" y="16" width="8" height="20" fill="${H}"${ln}/><rect x="44" y="16" width="8" height="20" fill="${H}"${ln}/><rect x="11" y="13" width="5" height="4" fill="#ff6fa5"/><rect x="44" y="13" width="5" height="4" fill="#ff6fa5"/>`;
    if(a.hair===3)x+=`<rect x="43" y="1" width="9" height="21" fill="${H}"${ln}/><rect x="42" y="8" width="4" height="4" fill="#ff6fa5"/>`;
    x+=`<rect x="20.5" y="58" width="9" height="18" fill="${S}"${ln}/><rect x="30.5" y="58" width="9" height="18" fill="${S}"${ln}/><rect x="20.5" y="73" width="9" height="6" fill="#e8688a"/><rect x="30.5" y="73" width="9" height="6" fill="#e8688a"/>
      <rect x="12" y="31" width="8" height="22" fill="#fff"${ln}/><rect x="40" y="31" width="8" height="22" fill="#fff"${ln}/><rect x="12" y="50" width="8" height="5" fill="${S}"/><rect x="40" y="50" width="8" height="5" fill="${S}"/>
      <rect x="20" y="30" width="20" height="30" fill="#fff"${ln}/><rect x="26" y="30" width="8" height="30" fill="${C}"/><rect x="20" y="56" width="20" height="4" fill="${C}"/>
      <path d="M17 8L22 3H48L43 8z" fill="${H}"${ln}/><path d="M43 8L48 3V25L43 30z" fill="${S2}"${ln}/><path d="M43 8L48 3V12L43 17z" fill="${H}"/>
      <rect x="17" y="8" width="26" height="22" fill="${S}"${ln}/><rect x="17" y="8" width="26" height="7" fill="${H}"/>`;
    if(a.hair<2)x+=`<rect x="17" y="15" width="4" height="${a.hair?15:13}" fill="${H}"/><rect x="39" y="15" width="4" height="${a.hair?15:13}" fill="${H}"/>`;
    else x+=`<rect x="17" y="15" width="3.5" height="4" fill="${H}"/><rect x="39.5" y="15" width="3.5" height="4" fill="${H}"/>`;
    x+=`<rect x="22" y="18" width="5" height="5" fill="#fff"/><rect x="33" y="18" width="5" height="5" fill="#fff"/><rect x="23.7" y="19" width="3.3" height="4" fill="#3b2f2a"/><rect x="33" y="19" width="3.3" height="4" fill="#3b2f2a"/>
      <rect x="18.5" y="23.5" width="4" height="3" fill="#ffb3a0" opacity=".75"/><rect x="37.5" y="23.5" width="4" height="3" fill="#ffb3a0" opacity=".75"/>
      <rect x="27" y="25.5" width="6" height="2" fill="#d65d5a"/><rect x="25" y="24" width="2" height="2" fill="#d65d5a"/><rect x="33" y="24" width="2" height="2" fill="#d65d5a"/>`;
    if(a.acc===1)x+=`<path d="M24 31v13h12v-13" fill="none" stroke="#5f6b7a" stroke-width="2"/><rect x="27.5" y="44" width="5" height="5" fill="#9aa5b1" stroke="#5f6b7a"/>`;
    if(a.acc===2)x+=`<rect x="20.7" y="16.7" width="7.6" height="7.6" fill="none" stroke="#444" stroke-width="1.3"/><rect x="31.7" y="16.7" width="7.6" height="7.6" fill="none" stroke="#444" stroke-width="1.3"/><path d="M28.3 20.5h3.4" stroke="#444" stroke-width="1.3"/>`;
    if(a.acc===3)x+=`<rect x="31" y="2" width="5" height="7" fill="#ff6fa5"/><rect x="39" y="2" width="5" height="7" fill="#ff6fa5"/><rect x="36" y="4" width="3" height="3.5" fill="#e84d8a"/>`;
    return x;
  }
  /* 따라다니는 친구 */
  const PETS=[["pet_chick","병아리",25],["pet_ham","햄스터",25],["pet_dog","강아지",30],["pet_cat","고양이",30],["pet_rab","토끼",35],["pet_panda","판다",45]];
  const PETL={pet_dog:{b:"#c98a4b",d:"#8a5a33",m:"#f3dcc0",ear:"flop",tail:"up"},pet_cat:{b:"#f2b84b",d:"#c9862a",m:"#fff3dc",ear:"up",tail:"long"},pet_rab:{b:"#ffffff",d:"#f2c6d6",m:"",ear:"long",tail:"puff",nose:"#f08aa6"},pet_chick:{b:"#ffd94a",d:"#f2a93b",m:"",ear:"none",tail:"none",beak:1},pet_ham:{b:"#f6d7a8",d:"#e2a86b",m:"#ffffff",ear:"round",tail:"none"},pet_panda:{b:"#ffffff",d:"#33302e",m:"",ear:"round",tail:"none",patch:1}};
  if(!M.pets)M.pets={};
  function petSvg(id){
    const p=PETL[id];if(!p)return "";const ln=' stroke="#0000002e" stroke-width=".6"',wh=p.b==="#ffffff",b2=wh?"#e9e9ee":shade(p.b,.84),lg=p.patch?p.d:b2;
    let s=`<ellipse cx="14" cy="25.5" rx="12" ry="2.2" fill="#000" opacity=".14"/>`;
    if(p.tail==="up")s+=`<rect x="0.5" y="8" width="3.5" height="7" fill="${p.d}"${ln}/>`;
    if(p.tail==="long")s+=`<rect x="0" y="4" width="3" height="12" fill="${p.d}"${ln}/><rect x="0" y="4" width="6" height="3" fill="${p.d}"/>`;
    if(p.tail==="puff")s+=`<rect x="0.5" y="13" width="4" height="4" fill="#fff"${ln}/>`;
    s+=`<rect x="5" y="20" width="4.5" height="5" fill="${lg}"${ln}/><rect x="13.5" y="20" width="4.5" height="5" fill="${lg}"${ln}/><rect x="3" y="12" width="17" height="10" fill="${p.b}"${ln}/>`;
    if(p.patch)s+=`<rect x="3" y="12" width="5" height="10" fill="${p.d}"/><rect x="14" y="12" width="6" height="10" fill="${p.d}"/>`;
    if(p.beak)s+=`<rect x="6" y="14" width="8" height="5" fill="${p.d}" opacity=".7"/>`;
    if(p.ear==="long")s+=`<rect x="13" y="-7" width="4.5" height="12" fill="${p.b}"${ln}/><rect x="20" y="-7" width="4.5" height="12" fill="${p.b}"${ln}/><rect x="14.3" y="-5" width="2" height="8" fill="${p.d}"/><rect x="21.3" y="-5" width="2" height="8" fill="${p.d}"/>`;
    if(p.ear==="up")s+=`<rect x="12" y="0" width="4.5" height="5" fill="${p.d}"${ln}/><rect x="20.5" y="0" width="4.5" height="5" fill="${p.d}"${ln}/>`;
    if(p.ear==="round")s+=`<rect x="10.5" y="1" width="4.5" height="4.5" fill="${p.d}"${ln}/><rect x="22" y="1" width="4.5" height="4.5" fill="${p.d}"${ln}/>`;
    s+=`<path d="M12 4L15 1H28L25 4z" fill="${wh?"#f6f6fa":shade(p.b,1.12)}"${ln}/><path d="M25 4L28 1V13L25 16z" fill="${b2}"${ln}/><rect x="12" y="4" width="13" height="12" fill="${p.b}"${ln}/>`;
    if(p.ear==="flop")s+=`<rect x="10" y="4" width="3.5" height="9" fill="${p.d}"${ln}/><rect x="23.5" y="4" width="3.5" height="9" fill="${p.d}"${ln}/>`;
    if(p.patch)s+=`<rect x="13.3" y="7.3" width="4.4" height="4.6" fill="${p.d}"/><rect x="19.3" y="7.3" width="4.4" height="4.6" fill="${p.d}"/>`;
    if(p.m)s+=`<rect x="15.5" y="10.5" width="6" height="4.5" fill="${p.m}"/>`;
    s+=`<rect x="14.5" y="8.3" width="2" height="2.6" fill="${p.patch?"#fff":"#2b2220"}"/><rect x="20.5" y="8.3" width="2" height="2.6" fill="${p.patch?"#fff":"#2b2220"}"/>`;
    s+=p.beak?`<rect x="16.5" y="11" width="4" height="2.6" fill="#f08a3c"/>`:`<rect x="17.5" y="11.6" width="2" height="1.6" fill="${p.nose||"#2b2220"}"/>`;
    return s;
  }
  window.AVA={AV:AV,av:()=>M.av,draw:(x,ry)=>avatar(Object.assign({},M.av,x||{}),ry),wear:(k,i)=>{M.av[k]=i;save();try{homeDraw();}catch(e){}}};
  const meSvg=()=>avatar(M.av)+(M.pet&&M.pets[M.pet]?`<g class="petg" transform="translate(52,45) scale(1.25)">${petSvg(M.pet)}</g>`:"");
  function editAvatar(){
    const c=g("tkc");g("tk").classList.add("on");
    const row=(key,label,items,sw)=>`<div class="avrow"><b>${label}</b><div>${items.map((v,i)=>sw?`<button class="sw${M.av[key]===i?" on":""}" data-k="${key}" data-i="${i}" style="background:${v}"></button>`:gLock(key,i)?`<button class="chipb lk" data-lk="1">🔒 ${v.replace(/^\S+ /,"")}</button>`:`<button class="chipb${M.av[key]===i?" on":""}" data-k="${key}" data-i="${i}">${v}</button>`).join("")}</div></div>`;
    const RYS=[-.18,1,2.2,3.14,-2.2,-1];let ri=0;
    const draw=()=>{c.innerHTML=`<h2>🪞 내 캐릭터 꾸미기</h2><div class="avstage"><svg viewBox="-2 -8 62 92" style="width:200px;display:block;margin:0 auto;overflow:visible">${avatar(M.av,RYS[ri%RYS.length])}</svg><button class="avspin" id="avSpin">🔄 빙글 돌려 보기</button></div>
      <div class="avsec">👗 옷</div>${row("of","옷",AV.of)}${row("coat","옷 색",AV.coat,1)}
      <div class="avsec">🎩 머리</div>${row("hat","모자",AV.hat)}${row("hair","머리 모양",AV.hair)}${row("hc","머리 색",AV.hc,1)}
      <div class="avsec">✨ 나머지</div>${row("skin","피부",AV.skin,1)}${row("acc","꾸미기",AV.acc)}${row("sp","특별 소품",AV.sp)}<div class="msg" id="avMsg">🔒 는 도감의 🎁 선물 상자에서 나와요</div>
      <button class="hbtn" id="avOk">완성!</button>`;
      g("avSpin").onclick=()=>{ri++;SFX("tick");draw();};
      c.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{M.av[b.dataset.k]=Number(b.dataset.i);ri=0;save();SFX("tick");const sc=c.scrollTop;draw();c.scrollTop=sc;});
      c.querySelectorAll("[data-lk]").forEach(b=>b.onclick=()=>{SFX("no");const m=g("avMsg");m.classList.remove("shake");void m.offsetWidth;m.classList.add("shake");m.scrollIntoView({block:"center",behavior:"smooth"});});
      g("avOk").onclick=()=>{g("tk").classList.remove("on");SFX("ok");homeDraw();};};
    draw();
  }

  /* 지도 */
  const TW=96,TH=48,OX=392,OY=104,GW=9,GD=8,RX=4,RY=3;
  const MAPN={k:"공부방",h:"대학병원",p:"약국",s:"가게",e:"119",v:"동물병원",f:"식당",c:"보건소",u:"의대",l:"연구소"};
  const pill=(x,y,t,col,lock)=>{const w=t.length*15+(lock?38:22);return `<rect x="${x-w/2}" y="${y-16}" width="${w}" height="22" rx="11" fill="${lock?"#efeae4":"#fff"}" stroke="${col}" stroke-width="1.5"/><text x="${x}" y="${y}" font-size="15" text-anchor="middle" font-family="Jua,sans-serif" fill="${lock?"#8d857c":"#33302e"}">${lock?"🔒 ":""}${t}</text>`;};
  const iso=(x,y)=>[OX+(x-y)*TW/2,OY+(x+y)*TH/2];
  const P=a=>a.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ");
  const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16),c=v=>Math.max(0,Math.min(255,Math.round(v*f)));return "rgb("+c(n>>16)+","+c(n>>8&255)+","+c(n&255)+")";};
  const FIXED={k:{name:"공부방",emoji:"📚",color:"#3d8fd6"},h:{name:"대학병원",emoji:"🏥",color:"#2fa38a"},p:{name:"약국",emoji:"💊",color:"#7c6ee6"},s:{name:"꾸미기 가게",emoji:"🛍️",color:"#e9a01f"}};
  const LOT={h:[0.5,0.35,2,78],c:[2.85,1.8,1,46],p:[0.6,1.8,1,40],u:[5.5,0.4,1,54],l:[7.5,0.4,1,44],e:[5.5,1.8,1,40],v:[7.5,1.8,1,36],f:[0.6,4.5,1,38],s:[2.6,4.5,1,34],k:[2.6,6.25,1,42]};const HOME0=[1.45,7.5];
  const info=k=>FIXED[k]||BLD.find(b=>b.key===k);
  const front=k=>{const L=LOT[k];return iso(L[0]+L[2]*.5,L[1]+1.12);};
  function box(x,y,w,h,col,m,plain){
    m=m||.1;const A=iso(x+m,y+m),B=iso(x+w-m,y+m),C=iso(x+w-m,y+1-m),D=iso(x+m,y+1-m),up=p=>[p[0],p[1]-h];
    const quad=(p0,p1,u0,u1,v0,v1)=>{const L=(u,v)=>[p0[0]+(p1[0]-p0[0])*u,p0[1]+(p1[1]-p0[1])*u-h*v];return P([L(u0,v0),L(u1,v0),L(u1,v1),L(u0,v1)]);};
    const gc=iso(x+w/2,y+.5);
    let s=`<ellipse cx="${gc[0]+6}" cy="${gc[1]+8}" rx="${40*w+8}" ry="${20+4*w}" fill="#000" opacity=".1"/>`;
    s+=`<polygon points="${P([D,C,up(C),up(D)])}" fill="${col}"/><polygon points="${P([C,B,up(B),up(C)])}" fill="${shade(col,.74)}"/>`;
    if(plain){s+=`<polygon points="${P([up(A),up(B),up(C),up(D)])}" fill="${shade(col,1.22)}" stroke="#ffffff88" stroke-width="1.5"/>`;const r0=iso(x+w/2,y+.5);return {s:s,top:[r0[0],r0[1]-h]};}
    /* 받침돌, 층 사이 띠 */
    s+=`<polygon points="${quad(D,C,0,1,0,4/h)}" fill="${shade(col,.6)}"/><polygon points="${quad(C,B,0,1,0,4/h)}" fill="${shade(col,.48)}"/>`;
    const rows=Math.max(1,Math.round(h/22)),cols=w>1?5:2,g0=h>30?.26:0;
    for(let r=0;r<rows;r++){const v0=g0+(1-g0)*(r+.2)/rows,v1=g0+(1-g0)*(r+.72)/rows;
      for(let q=0;q<cols;q++){const u=(q+.2)/cols;s+=`<polygon class="win" style="animation-delay:${(r*3+q)*.7}s" points="${quad(D,C,u,u+.6/cols,v0,v1)}" fill="#fff8d6" stroke="#ffffffcc" stroke-width="1.2"/><polygon points="${quad(D,C,u-.03/cols,u+.63/cols,v0-1.6/h,v0)}" fill="${shade(col,.7)}"/>`;}
      const rc=w>1?2:2;for(let q=0;q<rc;q++){const u=(q+.2)/rc;if(g0||r>0)s+=`<polygon points="${quad(C,B,u,u+.56/rc,v0,v1)}" fill="#fff3c4" stroke="#ffffffaa" stroke-width="1" opacity=".9"/>`;}}
    /* 1층: 가게 창과 문 */
    const dh=Math.min(.24,17/h);
    if(h>30){s+=`<polygon points="${quad(D,C,.08,.92,5/h,dh)}" fill="#cfeaff" stroke="#fff" stroke-width="1.5"/><polygon points="${quad(D,C,.04,.96,dh,dh+5/h)}" fill="#fff" stroke="${shade(col,.7)}" stroke-width="1"/>`;
      for(let q=0;q<(w>1?10:5);q+=2)s+=`<polygon points="${quad(D,C,.04+.92*q/(w>1?10:5),.04+.92*(q+1)/(w>1?10:5),dh,dh+5/h)}" fill="${shade(col,1.1)}"/>`;}
    s+=`<polygon points="${quad(C,B,.3,.7,0,dh*.96)}" fill="#fff"/><polygon points="${quad(C,B,.34,.49,0,dh*.86)}" fill="#9fd0f5"/><polygon points="${quad(C,B,.51,.66,0,dh*.86)}" fill="#9fd0f5"/><polygon points="${quad(C,B,.22,.78,dh,dh+5/h)}" fill="${shade(col,1.25)}" stroke="#fff" stroke-width="1"/>`;
    /* 지붕 난간 */
    const k=.11,A2=iso(x+m+k,y+m+k),B2=iso(x+w-m-k,y+m+k),C2=iso(x+w-m-k,y+1-m-k),D2=iso(x+m+k,y+1-m-k);
    s+=`<polygon points="${P([up(A),up(B),up(C),up(D)])}" fill="${shade(col,1.3)}" stroke="#ffffffaa" stroke-width="1.5"/><polygon points="${P([up(A2),up(B2),up(C2),up(D2)])}" fill="${shade(col,1.08)}"/>`;
    const rc=iso(x+w/2,y+.5);return {s:s,top:[rc[0],rc[1]-h]};
  }
  function roofProp(k,t,b){
    const x=t[0],y=t[1];
    if(k==="h")return `<ellipse cx="${x-30}" cy="${y+4}" rx="24" ry="12" fill="#7d8ea3" stroke="#fff" stroke-width="2"/><text x="${x-30}" y="${y+9}" font-size="15" text-anchor="middle" font-family="Jua,sans-serif" fill="#fff">H</text><path d="M${x+24} ${y+6}v-12M${x+44} ${y+2}v-12" stroke="#8a97a8" stroke-width="3"/><rect x="${x+14}" y="${y-40}" width="40" height="32" rx="7" fill="#fff" stroke="#e8504f" stroke-width="2.5"/><path d="M${x+34} ${y-34}v20M${x+24} ${y-24}h20" stroke="#e8504f" stroke-width="6"/>`;
    return `<path d="M${x-6} ${y+3}v-8M${x+6} ${y+1}v-8" stroke="#8a97a8" stroke-width="2"/><rect x="${x-13}" y="${y-28}" width="26" height="23" rx="6" fill="#fff" stroke="${b.color}" stroke-width="2"/><text x="${x}" y="${y-11}" font-size="15" text-anchor="middle">${b.emoji}</text>`;
  }
  let walking=false;
  /* 그림 지도: 배경(base) + 건물 그림(b_*) + 앞 장식(top) */
  const MW=1672,MH=941;
  const MB={h:[495,3,643,481],p:[48,96,440,295],e:[1281,132,391,258],v:[1251,573,421,295],k:[59,568,460,300]},MHOME=[655,593,460,318];
  const MF={h:[836,452],p:[220,385],e:[1452,385],v:[1432,862],k:[240,862]},MHF=[836,905];
  /* 지도에 그리는 건물은 6개뿐. 의대·연구소·보건소는 병원 별관, 식당·가게는 집 안에서 들어감 */
  /* ❄️ 겨울(12~2월)에는 눈 덮인 지도와 크리스마스 트리 */
  const WIN=[11,0,1].includes(new Date().getMonth()),SEA=WIN?"w_":"";
  const MBW={h:[494,3,647,481],p:[43,85,455,306],e:[1281,124,391,266],v:[1246,561,426,307],k:[54,557,474,311]},MHOMEW=[650,584,474,327];
  const MAPK=["h","p","e","v","k"],INH=["c","u","l"],INA=["f","s"];
  const LBL={h:[700,200],p:[268,150],e:[1476,175],v:[1461,620],k:[289,615]};
  const mfront=k=>MF[k]||MHF;
  const lab2=(x,y,t,col,lock)=>`<g transform="translate(${x},${y}) scale(1.9)">${pill(0,0,t,col,lock)}</g>`;
  const sign=(x,y,e,col)=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="3" rx="36" ry="10" fill="#000" opacity=".16"/><rect x="-6" y="-46" width="12" height="50" rx="3" fill="#8a5a33"/><rect x="-46" y="-108" width="92" height="66" rx="12" fill="#fff7e6" stroke="${col}" stroke-width="6"/><text x="0" y="-60" font-size="42" text-anchor="middle">${e}</text></g>`;
  function drawMap(){
    walking=false;
    const el=g("map");if(!el)return;
    const nx=BLD.find(b=>M.open[b.key]===undefined&&!"culf".includes(b.key));
    const BB=WIN?MBW:MB,HB=WIN?MHOMEW:MHOME;
    let s=`<image href="map/${SEA}base.webp" x="0" y="0" width="${MW}" height="${MH}" preserveAspectRatio="none"/>`;
    const items=[],lab=[],signs=[];
    MAPK.forEach(k=>{const b=info(k);if(!b)return;const open=isOpen(k),sl=open&&!gate(k),B=BB[k],F=MF[k];let gfx,top,d;
      if(B&&open){gfx=`<image href="map/${SEA}b_${k}.webp" x="${B[0]}" y="${B[1]}" width="${B[2]}" height="${B[3]}"/>`;top=LBL[k];d=B[1]+B[3];}
      else{gfx=sign(F[0],F[1]-28,open?b.emoji:"🚧",open?b.color:"#b9b2a9");top=[F[0],F[1]-150];d=F[1];}
      (B&&open&&k!=="s"&&k!=="f"?items:signs).push({d:d,s:`<g class="bd${sl?" slk":""}" data-b="${k}">${gfx}</g>`});
      lab.push(`<g class="bd" data-b="${k}">${lab2(top[0],top[1],MAPN[k],open&&!sl?b.color:"#b9b2a9",!open||sl)}${k===(window.pathCur&&window.pathCur())?`<g class="bob">${lab2(top[0]+30,top[1]-50,"오늘 여기!","#e8504f",false)}</g>`:""}</g>`);
    });
    items.push({d:HB[1]+HB[3],s:`<g class="bd" data-home="1"><image href="map/${SEA}b_home.webp" x="${HB[0]}" y="${HB[1]}" width="${HB[2]}" height="${HB[3]}"/></g>`});
    lab.push(`<g class="bd" data-home="1">${lab2(836,650,"우리 집","#e8688a",false)}</g>`);
    items.sort((a,b)=>a.d-b.d);
    s+=items.map(i=>i.s).join("");
    s+=`<image href="map/${SEA}top.webp" x="0" y="0" width="${MW}" height="${MH}" preserveAspectRatio="none" style="pointer-events:none"/>`+signs.map(i=>i.s).join("");
    /* 공원 칸 */
    while(M.park.length<SLOTS)M.park.push("");
    const PR=[[5,498,86],[5,541,92],[5,584,86]];let pi=0;
    PR.forEach(r=>{for(let j=0;j<r[0]&&pi<SLOTS;j++,pi++){const cx=(WIN?900:836)+(j-(r[0]-1)/2)*(WIN?68:r[2]),cy=r[1],it=M.park[pi]&&SI[M.park[pi]];
      s+=`<g class="pslot" data-slot="${pi}"><ellipse cx="${cx}" cy="${cy}" rx="36" ry="22" fill="${it?"#ffffff00":"#ffffff55"}" stroke="${WIN?"#8fb3d9":"#ffffffcc"}" stroke-width="2.5" stroke-dasharray="${it?"0 99":"7 6"}"/>${it?`<text x="${cx}" y="${cy+12}" font-size="50" text-anchor="middle">${it[1]}</text>`:`<text x="${cx}" y="${cy+9}" font-size="26" text-anchor="middle" fill="#ffffff">＋</text>`}</g>`;}});
    s+=lab.join("");
    const at=M.at&&LOT[M.at]&&isOpen(M.at)?mfront(M.at):MHF;
    s+=`<g id="me" style="transform:translate(${at[0]-34}px,${at[1]-91}px)"><g class="bob"><g transform="scale(1.15)">${meSvg()}</g></g></g>`;
    let fx="";if(WIN){for(let i=0;i<46;i++){const z=4+(i%4)*2.5;fx+=`<i style="left:${(i*37)%100}%;animation-delay:-${(i*0.71)%9}s;animation-duration:${7+(i%5)}s;width:${z}px;height:${z}px"></i>`;}fx=`<div class="snowfx">${fx}</div>`;}
    el.innerHTML=`<div class="mapwrap"><svg viewBox="0 0 ${MW} ${MH}" id="mapsvg" class="pic">${s}</svg>${fx}</div>`;el.scrollLeft=(studied()?at[0]:MF.k[0])/MW*el.scrollWidth-el.clientWidth/2;
    el.querySelectorAll(".bd").forEach(b=>b.onclick=()=>{
      if(b.dataset.home){SFX("pop");if(!gate("a")){studyInfo("a");return;}goPlace("a");return;}
      const k=b.dataset.b;
      el.querySelectorAll(`.bd[data-b="${k}"]`).forEach(x=>{x.classList.remove("hop");void x.getBoundingClientRect();x.classList.add("hop");});
      if(!isOpen(k)){SFX("no");lockInfo(k,nx);return;}
      if(!gate(k)){SFX("no");studyInfo(k);return;}
      if(walking)return;walking=true;
      SFX("pop");const f=mfront(k),from=M.at&&LOT[M.at]&&isOpen(M.at)?mfront(M.at):MHF;
      const dist=Math.hypot(f[0]-from[0],f[1]-from[1]),dur=Math.max(1.3,Math.min(3,dist/180)),me=g("me");
      me.style.transitionDuration=dur+"s";me.classList.add("walk");
      me.style.transform=`translate(${f[0]-34}px,${f[1]-91}px)`;M.at=k;save();
      setTimeout(()=>{walking=false;goPlace(k);},dur*1000+350);
    });
    el.querySelectorAll(".pslot").forEach(b=>b.onclick=()=>{SFX("pop");slot(Number(b.dataset.slot));});
    /* 마을 현황: 계급 대신 '아직 남은 것' */
    const sc=g("statCard"),PRM=window.PREM||{};
    if(sc){let tot=0;const rows=Object.keys(LOT).filter(k=>k!=="s"&&k!=="k"&&isOpen(k)).map(k=>{const b=info(k),pr=PRM[k]||{};let t;
        if(k==="p")t="끝없이 새 문제";
        else if(typeof pr.rem==="number"){tot+=pr.rem;t=pr.rem?`남은 문제 <b>${pr.rem}</b>`:"✅ 다 풀었어요";}
        else t="";
        return `<div class="strow"><span>${b.emoji} ${b.name.replace("아림 ","")}</span><span class="r"></span><span class="n">${t}</span></div>`;}).join("");
      const rb=Object.keys(M.br||{}).length;
      sc.innerHTML=`<h3>📋 아직 남은 것 ${tot?`<small style="color:#d9577f">안 푼 문제 ${tot}개</small>`:""}</h3>`+rows+`<div class="strow"><span>📚 공부방</span><span class="r"></span><span class="n">한글 ${hSt()}단계 · 읽은 책 ${rb}권</span></div><div class="strow"><span>🛍️ 꾸미기 가게</span><span class="r"></span><span class="n">쓸 수 있는 별 ⭐ ${bal()}</span></div>`;}
    lvDraw();
  }
  /* 하나로 합친 레벨: 모든 장소의 마을 별이 쌓여요. 최고 단계 없이 계속 올라가요 (Lv.L 기준 별 = 5·L·(L-1)) */
  const lvAt=n=>{let L=1;while(5*(L+1)*L<=n)L++;return L;};
  function lvDraw(){
    const c=g("lvCard");if(!c)return;const n=pts(),L=lvAt(n),a=5*L*(L-1),b=5*(L+1)*L,f=Math.max(0,Math.min(1,(n-a)/(b-a)));
    const up=(M.lvs||0)&&L>(M.lvs||0);if(L>(M.lvs||0)){M.lvs=L;save();}
    c.innerHTML=`<div class="lvrow"><span class="lvb">🩺 Lv.${L}</span><span class="lvt">아림 의사${up?` <b class="lvup">🎉 레벨 업!</b>`:""}</span></div>
      <div class="lvbar"><i style="width:${Math.round(f*100)}%"></i></div><div class="lvn">다음 레벨까지 마을 별 ⭐ ${b-n}개 · 어느 건물에서 풀어도 쌓여요</div>`;
  }
  function lockInfo(k,nx){
    const b=info(k),c=g("tkc"),need=Math.max(1,Math.max(...Object.values(M.open).concat([0]))+STEP-pts()),next=nx&&nx.key===k;
    g("tk").classList.add("on");
    c.innerHTML=`<h2>🚧 ${b.emoji} ${b.name}</h2><div class="qq">${next?`아직 공사 중이에요.<br><b>마을 별 ⭐ ${need}개</b>를 더 모으면 문을 열어요!`:"앞 건물이 먼저 문을 연 다음에 지어져요. 차례를 기다리고 있어요."}</div>
      <button class="skip" id="lkClose">닫기</button>`;
    g("lkClose").onclick=()=>g("tk").classList.remove("on");
  }

  /* 주간 새 문제 (packs.json): 공개일이 된 문제를 각 건물·진료과의 문제 뒤에 덧붙임 */
  let PACKS=[],NEWQ=[],applied=false;const ADDR={};
  const dstr=()=>{const n=new Date();return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");};
  const kdate=id=>{const a=id.split("-");return Number(a[1])+"월 "+Number(a[2])+"일";};
  function loadPacks(){
    return fetch("packs.json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(j=>{
      if(j&&Array.isArray(j.packs))PACKS=j.packs.filter(p=>p&&p.id&&Array.isArray(p.q)).sort((a,b)=>a.id<b.id?-1:1);applyPacks();}).catch(()=>{});
  }
  function applyPacks(){
    if(applied)return;applied=true;const t=dstr();
    PACKS.filter(p=>p.id<=t&&p.id>="2026-12-07").forEach(p=>p.q.forEach(x=>{ /* 2026-12 개편: 이전 주 문제는 이미 풀어서 빼요 */
      if(!x||!x.r||!x.q||!Array.isArray(x.o)||x.o.length<3)return;
      const a=x.r.split(":"),A=ADDR[a[0]];if(!A)return;
      const i=A.add(a[1],[x.q,x.o[0],x.o[1],x.o[2],x.a||"",x.o.slice(3,5)]);if(i>=0)NEWQ.push({id:a[0]+":"+a[1]+":"+i,b:a[0],pack:p.id,title:p.title});}));
    Object.values(ADDR).forEach(A=>{try{A.done();}catch(e){}});
  }
  function drawWk(){
    const c=g("wkCard");if(!c)return;if(!PACKS.length){c.style.display="none";return;}
    const t=dstr(),nxt=PACKS.find(p=>p.id>t),left=NEWQ.filter(x=>!M.log[x.id]);
    c.style.display="block";
    if(left.length){
      const by={};left.forEach(x=>{by[x.b]=(by[x.b]||0)+1;});
      const last=left[left.length-1];
      c.innerHTML=`<h3>📬 새 문제가 도착했어요!</h3>이번 주제: <b style="font-family:Jua;font-weight:normal">${last.title||""}</b><br>건물에 새 문제 ${left.length}개가 들어왔어요.<div class="wkrow">${Object.keys(by).map(k=>{const b=info(k);return b?`<button class="chipb${isOpen(k)?"":" off"}" data-b="${k}">${b.emoji} ${MAPN[k]||b.name} ${by[k]}${isOpen(k)?"":" 🔒"}</button>`:"";}).join("")}</div>`;
      c.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{if(isOpen(b.dataset.b)){SFX("pop");goPlace(b.dataset.b);}else SFX("no");});
    }else if(NEWQ.length)c.innerHTML=`<h3>📬 새 문제</h3>도착한 새 문제를 모두 풀었어요! 🎉${nxt?`<br>다음 새 문제는 ${kdate(nxt.id)}에 와요.`:""}`;
    else if(nxt)c.innerHTML=`<h3>📬 새 문제</h3>${kdate(nxt.id)} 월요일에 건물마다 새 문제가 들어와요!`;
    else c.style.display="none";
  }
/*STUDY*/
  /* 마을 화면 */

  /* --- 🗺️ 오늘의 길: 첫 화면에 '지금 할 일' 하나만 크게 보여 줘요 --- */
  const dqGet=()=>{const v=M.dq||0;return Math.floor(v/100)===day()?v%100:0;};
  /* 앱을 켜 둔 채 날이 바뀌면 다시 볼 때 새로 열어요 (일정·환자·책·눈 모두 오늘 것으로) */
  const DAY0=day();document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&day()!==DAY0)location.reload();});
  window.dqAdd=()=>{M.dq=day()*100+Math.min(99,dqGet()+1);save();};
  const QBN={e:"🚒 119 구급대",v:"🐾 동물병원",c:"🏛️ 보건소",u:"🎓 의대",l:"🧪 연구소",f:"🍱 식당"},QN=5;
  const qBld=()=>{const c=String(M.qb||"").split(":"),P=window.PREM||{};if(+c[0]===day()&&QBN[c[1]]&&(dqGet()>=QN||(P[c[1]]&&P[c[1]].rem>0)))return c[1];
    const L=Object.keys(QBN).filter(k=>isOpen(k)&&P[k]&&P[k].rem>0);if(!L.length)return null;const k=L[day()%L.length];M.qb=day()+":"+k;save();return k;};
  function pathSteps(){
    const a=sdGet(),H=window.HOSP,qb=qBld(),dq=dqGet(),hs=hsToday();
    return [
      {b:"k",ic:"📚",t:"공부방",sub:SKEY.map((s,i)=>SUB[s][0]+" "+Math.min(a[i],SNS[s])+"/"+SNS[s]).join(" "),done:studied(),go:()=>goPlace("k")},
      {b:"h",ic:"🏥",t:"병원 일정",sub:H?`할 일 ${Math.min(H.tpn(),H.total)} / ${H.total}`:"",done:!H||H.tpn()>=H.total,go:()=>{goPlace("h");H&&H.open();}},
      {b:qb||"",ic:"🧩",t:qb?QBN[qb]+" 퀴즈":"오늘의 퀴즈",sub:qb?`${Math.min(dq,QN)} / ${QN}문제`:"새 문제는 월요일에 와요",done:!qb||dq>=QN,go:()=>qb&&goPlace(qb)},
      {b:"a",ic:"🏠",t:"아림이 집 놀이",sub:hs?"놀았어요":"소꿉놀이 한 가지",done:hs>=1,go:()=>goPlace("a")}];
  }
  if(window.PTS)window.PTS.path=(M.pdn||0)*3;
  window.pathCur=()=>{const S=pathSteps(),i=S.findIndex(x=>!x.done);return i<0?null:S[i].b;};
  function pathDraw(){
    const c=g("pathCard");if(!c)return;const S=pathSteps(),i=S.findIndex(x=>!x.done),all=i<0;
    if(all&&M.pd!==day()){M.pd=day();M.pdn=(M.pdn||0)+1;window.PTS.path=M.pdn*3;save();setTimeout(()=>SFX("fanfare"),300);}
    c.innerHTML=`<div class="pathh">🗺️ 오늘의 길</div><div class="pathrow">${S.map((x,j)=>`<div class="pstep${x.done?" dn":(j===i?" on":"")}"><div class="pic">${x.done?"✅":x.ic}</div><div class="pt">${x.t}</div><div class="ps">${x.sub}</div></div>`).join('<div class="parrow">›</div>')}</div>`
      +(all?`<div class="pathdone">🎉 오늘 할 일을 모두 했어요! 마을 별 ⭐3 받았어요.<br>이제 마을에서 자유롭게 놀아요. 새 문제는 내일 또 와요.</div>`
          :`<button class="pathgo" id="pathGo">▶ 지금 할 일: ${S[i].ic} ${S[i].t}</button>`);
    const b=g("pathGo");if(b)b.onclick=()=>{SFX("pop");S[i].go();};
  }
  function homeDraw(){
    const hadNew=M.newly;unlock();if(M.newly&&M.newly!==hadNew)setTimeout(()=>SFX("fanfare"),300);drawMap();drawShop();drawSnd();drawWk();
    const nb=BLD.find(b=>b.key===M.newly),nc=g("newCard");
    if(nb){nc.style.display="block";nc.innerHTML=`<h3>🎉 새 건물이 문을 열었어요!</h3><span class="big">${nb.emoji} ${nb.name}</span><button class="hbtn" id="newGo" style="background:${nb.color}">구경하러 가기</button>`;g("newGo").onclick=()=>{M.newly="";save();goPlace(nb.key);};}
    else nc.style.display="none";
    const tc=g("tpCard"),H=window.HOSP;
    if(tc&&!studied()){const a=sdGet();tc.style.display="block";tc.innerHTML=`<h3>📚 오늘의 공부</h3>공부를 마치면 병원과 마을 문이 열려요.<br><b style="font-family:Jua;font-weight:normal">${SKEY.map((s,i)=>SUB[s][0]+" "+a[i]+"/"+SNS[s]).join(" · ")}</b><button class="hbtn" id="skGoH" style="background:#3d8fd6">공부방 가기 ▶</button>`;g("skGoH").onclick=()=>{SFX("pop");M.at="k";save();goPlace("k");};}
    else if(tc&&H){const k=H.tpn();tc.style.display="block";
      tc.innerHTML=k>=H.total?`<h3>📋 오늘의 일정</h3>오늘 할 일 ${H.total}가지를 모두 마쳤어요 💮`:`<h3>📋 오늘의 일정</h3>병원에서 오늘 할 일이 기다려요. <b style="font-family:Jua;font-weight:normal">${k} / ${H.total}</b><button class="hbtn" id="tpGo" style="background:#f77fae">시작하기 ▶</button>`;
      const b=g("tpGo");if(b)b.onclick=()=>{SFX("pop");goPlace("h");H.open();};}
    const t=day(),n=cands().length,rc=g("rvCard");
    if(!studied())rc.innerHTML=`<h3>🔁 오늘의 복습</h3>🔒 공부를 마치면 복습할 수 있어요.`;
    else if(M.rvDay===t)rc.innerHTML=`<h3>🔁 오늘의 복습</h3>오늘 복습을 마쳤어요 ⭐`;
    else if(n)rc.innerHTML=`<h3>🔁 오늘의 복습</h3>전에 배운 문제 ${n}개가 기다리고 있어요.<button class="hbtn" id="rvGo">복습하러 가기</button>`;
    else rc.innerHTML=`<h3>🔁 오늘의 복습</h3>오늘 퀴즈를 풀면, 내일부터 복습 문제가 나와요.`;
    const go=g("rvGo");if(go)go.onclick=openReview;
    g("hstat").textContent="🌟 마을 별 "+pts();
    ["tpCard","rvCard","wkCard"].forEach(id=>{const e=g(id);if(e)e.style.display="none";});pathDraw();
  }
  /* --- 🏠 아림이 집: 소꿉놀이 (부엌·식탁·욕실·침실) --- */
  FIXED.a={name:"아림이 집",emoji:"🏠",color:"#e8688a"};
  (window.PLN=window.PLN||{}).a="house";(window.PBG=window.PBG||{}).a="#fff3f6";
  const hp=document.createElement("div");hp.className="place";hp.id="pa";
  hp.innerHTML=`<button class="backhome" onclick="goPlace('home')">← 🏘️ 아림 마을</button><header class="bh"><h1 style="color:#e8688a">🏠 아림이 집</h1></header><div id="hsMain"></div>`;
  document.body.insertBefore(hp,g("rv"));
  /* 하루에 처음 끝낸 놀이마다 마을 별 1개 (하루 4개까지) */
  const hsToday=()=>{const v=M.hd||0;return Math.floor(v/10)===day()?v%10:0;};
  const hsGive=()=>{const n=hsToday();if(n<4){M.hd=day()*10+n+1;M.hsum=(M.hsum||0)+1;save();window.onProg&&window.onProg("a",M.hsum,0,"",M.hsum);return true;}return false;};
  window.onProg&&window.onProg("a",M.hsum||0,0,"",M.hsum||0);
  const HROOM={kit:["🍳","부엌","요리하기","#f2a65a"],tab:["🍽️","식탁","밥상 차리고 냠냠","#e8688a"],bath:["🛁","욕실","손 씻기·양치","#5aa9e6"],bed:["🛏️","침실","잘 준비하기","#9b7fd6"]};
  const RECIPE=[
    ["🍳","달걀말이",[["🧼","손 씻기"],["🥚","달걀 깨기"],["🥢","휘휘 젓기"],["🔥","프라이팬에 부치기 (어른과 함께)"],["🌀","돌돌 말기"]],"달걀에는 몸을 만드는 단백질이 많아요."],
    ["🍙","주먹밥",[["🧼","손 씻기"],["🍚","밥 담기"],["🥕","채소 잘게 썰기 (어른과 함께)"],["🥄","밥이랑 섞기"],["✊","동글동글 뭉치기"]],"밥은 몸을 움직이는 힘(탄수화물)을 줘요."],
    ["🥗","과일 샐러드",[["🧼","손 씻기"],["💦","과일 씻기"],["🔪","먹기 좋게 자르기 (어른과 함께)"],["🥣","그릇에 담기"],["🥛","요거트 뿌리기"]],"과일에는 감기를 이기게 돕는 비타민이 많아요."],
    ["🍲","미역국",[["🧼","손 씻기"],["🌿","미역 불리기"],["🥩","고기 볶기 (어른과 함께)"],["💧","물 붓기"],["♨️","보글보글 끓이기"]],"미역에는 뼈를 튼튼하게 하는 칼슘이 들어 있어요."],
    ["🍝","토마토 스파게티",[["🧼","손 씻기"],["♨️","면 삶기 (어른과 함께)"],["🍅","토마토 소스 만들기"],["🥄","면이랑 소스 섞기"],["🧀","치즈 솔솔 뿌리기"]],"토마토는 익혀 먹으면 몸에 좋은 성분이 더 잘 흡수돼요."],
    ["🥞","팬케이크",[["🧼","손 씻기"],["🥚","달걀이랑 우유 섞기"],["🌾","밀가루 넣고 섞기"],["🔥","노릇노릇 굽기 (어른과 함께)"],["🍓","딸기 올리기"]],"요리 전에 손을 씻으면 배탈 나게 하는 세균을 막을 수 있어요."]];
  const FOOD={rice:["🍚","밥","탄"],soup:["🥣","국","국"],egg:["🍳","달걀","단"],fish:["🐟","생선","단"],tofu:["🧈","두부","단"],brc:["🥦","브로콜리","채"],kim:["🥬","김치","채"],car:["🥕","당근","채"],app:["🍎","사과","과"],ban:["🍌","바나나","과"],milk:["🥛","우유","우"],candy:["🍭","사탕","간"],choc:["🍫","초콜릿","간"],grape:["🍇","포도","과"],feed:["🦴","강아지 사료","개"]};
  const FAM=[["dad","🧔","아빠"],["mom","👩","엄마"],["me","👧","아림"],["dog","🐶","강아지"]];
  const GRP={탄:"밥",국:"국",단:"단백질 반찬",채:"채소",과:"과일"};
  let HS={room:null};
  const hsSave=()=>{M.hs=M.hs||{};};
  function hsDraw(){
    const el=g("hsMain");if(!el)return;
    if(!HS.room){
      const n=hsToday();
      el.innerHTML=`<div class="hsscene"><img src="map/in_home.webp" alt=""><div class="hsfur"><span style="left:8%;top:58%">🛋️</span><span style="left:40%;top:52%">🧸</span><span style="left:72%;top:55%">🪴</span></div></div>
        <div class="hsgrid">${Object.keys(HROOM).map(k=>{const r=HROOM[k];return `<button class="hsroom" data-r="${k}" style="--c:${r[3]}"><span>${r[0]}</span><b>${r[1]}</b><small>${r[2]}</small></button>`;}).join("")}
        <button class="hsroom" data-r="ava" style="--c:#58b88f"><span>👗</span><b>옷장</b><small>옷·모자 갈아입기</small></button>
        <button class="hsroom" data-dex="1" style="--c:#7c6ee6"><span>📖</span><b>도감</b><small>${window.DEX&&DEX.todo&&DEX.todo()?`오늘 읽을 카드 ${DEX.todo()}장!`:"카드 모으고 선물 받기"}</small></button>
        <button class="hsroom" data-doll="1" style="--c:#ef7fa6"><span>🧸</span><b>인형 병원</b><small>내 카드로 인형 치료하기</small></button>
        <button class="hsroom" data-gp="f" style="--c:#e7774f"><span>🍱</span><b>식당</b><small>음식 문제 풀기</small></button>
        <button class="hsroom" data-gp="s" style="--c:#e9a01f"><span>🛍️</span><b>가게</b><small>마을 꾸미기</small></button></div>
        <div class="hsinfo">${n<4?`오늘 처음 끝낸 놀이마다 마을 별 ⭐ 1개 (오늘 ${n}/4)`:"오늘 받을 수 있는 별은 다 받았어요. 계속 놀아도 돼요!"}</div>`;
      el.onclick=e=>{const gp=e.target.closest("[data-gp]");if(gp){SFX("pop");goPlace(gp.dataset.gp);return;}if(e.target.closest("[data-doll]")){window.DOLL&&DOLL.open();return;}if(e.target.closest("[data-dex]")){window.DEX&&DEX.open();return;}const b=e.target.closest("[data-r]");if(!b)return;SFX("pop");if(b.dataset.r==="ava"){editAvatar();return;}HS={room:b.dataset.r};hsDraw();};
      return;}
    ({kit:hsKit,tab:hsTab,bath:hsBath,bed:hsBed})[HS.room](el);
    window.scrollTo({top:0});
  }
  const hsTop=(k,extra)=>{const r=HROOM[k];return `<div class="hsbar"><button class="chipb" data-hb="1">← 집 안</button><b style="color:${r[3]}">${r[0]} ${r[1]}</b>${extra||""}</div>`;};
  const hsWin=(t,ex,next)=>{const star=hsGive();SFX("ok");return `<div class="skwhy ok"><b>${t}</b><p>${ex}</p>${star?`<p>⭐ 마을 별 1개를 받았어요!</p>`:""}</div>${next||""}`;};
  /* 순서 놀이 (요리·손 씻기·양치·잘 준비 공통) */
  function hsOrder(el,k,title,steps,pic,done){
    let pos=0;const ord=shuffle(steps.map((s,i)=>i));
    const draw=()=>{el.innerHTML=hsTop(k)+`<div class="skcard"><div class="hsbig">${pos?steps[pos-1][0]:pic}</div><div class="skq">${title}</div>
      <div class="hsdone">${steps.slice(0,pos).map((s,i)=>`<span>${i+1}. ${s[0]} ${s[1]}</span>`).join("")}</div>
      ${pos<steps.length?`<div class="hssteps">${ord.filter(i=>i>=pos).map(i=>`<button class="hsstep" data-s="${i}"><span>${steps[i][0]}</span>${steps[i][1]}</button>`).join("")}</div><div class="wmsg" id="hsMsg">${pos?"다음은 무엇을 할까?":"무엇부터 할까?"}</div>`:`<div id="hsEnd"></div>`}</div>`;
      if(pos>=steps.length)g("hsEnd").innerHTML=done();};
    draw();
    el.onclick=e=>{if(e.target.closest("[data-hb]")){HS={room:null};hsDraw();return;}
      if(e.target.closest("[data-again]")){hsDraw();return;}
      const b=e.target.closest(".hsstep");if(!b)return;
      if(Number(b.dataset.s)===pos){pos++;SFX("pop");draw();}
      else{SFX("no");b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");g("hsMsg").textContent=pos===0?"음, 요리하기 전에 꼭 먼저 할 일은? 🤔":"그보다 먼저 할 일이 있어요 💭";}};
  }
  function hsKit(el){
    if(HS.r==null){
      el.innerHTML=hsTop("kit")+`<div class="skcard"><div class="skq">👩‍🍳 무엇을 만들어 볼까?</div><div class="hsgrid">${RECIPE.map((r,i)=>`<button class="hsroom" data-rc="${i}" style="--c:#f2a65a"><span>${r[0]}</span><b>${r[1]}</b></button>`).join("")}</div></div>`;
      el.onclick=e=>{if(e.target.closest("[data-hb]")){HS={room:null};hsDraw();return;}const b=e.target.closest("[data-rc]");if(b){SFX("pop");HS.r=Number(b.dataset.rc);hsDraw();}};return;}
    const R=RECIPE[HS.r];
    hsOrder(el,"kit",`${R[0]} ${R[1]} 만들기`,R[2],"🧑‍🍳",()=>{M.dish=day()*100+HS.r;save();HS.r=null;
      return hsWin(`🎉 ${R[1]} 완성!`,`${R[3]} 식탁에 올려 두었어요.`,`<button class="hbtn" data-go="tab" style="background:#e8688a">🍽️ 식탁으로 가져가기</button> <button class="hbtn" data-again style="background:#f2a65a">🍳 또 만들기</button>`);});
    const prev=el.onclick;el.onclick=e=>{const b=e.target.closest("[data-go]");if(b){HS={room:b.dataset.go};hsDraw();return;}prev(e);};
  }
  function hsTab(el){
    HS.who=HS.who||"me";HS.tray=HS.tray||{dad:[],mom:[],me:[],dog:[]};
    const dish=Math.floor((M.dish||0)/100)===day()?RECIPE[(M.dish||0)%100]:null;
    if(dish)FOOD.dish=[dish[0],dish[1],"요"];
    const meG=new Set(HS.tray.me.map(f=>FOOD[f][2])),need=Object.keys(GRP).filter(x=>!meG.has(x));
    el.innerHTML=hsTop("tab")+`<div class="skcard"><div class="skq">🍽️ 누구 밥상을 차릴까?</div>
      <div class="hsfam">${FAM.map(f=>`<button class="hsper${HS.who===f[0]?" on":""}" data-w="${f[0]}"><span>${f[1]}</span><b>${f[2]}</b><i>${HS.tray[f[0]].map(x=>FOOD[x][0]).join("")||"·"}</i></button>`).join("")}</div>
      ${dish?`<div class="hsinfo">${dish[0]} 아까 만든 ${dish[1]}도 있어요! 아래에서 골라 담아요.</div>`:""}
      <div class="skq" style="margin-top:8px">${HS.who==="dog"?"🐶 강아지에게 무엇을 줄까?":"👆 "+FAM.find(f=>f[0]===HS.who)[2]+" 밥상에 담을 음식을 골라요"}</div>
      <div class="hsfood">${Object.keys(FOOD).filter(k=>k!=="dish"&&(HS.who==="dog"||k!=="feed")).map(k=>`<button class="hsf" data-f="${k}"><span>${FOOD[k][0]}</span>${FOOD[k][1]}</button>`).join("")}${dish&&HS.who!=="dog"?`<button class="hsf" data-f="dish"><span>${dish[0]}</span>${dish[1]}</button>`:""}</div>
      <div class="wmsg" id="hsMsg">${HS.who==="me"?(need.length?"골고루 먹으려면: "+need.map(x=>GRP[x]).join(" · ")+" 이(가) 더 필요해요":"✨ 골고루 밥상 완성!"):""}</div>
      <button class="hbtn" data-eat="1" style="background:#e8688a">😋 다 같이 냠냠 먹기</button><div id="hsEnd"></div></div>`;
    el.onclick=e=>{
      if(e.target.closest("[data-hb]")){HS={room:null};hsDraw();return;}
      if(e.target.closest("[data-go]")){HS={room:"bath"};hsDraw();return;}
      const w=e.target.closest("[data-w]");if(w){SFX("pop");HS.who=w.dataset.w;hsDraw();return;}
      const f=e.target.closest("[data-f]");
      if(f){const k=f.dataset.f,T=HS.tray[HS.who];
        if(HS.who==="dog"&&(k==="grape"||k==="choc")){SFX("no");g("hsMsg").innerHTML="⚠️ 강아지는 <b>"+jo(FOOD[k][1],"</b>을","</b>를")+" 먹으면 많이 아파요! 강아지 사료를 줘요.";return;}
        if(HS.who==="dog"&&k!=="feed"){SFX("no");g("hsMsg").textContent="사람 음식은 강아지 배를 아프게 할 수 있어요. 강아지 사료가 좋아요 🦴";return;}
        if(T.length>=6){g("hsMsg").textContent="밥상이 꽉 찼어요!";return;}
        if(k==="candy"||k==="choc"){SFX("pop");T.push(k);hsDraw();g("hsMsg").textContent="단것은 밥 먹은 뒤에 조금만! 이를 꼭 닦아요 🪥";return;}
        if(k==="dish"){T.push("dish");}else T.push(k);SFX("pop");hsDraw();return;}
      if(e.target.closest("[data-eat]")){
        const empty=FAM.filter(x=>!HS.tray[x[0]].length);
        if(empty.length){SFX("no");g("hsMsg").textContent=empty.map(x=>x[2]).join(", ")+" 밥상이 아직 비었어요!";return;}
        const good=need.length===0;HS.tray={dad:[],mom:[],me:[],dog:[]};
        g("hsEnd").innerHTML=hsWin("😋 냠냠, 잘 먹었습니다! 🙏",good?"아림이는 밥·국·단백질·채소·과일을 골고루 먹어서 몸이 튼튼해져요 💪":"다음엔 아림이 밥상에 여러 가지 음식을 골고루 담아 볼까요?",`<button class="hbtn" data-go="bath" style="background:#5aa9e6">🪥 이 닦으러 가기</button>`);}
    };
  }
  const HANDW=[["🙌","손바닥끼리 비비기"],["🤲","손등 문지르기"],["✋","손깍지 끼고 비비기"],["🤝","손가락 맞잡고 비비기"],["👍","엄지손가락 돌려 닦기"],["💅","손톱 밑 문지르기"]];
  const BRUSH=[["🧴","칫솔에 치약 조금 짜기"],["😁","이 바깥쪽 닦기"],["😮","이 안쪽 닦기"],["🦷","씹는 면 닦기"],["👅","혀 살살 닦기"],["💧","물로 헹구기"]];
  function hsBath(el){
    if(!HS.b){el.innerHTML=hsTop("bath")+`<div class="skcard"><div class="skq">🛁 무엇을 할까?</div><div class="hsgrid">
      <button class="hsroom" data-b="hand" style="--c:#5aa9e6"><span>🧼</span><b>손 씻기</b><small>6단계</small></button>
      <button class="hsroom" data-b="brush" style="--c:#5aa9e6"><span>🪥</span><b>양치하기</b></button>
      <button class="hsroom" data-b="bub" style="--c:#5aa9e6"><span>🫧</span><b>거품 목욕</b><small>인형 씻기기</small></button></div></div>`;
      el.onclick=e=>{if(e.target.closest("[data-hb]")){HS={room:null};hsDraw();return;}const b=e.target.closest("[data-b]");if(b){SFX("pop");HS.b=b.dataset.b;hsDraw();}};return;}
    const back=()=>`<button class="hbtn" data-bb="1" style="background:#5aa9e6">🛁 욕실로</button>`;
    if(HS.b==="hand")hsOrder(el,"bath","🧼 비누 거품 내고, 차례대로 30초 동안 씻어요",HANDW,"🧼",()=>{HS.b=null;return hsWin("✨ 반짝반짝 깨끗한 손!","비누로 6단계를 꼼꼼히 씻으면 손에 붙은 세균을 대부분 없앨 수 있어요.",back());});
    else if(HS.b==="brush")hsOrder(el,"bath","🪥 차례대로 구석구석 닦아요",BRUSH,"🪥",()=>{HS.b=null;return hsWin("😁 하얀 이 완성!","이는 하루 3번, 밥 먹은 뒤에 3분쯤 닦아요. 자기 전 양치가 가장 중요해요.",back());});
    else{
      let left=10;const spots=Array.from({length:10},()=>[8+Math.random()*80,15+Math.random()*60]);
      const draw=()=>{el.innerHTML=hsTop("bath")+`<div class="skcard"><div class="skq">🫧 인형 몸에 묻은 얼룩을 눌러서 씻겨 줘요! (${10-left}/10)</div>
        <div class="hsbub"><span class="hsdoll">🧸</span>${spots.map((s,i)=>s?`<button class="hsspot" data-p="${i}" style="left:${s[0]}%;top:${s[1]}%">🟤</button>`:"").join("")}</div><div id="hsEnd"></div></div>`;
        if(!left)g("hsEnd").innerHTML=hsWin("🛁 뽀송뽀송 깨끗해졌어요!","목욕을 하면 땀과 먼지가 씻겨 나가서 피부가 건강해져요.",back());};
      draw();
      el.onclick=e=>{if(e.target.closest("[data-hb]")){HS={room:null};hsDraw();return;}if(e.target.closest("[data-bb]")){HS={room:"bath"};hsDraw();return;}
        const b=e.target.closest(".hsspot");if(b){spots[Number(b.dataset.p)]=null;left--;SFX("pop");draw();}};
      return;}
    const prev=el.onclick;el.onclick=e=>{if(e.target.closest("[data-bb]")){HS={room:"bath"};hsDraw();return;}prev(e);};
  }
  const NIGHT=[["🛁","씻기"],["🪥","양치하기"],["👕","잠옷 입기"],["📖","동화책 읽기"],["🧸","인형 꼭 안기"],["💡","불 끄기"]];
  function hsBed(el){
    hsOrder(el,"bed","🌙 잘 준비를 차례대로 해요",NIGHT,"🛏️",()=>hsWin("💤 쿨쿨, 잘 자요 아림이!","6살 어린이는 밤에 10시간쯤 푹 자는 게 좋아요. 깊이 잘 때 키가 크는 데 도움을 주는 호르몬(성장 호르몬)이 많이 나와요.",`<button class="hbtn" data-again style="background:#9b7fd6">🌞 아침이 됐어요!</button>`));
  }
  window.TOWN={drawHome:()=>{HS={room:null};hsDraw();},preview:on=>{window.ARIM_PV=!!on;try{sessionStorage.setItem("arim-pv",on?"1":"0");}catch(e){}homeDraw();},studied:studied,gate:gate,_gen:SGEN,drawStudy:()=>drawStudy(),skipStudy:()=>{M.skip=day();save();homeDraw();},meSvg:meSvg,hasPet:()=>!!(M.pet&&M.pets[M.pet]),
    reg:(k,f)=>{BANK[k]=f;},
    solved:(id,w)=>{if(!M.log[id]){M.log[id]={d:day(),w:w||0};save();}window.dqAdd&&window.dqAdd();},
    talkDone:k=>!!M.talk[k],
    hold:hold,isOpen:isOpen,nextBld:()=>{const b=BLD.find(x=>M.open[x.key]===undefined&&!"culf".includes(x.key));return b?b.emoji+" "+b.name:"";},openNext:()=>{const b=BLD.find(x=>M.open[x.key]===undefined&&!"culf".includes(x.key));if(b){M.open[b.key]=pts();M.newly=b.key;save();homeDraw();}},addr:(k,add,done)=>{ADDR[k]={add:add,done:done};},drawShop:()=>drawShop(),
    addBld:b=>{BLD.push(b);(window.PLN=window.PLN||{})[b.key]=b.hash;(window.PBG=window.PBG||{})[b.key]=b.bg;},
    openTalk:openTalk,
    homeDraw:homeDraw,
    start:()=>{watchSounds();homeDraw();Promise.all([loadPacks(),loadBooks()]).then(()=>{homeDraw();if(studied()&&M.rvDay!==day()&&cands().length&&g("home").style.display!=="none"&&!g("rv").classList.contains("on"))openReview();});}
  };
})();
