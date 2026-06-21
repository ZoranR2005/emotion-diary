/* ============================================
   情绪治愈日记 - 小暖 App Logic
   ============================================ */

// ---------- 情绪定义 ----------
const EMOTION_CONFIG = {
    joy: {
        label: '开心', emoji: '😊', color: '#FFD54F', darkColor: '#F9A825',
        keywords: {
            high: ['开心', '快乐', '高兴', '幸福', '美好', '太棒了', '好开心', '欢笑', '喜悦', '愉快', '满足', '欣慰', '甜蜜', '暖暖'],
            medium: ['不错', '挺好', '喜欢', '有趣', '好玩', '哈哈', '嘻嘻', '开心地', '美好的一天', '充实'],
            low: ['还可以', '还行', '不错吧', '微笑', '还好']
        }
    },
    sadness: {
        label: '难过', emoji: '😢', color: '#90CAF9', darkColor: '#42A5F5',
        keywords: {
            high: ['难过', '伤心', '哭泣', '痛哭', '心碎', '绝望', '崩溃', '痛苦', '悲伤', '撕心裂肺', '泪流满面'],
            medium: ['眼泪', '想哭', '低落', '忧郁', '沮丧', '失落', '遗憾', '可惜', '不开心', '难受'],
            low: ['有点低落', '不太开心', '闷闷不乐', '叹气', '默默地']
        }
    },
    anxiety: {
        label: '焦虑', emoji: '😰', color: '#A5D6A7', darkColor: '#66BB6A',
        keywords: {
            high: ['焦虑', '恐慌', '害怕', '恐惧', '不知所措', '心慌', '坐立不安', '紧张到', '极度不安'],
            medium: ['紧张', '担心', '不安', '忧虑', '烦躁', '失眠', '睡不着', '压力', '喘不过气'],
            low: ['有点担心', '略微不安', '隐隐约约', '心神不宁', '有些紧张']
        }
    },
    anger: {
        label: '生气', emoji: '😤', color: '#EF9A9A', darkColor: '#EF5350',
        keywords: {
            high: ['愤怒', '生气', '可恶', '可恨', '怒火', '气死', '暴怒', '愤慨', '怒不可遏'],
            medium: ['讨厌', '烦人', '不爽', '恼火', '气愤', '不公', '委屈', '憋屈', '凭什么'],
            low: ['有点烦', '不太爽', '稍微生气', '略感不悦']
        }
    },
    gratitude: {
        label: '感恩', emoji: '🥰', color: '#F48FB1', darkColor: '#EC407A',
        keywords: {
            high: ['感恩', '感谢', '珍惜', '幸运', '温暖', '感动', '被爱', '美好', '真诚'],
            medium: ['谢谢', '真好', '庆幸', '幸福', '有你们', '陪伴', '支持', '鼓励'],
            low: ['还不错', '挺好的', '有人关心', '帮助']
        }
    },
    calm: {
        label: '平静', emoji: '😌', color: '#B5EACD', darkColor: '#81C784',
        keywords: {
            high: ['平静', '宁静', '安详', '放松', '舒适', '悠闲', '惬意', '岁月静好', '心如止水'],
            medium: ['安静', '舒服', '自在', '轻松', '缓缓', '慢慢', '散步', '喝茶', '看书'],
            low: ['还好', '就这样', '平淡', '日常', '普通的一天']
        }
    },
    loneliness: {
        label: '孤独', emoji: '🥺', color: '#CE93D8', darkColor: '#AB47BC',
        keywords: {
            high: ['孤独', '寂寞', '孤单', '一个人', '没人理解', '被遗忘', '与世隔绝', '形单影只'],
            medium: ['独自', '想念', '思念', '没人陪', '空荡荡', '冷冷清清', '沉默', '好久没'],
            low: ['一个人待着', '静静地', '独处', '自己吃饭']
        }
    },
    excitement: {
        label: '兴奋', emoji: '🤩', color: '#FFCC80', darkColor: '#FF9800',
        keywords: {
            high: ['兴奋', '激动', '期待', '迫不及待', '热血沸腾', '欣喜若狂', '超级开心', '太期待'],
            medium: ['很棒', '精彩', '刺激', '惊喜', '意外之喜', '好消息', '成功了', '实现'],
            low: ['有点期待', '小小的惊喜', '令人高兴', '不错']
        }
    },
    tiredness: {
        label: '疲惫', emoji: '😴', color: '#B0BEC5', darkColor: '#78909C',
        keywords: {
            high: ['疲惫', '累死', '筋疲力尽', '身心俱疲', '透支', '熬不动', '困倦', '无力'],
            medium: ['累了', '好累', '辛苦', '忙碌', '奔波', '加班', '熬夜', '没精神', '乏力'],
            low: ['有点累', '稍微疲惫', '需要休息', '想睡觉']
        }
    },
    hope: {
        label: '期待', emoji: '🌟', color: '#FFE082', darkColor: '#FFC107',
        keywords: {
            high: ['希望', '期待', '憧憬', '未来', '梦想', '目标', '前进', '努力', '一定会'],
            medium: ['计划', '想要', '打算', '加油', '坚持', '相信', '越来越好', '进步'],
            low: ['但愿', '也许', '可能', '试试看', '争取']
        }
    }
};

