// Text in English, French and Simplified Chinese, keyed by data-text and data-alt.
const translations = {
  "meta": {
    "en": "An illustrated guide to Chinese seal carving, from the first cut to Qingtian sculpture.",
    "fr": "Un guide illustré de la gravure des sceaux chinois, du premier trait aux sculptures de Qingtian.",
    "zh": "从印蜕看懂篆刻，学习刻印的六个步骤，认识四大印石，欣赏青田石雕。"
  },
  "skip": {
    "en": "Skip to content",
    "fr": "Aller au contenu",
    "zh": "跳到正文"
  },
  "overview": {
    "en": "Overview",
    "fr": "Introduction",
    "zh": "篆刻概述"
  },
  "technique": {
    "en": "Techniques",
    "fr": "Techniques",
    "zh": "步骤与技法"
  },
  "stones": {
    "en": "Seal stones",
    "fr": "Pierres",
    "zh": "篆刻用石"
  },
  "sculpture": {
    "en": "Sculpture",
    "fr": "Sculpture",
    "zh": "石雕艺术"
  },
  "glossary": {
    "en": "Glossary",
    "fr": "Lexique",
    "zh": "术语表"
  },
  "heroAlt": {
    "en": "Six stone seals with carved animal knobs",
    "fr": "Six sceaux à prises animalières sculptées",
    "zh": "六方雕有兽钮的石印"
  },
  "heroK": {
    "en": "Zhuànkè   /   篆刻",
    "fr": "Zhuànkè   /   篆刻",
    "zh": "Chinese Seal Carving"
  },
  "hero": {
    "en": "The Art of Chinese Seal Carving",
    "fr": "L’art du sceau chinois",
    "zh": "篆刻之美"
  },
  "intro": {
    "en": "A name, a line of poetry, a wish. Discover how a few strokes cut into stone leave their mark on paper.",
    "fr": "Un nom, un vers, un souhait. Découvrez comment quelques traits gravés dans la pierre laissent leur empreinte sur le papier.",
    "zh": "一个名字，一句诗，一份心愿。看刻进方寸之间的几笔，怎样在纸上留下一抹朱红。"
  },
  "read": {
    "en": "Read a seal",
    "fr": "Lire un sceau",
    "zh": "读懂一方印"
  },
  "printK": {
    "en": "01   /   The impression",
    "fr": "01   /   L’empreinte",
    "zh": "01   /   印面风格"
  },
  "printH": {
    "en": "Reading red and white",
    "fr": "Lire le rouge et le blanc",
    "zh": "从一枚印蜕看篆刻"
  },
  "printP": {
    "en": "Look beside the signature on a Chinese painting. The small red mark is an impression, or yìntuì. The carver shapes the characters, balances the spaces between them and cuts the design in reverse so it reads correctly on paper.",
    "fr": "Observez la signature sur une peinture chinoise. La petite marque rouge est une empreinte, ou yìntuì. Le graveur dessine les caractères, équilibre les vides et grave le motif à l’envers pour qu’il se lise à l’endroit sur le papier.",
    "zh": "在书画落款旁，常能看到一小块朱红。它是印章蘸上印泥、按在纸上留下的印迹，叫作「印蜕」。如何写出篆字是篆法，如何安排疏密是章法，如何用刀刻出线条是刀法。印稿要反刻在石上，印出来才是正字。"
  },
  "mix": {
    "en": "A single seal can even combine red and white characters. Look at the strokes themselves to tell which is which.",
    "fr": "Un seul sceau peut réunir des caractères rouges et blancs. Pour les distinguer, regardez la couleur des traits.",
    "zh": "一方印里也可以兼有朱文与白文，称为「朱白相间」。辨别时，先看印蜕上笔画本身的颜色。"
  },
  "label0": {
    "en": "Red characters",
    "fr": "Caractères rouges",
    "zh": "朱文"
  },
  "label1": {
    "en": "White characters",
    "fr": "Caractères blancs",
    "zh": "白文"
  },
  "red": {
    "en": "Zhūwén · The strokes stand proud of the stone. They pick up the red paste and print red on white paper.",
    "fr": "Zhūwén · Les traits en relief recueillent la pâte rouge et ressortent en rouge sur le papier blanc.",
    "zh": "朱文（阳文）· 留下笔画，刻去周围的底。凸起的笔画蘸上印泥，在纸上显出红字。"
  },
  "white": {
    "en": "Báiwén · The strokes are cut into the stone. Only the surrounding surface takes the paste, leaving white strokes in a field of red.",
    "fr": "Báiwén · Les traits sont creusés dans la pierre. Seul le fond reçoit la pâte, laissant les caractères blancs sur un champ rouge.",
    "zh": "白文（阴文）· 把笔画刻凹，留下周围的底。纸上显出一片朱红，笔画处透出纸的白色。"
  },
  "timeK": {
    "en": "02   /   History",
    "fr": "02   /   Repères historiques",
    "zh": "02   /   篆刻简史"
  },
  "timeH": {
    "en": "From authority to art",
    "fr": "Du pouvoir à l’art",
    "zh": "从凭信到艺术"
  },
  "period0": {
    "en": "Before 221 BCE",
    "fr": "Avant 221 av. J.-C.",
    "zh": "先秦"
  },
  "era0": {
    "en": "Early seals carried the names of individuals or offices. A distinctive impression could identify who had sealed a parcel.",
    "fr": "Les premiers sceaux portaient le nom d’une personne ou d’une charge. Leur empreinte permettait de reconnaître qui avait scellé un paquet.",
    "zh": "早期玺印上已有官职或私人姓名。把印记留在封物的泥上，收件人便有了辨认封缄者的凭据。"
  },
  "period1": {
    "en": "Qin & Han",
    "fr": "Qin et Han",
    "zh": "秦汉"
  },
  "era1": {
    "en": "Official seals reflected a hierarchy of ranks. The dense, evenly spaced characters of Han seals still serve as models for carvers.",
    "fr": "Les sceaux officiels reflétaient la hiérarchie des rangs. Les caractères serrés et réguliers des sceaux Han servent encore de modèles aux graveurs.",
    "zh": "官印制度逐渐完备，印章与官职、等级相联系。汉印方整的字形和匀密的章法，也成为后世临摹的范本。"
  },
  "period2": {
    "en": "Tang to Yuan",
    "fr": "Des Tang aux Yuan",
    "zh": "唐宋元"
  },
  "era2": {
    "en": "As seals appeared more often on paintings and calligraphy, the marks of artists and collectors began to share the same sheet.",
    "fr": "Les sceaux prennent place sur les peintures et les calligraphies. Les marques des artistes et des collectionneurs se côtoient sur une même feuille.",
    "zh": "书画上的用印渐趋丰富。创作者在落款处钤印，后来的鉴赏者和收藏者也在作品上留下印记。"
  },
  "period3": {
    "en": "Ming & Qing",
    "fr": "Ming et Qing",
    "zh": "明清"
  },
  "era3": {
    "en": "Soft stones made it easier for scholars to carve their own designs. The shape of a stroke could now reveal both the writer’s brush and the movement of the blade.",
    "fr": "Les pierres tendres permettent aux lettrés de graver eux-mêmes leurs modèles. Dans un trait se lisent à la fois le geste du pinceau et celui de la lame.",
    "zh": "易于奏刀的石材日渐普及，文人亲自写篆、治印。笔意与刀痕相互映衬，形成风格各异的篆刻流派。"
  },
  "period4": {
    "en": "2009",
    "fr": "2009",
    "zh": "2009 年"
  },
  "era4": {
    "en": "UNESCO inscribed the art of Chinese seal engraving on its Representative List of the Intangible Cultural Heritage of Humanity.",
    "fr": "L’UNESCO inscrit l’art de la gravure de sceaux chinois sur la Liste représentative du patrimoine culturel immatériel de l’humanité.",
    "zh": "中国篆刻艺术列入联合国教科文组织人类非物质文化遗产代表作名录。"
  },
  "ref-unesco": {
    "en": "UNESCO",
    "fr": "UNESCO",
    "zh": "联合国教科文组织"
  },
  "ref-sh": {
    "en": "Shanghai Museum",
    "fr": "Musée de Shanghai",
    "zh": "上海博物馆"
  },
  "useK": {
    "en": "03   /   Uses",
    "fr": "03   /   Usages",
    "zh": "03   /   印章的用途"
  },
  "useH": {
    "en": "Five ways to use a seal",
    "fr": "Cinq usages du sceau",
    "zh": "一方印的五种用途"
  },
  "useCap0": {
    "en": "Gold seal of the Prince of Guangling · Eastern Han",
    "fr": "Sceau d’or du prince de Guangling · Han orientaux",
    "zh": "东汉「广陵王玺」金印"
  },
  "useTitle0": {
    "en": "Authority",
    "fr": "Le pouvoir",
    "zh": "权力与身份"
  },
  "useText0": {
    "en": "The title on this gold seal identifies its holder as the Prince of Guangling. The small turtle on top serves as a handle.",
    "fr": "Le titre gravé sur ce sceau d’or désigne le prince de Guangling. Une petite tortue sert de prise.",
    "zh": "金印上刻「广陵王玺」四字，点明持印者的身份。仔细看，印顶的钮作龟形。"
  },
  "useCap1": {
    "en": "Clay sealing of the Chancellor of Changsha · Han",
    "fr": "Scellé du chancelier de Changsha · Han",
    "zh": "汉「长沙相印章」封泥"
  },
  "useTitle1": {
    "en": "Sealing documents",
    "fr": "Sceller un document",
    "zh": "封缄文书"
  },
  "useText1": {
    "en": "A lump of wet clay covered the knot of a tied document. Opening it broke the clay and left a visible trace.",
    "fr": "Une boulette d’argile humide recouvrait le nœud d’un document ficelé. À l’ouverture, l’argile se brisait.",
    "zh": "古人用绳捆好简牍，在绳结处敷上湿泥再按印。若有人解绳拆封，干后的封泥就会破损。"
  },
  "useCap2": {
    "en": "Wang Yuanqi · Landscape, Qing dynasty",
    "fr": "Wang Yuanqi · Paysage, dynastie Qing",
    "zh": "清 · 王原祁《仿黄公望高克恭山水图》"
  },
  "useTitle2": {
    "en": "Signing a painting",
    "fr": "Signer une œuvre",
    "zh": "书画署名"
  },
  "useText2": {
    "en": "Find the two red squares just below the brush inscription. Their position ties the written name to the painted landscape.",
    "fr": "Repérez les deux carrés rouges sous l’inscription au pinceau. Leur position relie le nom inscrit au paysage peint.",
    "zh": "看题款末尾的两方小印。读完墨写的落款，视线恰好落到朱红处，再往下便是山水。"
  },
  "useCap3": {
    "en": "Qianlong imperial viewing seal",
    "fr": "Sceau impérial de Qianlong",
    "zh": "「乾隆御览之宝」印蜕"
  },
  "useTitle3": {
    "en": "Collecting",
    "fr": "Collectionner",
    "zh": "鉴赏与收藏"
  },
  "useText3": {
    "en": "The oval inscription records that the Qianlong emperor viewed a work. Such impressions help trace a painting’s journey.",
    "fr": "L’inscription ovale indique que l’empereur Qianlong a examiné une œuvre. De telles empreintes aident à retracer son parcours.",
    "zh": "这枚椭圆印写着「乾隆御览之宝」。鉴藏印能为后人追索一件作品曾经谁之手、为谁所赏提供线索。"
  },
  "useCap4": {
    "en": "Verse seal · 買魚沽酒答春晴",
    "fr": "Sceau poétique · 買魚沽酒答春晴",
    "zh": "「買魚沽酒答春晴」印蜕"
  },
  "useTitle4": {
    "en": "A private thought",
    "fr": "Un goût personnel",
    "zh": "寄托情志"
  },
  "useText4": {
    "en": "“Buy fish and wine to greet a bright spring day.” Seven characters turn an ordinary pleasure into a miniature poem.",
    "fr": "« Du poisson et du vin pour fêter ce beau jour de printemps. » Sept caractères font d’un plaisir quotidien un petit poème.",
    "zh": "「买鱼沽酒答春晴」。七个字把春日里买鱼、打酒的兴致，收进小小一方闲章。"
  },
  "why": {
    "en": "Why so many seals on one painting?",
    "fr": "Pourquoi tant de sceaux sur un tableau ?",
    "zh": "一幅画上为什么有那么多印？"
  },
  "many": {
    "en": "Start with the inscription. Seals near the signature often belong to the artist. Marks along the edges may have been added centuries later by successive collectors. Read the inscriptions before drawing conclusions from position alone.",
    "fr": "Commencez par la signature. Les sceaux voisins sont souvent ceux de l’artiste. En marge, des collectionneurs ont pu ajouter leurs marques des siècles plus tard. La lecture des inscriptions permet de vérifier cette première intuition.",
    "zh": "先找落款。靠近署名的常是作者印，画幅边角也可能有几百年后才添上的鉴藏印。位置只是线索，还要结合印文来判断。"
  },
  "ref-hk": {
    "en": "Hong Kong Museum of Art",
    "fr": "Musée d’art de Hong Kong",
    "zh": "香港艺术馆"
  },
  "typeK": {
    "en": "04   /   Inscriptions",
    "fr": "04   /   Inscriptions",
    "zh": "04   /   印章分类"
  },
  "typeH": {
    "en": "What does the seal say?",
    "fr": "Que dit le sceau ?",
    "zh": "印里刻了什么？"
  },
  "name": {
    "en": "Name seals · 名章",
    "fr": "Sceaux de nom · 名章",
    "zh": "名章"
  },
  "names": {
    "en": "A surname, a given name, a full name or a literary name can identify the maker. A person called Wang An might choose 王 for the family name, 安 for the given name or 王安 for both.",
    "fr": "Un nom de famille, un prénom, un nom complet ou un pseudonyme peut désigner l’auteur. Wang An pourrait choisir 王 pour son nom, 安 pour son prénom ou 王安 pour les deux.",
    "zh": "名章用来表明身份。以「王安」为例，单刻「王」是姓氏印，单刻「安」是名字印，合刻「王安」是姓名印。也可以刻自己的字或号。"
  },
  "leisure": {
    "en": "Leisure seals · 闲章",
    "fr": "Sceaux de fantaisie · 闲章",
    "zh": "闲章"
  },
  "leisureText": {
    "en": "Choose a personal reminder such as 不易 (stay true), a wish like 长乐 (lasting joy) or a poetic image like 听雨 (listening to rain). Both name and leisure seals can print in red or white.",
    "fr": "On peut graver une devise, 不易 (rester fidèle à soi-même), un vœu, 长乐 (joie durable), ou une image poétique, 听雨 (écouter la pluie). Comme les sceaux de nom, ces sceaux se gravent en relief ou en creux.",
    "zh": "闲章可以寄托志趣。「不易」用来自勉，「长乐」寄托祝愿，「听雨」则让人想起窗前的雨声。名章和闲章都可以刻成朱文或白文。"
  },
  "next": {
    "en": "Next chapter",
    "fr": "Chapitre suivant",
    "zh": "下一章"
  },
  "chapter1": {
    "en": "Chapter 02",
    "fr": "Chapitre 02",
    "zh": "第二章"
  },
  "title1": {
    "en": "Carving a seal",
    "fr": "Graver un sceau",
    "zh": "步骤与技法"
  },
  "lead1": {
    "en": "Follow the character 山 (shān, mountain) from the first brushstroke to the final print. To make a red-character seal, keep the strokes intact and carve away the stone around them.",
    "fr": "Suivez le caractère 山 (shān, montagne) du premier coup de pinceau à l’empreinte finale. Pour obtenir un caractère rouge, préservez les traits et creusez la pierre autour d’eux.",
    "zh": "用一方「山」字朱文印，看看纸上的一笔怎样留在石上。朱文印要保留笔画，刻去周围的底。等印面蘸上印泥，留下的三竖一横就会在纸上显出红色。"
  },
  "kit": {
    "en": "At the worktable",
    "fr": "Sur la table",
    "zh": "案头的工具"
  },
  "tools": {
    "en": "A practice stone, wet abrasive paper, a fine brush, thin paper, a seal vise, a carving knife, a soft dusting brush and red seal paste.",
    "fr": "Une pierre d’exercice, du papier abrasif à l’eau, un pinceau fin, du papier mince, un étau, un burin à sceau, une brosse douce et de la pâte rouge.",
    "zh": "练习石、水砂纸、细毛笔、薄纸、印床、篆刻刀、软毛刷和印泥。"
  },
  "process": {
    "en": "01   /   山 · Shān",
    "fr": "01   /   山 · Shān",
    "zh": "01   /   山字朱文印"
  },
  "six": {
    "en": "Six steps to a seal",
    "fr": "Un sceau en six étapes",
    "zh": "六步刻一方印"
  },
  "stepAlt0": {
    "en": "Polishing a stone beside a water bowl",
    "fr": "Polissage à côté d’un bol d’eau",
    "zh": "以平整的磨石研磨印面，旁置水盂"
  },
  "step0": {
    "en": "Polish the face",
    "fr": "Aplanir la face",
    "zh": "磨平印面"
  },
  "stepP0": {
    "en": "Choose a practice stone without visible cracks. Hold the face flat against a wet whetstone and move it in small circles. Wet sandpaper on a flat board also works. Dry the stone and tilt it towards the light. Check that the marks reach the centre and all four corners.",
    "fr": "Choisissez une pierre sans fissure visible. Posez la face à plat sur une pierre à aiguiser humide et tracez de petits cercles. Un abrasif à l’eau sur une planche plane convient aussi. Séchez la pierre et vérifiez à la lumière que le centre et les quatre coins sont uniformément poncés.",
    "zh": "取一方没有明显裂纹的练习石。把印面平贴在沾水的平砥石上，轻轻画圈，也可以把水砂纸铺在平板上使用。擦干后迎光查看，四角和中央的磨痕是否均匀？如果只有一侧留下磨痕，先调整手上的压力。"
  },
  "stepAlt1": {
    "en": "A brush draws 山 in red inside a square",
    "fr": "Un pinceau trace 山 en rouge dans un carré",
    "zh": "毛笔在方框中写下朱色的山字"
  },
  "step1": {
    "en": "Draw the design",
    "fr": "Composer le dessin",
    "zh": "拟定印稿"
  },
  "stepP1": {
    "en": "Draw a square the size of the seal. Lengthen the central stroke of 山 and bring the two outer strokes slightly closer together. Compare the spaces between them. The square is only a guide. This seal will have no border.",
    "fr": "Tracez un carré aux dimensions du sceau. Allongez le trait central de 山 et rapprochez légèrement les deux traits extérieurs. Comparez les espaces laissés entre eux. Le carré sert de repère et disparaîtra à l’impression.",
    "zh": "照着印面的大小在纸上画一个方框。试着把「山」的中竖拉长，再将两侧的短竖稍稍向内收。看一看两道留白的宽窄，选出你喜欢的一稿。这里的方框只标示印面范围，成印不留边栏。"
  },
  "stepAlt2": {
    "en": "Copying the reversed character onto the stone",
    "fr": "Report du caractère inversé sur la pierre",
    "zh": "对照纸稿，用细笔在石面上描写山字"
  },
  "step2": {
    "en": "Reverse the design",
    "fr": "Reporter en miroir",
    "zh": "反稿上石"
  },
  "stepP2": {
    "en": "Turn the thin paper over. Copy the reversed strokes onto the stone with a fine brush. Hold it up to a mirror and compare the reflection with the original. 山 is almost symmetrical. For a name, check the order of the characters as well.",
    "fr": "Retournez le papier fin et copiez par transparence les traits inversés sur la pierre avec un pinceau fin. Vérifiez le reflet dans un miroir. 山 est presque symétrique. Pour un nom, contrôlez aussi l’ordre des caractères.",
    "zh": "把薄纸翻过来，透过纸背看清反向的笔画，再用细笔照着描到印面上。用镜子检查，镜中的字应当与原稿方向一致。「山」近乎左右对称，换成姓名印时，尤其要留意字形和字序。"
  },
  "stepAlt3": {
    "en": "Cutting along the outer stroke of 山 in a wooden vise",
    "fr": "Taille du contour de 山 dans un étau en bois",
    "zh": "用木印床固定印石，沿山字右竖外沿行刀"
  },
  "step3": {
    "en": "Follow the outline",
    "fr": "Suivre le contour",
    "zh": "沿线奏刀"
  },
  "stepP3": {
    "en": "Secure the stone in a seal vise. Keep your fingers clear of the blade’s path. Make shallow cuts just outside the red strokes, then clear the spaces around and between them. Stop at each corner and rotate the stone. Work the narrow gaps in short sections.",
    "fr": "Fixez la pierre dans un étau à sceau. Gardez les doigts hors de la trajectoire de la lame. Incisez légèrement le long des contours rouges, puis évidez le fond. À chaque angle, arrêtez la lame et tournez la pierre. Procédez par petites sections dans les espaces étroits.",
    "zh": "用印床固定印石，手指避开刀口前方。沿红色笔画的外缘浅刻，先定轮廓，再逐步清去笔画之间和字外的空地。刻到转角先停刀，转动印石再刻下一边。「山」字的两道内侧留白较窄，适合分段处理。"
  },
  "stepAlt4": {
    "en": "Two red specks on the trial impression",
    "fr": "Deux points rouges sur l’épreuve",
    "zh": "对照原稿检查试印，山字右侧出现多余红点"
  },
  "step4": {
    "en": "Test and refine",
    "fr": "Faire un essai",
    "zh": "试印修整"
  },
  "stepP4": {
    "en": "Brush away the chips, dab on a little paste and make a proof. Notice the two red dots at the lower right. Clean the face and try again with less paste. If the dots reappear in the same place, look for raised spots on the stone before cutting again.",
    "fr": "Brossez les éclats, appliquez un peu de pâte et faites un essai. Observez les deux points rouges en bas à droite. Nettoyez la face et réessayez avec moins de pâte. S’ils persistent, cherchez un petit relief à cet endroit avant de reprendre la lame.",
    "zh": "刷净石屑，薄蘸印泥，在纸上试印。留意右下角的两颗小红点。先清洁印面、减薄印泥再试一次。如果红点仍在同一位置，检查相应的空地是否有未刻低的小凸点，再决定是否补刀。"
  },
  "stepAlt5": {
    "en": "Lifting the stone to reveal a red 山",
    "fr": "Le sceau se lève et révèle 山 en rouge",
    "zh": "提起印石，宣纸上留下山字朱文印蜕"
  },
  "step5": {
    "en": "Make the impression",
    "fr": "Apposer le sceau",
    "zh": "正式钤印"
  },
  "stepP5": {
    "en": "Tap the face gently on the paste to coat it evenly. Align it over the paper, press straight down and lift it vertically. Once dry, the impression can join an album of seal prints, called a yìnpǔ.",
    "fr": "Tapotez la face sur la pâte pour la couvrir uniformément. Alignez le sceau, appuyez à la verticale et relevez-le droit. Une fois sèche, l’empreinte peut rejoindre un recueil de sceaux, appelé yìnpǔ.",
    "zh": "用印面轻拍印泥，均匀着色。对准位置，垂直按稳，直起提印。等印泥干透，就可以把纸上这枚印迹收进印谱。它有一个专门的名字，叫作「印蜕」。"
  },
  "ai": {
    "en": "The six AI-generated illustrations follow the style of traditional woodblock prints. Designs and impressions are enlarged for clarity.",
    "fr": "Ces six illustrations créées par IA s’inspirent des gravures sur bois traditionnelles. Les dessins et les empreintes sont agrandis.",
    "zh": "六幅步骤图为 AI 创作的古籍版画风格示意图，印稿及印蜕为便于观察而放大。"
  },
  "gesture": {
    "en": "02   /   The blade",
    "fr": "02   /   Le geste",
    "zh": "02   /   刀法"
  },
  "cuts": {
    "en": "The push cut and the rocking cut",
    "fr": "Coupe poussée et coupe basculée",
    "zh": "冲刀与切刀"
  },
  "cutLead": {
    "en": "Both diagrams move from right to left. The long arrow shows the path of the cut and the short arrow shows the current motion. Movements are exaggerated for clarity. Adjust the angle and direction to the stone, the stroke and your grip.",
    "fr": "Les deux animations vont de droite à gauche. La longue flèche indique la trajectoire et la petite le geste en cours. Les mouvements sont amplifiés. Adaptez l’angle et la direction à la pierre, au tracé et à votre prise.",
    "zh": "两幅动图都从右向左示范。长箭头表示整条线的走向，刀口旁的短箭头表示当前动作。图中放大了刀角的起伏和刻痕，便于观察。实际执刀角度和行刀方向随用刀习惯、石质与笔画而变。"
  },
  "motion0": {
    "en": "The hand guides the blade left in one continuous stroke",
    "fr": "La main pousse la lame vers la gauche sans interruption",
    "zh": "刀角入石后连续向左推进，至线尾提刀"
  },
  "cut0": {
    "en": "Push cut · Chōngdāo",
    "fr": "Coupe poussée · Chōngdāo",
    "zh": "冲刀 · Chōngdāo"
  },
  "cutP0": {
    "en": "Engage one corner of the blade. Keep the shaft inclined and push steadily along the line. Lift at the very end. Try one side of the central stroke of 山. Go slowly and feel how even pressure keeps the line continuous.",
    "fr": "Engagez un angle de la lame. Gardez le manche incliné et poussez régulièrement le long du tracé. Ne levez la lame qu’au bout. Essayez sur un côté du trait central de 山. Avancez lentement en maintenant une pression constante.",
    "zh": "用刀刃一角入石，保持刀身倾斜，沿线持续推进，到笔画末端再提刀。试着用冲刀刻「山」字中竖的一侧，观察长线是否连贯。冲刀的关键是推力稳定，速度可以很慢。"
  },
  "motion1": {
    "en": "The hand rocks the blade on one corner and moves it forward in short cuts",
    "fr": "La main fait basculer la lame et avance par petites tailles",
    "zh": "刀角先入石，压下刀刃，提刀前移，让相邻短切衔接"
  },
  "cut1": {
    "en": "Rocking cut · Qiēdāo",
    "fr": "Coupe basculée · Qiēdāo",
    "zh": "切刀 · Qiēdāo"
  },
  "cutP1": {
    "en": "Hold the shaft more upright. Pivot on one corner and rock the edge down to make a short cut. Lift slightly, move forward and join the next cut to the last. Shorten each cut near an inside corner of 山 and look for the small changes along the edge.",
    "fr": "Redressez le manche. Prenez appui sur un angle de la lame et basculez le tranchant pour faire une courte incision. Relevez légèrement, avancez et raccordez la taille suivante. Raccourcissez le geste près d’un angle intérieur de 山 et observez les petites ondulations du bord.",
    "zh": "刀身较直，以先入石的刀角为支点，小幅摆动刀杆，带动刀刃切下一小段。略提，前移，让下一刀与上一刀相接。试着在「山」字内侧接近转角的地方缩短每一刀，观察线边细微的起伏。"
  },
  "practice": {
    "en": "Try both cuts",
    "fr": "Comparer les deux gestes",
    "zh": "对照练习"
  },
  "practiceP": {
    "en": "Draw two lines of equal length on a practice stone. Push through the first in one motion and cut the other in short sections. Print both. Where can you still see the blade enter and lift?",
    "fr": "Tracez deux lignes de même longueur. Gravez la première d’une poussée continue et la seconde par petites tailles. Imprimez-les. Où voyez-vous encore les points d’entrée et de sortie de la lame ?",
    "zh": "在练习石上画两条等长的线。一条连续推过，另一条分段切成。把两条线印到纸上，找一找哪些地方还能看出起刀、落刀的痕迹。"
  },
  "ref-sc": {
    "en": "Sichuan Fine Arts Institute",
    "fr": "Institut des beaux-arts du Sichuan",
    "zh": "四川美术学院 · 篆刻 2"
  },
  "pause": {
    "en": "Stop",
    "fr": "Arrêter",
    "zh": "停止"
  },
  "play": {
    "en": "Play",
    "fr": "Lire",
    "zh": "播放"
  },
  "chapter2": {
    "en": "Chapter 03",
    "fr": "Chapitre 03",
    "zh": "第三章"
  },
  "title2": {
    "en": "Four Chinese seal stones",
    "fr": "Quatre pierres à sceaux",
    "zh": "篆刻用石"
  },
  "lead2": {
    "en": "The names of these stones come from the places where they are found. Compare the grain, the changes in colour and the way each carver has used the surface.",
    "fr": "Ces pierres portent le nom des lieux où on les trouve. Comparez leur grain, les nuances de couleur et la façon dont le graveur a travaillé chaque surface.",
    "zh": "青田、寿山、昌化、巴林，四大印石都以产地得名。看一看它们的质地、颜色，再看雕刻者如何利用每一处天然的变化。"
  },
  "specimen0": {
    "en": "A plain Qingtian seal blank",
    "fr": "Pierre de Qingtian à graver",
    "zh": "未刻的青田印石"
  },
  "from0": {
    "en": "Qingtian · Zhejiang",
    "fr": "Qingtian · Zhejiang",
    "zh": "浙江 · 青田"
  },
  "stone0": {
    "en": "Qingtian",
    "fr": "Qingtian",
    "zh": "青田石"
  },
  "stoneP0": {
    "en": "Qingtian stone ranges from greyish white and warm ochre to pale green. Look closely at the dark flecks on this uncarved face. A fine, even piece of ordinary Qingtian is a good starting point for practising straight cuts.",
    "fr": "Du blanc grisé au vert pâle en passant par l’ocre, les tons varient. Observez les points foncés de cette face vierge. Une pierre de Qingtian ordinaire au grain fin et homogène convient aux premiers exercices de taille droite.",
    "zh": "青田石可见灰白、米黄、青绿等色。图中这块印材还没有刻字，可以看到石面散落的深色斑点。挑一方质地细匀、软硬适中的普通青田石，试刻短直线，体会刀角入石的深浅。"
  },
  "specimen1": {
    "en": "Tianhuang seal with the Eight Immortals in relief · Qing",
    "fr": "Sceau en tianhuang, Huit Immortels en relief · Qing",
    "zh": "清 · 浮雕八仙上寿图田黄印"
  },
  "from1": {
    "en": "Fuzhou · Fujian",
    "fr": "Fuzhou · Fujian",
    "zh": "福建 · 福州"
  },
  "stone1": {
    "en": "Shoushan",
    "fr": "Shoushan",
    "zh": "寿山石"
  },
  "stoneP1": {
    "en": "Shoushan stones include white, yellow and red varieties. Tianhuang is one of the most prized. Follow the small figures on this golden seal. Shallow shadows make them stand out from the stone behind them.",
    "fr": "Les pierres de Shoushan peuvent être blanches, jaunes ou rouges. Le tianhuang est particulièrement recherché. Sur ce sceau doré, de fines ombres détachent les petites figures du fond.",
    "zh": "寿山石有白、黄、红等色，田黄是其中的珍贵品种。沿着这方金黄色印石的侧面看，浅浅的阴影把人物从石面上衬了出来。"
  },
  "specimen2": {
    "en": "Chicken-blood stone · Late Qing, quarry unspecified",
    "fr": "Pierre « sang de poulet » · Fin des Qing, carrière inconnue",
    "zh": "晚清鸡血石印 · 此件具体产地未注明"
  },
  "from2": {
    "en": "Lin’an, Hangzhou · Zhejiang",
    "fr": "Lin’an, Hangzhou · Zhejiang",
    "zh": "浙江 · 杭州临安"
  },
  "stone2": {
    "en": "Changhua",
    "fr": "Changhua",
    "zh": "昌化石"
  },
  "stoneP2": {
    "en": "Changhua is known for chicken-blood stone, named for its vivid red markings. Follow the red patches across the darker ground. Balin also produces this variety, so the colour alone cannot tell us where this particular seal was quarried.",
    "fr": "Changhua est réputée pour la pierre dite « sang de poulet », aux taches rouge vif. Suivez ces plages rouges sur le fond sombre. On trouve aussi cette variété à Balin. La couleur seule ne permet donc pas de situer l’origine de ce sceau.",
    "zh": "昌化以鸡血石闻名，鲜红的色斑像鸡血一样醒目。顺着石面找一找红色从哪里聚起，又在哪里散开。巴林也出产鸡血石，仅凭红斑不能断定这方印石的产地。"
  },
  "ref-np": {
    "en": "Compare a documented Changhua seal · National Palace Museum",
    "fr": "Comparer avec un sceau de Changhua · Musée national du Palais",
    "zh": "对照昌化石印 · 台北故宫博物院"
  },
  "specimen3": {
    "en": "Seal of Xie Zhiliu with a double-gourd knob",
    "fr": "Sceau de Xie Zhiliu à prise en double gourde",
    "zh": "「谢稚柳印」葫芦钮巴林石"
  },
  "from3": {
    "en": "Bairin Right Banner · Inner Mongolia",
    "fr": "Bannière droite de Bairin · Mongolie intérieure",
    "zh": "内蒙古 · 赤峰巴林右旗"
  },
  "stone3": {
    "en": "Balin",
    "fr": "Balin",
    "zh": "巴林石"
  },
  "stoneP3": {
    "en": "Balin stones include translucent varieties, golden yellow stones and richly patterned pieces. Here the soft yellow colour continues from the square body into the rounded gourd. Look for the point where the straight sides begin to curve.",
    "fr": "On trouve à Balin des pierres translucides, jaune doré ou multicolores. Ici, le jaune pâle se prolonge du corps carré vers la gourde arrondie. Où les lignes droites commencent-elles à s’incurver ?",
    "zh": "巴林石有冻石、福黄石、彩石和鸡血石等品种。图中柔和的浅黄从方正的印身延续到圆润的葫芦钮。看一看直线从哪里开始转为曲线。"
  },
  "tip": {
    "en": "At the worktable",
    "fr": "À l’atelier",
    "zh": "案头小记"
  },
  "choose": {
    "en": "Choosing your first stone",
    "fr": "Choisir sa première pierre",
    "zh": "第一块练习石怎么挑？"
  },
  "tip0": {
    "en": "01   /   Shape",
    "fr": "01   /   Forme",
    "zh": "01   /   看形"
  },
  "tipP0": {
    "en": "A flat square face gives you a clear boundary for a first design.",
    "fr": "Une face carrée et plane donne un cadre clair au premier dessin.",
    "zh": "选一方平整的方章，印面边界清楚，方便起稿。"
  },
  "tip1": {
    "en": "02   /   Grain",
    "fr": "02   /   Grain",
    "zh": "02   /   看质"
  },
  "tipP1": {
    "en": "Turn the face towards the light. Look for an even grain without obvious cracks.",
    "fr": "Inclinez la face vers la lumière. Cherchez un grain régulier sans fissure visible.",
    "zh": "迎光转动石头，观察印面是否细匀，有无明显裂纹。"
  },
  "tip2": {
    "en": "03   /   Purpose",
    "fr": "03   /   Usage",
    "zh": "03   /   试刀"
  },
  "tipP2": {
    "en": "Start with a modest blank. Try a short line near an edge to feel how the stone responds.",
    "fr": "Commencez par une pierre simple. Testez un trait court près du bord pour sentir la résistance.",
    "zh": "先用普通练习石，在边缘试一条短线，感受石头对刀的阻力。"
  },
  "chapter3": {
    "en": "Chapter 04",
    "fr": "Chapitre 04",
    "zh": "第四章"
  },
  "title3": {
    "en": "Qingtian stone carving",
    "fr": "La sculpture sur pierre de Qingtian",
    "zh": "青田石雕"
  },
  "lead3": {
    "en": "From the tiny knob of a seal to a lotus leaf spreading across a block of stone, the carver faces the same question. What should stay, and what can be cut away?",
    "fr": "De la minuscule prise d’un sceau à une feuille de lotus déployée sur la pierre, le sculpteur se pose la même question. Que garder et que retirer ?",
    "zh": "从一枚印章顶部的小小印钮，到一整块石头上舒展的花叶，雕刻者都要面对同一个问题。面对眼前这块石头，哪里值得留下，哪里可以刻去？"
  },
  "workAlt0": {
    "en": "Lotus blossoms and leaves",
    "fr": "Fleurs et feuilles de lotus",
    "zh": "荷花与荷叶"
  },
  "workK0": {
    "en": "01   /   Qiàosè · Natural colour",
    "fr": "01   /   Qiàosè · Couleur naturelle",
    "zh": "01   /   俏色"
  },
  "work0": {
    "en": "Lotus blossoms and leaves",
    "fr": "Fleurs et feuilles de lotus",
    "zh": "荷花与荷叶"
  },
  "workP00": {
    "en": "Where does the flower end and the leaf begin?",
    "fr": "Où finit la fleur et où commence la feuille ?",
    "zh": "花与叶的分界在哪里？"
  },
  "workP01": {
    "en": "Look first at the two orange flowers on the left, then at the pale lotus at the top. Your eye travels around the large grey-green leaf at the centre.",
    "fr": "Regardez les deux fleurs orangées à gauche, puis le lotus pâle au sommet. Le regard contourne la grande feuille gris-vert du centre.",
    "zh": "先看左侧两朵橙黄的小花，再抬眼看顶端那朵浅色的荷花。目光从一处移到另一处，恰好绕过了中央那片深灰绿色的大荷叶。"
  },
  "workP02": {
    "en": "Follow a vein outwards. The rim curls up beside a pale petal. At the exact point where the stone changes colour, the outline of the petal emerges.",
    "fr": "Suivez une nervure vers le bord. La feuille se recourbe près d’un pétale pâle. Là où la pierre change de couleur apparaît le contour du pétale.",
    "zh": "顺着叶脉往外看，叶缘在浅色花瓣旁卷起。深浅两种石色在这里相接，花瓣的轮廓也随之显现。"
  },
  "workP03": {
    "en": "This is qiàosè. The carver lets a natural change in the colour of the stone draw the boundary between two forms.",
    "fr": "Cette façon de laisser la couleur naturelle de la pierre tracer la limite entre deux formes se nomme qiàosè.",
    "zh": "雕刻者顺着石料原有的色差安排花与叶，让颜色的交界成为造型的一部分。这种巧用石色的手法，叫作「俏色」。"
  },
  "workAlt1": {
    "en": "Three lions and a sphere",
    "fr": "Trois lions et une sphère",
    "zh": "三狮绕球"
  },
  "workK1": {
    "en": "02   /   Lòudiāo · Openwork",
    "fr": "02   /   Lòudiāo · Sculpture ajourée",
    "zh": "02   /   镂雕"
  },
  "work1": {
    "en": "Three lions and a sphere",
    "fr": "Trois lions et une sphère",
    "zh": "三狮绕球"
  },
  "workP10": {
    "en": "Why does the sphere seem to float?",
    "fr": "Pourquoi la sphère semble-t-elle flotter ?",
    "zh": "石球为什么像是悬在空中？"
  },
  "workP11": {
    "en": "One lion stretches across the top. Two others reach up from below. Between them hangs a sphere covered in a delicate lattice.",
    "fr": "Un lion s’étire en haut de la scène. Deux autres se dressent vers lui. Entre eux se détache une sphère couverte d’un fin treillis.",
    "zh": "一头狮子从上方横跨而过，另外两头从下方向中间探身。三头狮子之间，一颗布满细密网格的圆球格外醒目。"
  },
  "workP12": {
    "en": "Look just to the right of the sphere. You can see grey background between the ball and a paw. Lower down, thin arcs span the gaps, linking the upper and lower parts.",
    "fr": "À droite de la sphère, le fond gris apparaît entre la balle et une patte. Plus bas, de minces arcs traversent le vide et relient les deux étages.",
    "zh": "先看球的右侧。透过球与狮爪之间的空隙，能直接看到后面的灰色背景。再往下看，几道细细的弧线从空处穿过，把上下两层连了起来。"
  },
  "workP13": {
    "en": "In openwork carving, the artist cuts right through the stone while keeping the forms connected. Imagine filling in the gaps. Would the sphere still look so light?",
    "fr": "Pour sculpter en ajour, l’artiste perce la pierre de part en part en gardant les formes reliées. Imaginez les vides comblés. La sphère paraîtrait-elle aussi légère ?",
    "zh": "雕刻者穿透局部石料，留下相互连接的形体，这就是「镂雕」。试着在心里把空隙填满，那颗球还会显得这么轻吗？"
  },
  "showK": {
    "en": "La Voix de la pierre   /   Paris",
    "fr": "La Voix de la pierre   /   Paris",
    "zh": "石语   /   巴黎"
  },
  "show": {
    "en": "Gallery",
    "fr": "Galerie",
    "zh": "作品陈列"
  },
  "gallery04": {
    "en": "Six seals with animal knobs",
    "fr": "Six sceaux à prises animalières",
    "zh": "六方兽钮印"
  },
  "gallery05": {
    "en": "A group of pale stone seals",
    "fr": "Ensemble de sceaux en pierre claire",
    "zh": "浅色石印组合"
  },
  "gallery08": {
    "en": "Nine seals with carved scenes",
    "fr": "Neuf sceaux ornés de scènes sculptées",
    "zh": "九方浮雕石印"
  },
  "gallery03": {
    "en": "Green carving rising from a dark base",
    "fr": "Sculpture verte sur socle sombre",
    "zh": "深色底座上的青绿石雕"
  },
  "gallery07": {
    "en": "Grape clusters and twisting vines",
    "fr": "Grappes de raisin et vigne entrelacée",
    "zh": "葡萄与藤蔓"
  },
  "gallery09": {
    "en": "Bamboo among rocks",
    "fr": "Bambous parmi les rochers",
    "zh": "竹与山石"
  },
  "gallery02": {
    "en": "A golden ear of corn and small figures",
    "fr": "Épi de maïs doré et petits personnages",
    "zh": "金黄的玉米与童子"
  },
  "gallery14": {
    "en": "Blue and white carved stone",
    "fr": "Pierre sculptée bleue et blanche",
    "zh": "蓝白相间的石雕"
  },
  "gallery10": {
    "en": "Amber stone with a pale relief",
    "fr": "Pierre ambrée sculptée en relief clair",
    "zh": "橙红石上的浅色浮雕"
  },
  "gallery11": {
    "en": "Flowers around a hollow in the rock",
    "fr": "Fleurs autour d’une cavité rocheuse",
    "zh": "花与洞石"
  },
  "gallery12": {
    "en": "A dark bird perched on a rock",
    "fr": "Oiseau sombre perché sur un rocher",
    "zh": "岩石上栖息的鸟"
  },
  "creditArt": {
    "en": "Photography courtesy of the Centre culturel de Chine à Paris · La Voix de la pierre · 2–10 December 2026",
    "fr": "Photographies publiées avec l’autorisation du Centre culturel de Chine à Paris · La Voix de la pierre · 2–10 décembre 2026",
    "zh": "图片经授权使用，来自巴黎中国文化中心「石语」青田石雕艺术展官方图库 · 2026 年 12 月 2 日至 10 日"
  },
  "ref-art": {
    "en": "Exhibition photographs",
    "fr": "Photographies de l’exposition",
    "zh": "展览官方图库"
  },
  "ref-qs": {
    "en": "Qingtian stone carving · Chinese Intangible Cultural Heritage",
    "fr": "Sculpture de Qingtian · Patrimoine culturel immatériel chinois",
    "zh": "技艺资料 · 中国非物质文化遗产网"
  },
  "back": {
    "en": "Back to the beginning",
    "fr": "Retour au début",
    "zh": "回到首页"
  },
  "credits": {
    "en": "Image credits",
    "fr": "Crédits des images",
    "zh": "图片来源"
  },
  "top": {
    "en": "Back to top",
    "fr": "Haut de page",
    "zh": "返回顶部"
  },
  "term0": {
    "en": "The art of combining calligraphy, composition and engraving on a seal.",
    "fr": "Art de composer et de graver des caractères calligraphiés sur un sceau.",
    "zh": "将书法、章法和刀法融于一方印面的艺术。"
  },
  "term1": {
    "en": "The surface engraved with a reversed design.",
    "fr": "Face du sceau gravée en miroir.",
    "zh": "印章上反刻图文、用来钤印的一面。"
  },
  "term2": {
    "en": "The handle on top of a seal, often carved as an animal.",
    "fr": "Prise au sommet du sceau, souvent sculptée en forme d’animal.",
    "zh": "印章顶部便于把持的部分，常雕成兽形等。"
  },
  "term3": {
    "en": "The coloured paste applied to the face of a seal.",
    "fr": "Pâte colorée appliquée sur la face du sceau.",
    "zh": "钤印时蘸在印面上的有色印料。"
  },
  "term4": {
    "en": "Pressing an inked seal onto paper.",
    "fr": "Geste d’apposer le sceau sur le papier.",
    "zh": "将蘸好印泥的印面按在纸上。"
  },
  "term5": {
    "en": "The impression left on paper.",
    "fr": "Empreinte laissée sur le papier.",
    "zh": "钤印后留在纸上的印迹。"
  },
  "term6": {
    "en": "Raised strokes print in red.",
    "fr": "Les traits en relief s’impriment en rouge.",
    "zh": "笔画凸起，印出红字。"
  },
  "term7": {
    "en": "Incised strokes reveal the white of the paper.",
    "fr": "Les traits en creux laissent voir le blanc du papier.",
    "zh": "笔画凹下，印出白字。"
  },
  "term8": {
    "en": "A seal bearing a personal or literary name.",
    "fr": "Sceau portant un nom ou un pseudonyme.",
    "zh": "刻有姓名、字或号的印章。"
  },
  "term9": {
    "en": "A seal bearing a wish, a motto or a poetic phrase.",
    "fr": "Sceau portant un vœu, une devise ou un vers.",
    "zh": "寄托志趣、祝愿或自勉之语的印章。"
  },
  "term10": {
    "en": "A vise that holds the stone during carving.",
    "fr": "Étau qui maintient la pierre pendant la gravure.",
    "zh": "固定印石的工具。"
  },
  "term11": {
    "en": "A continuous push of the blade.",
    "fr": "Taille par poussée continue.",
    "zh": "刀角入石后连续推进。"
  },
  "term12": {
    "en": "A sequence of short, connected rocking cuts.",
    "fr": "Suite de courtes tailles par basculement.",
    "zh": "以刀角为支点，刀刃短切相接。"
  },
  "term13": {
    "en": "Using the stone’s natural colours to shape the design.",
    "fr": "Exploitation des couleurs naturelles de la pierre pour composer un motif.",
    "zh": "顺着石材原有色差安排造型。"
  },
  "term14": {
    "en": "Openwork made by cutting through parts of the stone.",
    "fr": "Sculpture ajourée en perçant la pierre.",
    "zh": "雕穿局部石料，留下相连的形体。"
  },
  "sources": {
    "en": "Cover and sculpture gallery from the exhibition. The two feature headings are descriptive. The six process illustrations were generated with AI. The two animated diagrams are original drawings.",
    "fr": "Couverture et galerie issues de l’exposition. Les titres des deux commentaires sont descriptifs. Six illustrations des étapes créées par IA et deux schémas animés originaux.",
    "zh": "封面和石雕图片均来自该展览，两件导读使用描述性标题。第二章六幅步骤图为 AI 示意图，刀法动图为原创原理示意。"
  },
  "formats": {
    "en": "Some images are resized or converted to WebP. Thumbnails may show details. Original licences apply to the corresponding images.",
    "fr": "Certaines images sont redimensionnées ou converties en WebP. Les vignettes peuvent présenter des détails. Chaque image conserve sa licence.",
    "zh": "部分图片已缩放或转为 WebP 格式，缩略图可能展示局部。各图片沿用其标注的许可。"
  },
  "prev": {
    "en": "Previous image",
    "fr": "Image précédente",
    "zh": "上一张"
  },
  "after": {
    "en": "Next image",
    "fr": "Image suivante",
    "zh": "下一张"
  },
  "close": {
    "en": "Close",
    "fr": "Fermer",
    "zh": "关闭"
  },
  "view": {
    "en": "Enlarged image",
    "fr": "Image agrandie",
    "zh": "放大图片"
  }
};
