/* A descriptive palette vocabulary. Values are sRGB approximations for this app. */
(() => {
  'use strict';
  // Hex, display name, then alternate search terms.
  const vocabulary = `
FFFFFF 纯白 白 正白 雪白 white
FCFCFC 霜白
F7F7F7 素白
EFEFEF 纸白 灰白
E8E8E8 银白
DDDDDD 月灰
D3D3D3 浅灰 淡灰 lightgray lightgrey
C0C0C0 银灰 银 silver
ABABAB 雾灰 浅银灰
999999 石灰
808080 中灰 灰 正灰 gray grey
707070 铅灰
626262 烟灰
515151 岩灰
414141 铁灰
363636 炭灰 碳灰 charcoal
282828 石墨灰 深灰 暗灰
1C1C1C 炭黑 碳黑
101010 墨黑
000000 纯黑 黑 正黑 black
FFFEF9 瓷白
FAF8F4 米纸白
F2F0EC 麻白
E6E1DA 暖白
D4CFC7 珍珠灰
C7C0B5 燕麦灰 暖灰
B4AEA4 岩沙灰
A49D93 鸽灰
90887D 灰褐
746D66 煤灰
57514B 深褐灰
3B3734 焦灰
262220 茶黑
171412 乌木黑
F7FBFF 冰白
F0F4F7 亮瓷白
E2E9EF 云白
D6DCE0 云灰 冷灰 浅冷灰
B8C1C9 水泥灰
9EA9B2 钢灰
838F9C 海鸥灰
6C7781 蓝铅灰
555F69 石板灰
414951 燧石灰
2D353D 铸铁灰
192028 青黑
0F141D 曜石黑 黑曜石
F6F8F4 荷白
E6EAE4 青白
D2D8CF 芦灰
BAC2B8 苔灰
9CA79D 岩青灰
828D84 艾灰
69746F 松灰
515B56 墨灰
354139 柏灰
202925 松烟黑
FBF7F9 蚕丝白
EDE6E9 粉白
DAD2D5 藕灰
BCB2B8 暮灰
978E95 藤灰
776D78 灰紫
594E59 葡萄灰
423844 紫烟灰
281F2C 乌紫
FFF4F3 雪樱粉 樱花白
FFE7E3 初樱粉
FFD6D2 桃花粉
FFBDB8 蜜桃红
FFA19E 浅珊瑚
FA8281 海棠粉 海棠红
F56665 水红 浅红
FF4545 西瓜红
FF2424 赤红
FF0000 正红 红 大红 red
F0262D 胭红 胭脂红 胭脂
DE3037 石榴红
C51F29 朱红
AC1721 绛红 绛
920915 深红 暗红 暗红色
790C18 枣红
5E1019 黑樱红
42141A 桑葚红
260B0F 赤黑
F5DEDB 杏粉 粉杏
E7C1BE 豆乳粉
DCA6A4 干花粉
CD8C8B 烟粉
BF7476 灰玫瑰 玫瑰灰
A7555A 玫瑰棕
8D4546 红豆沙 豆沙红
733437 赤褐
592C30 酒渍红
47272A 红茶褐
FFF2F4 花瓣白
FFE1EA 樱粉 樱花粉
FFC0CB 浅粉 粉 粉红 pink
FFADC3 草莓粉
FF91B4 桃粉 桃红
FF719D 蜜桃粉
FF4F83 玫粉
FC2966 荧光粉 亮粉
E61754 覆盆子红
CC184A 莓果红
AB123D 蔓越莓红
8D1036 酒红 酒红色 burgundy
700F30 勃艮第红
53142C 桑果紫
370F1E 乌梅红
F3D8E2 轻藕粉
EBBDC9 芭蕾粉
DFA2AF 蔷薇粉 蔷薇红
CF879A 玫瑰粉 浅玫瑰
BE7287 豆沙粉 豆沙
A65B71 旧玫瑰
8B425A 莓红
70384D 绛紫红
532B3D 葡萄酒红
3D2531 梅子褐
FFE5F3 樱桃粉
FFCEEC 棉花糖粉
FFA4DF 山茶粉
FF89D1 杜鹃粉
FF69B4 亮玫粉 hotpink
F949A1 洋红粉
FF1493 深粉 deeppink
E5007C 玫红 玫瑰红
C01969 石竹红
9D1859 桑椹红
7B194E 紫红
5A1841 黑莓红
E1B9D3 木槿粉
BD86A6 灰粉
995F81 梅粉
85436D 水梅红
663255 梅紫 梅子紫
49223B 莓酱紫
FFF1E8 蜜桃白
FFE0CC 杏仁粉
FFCEB5 鲑粉
FFB79D 蜜桃橙 桃橙 浅橙 浅橘
FF997E 鲑鱼红 三文鱼色 salmon
FF7F6C 珊瑚粉 珊瑚橙 珊瑚 coral
FF6854 珊瑚红
FF5134 柿子红 柿红
FF3E17 橘红 橙红
EC3A21 朱砂红 朱砂 中国红
D7341D 朱橙
BE2F18 赭红
A52913 辣椒红
882112 深赭红
6F1E13 铁锈红
4B1E17 红檀
F6D4C3 软杏
E8B9A7 蜜桃奶
DFA18E 肉桂粉
D08776 陶粉
C5725C 砖橙
B65A46 赤陶红 陶土红
A34836 砖红
8F3A29 锈红
723426 栗红
5A2A21 红褐
442721 可可红
33201B 咖啡黑
FFF5E6 奶杏白
FFE4BF 浅杏
FFD19D 奶杏
FFBD81 杏橙 杏 杏黄
FFAC60 蜜橘 橘子黄
FF934A 暖橘
FF8034 橘子橙 橘 橘黄
FF6B14 鲜橙
FF5900 火橙
E95C0D 胡萝卜橙
DA681B 南瓜橙 深橙 南瓜
B8540F 琥珀棕
984313 焦糖红
793814 栗棕
5A3019 枫糖棕
EAC8A6 杏仁棕
DAAB80 杏茶
CC9164 奶茶棕
BB784E 肉桂棕 肉桂
AA6238 赤陶棕 陶土
98522E 焦糖棕 焦糖
81442B 红木棕 赤棕
713E27 棕褐
563524 巧克力棕 巧克力
412D23 咖啡棕 咖啡
2D2019 浓咖 深咖啡
1B130D 焦黑
FDF2DE 象牙米
F2E2CC 米杏
E8D5BB 奶茶米 奶咖
D6BB9E 奶茶 奶茶色
C5A384 浅驼
B28D71 驼棕 驼
9B775B 浅咖 浅棕
87644A 榛子棕
75543F 胡桃棕
624733 摩卡棕 摩卡
523F32 核桃褐
3B2E26 深咖
FFF9E9 香草白
FFF2CE 奶油黄 奶油 奶油白 奶白
FFE7AB 杏仁黄
FFD083 蜂蜜黄 蜜黄
FFBF5B 芒果黄
FFAE2C 蛋黄 暖黄
FFA500 橙黄 橙 orange 亮橙
FF9600 金橙
F28816 柑橘橙
D88917 琥珀黄 琥珀
BD7016 黄棕
A3601B 棕黄
85531E 褐金
66401C 深栗
F4E6CE 羊绒米
E7D3AA 燕麦米 燕麦
D6BE92 砂岩黄
CBA973 麦芽糖
BD944E 蜂蜡黄
A78141 古铜金
936B30 橡木棕
7B5F35 棕 棕色 褐 brown
634E31 深棕
48381F 烟草褐
FFFDF0 米白
FFFADE 香槟白 香槟
FFF4B4 淡黄 浅黄
FFEA83 奶黄
FFE35F 鹅黄
FFDB33 金盏黄
FFD700 鎏金 金 金黄 gold
FFC400 向日葵黄
F3BE23 姜黄
D9AB22 芥末黄
BE8F19 赭黄
A68221 黄铜
876D27 橄榄金
F4EAC7 米黄 米
E6D8A8 沙黄
D8C68F 浅卡其
C9B173 卡其 卡其黄 khaki
B19B60 麦穗黄
938252 灰卡其
796945 茶褐
5A5037 灰橄榄
3C3728 岩褐
FFFFF0 象牙白 ivory
FFFFDA 月光黄
FFFBA8 柠檬奶黄
FFF878 含羞草黄
FFF34F 柠檬黄
FFFF00 明黄 黄 正黄 亮黄 yellow
EFEB22 硫黄
D7D226 秋葵黄
BEB82E 青芥黄
A49E28 橄榄黄
808000 橄榄褐 olive
686524 青铜
F5F5DC 亚麻白 米灰 beige
E9E7BA 亚麻黄
D9D8A4 灰麦黄
B8B684 枯草黄
939461 苔黄
77794B 橄榄灰
60623B 苍苔
414426 深橄榄
F6FFD6 春芽黄
E9FAAD 梨黄
D9F17E 嫩芽绿
CCF155 青柠黄
BAED2A 黄绿
AEF600 荧光黄绿
9BCB28 青柠绿
84AA22 青苹果绿
728D24 橄榄绿
5D761B 苔藓绿
47591C 竹影绿
364319 暗苔绿
E4EBCB 柳絮白
D1DEAB 豆乳绿
B9CA8E 开心果绿
9EB36A 抹茶绿 抹茶
83984B 青苔绿
6B7F40 苔绿 藓绿
56633C 军绿
414A30 墨苔绿
292F21 林地褐
EFFFE7 薄荷白
D7FAC7 浅芽绿 浅黄绿
B0EF9A 嫩绿
8DE871 春草绿
6AD544 青草绿
4FBF2E 叶绿
3E9B2C 草绿
287C21 竹叶绿
235F21 松针绿
18441A 常青绿
00FF00 荧光绿 亮绿 lime
00C925 翠芽绿
008000 正绿 绿 green
006400 深绿 darkgreen
E3F1DD 雪松白
C7E0C1 浅豆绿
A6CAA4 豆绿
8CB489 青豆绿 牛油果绿
709D6E 柳绿
558353 草木绿
406B43 云杉绿
315034 林荫绿
1F3823 森林绿
EFFDF3 玉白
CDF7DD 薄荷奶绿
A5F2C0 奶油绿
79E6A7 浅绿 淡绿
4CDA88 碧玉绿
20C877 青翠绿
04B564 翡翠绿 翡翠
059451 翠绿
017439 孔雀绿
025A33 松叶绿
003E25 冷杉绿
D6E8DA 露水绿
BDD8C8 玉石绿 浅青绿
9FC7AE 桉树绿
7FAB92 青瓷绿 青瓷
5B9475 玉绿
47785E 榆叶绿
2E6048 柏树绿
214B39 松柏绿
143729 墨绿
DCE8D6 雾松绿
B9CBB1 莎草绿
A0B398 鼠尾草绿 鼠尾草 sage sagegreen
819780 灰绿
6B806E 草灰绿
546653 松柏灰
354936 山林绿 森林深绿
F1FFF9 水玉白
CDF9ED 冰薄荷
A3F1DB 薄荷绿 薄荷 mint 薄荷青
76E8C8 绿松石
4ADCB3 碧绿
21CC9C 海绿
04B686 竹青绿
009C73 祖母绿
04765C 翠竹青
075746 松石绿
06362D 暗松绿
D6EAE5 青瓷白
B8D8D0 薄荷灰
95C8BD 灰薄荷 薄荷蓝
71AE9E 湖绿
569185 松绿
3B746C 黛绿
295953 墨玉绿
153F3B 深松绿
E7FFFF 冰川白
BFFBF9 水青
95F1EB 浅青 浅蓝绿
6BE7E0 海盐青
40E0D0 绿松石青 turquoise
00FFFF 亮青 青 cyan aqua
00D7D5 湖青
00B9B3 碧青
009D9A 青绿
008080 凫青 蓝绿 teal
006661 暗青
064C4A 墨青
0A3033 墨湖青
CEE6E8 月影青
A3D2D5 浅湖青
7ABBBE 青碧 碧蓝
539CA1 瓷青 天青 天青色
3D7E86 深湖青
2A6069 沧浪青
1F4149 石青灰
ECFAFF 天青白
D2F1FF 水蓝
A7E5F9 冰蓝
7CD3F0 清水蓝
51C5EE 浅湖蓝
22B7EE 晴空蓝
00A6DA 湖蓝 海水蓝
008FBD 海蓝
00779F 孔雀蓝
065A7A 深海青
074058 暗湖蓝
BBD7E0 浅雾蓝
93B9C6 雾蓝
739EAE 鸭蛋青 鸭蛋蓝
578295 牛仔灰蓝
416778 青蓝灰
2A4957 蓝墨灰
EDF5FF 雪蓝
D6E9FF 婴儿蓝 宝宝蓝 babyblue
B4D8FF 浅蓝 淡蓝 淡天蓝
87CEEB 天蓝 skyblue
72B8FB 晴蓝
4F9FFD 晴天蓝
2889F0 蔚蓝
0878E6 海洋蓝
0064C6 宝蓝 宝石蓝
0054AB 钴蓝 钴蓝色
064483 深海蓝 深海
053161 藏青蓝 藏青
032246 午夜蓝
B9D0EC 水雾蓝
91AED0 雾霾蓝
708EAF 灰蓝 蓝灰
52749B 烟蓝
3E5B7E 牛仔蓝
2A4665 石板蓝
1A334F 靛灰蓝
0F2035 墨蓝
E5EDFF 薄云蓝
C7D8FF 风信子蓝
9CB6FB 矢车菊蓝
7C9EFF 铃兰蓝
5780FA 鸢尾蓝
3063EF 群青蓝 群青 群蓝
124DE1 克莱因蓝
0B35B3 深钴蓝
122D88 海军蓝
0B1F67 藏蓝 深藏蓝
0A1540 夜幕蓝
D0D8ED 淡蓝灰
A7B6DB 矢车菊灰
8595BD 山岚蓝
6579A4 钢蓝
506086 灰靛蓝
343F60 深石蓝
242C48 夜空蓝
E7E8FF 雾紫蓝
CCCEFF 丁香蓝
A8A6FF 蓝楹紫
8386FD 绣球蓝
6163EF 紫罗兰蓝
4045D2 蓝紫
0000FF 正蓝 蓝 纯蓝 blue
1C25AD 靛蓝
00008B 深蓝 darkblue
000080 海军深蓝 navy
242360 夜紫蓝
17173B 鸦青
BDBFDF 暮云蓝
989BC7 雾霭紫
71749F 薰衣草灰
4D5279 蓝莓灰
333456 灰蓝紫
F2ECFF 薰衣草白
E0D4FF 香芋紫
C3ACFA 薰衣草紫 薰衣草 lavender
AA91F8 浅蓝紫
946DFF 薄藤紫
7749EB 鸢尾紫
5D2AD1 电子紫
4D22B2 紫水晶
391B8C 靛紫
2E196A 蓝莓紫
1D1044 深紫蓝
D9D1EA 紫藤灰
BBAFD8 藤紫
A396C3 灰藤紫
8274AD 雾紫
65588B 暮紫
504370 烟紫
352B50 茄紫
FBEAFF 雪紫
F0D2FF 淡紫 浅紫 浅香芋
E0AEFF 兰花紫
D68AFF 紫丁香
BA62F0 紫罗兰 紫罗兰色 violet 紫萝兰
A13FE3 亮紫
8E21D4 鲜紫
791FBA 葡萄紫
611A92 深紫
4B126E 桑葚紫
360D51 黑葡萄紫
E6CEEA 浅藕紫
CEA9D8 丁香紫 丁香
B48DBF 木槿紫
906C9F 槿紫
704F81 灰葡萄紫
563D61 暗紫
402947 乌梅紫
FEE5FF 樱紫
FEC5FC 浅粉紫
F89DF8 粉紫 淡粉紫
F46DED 牡丹紫
FF00FF 洋红 品红 magenta fuchsia
DC2CCD 玫紫
B51DAA 胭脂紫
9B1997 紫菀
800080 正紫 紫 purple
6A1562 深玫紫
4B114B 绛紫
E5BEDF 藕粉
CE98CC 兰紫
AC76A9 莓紫
8E578C 藕紫
6C3F6B 葡萄灰紫
`;
  // Work in OKLab so an equal numerical difference has roughly equal visual weight.
  function oklab(hex) {
    const channel = i => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
    };
    const r = channel(1), g = channel(3), b = channel(5);
    const l = Math.cbrt(.4122214708*r + .5363325363*g + .0514459929*b);
    const m = Math.cbrt(.2119034982*r + .6806995451*g + .1073969566*b);
    const s = Math.cbrt(.0883024619*r + .2817188376*g + .6299787005*b);
    const light = .2104542553*l + .793617785*m - .0040720468*s;
    const a = 1.9779984951*l - 2.428592205*m + .4505937099*s;
    const n = .0259040371*l + .7827717662*m - .808675766*s;
    return {light,a,n,chroma:Math.hypot(a,n)};
  }
  const key = text => String(text ?? '').normalize('NFKC').toLowerCase().replace(/[\s_·-]/g,'').replace(/色$/,'');
  const aliases = new Map();
  const swatches = vocabulary.trim().split('\n').map(line => {
    const [code,name,...other] = line.trim().split(/\s+/);
    const hex = '#' + code;
    const keys = [name,...other].map(key);
    const item = {hex,name,keys,...oklab(hex)};
    for (const k of keys) aliases.set(k, item);
    return item;
  });
  function lookup(text) {
    return aliases.get(key(text))?.hex ?? null;
  }
  function suggest(text,limit=6) {
    const query = key(text);
    const score = entry => Math.min(...entry.keys.map(k => k===query ? 0 : k.startsWith(query) ? 1 : k.includes(query) ? 2 : 3));
    const items = query ? swatches.map(item => [item,score(item)]).filter(row => row[1]<3)
        .sort((a,b)=>a[1]-b[1]).map(row => row[0]) :
      ['雾霾蓝','鼠尾草绿','奶油黄','珊瑚红','香芋紫','豆沙粉','胭脂紫','焦糖棕','深海蓝','米白','墨绿','银灰'].map(k => aliases.get(k));
    return items.slice(0,Math.max(0,limit)).map(({name,hex}) => ({name,hex}));
  }
  function name(hex,used=[]) {
    let code = String(hex).trim().replace(/^#/,'');
    if (/^[\da-f]{3}$/i.test(code)) code = code.replace(/./g,'$&$&');
    if (!/^[\da-f]{6}$/i.test(code)) return '未命名';
    const c = oklab('#' + code);
    const taken = new Set(Array.from(used,key));
    let best, bestFree, min = Infinity, free = Infinity;
    for (const s of swatches) {
      const hueDist = (c.a-s.a)**2 + (c.n-s.n)**2;
      const distance = (c.light-s.light)**2 + 1.25*hueDist +
        .65*Math.max(0,hueDist-(c.chroma-s.chroma)**2) + (c.chroma<.006 ? 6*hueDist : 0);
      if (distance < min) { best=s; min=distance; }
      if (distance < free && !taken.has(s.name)) { bestFree=s; free=distance; }
    }
    if (free < min + .0045) return bestFree.name;
    // Stay in the same color family for a long, closely spaced gradient.
    const suffix = best.name.replace(/^(纯|正|浅|深|亮|鲜|暗|淡|明|浓|柔)/,'');
    const modifiers = c.light > .72 ? '浅淡柔轻薄雪雾晴霜云晨玉月微水' :
      c.light < .41 ? '深暗墨暮浓夜沉幽黛玄影乌星静' : '柔清明雾微晴云轻烟雨晨净秋春';
    for (const prefix of modifiers) {
      const label = prefix+suffix;
      if (!taken.has(label) && !aliases.has(label)) return label;
    }
    return bestFree?.name ?? best.name;
  }
  window.InkNames = {name,lookup,suggest};
})();