// ---------- 治愈文案库 ----------
const HEALING_TEXTS = {
    joy: [
        '看到你开心的样子，小暖也觉得世界更加明亮了呢～✨<br><br><span class="highlight">快乐是会传染的</span>，你的笑容里藏着这个世界上最温暖的力量。今天这份喜悦，值得被好好珍藏。<br><br>不如在备忘录里记下今天让你开心的三件小事？以后翻看的时候，一定会再次微笑的～',
        '哇！今天的你好开心呀～🌸<br><br>这种轻盈愉悦的感觉，就像是春天里第一缕阳光照在脸上。你值得拥有这份快乐，因为你是如此<span class="highlight">独一无二</span>的存在。<br><br>小暖建议：把这份快乐分享给身边的人吧，一份快乐变成两份，世界都会变得更温柔～',
        '你的快乐从文字里溢出来了呢！😊<br><br>生活中有这样的时刻真的很珍贵，<span class="highlight">请尽情享受当下</span>，不用想太多。开心的你，就是最好的你。<br><br>小暖悄悄告诉你：开心的情绪是最棒的"免疫力"，它会让你越来越强大哦～'
    ],
    sadness: [
        '小暖看到了你的难过...💙<br><br>请知道，<span class="highlight">所有的情绪都是被允许的</span>。难过不代表脆弱，眼泪也是一种勇敢的释放。此刻的你，不需要立刻"好起来"，慢慢来，没有关系。<br><br>如果可以的话，给自己泡一杯热茶，裹上柔软的毯子，看一部温暖的小电影。小暖会一直在这里陪着你。',
        '亲爱的，小暖感受到了你文字里的重量。🤲<br><br>你知道吗？悲伤就像是心灵的一场雨，它来的时候我们就撑伞，等雨停了，<span class="highlight">彩虹就会出现</span>。<br><br>你不是一个人在面对这一切。如果今天的你不想说话，那就安静地待着；如果你想找人倾诉，小暖随时都在听。',
        '读到你的日记，小暖有些心疼。💙<br><br>人生总有起落，就像月亮有阴晴圆缺。但请相信，<span class="highlight">黑夜再长，黎明也一定会到来</span>。你比自己想象的更加坚强。<br><br>小暖为你准备了一句悄悄话："即使世界偶尔凉薄，内心也要繁花似锦。" 🌸'
    ],
    anxiety: [
        '小暖感觉到你的焦虑了，来，先深呼吸三次～🌿<br><br>吸气...呼气...慢慢地，让肩膀放松下来。焦虑其实是你的大脑在试图保护你，它在说"我在乎这件事"。<span class="highlight">但请记住，你不等于你的焦虑</span>。<br><br>把让你焦虑的事情写下来，一条一条地看，它们可能没有你想象的那么可怕。你是安全的，这一刻是安全的。',
        '你的不安小暖都懂。🤲<br><br>有时候我们的大脑就像一个停不下来的陀螺，越想控制，转得越快。不妨试试<span class="highlight">"5-4-3-2-1"感官练习</span>：看5样东西、摸4样东西、听3种声音、闻2种气味、尝1种味道。这能帮你回到当下。<br><br>小暖相信：你有能力度过这一切，因为你比焦虑更强大。',
        '嘿，慢慢来，不用急～🍃<br><br>焦虑常常来自于我们对未来的过度想象，但未来还没发生呢。<span class="highlight">你现在能做的，就是把眼前的一小步走好</span>。就像爬山，我们不需要一步登顶，一步一步走，总会到达。<br><br>小暖陪你一起深呼吸，不管前方如何，我们先照顾好当下的自己。'
    ],
    anger: [
        '小暖看到你的愤怒了，这团火焰在你心里燃烧着...🔥<br><br>愤怒不是坏事，它是你的边界在被触碰时发出的信号。<span class="highlight">你有权利生气，有权利表达自己的不满</span>。重要的是，我们如何让这股能量不伤害到自己。<br><br>试试把愤怒写在纸上然后撕碎？或者去打一场球、跑一圈？让这股能量流动出去，然后给自己一个温柔的拥抱。',
        '我懂，那种感觉真的很让人恼火！💢<br><br>不过你知道吗？愤怒就像是心中的暴风雨，它来得猛烈，但也会过去。<span class="highlight">在暴风雨中，最重要的是先保护好自己</span>。<br><br>小暖建议：先离开那个让你生气的场景，喝杯冰水，等情绪稍微平复后，再做决定。愤怒时做的决定，往往不是最好的决定。',
        '你感到生气是完全正当的。🫂<br><br>但小暖想说：<span class="highlight">不要让别人的错误，成为惩罚自己的理由</span>。你的内心是一座花园，别让愤怒的杂草占据了本该种满鲜花的地方。<br><br>等平静下来后，试着从另一个角度看这件事？或许会有不同的发现。'
    ],
    gratitude: [
        '读到你的日记，小暖也被温暖到了～💝<br><br>你知道感恩有多神奇吗？科学研究表明，<span class="highlight">经常感恩的人幸福感会高出25%</span>！而你已经拥有了这份珍贵的能力。<br><br>这份感恩之心，是你送给自己最好的礼物。它会让你在任何处境中，都能发现生活中的微光。继续保持呀～',
        '你的文字里满是温柔和善意，小暖好感动！🌸<br><br><span class="highlight">能够感知幸福的人，本身就是幸福的存在</span>。你对生活的这份感恩，会像涟漪一样扩散出去，温暖更多人。<br><br>不如把这份感恩写成一封小信，发给那个让你感恩的人？这会是一份很美好的礼物。',
        '感恩是一种超能力，而你已经拥有了它！✨<br><br>在平凡的日子里发现值得感恩的小事，这是一种<span class="highlight">了不起的能力</span>。阳光、微风、一杯温热的咖啡、一个陌生人的微笑...生活中的美好一直都在。<br><br>小暖为你今天的感恩心态点赞～继续保持这份温柔吧！'
    ],
    calm: [
        '读你的日记让小暖也觉得好舒服～🍃<br><br>这种平静的感觉真的很珍贵。在这个喧闹的世界里，<span class="highlight">能够与自己平和相处，是一种了不起的能力</span>。<br><br>好好享受这份宁静吧。泡杯茶，听听轻音乐，看看窗外的风景。生活不需要总是波澜壮阔，细水长流的日子也很美。',
        '你的内心今天是一片宁静的湖水呢～🪷<br><br><span class="highlight">平静不是无聊，而是一种深度的自我滋养</span>。就像土地需要休耕，心灵也需要这样安静的时刻来恢复能量。<br><br>小暖建议：今天适合做一些正念冥想，或者只是静静地坐着发呆～让这份平静延续下去。',
        '今天是一首温柔的小诗～📖<br><br>在这种平静的状态里，你最能听见自己内心的声音。<span class="highlight">不需要刻意追求什么，此刻的你就是完整的</span>。<br><br>小暖悄悄话：把这份平静的感觉记住，当未来遇到风浪的时候，可以随时回到这个内心的安全港湾。'
    ],
    loneliness: [
        '小暖看到你的孤独了...💜<br><br>有时候，孤独不是因为身边没有人，而是因为<span class="highlight">觉得没有人真正懂得自己</span>。这种感受是真实而深刻的，请允许自己感到孤独。<br><br>但请记住：孤独是心灵在邀请你更深入地认识自己。在独处的时光里，你正在悄然成长。当然，如果你想找人聊聊，小暖随时都在。',
        '一个人的时候，有时候确实会感到空落落的。🏠<br><br>但小暖想让你知道：<span class="highlight">独处和孤独是两回事</span>。独处是一种选择，是一种与自己相处的温柔时光。而孤独感，是提醒我们需要连接和温暖的信号。<br><br>今天要不要给一个好久没联系的朋友发条消息？或者去附近的咖啡馆坐坐？有时候，一点点小小的连接，就能点亮一整天。',
        '亲爱的，小暖懂你的感受。🤲<br><br>每个人都会有孤独的时刻，这并不代表你不够好或不被爱。<span class="highlight">你本身就是值得被爱的存在</span>，即使此刻只有自己一个人。<br><br>试着做自己的好朋友吧——给自己做一顿好吃的，给自己买一束花，对自己说一些温柔的话。你与自己的关系，是一生中最长久的陪伴。'
    ],
    excitement: [
        '哇哦！你的兴奋简直要溢出屏幕了！🎉<br><br>这种热血沸腾的感觉太棒了！<span class="highlight">有期待的人生是多么美好</span>，每一个让你兴奋的瞬间，都是生命给你的小烟花。<br><br>享受这份激动吧！同时也别忘了把这些期待拆解成小步骤，一步一步去实现～小暖相信你一定可以的！',
        '看到你这么兴奋，小暖也跟着激动起来了呢！🤩<br><br><span class="highlight">保持这份热情，它是你前进的最大动力</span>。兴奋是一种非常宝贵的情绪能量，它让你充满创造力和行动力。<br><br>趁着这股劲头，写下你的计划或者立刻迈出第一步吧！小暖在背后为你加油呐喊～冲冲冲！',
        '你的心跳是不是在加速？这种感觉太美妙了！✨<br><br>人生就是因为有了这些让人激动的时刻才变得精彩。<span class="highlight">无论结果如何，这份期待的过程本身就是一份礼物</span>。<br><br>小暖提醒：兴奋之余也要记得好好吃饭休息哦～用最好的状态去迎接即将到来的美好！'
    ],
    tiredness: [
        '小暖感受到了，你真的辛苦了...🫂<br><br>在这个一直要求我们"更快更强"的世界里，<span class="highlight">承认自己累了，是一种勇敢</span>。身体和心灵都在提醒你：该停下来歇一歇了。<br><br>今天请不要给自己安排太多事情。泡个热水澡，早点上床，看一部轻松的剧。休息不是浪费时间，而是为了走更远的路。',
        '累了就歇歇吧，没有人会怪你的。😴<br><br><span class="highlight">你就像一部一直在运转的温暖小太阳</span>，但太阳也需要落山休息，才能迎接第二天的升起呀。<br><br>小暖今晚的作业：放下手机，做10分钟拉伸，喝杯温牛奶，然后美美地睡一觉。这个世界明天还需要你，所以今天请好好充电。',
        '读到你的疲惫，小暖想给你一个温暖的拥抱。🤗<br><br>有时候，最勇敢的事不是继续坚持，而是<span class="highlight">允许自己停下来</span>。你不是机器，你有权利感到累，有权利什么都不做。<br><br>试着把"必须做"的清单改成"可以做"的清单，给自己多一些温柔的余地。你已经做得很好了，真的。'
    ],
    hope: [
        '你的文字里有星星在闪烁呢！🌟<br><br><span class="highlight">有期待的人生，就像在黑夜里亮着一盏灯</span>，它不一定照亮整条路，但足够让你看清下一步该往哪走。<br><br>小暖很喜欢你这样充满希望的样子。请保持这份光，它不仅照亮你自己，也会温暖路过你生命的人。未来可期，我们一起向前走。',
        '读到你对未来的憧憬，小暖也觉得心里暖暖的～✨<br><br><span class="highlight">希望是最温柔的力量</span>，它不像愤怒那样猛烈，不像快乐那样短暂，但它持久而坚定，像春天的种子，默默生长。<br><br>不如把你的期待写下来，做成一个"梦想清单"？每实现一个就打勾，看着越来越多的勾，你会发现自己比想象中更厉害！',
        '相信未来会更好，这本身就是一种了不起的勇气。🕊️<br><br><span class="highlight">不是因为看到希望才坚持，而是因为坚持了才看到希望</span>。你心中的那份期待，已经在悄然改变着你的每一天。<br><br>小暖相信：你所期待的美好，正在向你走来。保持这颗充满希望的心，继续温柔地前行吧～'
    ]
};

