export type Language = 'en' | 'zh';
type Translation = Record<Language, string>;

const t = (en: string, zh: string): Translation => ({ en, zh });

export const categories = {
  strength: t('Strength', '肌力'),
  endurance: t('Endurance', '耐力'),
  balance: t('Balance', '平衡'),
  mobility: t('Mobility', '行動能力'),
  dual: t('Dual task', '雙重任務'),
};
export type Category = keyof typeof categories;

export interface Assessment {
  id: string;
  category: Category;
  title: Translation;
  format: Translation;
  source: string;
  equipment: Translation;
  safety: Translation;
  steps: Translation[];
  result: Translation;
}

const rehab = 'https://www.sralab.org/rehabilitation-measures/';
const chairSetup = t(
  'Mark a line 3 m from an armchair. Wear your usual shoes. Keep your usual walking aid within reach.',
  '在扶手椅正前方 3 公尺處畫一條線。穿平時走路的鞋，把常用的助行器放在手邊。',
);
const seated = t(
  'Sit with your back against the chair and your arms on the armrests.',
  '坐穩，背靠椅背，雙臂放在扶手上。',
);
const tugKit = t('Armchair, tape measure, floor tape, stopwatch', '扶手椅、捲尺、地面標記膠帶、秒錶');
const tugSafety = t(
  'Have someone time you and stay close, especially as you turn. Stop if you feel unsteady.',
  '請人計時並在旁保護，轉身時尤其要小心。感到不穩就停下。',
);
const walkSafety = t(
  'Walk with an observer. Stop for chest pain, dizziness, severe breathlessness or unsteadiness.',
  '請人在旁觀察。如有胸痛、頭暈、呼吸非常困難或站立不穩，立即停止。',
);
const squareSafety = t(
  'Only try this with a trained spotter and a gait belt. Stop if you lose balance. Only retry if your spotter says it’s safe.',
  '請先繫好步態安全帶，並由受過訓練的人員在旁保護。失去平衡時立即停下，確認安全後才能重試。',
);
const squareSetup = t(
  'Lay four sticks flat in a plus sign. Start in the near left square (1), facing the far left (2). The far right is 3 and the near right is 4.',
  '將四根短桿平放成十字形。站在左下格（1），面向左上格（2）。右上格為 3，右下格為 4。',
);
const squareRoute = t(
  'Step through 1 → 2 → 3 → 4 → 1, then reverse through 4 → 3 → 2 → 1. Land both feet in each square. Try to face forward throughout.',
  '按 1 → 2 → 3 → 4 → 1 的順序跨步，再反向走 4 → 3 → 2 → 1。每一格都要雙腳落地，過程中盡量面向前方。',
);
const squareTiming = t(
  'Move as quickly as is safe. Your helper starts timing when your first foot lands in 2 and stops when both feet finish in 1.',
  '在安全的前提下盡快完成。第一隻腳踏進 2 號格時開始計時，最後雙腳回到 1 號格時停止。',
);
const squareRepeat = t(
  'Complete two clean trials. A wrong turn, touching a stick or losing balance makes that attempt invalid.',
  '完成兩次有效測試。走錯順序、碰到桿或失去平衡時，該次成績無效。',
);
const squareResult = t(
  'Record the faster of the two valid times in seconds.',
  '記錄兩次有效成績中較短的時間，單位為秒。',
);