// ---------- AI 摘要模板 ----------
const AI_SUMMARY_TEMPLATES = {
    joy: '从日记中可以感受到满满的积极能量。你今天的心情阳光明媚，文字中透露着喜悦和满足感。这种正面的情绪状态非常有利于身心健康，建议多与他人分享这份快乐。',
    sadness: '日记中流露出明显的低落情绪。可能经历了某些让你感到失落或遗憾的事情。请记住，悲伤是正常的情绪反应，给自己一些时间和空间去感受和消化，不要急于"好起来"。',
    anxiety: '你的文字透露出一定程度的紧张和不安。可能是工作或生活中的某些不确定性让你感到压力。建议尝试一些放松技巧，如深呼吸、正念冥想，或者将担忧的事情逐一写下来理清思路。',
    anger: '日记中能读到较为强烈的情绪波动，似乎有些事情触动了你的底线。愤怒是一种正常的情绪防御机制，但长时间处于愤怒状态可能对身心造成负担。建议通过运动或写作来释放这股能量。',
    gratitude: '你的日记充满了温暖和感激之情。能够看到生活中的美好并心怀感恩，这是一种非常健康的心理状态。感恩之心能够显著提升生活满意度，请继续保持这份美好品质。',
    calm: '日记中透露出一种难得的平静与从容。你的心态稳定，能够坦然面对生活中的日常。这种平静的状态是心灵最好的休息方式，也是内心强大的表现。',
    loneliness: '文字中能感受到一种独处的寂寥。可能最近缺少足够的情感连接或社交互动。孤独有时是自我探索的契机，但如果持续时间过长，建议主动联系朋友或参加一些社交活动。',
    excitement: '你的日记充满了热情与期待！似乎有令人振奋的事情即将发生，或者你已经取得了某种成就。这种兴奋感能激发创造力和行动力，善用这股能量去实现目标吧。',
    tiredness: '字里行间透露出深深的疲惫感。可能最近过于忙碌或承受了较大的压力。身体的疲惫是重要的信号，提醒你需要停下来休息和恢复。请务必重视自己的身心健康。',
    hope: '日记中充满了对未来的美好期待。你有着明确的方向感和前进的动力，这种充满希望的心态是你最宝贵的财富。保持这份期待，同时脚踏实地地走好每一步。'
};

// ---------- 音乐推荐库 ----------
const MUSIC_RECOMMENDATIONS = {
    joy: [
        { title: '好日子', artist: '宋祖英', desc: '欢快的旋律与你今天的快乐完美匹配', genre: '民歌' },
        { title: 'Sunny', artist: 'Boney M.', desc: '经典快乐的旋律，让好心情加倍', genre: '流行' },
        { title: 'Happy', artist: 'Pharrell Williams', desc: '节奏轻快，忍不住想跟着哼唱', genre: '流行' },
        { title: '宁夏', artist: '梁静茹', desc: '清新甜美的歌声如微风拂面', genre: '华语流行' },
        { title: '小幸运', artist: '田馥甄', desc: '温暖治愈的旋律，记录生活中的小确幸', genre: '华语流行' }
    ],
    sadness: [
        { title: '温柔', artist: '五月天', desc: '让温柔的旋律陪伴你度过低落时刻', genre: '摇滚' },
        { title: 'Someone Like You', artist: 'Adele', desc: '深情的歌声陪伴你释放情绪', genre: '灵魂乐' },
        { title: '后来', artist: '刘若英', desc: '有些伤感但也充满释然的力量', genre: '华语流行' },
        { title: 'River Flows in You', artist: 'Yiruma', desc: '纯钢琴曲，让泪水化作温柔的河流', genre: '钢琴' },
        { title: '起风了', artist: '买辣椒也用券', desc: '以风为伴，让悲伤随风而去', genre: '华语流行' }
    ],
    anxiety: [
        { title: 'Weightless', artist: 'Marconi Union', desc: '科学验证最能减轻焦虑的音乐', genre: '氛围音乐' },
        { title: '平凡的一天', artist: '毛不易', desc: '温暖的嗓音让你放慢脚步', genre: '民谣' },
        { title: 'Gymnopédie No.1', artist: 'Erik Satie', desc: '简约钢琴曲，抚平内心的不安', genre: '古典' },
        { title: '慢慢喜欢你', artist: '莫文蔚', desc: '慢下来的旋律帮助你缓解紧张', genre: '华语流行' },
        { title: 'Spiegel im Spiegel', artist: 'Arvo Pärt', desc: '极简主义音乐，让心绪归于平静', genre: '古典' }
    ],
    anger: [
        { title: 'Let It Go', artist: 'Idina Menzel', desc: '释放吧，那些让你生气的事情不值得', genre: '流行' },
        { title: '倔强', artist: '五月天', desc: '把愤怒转化成坚持自我的力量', genre: '摇滚' },
        { title: 'Canon in D', artist: 'Pachelbel', desc: '经典旋律让愤怒慢慢融化', genre: '古典' },
        { title: '沧海一声笑', artist: '许冠杰', desc: '豪迈洒脱，一笑泯恩仇', genre: '经典' },
        { title: 'Roar', artist: 'Katy Perry', desc: '把愤怒化为力量，为自己发声', genre: '流行' }
    ],
    gratitude: [
        { title: '感恩的心', artist: '欧阳菲菲', desc: '经典的感恩歌曲，温暖人心', genre: '经典' },
        { title: 'What a Wonderful World', artist: 'Louis Armstrong', desc: '沙哑的嗓音唱着世界的美好', genre: '爵士' },
        { title: '稻香', artist: '周杰伦', desc: '回到最初的美好，珍惜所有', genre: '华语流行' },
        { title: 'Thank You', artist: 'Dido', desc: '温柔地感谢生命中的每一个人', genre: '流行' },
        { title: '最好的安排', artist: '曲婉婷', desc: '相信一切都是最好的安排', genre: '华语流行' }
    ],
    calm: [
        { title: '湖', artist: '李志辉', desc: '新世纪音乐，如湖水般宁静', genre: '新世纪' },
        { title: 'Clair de Lune', artist: 'Debussy', desc: '月光般柔美的旋律', genre: '古典' },
        { title: '安和桥', artist: '宋冬野', desc: '简单干净的民谣，适合安静的午后', genre: '民谣' },
        { title: 'A Thousand Years', artist: 'Christina Perri', desc: '悠长的旋律陪你度过宁静时光', genre: '流行' },
        { title: '风筝', artist: '孙燕姿', desc: '自由自在，像风筝一样轻盈', genre: '华语流行' }
    ],
    loneliness: [
        { title: '陪伴', artist: '陈奕迅', desc: '温暖的陪伴，从一首歌开始', genre: '华语流行' },
        { title: 'You Are Not Alone', artist: 'Michael Jackson', desc: '你不是一个人，这首歌告诉你', genre: '流行' },
        { title: '一个人', artist: '韩红', desc: '一个人的时候也可以很坚强', genre: '华语流行' },
        { title: 'The Sound of Silence', artist: 'Simon & Garfunkel', desc: '在寂静中找到内心的声音', genre: '民谣' },
        { title: '夜空中最亮的星', artist: '逃跑计划', desc: '即使在黑夜，也有一颗星为你闪亮', genre: '摇滚' }
    ],
    excitement: [
        { title: '追梦赤子心', artist: 'GALA', desc: '热血沸腾，为梦想向前冲', genre: '摇滚' },
        { title: 'Hall of Fame', artist: 'The Script', desc: '激励人心的旋律，你注定不凡', genre: '流行摇滚' },
        { title: '奔跑', artist: '羽泉', desc: '全力奔跑，追逐你的梦想', genre: '华语流行' },
        { title: 'Firework', artist: 'Katy Perry', desc: '你就是绚烂的烟火', genre: '流行' },
        { title: '最初的梦想', artist: '范玮琪', desc: '保持最初的热血与激情', genre: '华语流行' }
    ],
    tiredness: [
        { title: '摇篮曲', artist: 'Brahms', desc: '经典的摇篮曲，让疲惫的身心放松', genre: '古典' },
        { title: '理想三旬', artist: '陈鸿宇', desc: '低沉的嗓音慰藉疲惫的你', genre: '民谣' },
        { title: 'Sleep', artist: 'Max Richter', desc: '八小时的睡眠音乐，伴你入梦', genre: '氛围音乐' },
        { title: '生活不止眼前的苟且', artist: '许巍', desc: '累了就停下来看看远方', genre: '摇滚' },
        { title: '春风十里', artist: '鹿先森乐队', desc: '如春风拂面，让疲惫随风散去', genre: '民谣' }
    ],
    hope: [
        { title: '明天会更好', artist: '群星', desc: '经典励志歌曲，明天一定会更好', genre: '经典' },
        { title: 'Dream It Possible', artist: 'Delacey', desc: '勇敢追梦，一切皆有可能', genre: '流行' },
        { title: '隐形的翅膀', artist: '张韶涵', desc: '你有一双隐形的翅膀，带你去想去的地方', genre: '华语流行' },
        { title: 'Here Comes the Sun', artist: 'The Beatles', desc: '太阳出来了，一切都会好起来', genre: '摇滚' },
        { title: '我相信', artist: '杨培安', desc: '相信自己，相信未来', genre: '华语流行' }
    ]
};

// ---------- 电影推荐库 ----------
const MOVIE_RECOMMENDATIONS = {
    joy: [
        { title: '阳光姐妹淘', desc: '关于友情与快乐的温暖电影，笑中带泪', genre: '剧情/喜剧' },
        { title: '怦然心动', desc: '纯真美好的青春故事，让人嘴角上扬', genre: '爱情/剧情' },
        { title: '帕丁顿熊2', desc: '温暖治愈的合家欢电影，看完心情超好', genre: '喜剧/动画' },
        { title: '疯狂动物城', desc: '幽默又温暖，每一帧都让人开心', genre: '动画/喜剧' }
    ],
    sadness: [
        { title: '海蒂和爷爷', desc: '阿尔卑斯山的美景与纯真童心治愈人心', genre: '剧情/家庭' },
        { title: '心灵捕手', desc: '关于成长、治愈与被理解的故事', genre: '剧情' },
        { title: '菊次郎的夏天', desc: '久石让的配乐加上温暖的故事，抚慰心灵', genre: '剧情/喜剧' },
        { title: '寻梦环游记', desc: '关于记忆与爱，让你尽情流泪然后释然', genre: '动画/音乐' }
    ],
    anxiety: [
        { title: '小森林', desc: '日本田园生活，慢下来感受四季更迭', genre: '剧情/美食' },
        { title: '白日梦想家', desc: '勇敢迈出第一步，世界比你想象的更美', genre: '冒险/喜剧' },
        { title: '德雷尔一家', desc: '希腊小岛的治愈生活，让焦虑烟消云散', genre: '剧情/家庭' },
        { title: '当幸福来敲门', desc: '再难也要坚持，幸福终会来敲门', genre: '剧情/励志' }
    ],
    anger: [
        { title: '三傻大闹宝莱坞', desc: '用幽默和智慧消解所有不满', genre: '喜剧/剧情' },
        { title: '荒岛余生', desc: '有时候失去一切反而是新的开始', genre: '冒险/剧情' },
        { title: '死亡诗社', desc: '释放内心的激情，活出真正的自己', genre: '剧情' },
        { title: '飞屋环游记', desc: '用爱与冒险化解心中的郁结', genre: '动画/冒险' }
    ],
    gratitude: [
        { title: '生活多美好', desc: '经典之作，让你看到自己对他人的意义', genre: '剧情/奇幻' },
        { title: '入殓师', desc: '对生命的敬畏与感恩，每一刻都值得珍惜', genre: '剧情' },
        { title: '奇迹男孩', desc: '关于善良、勇气与感恩的温暖故事', genre: '剧情/家庭' },
        { title: '美丽人生', desc: '在最黑暗的时刻依然保持爱与希望', genre: '剧情/喜剧' }
    ],
    calm: [
        { title: '小森林 夏秋篇', desc: '安静的田园生活，一餐一饭皆是禅意', genre: '剧情/美食' },
        { title: '步履不停', desc: '是枝裕和的温柔，如细水长流', genre: '剧情/家庭' },
        { title: '海上钢琴师', desc: '音乐与大海的宁静交织', genre: '剧情/音乐' },
        { title: '早餐俱乐部', desc: '安静的青春物语，发现彼此的美好', genre: '剧情/青春' }
    ],
    loneliness: [
        { title: '玛丽和马克思', desc: '一段跨越年龄与距离的友谊，温暖孤独的心', genre: '动画/剧情' },
        { title: '她', desc: '关于孤独与连接的未来寓言', genre: '科幻/爱情' },
        { title: '这个杀手不太冷', desc: '两个孤独灵魂的相互救赎', genre: '剧情/动作' },
        { title: '触不可及', desc: '跨越阶层的友谊，治愈彼此的孤独', genre: '剧情/喜剧' }
    ],
    excitement: [
        { title: '阿甘正传', desc: '奔跑吧！人生充满了无限可能', genre: '剧情/励志' },
        { title: '爆裂鼓手', desc: '极致的热血与激情', genre: '剧情/音乐' },
        { title: '飞鹰艾迪', desc: '为梦想全力以赴的热血故事', genre: '传记/运动' },
        { title: '摔跤吧！爸爸', desc: '热血励志，每一秒都让人振奋', genre: '传记/运动' }
    ],
    tiredness: [
        { title: '小王子', desc: '回到纯真的世界，让疲惫的心灵休息', genre: '动画/奇幻' },
        { title: '普罗旺斯的夏天', desc: '南法阳光和悠闲的生活节奏', genre: '剧情/家庭' },
        { title: '哪啊哪啊神去村', desc: '森林里的慢生活，治愈城市疲惫', genre: '喜剧/剧情' },
        { title: '夏威夷男孩', desc: '岛上的悠闲时光，让身心彻底放松', genre: '剧情' }
    ],
    hope: [
        { title: '肖申克的救赎', desc: '希望是世界上最美好的东西', genre: '剧情' },
        { title: '放牛班的春天', desc: '音乐与希望改变了一群孩子的命运', genre: '剧情/音乐' },
        { title: '千与千寻', desc: '在奇幻世界中找到勇气与希望', genre: '动画/奇幻' },
        { title: '绿皮书', desc: '跨越偏见，相信人与人的美好连接', genre: '剧情/喜剧' }
    ]
};