export const assessments: Assessment[] = [
  {
    id: 'chair',
    category: 'strength',
    title: t('30-Second Sit to Stand', '30 秒坐站測試'),
    format: t('30 sec', '30 秒'),
    source: rehab + '30-second-sit-stand-test',
    equipment: t(
      'Sturdy armless chair (seat about 43 cm high), wall, stopwatch',
      '穩固的無扶手椅（座高約 43 公分）、牆面、秒錶',
    ),
    safety: t(
      'Ask someone to count and stay close. Stop if you need your hands to stand or feel unsteady.',
      '請人在旁計數和保護。如果需要用手支撐才能起身，或感到不穩，請停止測試。',
    ),
    steps: [
      t(
        'Place the chair against a wall so it can’t slide. Sit in the middle with your back straight.',
        '把椅背靠牆放好，防止滑動。坐在椅面中央，背部挺直。',
      ),
      t(
        'Plant your feet shoulder-width apart, just behind your knees. Put one foot slightly ahead of the other.',
        '雙腳張開與肩同寬，平放在膝蓋稍後方，一隻腳略微在前。',
      ),
      t(
        'Cross your wrists against your chest. Practice standing up and sitting down once or twice.',
        '雙手交叉放在胸前，先練習起立和坐下 1 至 2 次。',
      ),
      t(
        'On “Go,” stand all the way up, then sit fully down. Repeat as many times as you safely can in 30 seconds.',
        '聽到「開始」後完全站直，再坐穩。在 30 秒內盡可能多做幾次，注意安全。',
      ),
    ],
    result: t(
      'Count full stands. Count the last one if you’re more than halfway up at 30 seconds. If you needed your arms, record 0.',
      '記錄完整站起的次數。時間到時，如果最後一次已站起超過一半，也計一次。如果需要用手支撐，則記 0 次。',
    ),
  },
  {
    id: 'walk2',
    category: 'endurance',
    title: t('2-Minute Walk Test', '2 分鐘步行測試'),
    format: t('2 min', '2 分鐘'),
    source: rehab + '2-minute-walk-test',
    equipment: t('Clear hallway, two markers, tape measure, stopwatch', '暢通的走廊、兩個標誌物、捲尺、秒錶'),
    safety: t(
      'Only try this if you can walk without hands-on help. ' + walkSafety.en,
      '能自行走路、不需他人攙扶時，才能進行這項測試。' + walkSafety.zh,
    ),
    steps: [
      t(
        'Mark both ends of a flat, clear path and measure the distance between them. Use your usual walking aid if needed.',
        '在平坦、無障礙的通道兩端做好標記，量出間距。如有需要，使用平時的助行器。',
      ),
      t(
        'Start at one end. On “Go,” have your helper start the timer. Walk as far as you safely can without running.',
        '在一端站好。聽到「開始」後，請同伴計時。盡量快走，保持安全，不要跑。',
      ),
      t(
        'Turn at each marker. Have your helper count each length. Slow down or rest if needed while the timer keeps running.',
        '走到標誌物處轉身。同伴記錄走過的單程數。可以減速或休息，計時不中斷。',
      ),
      t(
        'At 2 minutes, stop where you are so your helper can measure the last partial length.',
        '滿 2 分鐘時原地停下，請同伴量出最後一段實際走過的距離。',
      ),
    ],
    result: t(
      'Add the completed lengths and the last partial length. Record total meters and any walking aid used.',
      '用完整單程數乘以單程長度，再加上最後一段實際走過的距離。記錄總距離（公尺）及使用的助行器。',
    ),
  },
  {
    id: 'stages',
    category: 'balance',
    title: t('4-Stage Balance Test', '四階段平衡測試'),
    format: t('4 × 10 sec', '4 組 × 10 秒'),
    source: 'https://www.cdc.gov/steadi/media/pdfs/STEADI-Assessment-4Stage-508.pdf',
    equipment: t('Flat, clear floor, stopwatch, trained helper', '平坦無障礙的地面、秒錶、受過訓練的協助者'),
    safety: t(
      'Keep your eyes open. Have your helper steady you, then let go and stay close. Stop the test if you move a foot or need support before 10 seconds.',
      '全程睜眼。請協助者先扶穩你，再鬆手並在旁保護。若未滿 10 秒就移動腳步或需要支撐，請立即結束測試。',
    ),
    steps: [
      t(
        'Stand with your feet side by side, touching. Hold for 10 seconds without a cane or walker before moving on.',
        '雙腳併攏站立，不用手杖或助行器。站穩 10 秒後再進入下一階段。',
      ),
      t(
        'Slide one foot forward until its instep touches the big toe of the other foot. Hold for 10 seconds.',
        '一隻腳稍向前移，讓這隻腳的足弓內側貼住另一隻腳的大腳趾。保持 10 秒。',
      ),
      t(
        'Place one foot directly in front of the other, heel touching toes. Hold for 10 seconds.',
        '雙腳前後站成一條直線，前腳的腳跟緊貼後腳的腳趾。保持 10 秒。',
      ),
      t(
        'Lift one foot off the floor. Balance on the other leg for up to 10 seconds.',
        '抬起一隻腳，單腳站立，最多保持 10 秒。',
      ),
    ],
    result: t(
      'Note the seconds held in each position and the last stage held for all 10 seconds.',
      '記錄各階段保持的秒數，以及最後一個能站滿 10 秒的階段。',
    ),
  },
  {
    id: 'tug',
    category: 'mobility',
    title: t('Timed Up and Go (TUG)', '計時起立行走測試（TUG）'),
    format: t('3 m out & back', '3 公尺往返'),
    source: rehab + 'timed-and-go',
    equipment: tugKit,
    safety: tugSafety,
    steps: [
      chairSetup,
      seated,
      t(
        'Practice the whole route once without timing. Then return to the starting position.',
        '先練習走完全程一次，不計時，然後回到起始坐姿。',
      ),
      t(
        'On “Go,” your helper starts timing. Stand up and walk to the line at a comfortable, safe pace.',
        '聽到「開始」時，請同伴計時。站起來，以舒適、安全的速度走到標線處。',
      ),
      t(
        'Turn, walk back and sit down. Stop timing as soon as you touch the seat.',
        '轉身走回椅子並坐下。臀部碰到椅面時立即停止計時。',
      ),
    ],
    result: t(
      'Record the time in seconds. Use the same walking aid each time you repeat the test.',
      '記錄所需時間（秒）。每次重新測試時使用相同的助行器。',
    ),
  },
  {
    id: 'berg',
    category: 'balance',
    title: t('Berg Balance Scale', '伯格平衡量表'),
    format: t('14 tasks', '14 項動作'),
    source: rehab + 'berg-balance-scale',
    equipment: t(
      'Two chairs (one with armrests), step, shoe, ruler, stopwatch',
      '兩把椅子（一把有扶手）、階梯、鞋子、直尺、秒錶',
    ),
    safety: t(
      'Do this only with a trained clinician. Wait for their cue and let them guard you during every task. Stop if you feel unsafe.',
      '僅在專業醫護人員指導和保護下進行。每項動作都等對方示意後再做。感到不安全時立即停下。',
    ),
    steps: [
      t('Rise from the chair. Try to stand without pushing with your hands.', '從椅子上起立，盡量不用手撐。'),
      t('Stand without holding on for up to 2 minutes.', '不扶物站立，最多保持 2 分鐘。'),
      t(
        'If asked, sit with arms folded, feet supported and back unsupported for 2 minutes.',
        '如有要求，雙臂交叉，雙腳踩穩，背不靠椅背，坐 2 分鐘。',
      ),
      t('From standing, sit down slowly and steadily.', '從站姿緩慢平穩地坐下。'),
      t(
        'Move from the chair with armrests to the chair without them, then back again.',
        '從有扶手的椅子移坐到無扶手椅，再移回去。',
      ),
      t('Stand still with eyes closed for up to 10 seconds.', '閉眼站穩，最多保持 10 秒。'),
      t(
        'Stand with feet together, without support, for up to 1 minute.',
        '雙腳併攏，不扶物站立，最多保持 1 分鐘。',
      ),
      t(
        'Raise your arms to shoulder height. Reach forward as far as safely possible without stepping.',
        '雙臂抬至肩高，雙腳不動，在安全範圍內盡量向前伸。',
      ),
      t('Pick up the shoe placed on the floor in front of you.', '撿起腳前地面上的鞋子。'),
      t(
        'Look behind you over your left shoulder, then over your right.',
        '先從左肩上方向後看，再從右肩上方向後看。',
      ),
      t(
        'Turn a full circle. Pause, then turn a full circle the other way.',
        '原地轉一圈。停穩後，再向反方向轉一圈。',
      ),
      t(
        'Tap the step with alternating feet, four times per foot.',
        '雙腳輪流輕踏階梯再放下，每隻腳各做 4 次。',
      ),
      t(
        'Stand heel to toe for up to 30 seconds. If needed, let the clinician adjust your stance.',
        '雙腳前後站成直線，前腳的腳跟貼住後腳的腳趾，最多保持 30 秒。必要時請醫護人員調整站姿。',
      ),
      t(
        'Stand on one leg as long as safely possible. Keep the lifted leg clear of the other leg.',
        '在安全範圍內盡量延長單腳站立的時間，抬起的腿不要碰到另一條腿。',
      ),
    ],
    result: t(
      'Let the clinician time and score each task using the Berg form.',
      '由醫護人員按伯格平衡量表為每項動作計時並評分。',
    ),
  },
  {
    id: 'square',
    category: 'balance',
    title: t('Four Square Step Test', '四方格跨步測試'),
    format: t('2 trials', '2 次測試'),
    source: rehab + 'four-square-step-test',
    equipment: t('Four canes, stopwatch, gait belt', '四根手杖、秒錶、步態安全帶'),
    safety: squareSafety,
    steps: [
      squareSetup,
      t(
        'Watch a demonstration and practice the sequence once before timing.',
        '先看示範，再按順序練習一次，暫不計時。',
      ),
      squareRoute,
      squareTiming,
      squareRepeat,
    ],
    result: squareResult,
  },
  {
    id: 'walk6',
    category: 'endurance',
    title: t('6-Minute Walk Test', '6 分鐘步行測試'),
    format: t('6 min', '6 分鐘'),
    source: rehab + '6-minute-walk-test',
    equipment: t(
      'Two cones, tape measure, stopwatch, chair, lap counter',
      '兩個標示錐、捲尺、秒錶、椅子、計圈器',
    ),
    safety: t(
      'Have a clinician check that it’s safe to start. ' + walkSafety.en,
      '先請醫護人員確認可以安全開始。' + walkSafety.zh,
    ),
    steps: [
      t(
        'Mark a clear, flat 12 m course with a cone at each end. Leave room to turn. Sit and rest near the start.',
        '在平坦暢通的場地上用標示錐標出 12 公尺的路線，兩端留出轉身空間。在起點附近坐下休息。',
      ),
      t(
        'When timing starts, walk as far as you can in 6 minutes. Set your own pace. Use your usual walking aid if needed. Don’t run.',
        '計時開始後，按自己的節奏在 6 分鐘內盡量走遠。如有需要可用常用助行器，不要跑。',
      ),
      t(
        'Walk around each cone and head back. Have your observer count each 12 m length without setting the pace for you.',
        '每到一端就繞過標示錐往回走。請觀察者記錄走過的 12 公尺單程數，不要在前方帶路或引導你的步速。',
      ),
      t(
        'Slow down or rest standing if needed. Keep the timer running and resume when able. End the test if you need to sit.',
        '可以減速或站著休息，計時繼續。能走時再繼續走。如果需要坐下，就結束測試。',
      ),
      t(
        'At 6 minutes, stop so the observer can measure your last partial length.',
        '滿 6 分鐘時停下，讓觀察者量出最後一段實際走過的距離。',
      ),
    ],
    result: t(
      'Multiply completed lengths by 12 m and add the final partial distance. Note rests, aids and any early stop.',
      '完整單程數乘以 12 公尺，再加上最後一段的距離。記錄休息情況、助行器和是否提前結束。',
    ),
  },
  {
    id: 'dual-tug',
    category: 'dual',
    title: t('Timed Up and Go – Cognitive', '計時起立行走測試（認知雙任務）'),
    format: t('3 m out & back', '3 公尺往返'),
    source: rehab + 'timed-and-go-dual-task-timed-and-go-cognitive-timed-and-go-motor-timed-and-go-manual',
    equipment: tugKit,
    safety: tugSafety,
    steps: [
      chairSetup,
      seated,
      t(
        'Have your helper pick a random number from 20 to 100. Practice counting down aloud by 3, for example 50, 47, 44.',
        '請同伴從 20 到 100 中隨機選一個數。練習大聲倒數，每次減 3，例如 50、47、44。',
      ),
      t(
        'If needed, count down by 5 instead. For a harder task subtract 7. Another option is to say alternate letters aloud (A, C, E…).',
        '若有困難，可改為每次減 5。想增加難度可每次減 7。也可以隔一個字母念一次（A、C、E……）。',
      ),
      t(
        'On “Go,” your helper starts timing. Start counting aloud, stand up and walk briskly and safely to the line.',
        '聽到「開始」時，請同伴計時。大聲倒數，同時站起來，在安全的前提下快步走到標線處。',
      ),
      t(
        'Keep counting as you turn, walk back and sit down. Stop timing when you touch the seat.',
        '一邊繼續倒數，一邊轉身走回並坐下。臀部碰到椅面時停止計時。',
      ),
    ],
    result: t(
      'Note the time in seconds and which counting or letter task you used.',
      '記錄所需時間（秒），並註明使用的倒數或字母任務。',
    ),
  },
  {
    id: 'dual-square',
    category: 'dual',
    title: t('Four Square Step Test – Cognitive', '四方格跨步測試（認知雙任務）'),
    format: t('2 trials', '2 次測試'),
    source: 'https://commons.und.edu/cgi/viewcontent.cgi?article=1678&context=pt-grad',
    equipment: t('Four low PVC pipes, stopwatch, gait belt', '四根 PVC 短管、秒錶、步態安全帶'),
    safety: squareSafety,
    steps: [
      squareSetup,
      t(
        'Count backward aloud by 3 as you step, for example 60, 57, 54. If that’s too hard, try 5s. If needed, name colors or fruits instead.',
        '跨步時大聲倒數，每次減 3，例如 60、57、54。如果有困難，改為每次減 5。仍有困難時，改說顏色或水果的名稱。',
      ),
      t(
        'Watch a demonstration, then practice once with the speaking task. Keep speaking during each timed trial.',
        '先看示範，再練習一次，邊跨步邊說。正式測試時也要一邊走一邊說。',
      ),
      squareRoute,
      squareTiming,
      squareRepeat,
    ],
    result: t(
      squareResult.en + ' Note the speaking task used.',
      squareResult.zh + '同時記錄所用的口述任務。',
    ),
  },
];