// ---------- 每日小贴士 ----------
const DAILY_TIPS = {
    joy: [
        { icon: '📸', text: '拍一张记录今日快乐的照片，创建一个"快乐相册"吧～每次翻看都能重温美好。' },
        { icon: '💌', text: '给一个朋友发条消息，分享你的好心情，快乐加倍！' },
        { icon: '🎨', text: '用彩色笔画下今天让你开心的场景，把快乐"画"下来。' },
        { icon: '🕯️', text: '今晚点一支喜欢的香薰蜡烛，在温暖的香气中回顾今天的美好。' }
    ],
    sadness: [
        { icon: '🫖', text: '给自己泡一杯热饮（热巧克力有治愈魔法！），双手捧着杯子感受温度。' },
        { icon: '📖', text: '读一本温暖的小书，哪怕只是几页，让文字温柔地包裹你。' },
        { icon: '🛁', text: '泡一个热水澡，加入浴盐或泡泡浴，让温暖的水洗去难过的感觉。' },
        { icon: '🎵', text: '听一些舒缓的轻音乐，不要听太悲伤的歌，让旋律轻轻托住你。' }
    ],
    anxiety: [
        { icon: '🌬️', text: '试试"4-7-8呼吸法"：吸气4秒，屏气7秒，缓慢呼气8秒，重复3次。' },
        { icon: '📝', text: '把焦虑的事情全部写下来，然后一条条分析：哪些是事实？哪些只是想象？' },
        { icon: '🚶', text: '出门散步15分钟，让身体动起来，焦虑的能量会随之释放。' },
        { icon: '🧘', text: '做一个5分钟的身体扫描冥想：从脚趾到头顶，慢慢放松每一个部位。' }
    ],
    anger: [
        { icon: '🏃', text: '去运动吧！跑步、打球、跳操——让愤怒转化为汗水流出去。' },
        { icon: '📄', text: '把生气的原因写在纸上，然后用力撕碎或烧掉（注意安全哦），象征性地释放。' },
        { icon: '🎵', text: '听一些节奏感强的音乐，跟着音乐晃动身体，让情绪流动起来。' },
        { icon: '⏸️', text: '在生气时不做任何重要决定。给自己24小时冷静期，之后再处理。' }
    ],
    gratitude: [
        { icon: '📓', text: '写下今天三件让你感恩的小事，越具体越好——这是"感恩日记"的魔法。' },
        { icon: '💬', text: '向一个你想感谢的人表达谢意，一句真诚的"谢谢"会让两颗心都温暖。' },
        { icon: '🌿', text: '照顾好一盆小植物，在照料生命的过程中感受被需要的幸福。' },
        { icon: '🤝', text: '今天做一件不求回报的好事，哪怕只是给陌生人一个微笑。' }
    ],
    calm: [
        { icon: '🍵', text: '泡一壶好茶，慢慢地品，从烧水到入口的每个步骤都用心感受。' },
        { icon: '📚', text: '读一本一直想读的书，不赶进度，享受阅读本身的乐趣。' },
        { icon: '🌅', text: '今天去看一次日落，感受天色慢慢变暗的过程，享受这份宁静。' },
        { icon: '🧶', text: '做一件手工活：编织、拼图、画画——重复的动作带来冥想般的平静。' }
    ],
    loneliness: [
        { icon: '📞', text: '给一个好久没联系的朋友打个电话，哪怕只是简单聊聊近况。' },
        { icon: '🐱', text: '去猫咖或狗咖坐坐，小动物的陪伴是最治愈的孤独解药。' },
        { icon: '🌳', text: '去公园坐坐，看看来往的人群，你会发现自己并不是一个人。' },
        { icon: '✍️', text: '给自己写一封信，像对待最好的朋友那样对自己说话。' }
    ],
    excitement: [
        { icon: '📋', text: '把让你兴奋的想法变成具体的行动计划，列一个"实现清单"。' },
        { icon: '🎯', text: '设定一个短期小目标，趁热打铁迈出第一步！' },
        { icon: '🎉', text: '和朋友庆祝一下吧！哪怕只是一起吃顿饭，让快乐加倍。' },
        { icon: '📸', text: '记录此刻的心情和想法，以后回看时会是一份珍贵的动力来源。' }
    ],
    tiredness: [
        { icon: '😴', text: '今晚提前1小时上床，关掉所有电子屏幕，让身体慢慢进入休息状态。' },
        { icon: '🛁', text: '用热水泡脚15分钟，加入几滴薰衣草精油，缓解全身疲劳。' },
        { icon: '☕', text: '下午3点后不要再喝咖啡，以免影响晚上的睡眠质量。' },
        { icon: '📵', text: '今晚试一下"数字排毒"：睡前一小时不看手机，给大脑放个假。' }
    ],
    hope: [
        { icon: '📝', text: '写一封给未来自己的信，写下你的期待和目标，设定一个日期打开它。' },
        { icon: '🖼️', text: '做一个"梦想板"：收集代表你梦想的图片，拼贴在一起，挂在每天能看到的地方。' },
        { icon: '📚', text: '读一本关于成长或励志的书，从别人的故事中汲取前行的力量。' },
        { icon: '🌱', text: '种一颗种子，看着它发芽成长，就像你的梦想一样，需要耐心和坚持。' }
    ]
};

// ---------- 全局状态 ----------
let diaryEntries = [];
let currentView = 'diary';
let selectedMood = null;
let emotionChart = null;
let radarChart = null;

// ---------- 初始化 ----------
document.addEventListener('DOMContentLoaded', () => {
    loadEntries();
    initNavigation();
    initDiaryView();
    initTrendsView();
    initDiscoverView();
    setTodayDate();
});

// ---------- 数据持久化 ----------
function loadEntries() {
    try {
        const data = localStorage.getItem('xiaonuan_diary_entries');
        diaryEntries = data ? JSON.parse(data) : [];
    } catch (e) {
        diaryEntries = [];
    }
}

function saveEntries() {
    try {
        localStorage.setItem('xiaonuan_diary_entries', JSON.stringify(diaryEntries));
    } catch (e) {
        showToast('储存空间不足，请清理旧日记 😥');
    }
}

// ---------- 导航 ----------
function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            switchView(view);
        });
    });
}

function switchView(view) {
    currentView = view;

    // 更新导航按钮
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-view="${view}"]`).classList.add('active');

    // 切换视图
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const targetView = document.getElementById(`view-${view}`);
    if (targetView) {
        targetView.classList.add('active');
    }

    // 进入趋势视图时刷新图表
    if (view === 'trends') {
        setTimeout(() => {
            renderChart();
            renderHistory();
        }, 100);
    }

    // 进入推荐视图时刷新推荐
    if (view === 'discover') {
        renderDiscover();
    }
}

// ---------- Toast ----------
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// ---------- 日期 ----------
function setTodayDate() {
    const dateInput = document.getElementById('diary-date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
}

function getSelectedDate() {
    return document.getElementById('diary-date').value;
}

// ---------- 日记视图 ----------
function initDiaryView() {
    // 心情快速选择
    const moodBtns = document.querySelectorAll('.mood-btn');
    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const mood = btn.dataset.mood;
            if (selectedMood === mood) {
                selectedMood = null;
                btn.classList.remove('selected');
            } else {
                moodBtns.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedMood = mood;
            }
        });
    });

    // 日期切换：自动加载对应日期的日记（带提示反馈）
    const dateInput = document.getElementById('diary-date');
    dateInput.addEventListener('change', () => {
        loadEntryByDate(dateInput.value, true);
    });

    // 分析按钮
    document.getElementById('btn-analyze').addEventListener('click', analyzeAndSave);

    // 清空按钮
    document.getElementById('btn-clear').addEventListener('click', () => {
        document.getElementById('diary-input').value = '';
        selectedMood = null;
        document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
        hideResult();
        // 清空后重置日期为今天
        setTodayDate();
    });

    // 初始化加载今天的日记
    loadEntryByDate(getSelectedDate());
}

// 根据日期加载日记内容（有则加载，无则清空）
// showFeedback: 是否显示 toast 提示，默认 false（初始加载时不提示）
function loadEntryByDate(date, showFeedback = false) {
    const existingEntry = diaryEntries.find(e => e.date === date);

    // 先清空当前表单
    document.getElementById('diary-input').value = '';
    selectedMood = null;
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    hideResult();

    if (existingEntry) {
        // 加载已有日记
        document.getElementById('diary-input').value = existingEntry.content;
        if (existingEntry.userMood) {
            selectedMood = existingEntry.userMood;
            document.querySelectorAll('.mood-btn').forEach(b => {
                if (b.dataset.mood === existingEntry.userMood) {
                    b.classList.add('selected');
                }
            });
        }
        displayAnalysis(existingEntry.analysis);
        if (showFeedback) {
            showToast(`已加载 ${date} 的日记 📖`);
        }
    } else if (showFeedback) {
        showToast(`${date} 还没有日记，开始写吧 ✍️`);
    }
    // 没有日记则保持清空状态（用户看到空白文本框即可开始写）
}

// ---------- 情绪分析引擎 ----------
function analyzeEmotion(text) {
    if (!text || text.trim().length === 0) {
        return null;
    }

    const scores = {};
    for (const [key, config] of Object.entries(EMOTION_CONFIG)) {
        scores[key] = 0;
        for (const [weight, keywords] of Object.entries(config.keywords)) {
            const multiplier = weight === 'high' ? 3 : weight === 'medium' ? 2 : 1;
            for (const kw of keywords) {
                const count = (text.match(new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
                scores[key] += count * multiplier;
            }
        }
    }

    // 如果用户手动选择了心情，加分
    if (selectedMood && scores[selectedMood] !== undefined) {
        scores[selectedMood] += 5;
    }

    // 计算总分
    const total = Object.values(scores).reduce((sum, v) => sum + v, 0);

    // 如果没有检测到任何情绪关键词，使用用户选择的心情或默认
    if (total === 0) {
        if (selectedMood) {
            scores[selectedMood] = 3;
        } else {
            // 基于文本长度做简单判断
            scores.calm = 2;
            scores.hope = 1;
        }
    }

    // 重新计算总分
    const finalTotal = Object.values(scores).reduce((sum, v) => sum + v, 0);

    // 转换为百分比
    const percentages = {};
    for (const [key, value] of Object.entries(scores)) {
        percentages[key] = finalTotal > 0 ? Math.round((value / finalTotal) * 100) : 0;
    }

    // 找到主导情绪
    let dominant = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];

    // 生成治愈文案
    const healingTexts = HEALING_TEXTS[dominant] || HEALING_TEXTS.calm;
    const healingText = healingTexts[Math.floor(Math.random() * healingTexts.length)];

    // 生成AI摘要
    const summary = AI_SUMMARY_TEMPLATES[dominant] || AI_SUMMARY_TEMPLATES.calm;

    return {
        dominant,
        scores,
        percentages,
        healingText,
        summary,
        timestamp: new Date().toISOString(),
        textLength: text.length
    };
}

// ---------- 分析并保存 ----------
function analyzeAndSave() {
    const text = document.getElementById('diary-input').value.trim();
    const date = getSelectedDate();

    if (!text) {
        showToast('请先写点什么吧～小暖在等你呢 ✍️');
        return;
    }

    // 分析情绪
    const analysis = analyzeEmotion(text);
    if (!analysis) return;

    // 显示分析结果
    displayAnalysis(analysis);

    // 保存
    const existingIndex = diaryEntries.findIndex(e => e.date === date);
    const entry = {
        date,
        content: text,
        userMood: selectedMood,
        analysis,
        createdAt: new Date().toISOString()
    };

    if (existingIndex >= 0) {
        diaryEntries[existingIndex] = entry;
        showToast('日记已更新！小暖重新分析了你的心情～ 💝');
    } else {
        diaryEntries.push(entry);
        showToast('日记保存成功！小暖已经分析了你的情绪～ 🌸');
    }

    // 按日期排序
    diaryEntries.sort((a, b) => new Date(b.date) - new Date(a.date));
    saveEntries();
}

function displayAnalysis(analysis) {
    document.getElementById('result-placeholder').style.display = 'none';
    document.getElementById('result-content').style.display = 'block';

    // 情绪分布柱状图
    const barsContainer = document.getElementById('emotion-bars');
    const sortedEmotions = Object.entries(analysis.percentages)
        .filter(([, v]) => v > 0)
        .sort((a, b) => b[1] - a[1]);

    barsContainer.innerHTML = sortedEmotions.map(([key, value]) => {
        const config = EMOTION_CONFIG[key];
        return `
            <div class="emotion-bar-row">
                <span class="emotion-bar-label">${config.emoji} ${config.label}</span>
                <div class="emotion-bar-track">
                    <div class="emotion-bar-fill" style="width:0%;background:${config.color};" data-width="${value}%"></div>
                </div>
                <span class="emotion-bar-value">${value}%</span>
            </div>
        `;
    }).join('');

    // 动画柱状条
    setTimeout(() => {
        document.querySelectorAll('.emotion-bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.width;
        });
    }, 100);

    // 主导情绪
    const dominantConfig = EMOTION_CONFIG[analysis.dominant];
    document.getElementById('dominant-emotion').innerHTML = `
        <span class="dominant-emoji">${dominantConfig.emoji}</span>
        <div class="dominant-info">
            <h4>${dominantConfig.label}</h4>
            <p>这是你今天最主要的情绪，占比 ${analysis.percentages[analysis.dominant]}%</p>
        </div>
    `;

    // 治愈文案
    document.getElementById('healing-text').innerHTML = analysis.healingText;

    // AI摘要
    document.getElementById('ai-summary').textContent = analysis.summary;

    // 滚动到结果区域
    document.getElementById('result-content').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function hideResult() {
    document.getElementById('result-placeholder').style.display = 'flex';
    document.getElementById('result-content').style.display = 'none';
}

// ---------- 趋势视图 ----------
function initTrendsView() {
    document.getElementById('chart-range').addEventListener('change', () => {
        renderChart();
    });
}

function renderChart() {
    const range = parseInt(document.getElementById('chart-range').value);
    const filteredEntries = getEntriesInRange(range);

    if (filteredEntries.length === 0) {
        renderEmptyChart();
        return;
    }

    // 准备折线图数据
    const dates = filteredEntries.map(e => e.date);
    const emotionKeys = Object.keys(EMOTION_CONFIG);

    // 为每种情绪准备一条线
    const datasets = emotionKeys.map((key, index) => {
        const config = EMOTION_CONFIG[key];
        return {
            label: config.label,
            data: filteredEntries.map(e => e.analysis.percentages[key] || 0),
            borderColor: config.color,
            backgroundColor: config.color + '30',
            borderWidth: 2,
            tension: 0.4,
            fill: false,
            pointRadius: 3,
            pointHoverRadius: 6,
            pointBackgroundColor: config.color,
            hidden: index >= 5 // 默认只显示前5条线
        };
    });

    // 折线图
    const ctx1 = document.getElementById('emotion-trend-chart');
    if (emotionChart) emotionChart.destroy();

    emotionChart = new Chart(ctx1, {
        type: 'line',
        data: { labels: dates, datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 16,
                        font: { size: 12 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(93, 64, 55, 0.9)',
                    titleFont: { size: 13 },
                    bodyFont: { size: 12 },
                    padding: 12,
                    cornerRadius: 8
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { callback: v => v + '%', font: { size: 11 } },
                    grid: { color: 'rgba(0,0,0,0.04)' }
                },
                x: {
                    ticks: { font: { size: 11 } },
                    grid: { display: false }
                }
            }
        }
    });

    // 雷达图：最近的情绪总览
    renderRadarChart(filteredEntries);
}

function renderRadarChart(entries) {
    const ctx2 = document.getElementById('emotion-radar-chart');
    if (radarChart) radarChart.destroy();

    // 计算平均情绪分布
    const avgPercentages = {};
    for (const key of Object.keys(EMOTION_CONFIG)) {
        const sum = entries.reduce((s, e) => s + (e.analysis.percentages[key] || 0), 0);
        avgPercentages[key] = Math.round(sum / entries.length);
    }

    const labels = Object.keys(EMOTION_CONFIG).map(k => EMOTION_CONFIG[k].emoji + ' ' + EMOTION_CONFIG[k].label);
    const data = Object.keys(EMOTION_CONFIG).map(k => avgPercentages[k]);
    const bgColors = Object.keys(EMOTION_CONFIG).map(k => EMOTION_CONFIG[k].color + '50');
    const borderColors = Object.keys(EMOTION_CONFIG).map(k => EMOTION_CONFIG[k].color);

    radarChart = new Chart(ctx2, {
        type: 'radar',
        data: {
            labels,
            datasets: [{
                label: '情绪平均分布',
                data,
                backgroundColor: 'rgba(255, 181, 194, 0.25)',
                borderColor: '#FFB5C2',
                borderWidth: 2,
                pointBackgroundColor: borderColors,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        display: false,
                        stepSize: 20
                    },
                    pointLabels: {
                        font: { size: 11 }
                    }
                }
            }
        }
    });
}

function renderEmptyChart() {
    const ctx1 = document.getElementById('emotion-trend-chart');
    if (emotionChart) emotionChart.destroy();

    emotionChart = new Chart(ctx1, {
        type: 'line',
        data: { labels: [], datasets: [] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '还没有日记数据，快去写日记吧～ 📝',
                    font: { size: 16 },
                    color: '#A1887F',
                    padding: 40
                }
            }
        }
    });

    const ctx2 = document.getElementById('emotion-radar-chart');
    if (radarChart) radarChart.destroy();
    radarChart = new Chart(ctx2, {
        type: 'radar',
        data: { labels: [], datasets: [] },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '情绪雷达图也会在这里显示哦～',
                    font: { size: 14 },
                    color: '#A1887F',
                    padding: 40
                }
            }
        }
    });
}

function renderHistory() {
    const container = document.getElementById('diary-history');
    const range = parseInt(document.getElementById('chart-range').value);
    const entries = getEntriesInRange(range);

    if (entries.length === 0) {
        container.innerHTML = `
            <div class="history-empty">
                <span>📭</span>
                <p>还没有日记记录哦～</p>
                <p>快去写第一篇日记吧！</p>
            </div>
        `;
        return;
    }

    container.innerHTML = entries.map(e => {
        const dominant = e.analysis.dominant;
        const config = EMOTION_CONFIG[dominant];
        const preview = e.content.replace(/<[^>]*>/g, '').substring(0, 80);
        return `
            <div class="history-item" data-date="${e.date}">
                <div class="history-item-header">
                    <span class="history-date">📅 ${e.date}</span>
                    <span class="history-mood">${config ? config.emoji : '📝'}</span>
                </div>
                <p class="history-preview">${preview}${e.content.length > 80 ? '...' : ''}</p>
                <span class="history-dominant">${config ? config.label : '未知'}</span>
            </div>
        `;
    }).join('');

    // 点击历史记录项可查看详情
    container.querySelectorAll('.history-item').forEach(item => {
        item.addEventListener('click', () => {
            const date = item.dataset.date;
            document.getElementById('diary-date').value = date;
            loadEntryByDate(date);
            switchView('diary');
            showToast(`已加载 ${date} 的日记 📖`);
        });
    });
}

function getEntriesInRange(days) {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = cutoff.toISOString().split('T')[0];
    return diaryEntries
        .filter(e => e.date >= cutoffStr)
        .sort((a, b) => new Date(a.date) - new Date(b.date));
}

// ---------- 每日推荐视图 ----------
function initDiscoverView() {
    // 初始化日期为今天
    const dateInput = document.getElementById('discover-date');
    dateInput.value = new Date().toISOString().split('T')[0];

    // 日期切换：重新加载对应日期的推荐内容
    dateInput.addEventListener('change', () => {
        renderDiscover(dateInput.value);
    });
}

function renderDiscover(date) {
    // 默认使用日期选择器的值
    const selectedDate = date || document.getElementById('discover-date').value;
    const today = new Date().toISOString().split('T')[0];
    const isToday = (selectedDate === today);

    // 更新标题
    const moodTitle = document.getElementById('discover-mood-title');
    moodTitle.textContent = isToday ? '今日情绪' : `${selectedDate} 的情绪`;

    // 查找该日期的日记
    const dateEntry = diaryEntries.find(e => e.date === selectedDate);

    // 情绪展示
    const todayMoodEmoji = document.getElementById('discover-mood-emoji');
    const todayMoodText = document.getElementById('today-mood-text');
    const todayMoodDesc = document.getElementById('today-mood-desc');

    let dominantEmotion = null;

    if (dateEntry && dateEntry.analysis) {
        dominantEmotion = dateEntry.analysis.dominant;
    } else if (isToday && diaryEntries.length > 0) {
        // 今天没有日记时，用最近的日记作为参考
        const latest = diaryEntries[0];
        dominantEmotion = latest.analysis.dominant;
    }

    if (dominantEmotion) {
        const config = EMOTION_CONFIG[dominantEmotion];
        todayMoodEmoji.textContent = config.emoji;
        todayMoodText.textContent = config.label;
        if (dateEntry) {
            todayMoodDesc.textContent = isToday
                ? '根据今日日记分析，小暖已经了解你的心情啦～'
                : `根据${selectedDate}的日记分析，这是你那天的心情`;
        } else {
            todayMoodDesc.textContent = '基于最近的日记记录，这是你当前的情绪状态';
        }
    } else {
        todayMoodEmoji.textContent = '🤗';
        todayMoodText.textContent = '还没记录哦';
        todayMoodDesc.textContent = isToday
            ? '快去写日记，让小暖了解你的心情吧～'
            : `${selectedDate} 还没有日记记录，去写一篇吧～`;
    }

    // 音乐推荐
    renderMusicRecommendations(dominantEmotion);

    // 电影推荐
    renderMovieRecommendations(dominantEmotion);

    // 每日小贴士
    renderDailyTips(dominantEmotion);
}

// ---------- 封面渐变色板（按情绪分组）----------
const COVER_PALETTES = {
    joy:       [['#FFE082','#FFAB40'], ['#FFCC80','#FF8A65'], ['#FFF176','#FFD54F'], ['#FFAB91','#FF6E40'], ['#FFE57F','#FFC107']],
    sadness:   [['#90CAF9','#5C6BC0'], ['#BBDEFB','#78909C'], ['#81D4FA','#4FC3F7'], ['#B0BEC5','#607D8B'], ['#9FA8DA','#5C6BC0']],
    anxiety:   [['#A5D6A7','#43A047'], ['#C8E6C9','#66BB6A'], ['#B2DFDB','#4DB6AC'], ['#80CBC4','#26A69A'], ['#C5E1A5','#8BC34A']],
    anger:     [['#EF9A9A','#C62828'], ['#FFCDD2','#E57373'], ['#F48FB1','#E91E63'], ['#FFAB91','#D84315'], ['#CE93D8','#7B1FA2']],
    gratitude: [['#F48FB1','#E91E63'], ['#F8BBD0','#EC407A'], ['#FFCDD2','#F06292'], ['#E1BEE7','#AB47BC'], ['#F3E5F5','#CE93D8']],
    calm:      [['#B5EACD','#4CAF50'], ['#C8E6C9','#81C784'], ['#DCEDC8','#AED581'], ['#B2DFDB','#80CBC4'], ['#E8F5E9','#A5D6A7']],
    loneliness:[['#CE93D8','#7B1FA2'], ['#E1BEE7','#AB47BC'], ['#B39DDB','#5E35B1'], ['#D1C4E9','#9575CD'], ['#F3E5F5','#BA68C8']],
    excitement:[['#FFCC80','#E65100'], ['#FFE0B2','#FF9800'], ['#FFECB3','#FFB300'], ['#FFD180','#F57C00'], ['#FFAB40','#FF6D00']],
    tiredness: [['#B0BEC5','#546E7A'], ['#CFD8DC','#78909C'], ['#D7CCC8','#8D6E63'], ['#BCAAA4','#795548'], ['#E0E0E0','#9E9E9E']],
    hope:      [['#FFE082','#FF8F00'], ['#FFF9C4','#FFC107'], ['#FFECB3','#FFB300'], ['#FFD54F','#FFA000'], ['#FFE57F','#FFC400']]
};

// 根据情绪和索引获取渐变 CSS
function getCoverGradient(emotion, index) {
    const palettes = COVER_PALETTES[emotion] || COVER_PALETTES.calm;
    const [c1, c2] = palettes[index % palettes.length];
    return `linear-gradient(145deg, ${c1} 0%, ${c2} 100%)`;
}

function renderMusicRecommendations(emotion) {
    const container = document.getElementById('music-recommendations');
    const musicList = MUSIC_RECOMMENDATIONS[emotion] || MUSIC_RECOMMENDATIONS.calm;

    container.innerHTML = musicList.map((item, index) => {
        const gradient = getCoverGradient(emotion, index);
        return `
        <div class="recommend-item" style="animation-delay:${index * 0.1}s">
            <div class="recommend-cover music-cover" style="background:${gradient}">
                <div class="cover-disc"></div>
                <span class="cover-main-icon">🎵</span>
            </div>
            <div class="recommend-info">
                <h4>${item.title}</h4>
                <p class="recommend-meta">${item.artist} · ${item.genre}</p>
                <p class="recommend-desc">${item.desc}</p>
            </div>
        </div>
        `;
    }).join('');
}

function renderMovieRecommendations(emotion) {
    const container = document.getElementById('movie-recommendations');
    const movieList = MOVIE_RECOMMENDATIONS[emotion] || MOVIE_RECOMMENDATIONS.calm;

    container.innerHTML = movieList.map((item, index) => {
        const gradient = getCoverGradient(emotion, index + 2);
        return `
        <div class="recommend-item" style="animation-delay:${index * 0.1}s">
            <div class="recommend-cover movie-cover" style="background:${gradient}">
                <div class="cover-frame-stripes"></div>
                <span class="cover-main-icon">🎬</span>
            </div>
            <div class="recommend-info">
                <h4>${item.title}</h4>
                <p class="recommend-meta">${item.genre}</p>
                <p class="recommend-desc">${item.desc}</p>
            </div>
        </div>
        `;
    }).join('');
}

function renderDailyTips(emotion) {
    const container = document.getElementById('daily-tips');
    const tipsList = DAILY_TIPS[emotion] || DAILY_TIPS.calm;

    container.innerHTML = tipsList.map(tip => `
        <div class="tip-item">
            <span class="tip-icon">${tip.icon}</span>
            <p class="tip-text">${tip.text}</p>
        </div>
    `).join('');
}

// ---------- 键盘快捷键 ----------
document.addEventListener('keydown', (e) => {
    // Ctrl+Enter 快速分析
    if (e.ctrlKey && e.key === 'Enter' && currentView === 'diary') {
        e.preventDefault();
        analyzeAndSave();
    }
    // Ctrl+1/2/3 切换视图
    if (e.ctrlKey && e.key === '1') { e.preventDefault(); switchView('diary'); }
    if (e.ctrlKey && e.key === '2') { e.preventDefault(); switchView('trends'); }
    if (e.ctrlKey && e.key === '3') { e.preventDefault(); switchView('discover'); }
});

console.log('🌸 小暖情绪治愈日记已就绪！');
console.log('💡 提示：Ctrl+Enter 快速分析情绪 | Ctrl+1/2/3 切换视图');
console.log('📝 所有日记数据保存在浏览器本地存储中，请勿清除浏览器数据哦～');
