// 闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺Х閿涙粌顪冮妶鍡樺暗闁哥姵鍔欏畷娲磼閻愮补鎷哄銈嗗姧缁查箖鎯冮幋锔界厽闁瑰灝瀚壕璺ㄧ磼鏉堛劍顥堟鐐差儔閹晠妫冨☉婊庡敼 - 闂傚倷鑳剁涵鍫曞疾閻愬樊娴栭柕濞у棗小闂佺粯绻勯崡鎲僽dFlare Workers (闂備浇顕уù鐑藉箠閹剧粯鍤愭い鏍仜閻鐓崶銊︾叆妞ゆ洝椴告穱濠囶敍濮橆厽鍎撳銈嗘肠閸ャ劎鍘?

// 闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊р槈缂佸墎鍋ら弻娑㈠即閵娿儱绠洪梺绋匡功閸嬬喖鍩€椤掑喚娼愰柟顔肩埣瀹曟洟鏌嗗鍛厬闂佺鍕垫當缂佲偓閸曨垱鐓犻柟顓熷笒閸旀粍绻?
// 闂備焦鐪归崺鍕垂闁秴绠栭柛宀€鍋涢梻顖涚箾瀹割喕绨奸柡鍜佸墯閹便劌顫滈崱妤€瀛ｉ梺鎼炲€栭崹鍦閹烘挸绶為悗锝庝簽椤戝嫬鈹戦悙瀛樼稇婵☆偅绻堥悰顕€骞嬮敂鑲╃◤濡炪倖鎼槐鏇⑺囨导瀛樼厽闊洦鎸剧粻鎵磼缂佹ê鐏ユい?婵犵數濮伴崹褰掓倶閸儱鐤炬い蹇撴椤洘绻濋棃娑欏窛闁荤喓鎳撻…璺ㄦ崉閻戞ɑ鍠愰梺鐓庣秺缁犳牠寮诲☉婊呯杸閻庯綆浜滈‖鍫ユ⒑濞茶鎲鹃柛鎾磋壘椤曘儵宕熼顐㈡倯闂佹悶鍎崝宥呪枔?
const MS_PER_HOUR = 1000 * 60 * 60;
const MS_PER_DAY = MS_PER_HOUR * 24;

function getCurrentTimeInTimezone(timezone = 'UTC') {
  try {
    // Workers 闂傚倷鑳剁划顖滃垝閻樿鍨傚ù鍏肩暘閳ь剙鍊挎俊鎼佹晜闁款垱鐏?Date 婵犵數濮甸鏍窗閺嶎収鏁勯柛銉㈡櫅閸ㄦ繈鏌熼幆褏浜柛瀣尭閳藉鈻嶉褌閭€?UTC 闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲濞戙垹閿ゆ俊銈勭劍濞呮牠鎮楅崗澶婁壕闂佸憡鍔︽禍鐐侯敊閹扮増鈷掑ù锝囨嚀缁插鏌ｉ鍌氬付閻撱倝鏌涜椤ㄥ懐绮婚幎鑺ョ厪濠㈣泛鐗嗘俊璺ㄧ磼閻樺磭鍙€闁哄本鐩俊鐤槻濞寸姵绮庣槐鎾愁吋閸滀礁鍓堕悗瑙勬礃缁矂顢樻總绋垮耿婵妫欒ⅶ闂傚倸鍊搁崐鎼佸磹閻熼偊鐒芥繛鍡樻惄閺佸銇勯弮鍌氫壕閻?
    return new Date();
  } catch (error) {
    console.error(`闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊р姇濠殿喗绮嶉妵鍕箳瀹ュ浂妲柟鍏兼綑閿曨亜顫忓ú顏勭閹艰揪绲鹃崳顖氼渻? ${error.message}`);
    // 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞闁归偊鍓涢惈鍕煟閻樺弶鎯堥柟纰卞亰濮婃儳顫滈埀顒勫蓟閿熺姴绀冩い蹇撳珔閿濆鐓涢柛娑卞亜閸旓箓鏌℃担鍝バ㈤柣锝嗙箞瀹曟﹢顢旈崱鈺佹暭闂傚倷鐒﹂幃鍫曞磿閺屻儱绠紒瀣樀闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?
    return new Date();
  }
}

function getTimestampInTimezone(timezone = 'UTC') {
  return getCurrentTimeInTimezone(timezone).getTime();
}

function convertUTCToTimezone(utcTime, timezone = 'UTC') {
  try {
    // 闂?getCurrentTimeInTimezone闂傚倷鐒︾€笛呯矙閹寸偟闄勯柡鍐ㄥ€婚崡姘舵煛婢跺鐒鹃柛銈嗩殜閹鏁愭惔鈥崇缂備胶濮甸悡锟犲蓟?Date 婵犵數鍋為幐鑽ゅ枈瀹ュ洨鐭欓柟杈剧畱缁犳牗淇婇妶鍛殶缁炬儳鍚嬮妵鍕箻鐠虹洅銉╂煕閳哄啫孝闁宠棄顦甸獮姗€顢涘顐㈩棜婵犵數濮伴崹鐓庘枖濞戞埃鍋撳鐓庢珝妤?
    return new Date(utcTime);
  } catch (error) {
    console.error(`闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊р姇濠殿喗绮嶉妵鍕箳瀹ュ浂妲柟鍏兼綑閿曨亜顫忓ú顏勭閹艰揪绲鹃崳顖氼渻? ${error.message}`);
    return new Date(utcTime);
  }
}

// 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂佺姳鍗抽弻娑㈠Ψ閹存繃鍣烘慨锝呴叄濮婃椽宕崟顐ｆ濠电偛顦扮粙鎾寸閹间緡鏁嶉柣鎰綑閸擃參姊洪崨濠冨闁稿瀚埀顒婄岛閸?闂?闂?闂?闂?缂傚倸鍊风粈渚€藝閹殿喗鏆滄い蹇撴椤洘绻濋棃娑欏窛闁荤喓鎳撻…璺ㄦ崉閻戞ɑ鍠愰梺鐓庣秺缁犳牕顫忓ú顏嶆晢闁逞屽墴閹ê鈹戠€ｎ亜鍋嶉梺闈涚墕椤︿即鎮￠崒婧惧亾楠炲灝鍔氶柟宄邦儏鍗卞┑鐘崇閻?Intl 闂備浇宕甸崰鎰版偡鏉堚晛绶ゅΔ锝呭暞閸婇潧霉閻樺樊鍎愰柣鎺戭煼閺岋繝宕熼銈囶唺闁?
function getTimezoneDateParts(date, timezone = 'UTC') {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour12: false,
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
    const parts = formatter.formatToParts(date);
    const pick = (type) => {
      const part = parts.find(item => item.type === type);
      return part ? Number(part.value) : 0;
    };
    return {
      year: pick('year'),
      month: pick('month'),
      day: pick('day'),
      hour: pick('hour'),
      minute: pick('minute'),
      second: pick('second')
    };
  } catch (error) {
    console.error(`闂備浇宕甸崰鎰版偡鏉堚晛绶ゅΔ锝呭暞閸婇潧霉閻樺樊鍎忕紒顐㈢Ч閹綊宕崟顒佸創闂?${timezone})婵犵數濮伴崹娲磿閼测晛鍨濋柛鎾楀嫬鏋? ${error.message}`);
    return {
      year: date.getUTCFullYear(),
      month: date.getUTCMonth() + 1,
      day: date.getUTCDate(),
      hour: date.getUTCHours(),
      minute: date.getUTCMinutes(),
      second: date.getUTCSeconds()
    };
  }
}

// 闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晛鈹戦悩瀹犲缂佺姳鍗抽弻娑㈠Ψ閹存繃鍣烘慨锝呴叄濮婃椽宕崟顐ｆ闂佺瀛╄ぐ鍐晝閵忋倖鏅搁柣妯哄级瀹撳秹姊洪棃娴ゆ盯宕熼鐘茬倞闂傚倷绀侀幖顐ょ矓閺夋嚚娲晝閳ь剟鈥旈崘顔肩＜闁绘劘灏欓ˇ閬嶆⒑閹呯妞ゎ偄顦甸幃楣冩焼瀹ュ棛鍘卞┑掳鍊愰崑鎾绘煟濡も偓濡繄鐦繛鎾村焹閸嬫挾鈧鍣崳锝呯暦婵傜鍗抽柣鏇炲€婚崥褰掓⒒娴ｇ儤鍤€妞ゆ洦鍙冮、妤呮嚑椤掍緡娼熷┑鐐叉鐠€锕傚箳濡ゅ﹥鏅濋梺闈涚墕鐎涒晠宕戦妷鈺傗拺闁圭娴烽埥澶嬨亜瑜夐崑鎾剁磽娴ｄ粙鍝虹紒璇茬墦楠炲啯绂掔€ｎ€晠鏌曢崼婵囩┛濠㈣顭囩槐鎾诲磼濞嗘帒鍘￠梺鍝ュТ缁夊墎鍒掗埡鍛妞ゆ棁妫勯崜顓㈡⒑閸涘﹥纾搁柛鏂款樀瀹曟垿骞橀幇浣哄弳闂佸憡鍔戦崝澶愬箰閸涱喚绠鹃弶鍫濆⒔缁嬪鏌ｉ悢鏉戝姦濠碘€崇仛瀵板嫰骞囬浣衡偓顒勬⒑閻熸壆浠涢柡瀣偢瀹曟垿骞橀弬銉︽杸婵犵數濮存鎼佸箖娴ｈ櫣纾?
function getTimezoneMidnightTimestamp(date, timezone = 'UTC') {
  const { year, month, day } = getTimezoneDateParts(date, timezone);
  return Date.UTC(year, month - 1, day, 0, 0, 0);
}

function formatTimeInTimezone(time, timezone = 'UTC', format = 'full') {
  try {
    const date = new Date(time);
    
    if (format === 'date') {
      return date.toLocaleDateString('zh-CN', {
        timeZone: timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
    } else if (format === 'datetime') {
      return date.toLocaleString('zh-CN', {
        timeZone: timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } else {
      // full format
      return date.toLocaleString('zh-CN', {
        timeZone: timezone
      });
    }
  } catch (error) {
    console.error(`闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲濞戙垹閿ゆ俊銈傚亾闁告劏鍋撻梻浣虹帛閹哥霉妞嬪孩鍏滈柍褜鍓熷娲川婵犲嫬顫ч梺缁橆殘婵炩偓鐎殿噮鍋呯换婵嬪礋椤掆偓閻? ${error.message}`);
    return new Date(time).toISOString();
  }
}

function getTimezoneOffset(timezone = 'UTC') {
  try {
    const now = new Date();
    const { year, month, day, hour, minute, second } = getTimezoneDateParts(now, timezone);
    const zonedTimestamp = Date.UTC(year, month - 1, day, hour, minute, second);
    return Math.round((zonedTimestamp - now.getTime()) / MS_PER_HOUR);
  } catch (error) {
    console.error(`闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂侇偄绉归幃褰掑传閸曨剚鍎撻梻鍌氭噺閿曘垽寮诲☉姘ｅ亾閿濆簼绨界紒鐘烘珪缁傚秴鈽夐姀鈾€鎷洪梺鍦帛鐢偟绮绘繝姘厸濞达綁娼婚崝鐔兼煙? ${error.message}`);
    return 0;
  }
}

// 闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫮袪闁告柨绉硅棟鐟滄棃寮诲☉銏犲唨妞ゆ劑鍨规俊鍝勨攽閳藉棗鐏犳い锕佷含閸掓帡宕奸妷锕€浠忛柣搴ㄦ涧閹芥粓藝椤曗偓濮婃椽宕ㄦ繝鍕吂闂佺懓鍟块柊锝夌嵁閸℃稑鎹堕柣顐ょ槚闂傚倷鑳堕…鍫ヮ敄閸涱垱宕查柟鍝勭Ф閺?
function formatTimezoneDisplay(timezone = 'UTC') {
  try {
    const offset = getTimezoneOffset(timezone);
    const offsetStr = offset >= 0 ? `+${offset}` : `${offset}`;
    
    // 闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊с€掗柍缁樻⒐閵囧嫰骞樼捄鐑樼€鹃梺璇插瘨閸ｏ綁寮诲☉姗嗘僵妞ゆ帒鍊愰妶鍥ㄥ仏闁靛ň鏅滈悡娑㈡煕閺囥劌骞栫€涙繈姊?
    const timezoneNames = {
      'UTC': '婵犵數鍋為崹鍫曞箰婵犳碍鍋嬫繝濠傜墕閻ょ偓銇勯幇鍓佺暠闁告劏鍋撻梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?,
      'Asia/Shanghai': '婵犵數鍋為崹鍫曞箹閳哄懎鍌ㄩ柣鎾崇瘍閻熸嫈鏃堝川椤撶偛鏁ら梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?,
      'Asia/Hong_Kong': '婵犵妲呴崑鎾跺緤妤ｅ啯鍋￠柨鏇炲€归崵鍫ユ煙閻楀牊绶茬紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?,
      'Asia/Taipei': '闂傚倷绀侀幉锟犳偡閿曗偓椤灝螣鐏忔牕浜鹃柛顭戝亜閳绘洜鈧鍣崳锝呯暦婵傜鍗抽柣鏇炲€婚崥?,
      'Asia/Singapore': '闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘俊顖滅帛閸欏繘鏌ｉ幇顒佹儓闂佽￥鍊濋弻宥夊煛娴ｅ憡娈插銇礁娲﹂埛?,
      'Asia/Tokyo': '闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼板灝霉閸忓吋缍戠紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?,
      'Asia/Seoul': '闂傚倸鍊搁崐姝屽闂佸搫鎳忕粙鎴︽箒濠德板€曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥?,
      'America/New_York': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵犵數濮撮敃銈夋偋閸℃稑绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱?,
      'America/Los_Angeles': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呴崫銉х嵁婵＄偑鍊曠换鎰偓姘嵆楠炴劙顢楁担铏诡啎闂佸湱绮敮鈺呭磿閹邦厺绻嗛柣鎰絻閳ь剙鐏濋～?,
      'America/Chicago': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵＄偑鍊栭幐鍫曞垂瑜版帒绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱?,
      'America/Denver': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀棃宕樿閸曞啴姊洪崨濠庢畼闁稿鍋ゅ畷鐔搞偅閸愨晝鍘搁梺鍛婂姂閸斿酣宕洪敐鍡曠箚?,
      'Europe/London': '闂傚倷娴囨竟鍫ヮ敋瑜嶉悾鐑筋敆閳ь剟婀佸┑掳鍊曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥?,
      'Europe/Paris': '闂佽娴烽幊鎾诲箟閿熺姴绠扮€规洖娲ら崹婵嬫煟濡鍤欑紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?,
      'Europe/Berlin': '闂傚倷绀侀幖顐︽嚐椤栨粍宕查柟杈鹃檮閸婂爼鏌涢弴銊ョ仩缂侇偄绉归弻娑㈩敃閿濆棛顦ㄩ梺?,
      'Europe/Moscow': '闂傚倷娴囬崑鎰版惞鎼淬劌纾婚柛娑欐綑閽冪喎顭跨捄铏圭伇闁活厽鎹囬弻鐔衡偓鐢殿焾娴狅附銇勮熁閸ャ劉鎷?,
      'Australia/Sydney': '闂傚倷娴囬鏍窗閺嶎厔鍥敍閻愯尙顦╅悷婊呭鐢帞鐚惧澶嬬厱妞ゆ劧绲剧粈鍐煥?,
      'Australia/Melbourne': '婵犵數濮幏鍐╂媴缁嬫鐎抽梻浣圭湽閸斿酣寮拠宸殨闁汇垹澹婇弫鍡椕归敐鍫殐婵″樊鍨跺?,
      'Pacific/Auckland': '婵犵數濞€濞佳囧磹閸洖纾块梺顒€绉撮崒銊╂煟濡鍤欑紒鈧崒鐐寸厽婵°倐鍋撻柣妤€锕棟鐟滄柨顫?
    };
    
    const timezoneName = timezoneNames[timezone] || timezone;
    return `${timezoneName} (UTC${offsetStr})`;
  } catch (error) {
    console.error('闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫮袪闁告柨绉硅棟鐟滄棃寮诲☉銏犲唨妞ゆ劑鍨规俊鍝勨攽閳藉棗鐏犳い锕佷含閸掓帡宕奸妷銉ょ炊闂佸憡娲嶉弲娆撳级椤撱垺鐓?', error);
    return timezone;
  }
}

// 闂傚倷鑳堕…鍫㈡崲閹烘鍌ㄧ憸鏃堛€佸▎鎾崇疀闁哄娉曢悾閬嶆偡濠婂啰效鐎规洜鏁婚弻鍡楊吋閸涱喚鈧?- 婵犵數鍎戠徊钘壝洪敂鐐床闁告劦浜栭崑鎾诲垂椤愶綆妫冮悗瑙勬磸閸ㄤ粙骞冮姀銈呭窛濠电姴瀚弳銏ゆ⒒娴ｇ瓔娼愬ù婊€绮欏畷鏇熸綇椤愮姳姹?
function formatBeijingTime(date = new Date(), format = 'full') {
  return formatTimeInTimezone(date, 'Asia/Shanghai', format);
}

// 闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊р槈缂佸墎鍋ら弻娑㈠即閵娿儱绠洪梺绋匡功閸嬫盯鍩ユ径鎰闁告劑鍔岀猾宥呪攽閳藉棗浜濋悗绗涘懐鐭夐柟鐑樻⒐瀹曞鏌涘┑鍡楊仾闁伙讣缍佸?
function extractTimezone(request) {
  // 婵犵數鍋炲娆撳触鐎ｎ喗鏅梻浣告啞钃辩紒瀣崌閹偓妞ゅ繐娴傚顏嗙磽娴ｆ垝鍚繛鍛殼L闂傚倷绀侀幉锟犳偡閵夆晛纾圭憸鐗堝笒濮?> 闂備浇宕垫慨鏉懨洪銏犵哗闂侇剙绉甸崕鎴︽煟濡も偓閻楀棛娆?> 婵犳鍠楃敮妤冪矙閹烘せ鈧箓宕奸妷顔芥櫍婵犵數濮甸懝鍓у?
  const url = new URL(request.url);
  const timezoneParam = url.searchParams.get('timezone');
  
  if (timezoneParam) {
    return timezoneParam;
  }
  
  // 婵犵數鍋涢顓熸叏閺夋埈娼╅柨鏇炲亞閺佸銇勯幒鍡椾壕闁轰礁鐗撻弻娑氫沪閹勬儧婵炲濮撮悧鎾诲蓟閵堝绠氱憸宥呂ｉ懡銈嗗枑闁哄瀵ч崰妯尖偓娈垮櫘閸犳岸骞戦崟顖氫紶闁告洦鍨遍?
  const timezoneHeader = request.headers.get('X-Timezone');
  if (timezoneHeader) {
    return timezoneHeader;
  }
  
  // 婵犵數鍋涢顓熸叏閹绢喗鍎庨柣銉︻暦ept-Language婵犵數濮伴崹鐓庘枖濞戙垺鍋ら柕濞у嫭娈伴悷婊呭鐢帒螞濡眹浜滈柟鎹愭硾閺嬫垶銇勮熁閸ャ劎鍘遍梺鍝勭▉閸嬪嫰鎯冮幋鐘电＜閺夊牄鍔庨幊鍛磼椤旂⒈鐓奸柛鈹惧亾濡炪倖甯掔€氼剛绮堝畝鍕厸鐎规搩鍠栭張顒冣吀闂傚倷娴囧畷鐢稿磻濞戞娑氣偓闈涙啞椤?
  const acceptLanguage = request.headers.get('Accept-Language');
  if (acceptLanguage) {
    // 缂傚倸鍊烽懗鑸垫叏椤撱垹纾婚柟鍓х帛閻撴洘淇婇妶鍕妽缂佲偓閸喓绠鹃柛顐ゅ枎閻忓鈧鍣崰姘跺箲閸曨垰浼犻柛鏇ㄥ灡椤斿啴姊绘担绛嬫綈濞存粈绮欏畷婵嗩吋婢跺﹨鎽曢梺鎼炲労閸撴岸鎮炴繝姘厸闁告洦鍋嗙粻鎶芥偨?
    if (acceptLanguage.includes('zh')) {
      return 'Asia/Shanghai';
    } else if (acceptLanguage.includes('en-US')) {
      return 'America/New_York';
    } else if (acceptLanguage.includes('en-GB')) {
      return 'Europe/London';
    }
  }
  
  // 婵犳鍠楃敮妤冪矙閹烘せ鈧箓宕奸妷顔芥櫍缂傚倷鐒﹁摫濞存嚎鍊濋弻锟犲磼濞戞﹩鍤嬬紓浣插亾闁逞呮偄TC
  return 'UTC';
}

function isValidTimezone(timezone) {
  try {
    // 闂備浇顕х换鎰崲閹寸姵宕查柛鈩冪⊕閸庡﹥銇勯弽銊р姇濠殿垱鎸抽幃褰掑箒閹烘垵顬夐梺鍝勬缁绘﹢骞冭ぐ鎺戠倞闁靛鍎辨慨鏇炩攽閿涘嫬浠滈柛濠傜仢閻ｇ兘鎮╃紒妯衡偓缁樹繆椤栨粌甯舵い銉︽礋閹鈻撻崹顔界亪缂備胶绮崝妤呭焵椤掆偓閻忔岸鎮￠垾鎰佸殨妞ゆ洍鍋撶€规洖銈稿鎾偆閸屾粌鎯?
    new Date().toLocaleString('en-US', { timeZone: timezone });
    return true;
  } catch (error) {
    return false;
  }
}

// 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懐绱撴担鑲℃垶鎱ㄥ鍕╀簻闁瑰搫绉堕ˇ锕傚箹閺夋埊鍔熼柍褜鍓濋～澶愬箖閸洖纾块梺顒€绉撮惌妤呮煕瑜庨〃鍛矆閸曨垱鐓犻柟顓熷笒閸旀粍绻?
const lunarCalendar = {
  // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲闁哄绶氶弻锝呂旈埀顒勬偋閸℃瑧鐭?(1900-2100濠?
  lunarInfo: [
    0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2, // 1900-1909
    0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977, // 1910-1919
    0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970, // 1920-1929
    0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950, // 1930-1939
    0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557, // 1940-1949
    0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0, // 1950-1959
    0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0, // 1960-1969
    0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6, // 1970-1979
    0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570, // 1980-1989
    0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0, // 1990-1999
    0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5, // 2000-2009
    0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930, // 2010-2019
    0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530, // 2020-2029
    0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45, // 2030-2039
    0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0, // 2040-2049
    0x14b63, 0x09370, 0x14a38, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x1a978, 0x16aa0, 0x0a6c0, // 2050-2059 (婵犵數鍎戠徊钘壝归崒鐐茬獥婵°倕鎷嬮弫?057: 0x1a978)
    0x0aa60, 0x16d63, 0x0d260, 0x0d950, 0x0d554, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, // 2060-2069
    0x025d0, 0x092d0, 0x0cab5, 0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, // 2070-2079
    0x15176, 0x052b0, 0x0a930, 0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, // 2080-2089
    0x0d260, 0x0ea65, 0x0d530, 0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x1a4bb, 0x0a4d0, 0x0d0b0, // 2090-2099 (婵犵數鍎戠徊钘壝归崒鐐茬獥婵°倕鎷嬮弫?099: 0x0d0b0)
    0x0d250 // 2100
  ],

  // 婵犵數濮伴崹褰掓倶閸儱鐤炬繛鎴欏灩缁€鍌炴⒑椤掆偓缁夋挳骞戦崼鏇熺厽婵°倐鍋撻柣妤€锕?
  gan: ['闂?, '婵?, '婵?, '婵?, '闂?, '闂?, '闂?, '闂?, '婵?, '闂?],
  zhi: ['闂?, '婵?, '闂?, '闂?, '闂?, '闂?, '闂?, '闂?, '闂?, '闂?, '闂?, '婵?],

  // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲閻庢艾顦甸弻娑㈩敃閿濆洨鐓€闂?
  months: ['濠?, '婵?, '婵?, '闂?, '婵?, '闂?, '婵?, '闂?, '婵?, '闂?, '闂?, '闂?],

  // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲缂侇偄绉归弻鏇熷緞濞戙垺顎嶉梺?
  days: ['闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛灞绢嚔?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍋涢惌?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍋涢惌?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐鎺楀煢閳ь剟宕?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛灞炬皑閺?,
         '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻⒒閸?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻婵?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻⒒缁?, '闂傚倷绀侀幉锟犲Φ閻愮數鐭嗗ù锝堫嚉?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻婵?, '闂傚倷绀侀幉锟犲Φ閻愮數鐭嗗〒姘ｅ亾鐎?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻⒒閸?, '闂傚倷绀侀幉锟犲Φ閻愮數鐭嗗〒姘ｅ亾鐎?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻煥婵剟鏌?, '婵犵數鍋涢悺銊у垝瀹€鍕殣妞ゆ牗姘ㄩ弳?,
         '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵鍋愰崡?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵澹堟慨?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵鍋愮粻?, '闂佽娴烽崑锝夊磹閺囥垺鍊舵繝闈涙灩?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵澹堟慨?, '闂佽娴烽崑锝夊磹閺囥垺鍊舵繝闈涱儏閻?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵鍋愰崡?, '闂佽娴烽崑锝夊磹閺囥垺鍊舵繝闈涱儏閻?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垳鍘ф慨顒勬煃?, '婵犵數鍋為崹鍫曞箰閹间絸鍥敍濮樿鲸娈?],

  // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃銉┿€冮妷鈺傚€烽悗娑欘焽缁嬪洭姊洪棃娑欐悙妞わ箓娼ч?
  lunarYearDays: function(year) {
    let sum = 348;
    for (let i = 0x8000; i > 0x8; i >>= 1) {
      sum += (this.lunarInfo[year - 1900] & i) ? 1 : 0;
    }
    return sum + this.leapDays(year);
  },

  // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎闁抽攱甯￠弻锝呂旈埀顒勬偋婵犲嫮涓嶉柟瀛樼箥閻斿棝鏌涢妸锔锯姇婵炲懎妫濋弻?
  leapDays: function(year) {
    if (this.leapMonth(year)) {
      return (this.lunarInfo[year - 1900] & 0x10000) ? 30 : 29;
    }
    return 0;
  },

  // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎闁抽攱甯￠弻锝呂旈埀顒勬偋婵犲嫮涓嶉柟杈鹃檮閻撴盯鏌涢锝囩畼濠⒀勬閺?
  leapMonth: function(year) {
    return this.lunarInfo[year - 1900] & 0xf;
  },

  // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴閱囨繝闈涚墕椤ｆ椽姊洪棃娑欐悙妞わ箓娼ч?
  monthDays: function(year, month) {
    return (this.lunarInfo[year - 1900] & (0x10000 >> month)) ? 30 : 29;
  },

  // 闂傚倷鑳堕…鍫澝瑰璺虹婵炲棗娴氶崯鍛磽娴ｈ偂鎴炴叏濠婂嫨浜滈柟鍝勬娴滈箖姊洪崫銉ユ瀾闁挎洏鍨归悾?
  solar2lunar: function(year, month, day) {
    if (year < 1900 || year > 2100) return null;

    const baseDate = Date.UTC(1900, 0, 31);
    const objDate = Date.UTC(year, month - 1, day);
    //let offset = Math.floor((objDate - baseDate) / 86400000);
    let offset = Math.round((objDate - baseDate) / 86400000);


    let temp = 0;
    let lunarYear = 1900;

    for (lunarYear = 1900; lunarYear < 2101 && offset > 0; lunarYear++) {
      temp = this.lunarYearDays(lunarYear);
      offset -= temp;
    }

    if (offset < 0) {
      offset += temp;
      lunarYear--;
    }

    let lunarMonth = 1;
    let leap = this.leapMonth(lunarYear);
    let isLeap = false;

    for (lunarMonth = 1; lunarMonth < 13 && offset > 0; lunarMonth++) {
      if (leap > 0 && lunarMonth === (leap + 1) && !isLeap) {
        --lunarMonth;
        isLeap = true;
        temp = this.leapDays(lunarYear);
      } else {
        temp = this.monthDays(lunarYear, lunarMonth);
      }

      if (isLeap && lunarMonth === (leap + 1)) isLeap = false;
      offset -= temp;
    }

    if (offset === 0 && leap > 0 && lunarMonth === leap + 1) {
      if (isLeap) {
        isLeap = false;
      } else {
        isLeap = true;
        --lunarMonth;
      }
    }

    if (offset < 0) {
      offset += temp;
      --lunarMonth;
    }

    const lunarDay = offset + 1;

    // 闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥΟ鎸庣【缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝箖濡も偓閳藉鈻庡Ο鑽ゆ毉婵＄偑鍊栭崹鎶芥倿閿斿墽鐭?
    const ganIndex = (lunarYear - 4) % 10;
    const zhiIndex = (lunarYear - 4) % 12;
    const yearStr = this.gan[ganIndex] + this.zhi[zhiIndex] + '濠?;
    const monthStr = (isLeap ? '闂? : '') + this.months[lunarMonth - 1] + '闂?;
    const dayStr = this.days[lunarDay - 1];

    return {
      year: lunarYear,
      month: lunarMonth,
      day: lunarDay,
      isLeap: isLeap,
      yearStr: yearStr,
      monthStr: monthStr,
      dayStr: dayStr,
      fullStr: yearStr + monthStr + dayStr
    };
  }
};

// 1. 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠?lunarBiz 闂佽姘﹂～澶愬箖閸洖纾块梺顒€绉撮惌妤呮煕椤垵鏆庨柣鏃傚帶閻忔娊鏌ц箛锝呬簻濞寸姵鎸冲娲箰鎼达絺妲堥梺鍝勭墱閸撶喎顕ｉ锔绘晪闁逞屽墴閻涱噣骞囬鐔奉€撶紓浣割儐鐎笛冣枍閳哄懏鈷戦柛娑樷姇椤忓嫀娑樜旀担鐟板伎闂佺粯鍔曢幖顐㈩啅濠靛鐓忓┑鐘茬箻濡绢噣鏌涢埡浣糕偓鍧楀蓟閺囥垹骞㈤柡鍥╁濡差噣姊洪崫銉ユ瀾闁挎洏鍨归悾鐑藉閵堝懎鑰垮┑顔斤供閸橀箖濡堕鈧铏圭矙閹稿海顩伴梺鍛婃尰閻熴儵顢欒箛鏃傜瘈婵﹩鍎甸妷銉冨綊鏁愰崶鍓佸姼闂佸搫鎳庡锟犲蓟濞戞鐔兼倻濮楀棙锛呯紓鍌欑劍閸旀牜绮欓幘璺哄灊閻庯綆鍓氱€氭岸鎮橀悙鎻掆偓鐑藉礄娴犲鈷?
const lunarBiz = {
  // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲缂佲偓婢舵劖鐓熸俊顖氭惈缁狙囨煕閿濆骸鐏﹂柡宀嬬節瀹曞ジ濮€閻樺磭褰氱紓鍌欐祰妞村摜鎹㈤崘顭戠劷濠电姵鑹惧Λ姗€鏌熺粙鎸庢崳妞わ负鍎靛娲传閸曨偀鍋撶憴鍕彾闁糕剝銇涢弸鏃堟煙鏉堝墽鐣辩紒鈧崘鈺冪瘈濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴绀冮柨鏇楀亾闁告梹绮嶇换婵嬪焵椤掑嫭鏅柛鏇樺妼娴滈箖鏌ｉ姀鈽嗗晱闁衡偓娴煎瓨鐓?
  addLunarPeriod(lunar, periodValue, periodUnit) {
    let { year, month, day, isLeap } = lunar;
    if (periodUnit === 'year') {
      year += periodValue;
      const leap = lunarCalendar.leapMonth(year);
      if (isLeap && leap === month) {
        isLeap = true;
      } else {
        isLeap = false;
      }
    } else if (periodUnit === 'month') {
      let totalMonths = (year - 1900) * 12 + (month - 1) + periodValue;
      year = Math.floor(totalMonths / 12) + 1900;
      month = (totalMonths % 12) + 1;
      const leap = lunarCalendar.leapMonth(year);
      if (isLeap && leap === month) {
        isLeap = true;
      } else {
        isLeap = false;
      }
    } else if (periodUnit === 'day') {
      const solar = lunarBiz.lunar2solar(lunar);
      const date = new Date(solar.year, solar.month - 1, solar.day + periodValue);
      return lunarCalendar.solar2lunar(date.getFullYear(), date.getMonth() + 1, date.getDate());
    }
    let maxDay = isLeap
      ? lunarCalendar.leapDays(year)
      : lunarCalendar.monthDays(year, month);
    let targetDay = Math.min(day, maxDay);
    while (targetDay > 0) {
      let solar = lunarBiz.lunar2solar({ year, month, day: targetDay, isLeap });
      if (solar) {
        return { year, month, day: targetDay, isLeap };
      }
      targetDay--;
    }
    return { year, month, day, isLeap };
  },
  // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懐绱撴担鑲℃垶鎱ㄥ鍕╀簻闁瑰搫妫楁禍楣冩⒑閸涘﹦鎳勬繛鑼枎閻ｇ兘濮€閵堝懎鑰垮銈嗘尵婵兘藝閳哄懏鈷掑〒姘搐婢ь喚绱掓径瀣稇妞ゆ柨绻掗幏鐘裁圭€ｎ偆浜欓梻浣告惈濞村倹绂嶉悙鐢电焼濠㈣埖鍔栭埛鎴炪亜閹扳晛鐏╅柍褜鍓欓…宄邦嚕?900-2100濠德板€楁慨鐑藉磻閻樿绠垫い蹇撴椤?
  lunar2solar(lunar) {
    for (let y = lunar.year - 1; y <= lunar.year + 1; y++) {
      for (let m = 1; m <= 12; m++) {
        for (let d = 1; d <= 31; d++) {
          const date = new Date(y, m - 1, d);
          if (date.getFullYear() !== y || date.getMonth() + 1 !== m || date.getDate() !== d) continue;
          const l = lunarCalendar.solar2lunar(y, m, d);
          if (
            l &&
            l.year === lunar.year &&
            l.month === lunar.month &&
            l.day === lunar.day &&
            l.isLeap === lunar.isLeap
          ) {
            return { year: y, month: m, day: d };
          }
        }
      }
    }
    return null;
  },
  // 闂備浇宕垫慨鐑藉磿閵堝洦宕查柛鏇ㄥ灙閳ь剚鐗犲畷鍫曨敆閳ь剛绮堥崘鈺冪瘈濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴绀冮柨鏇楀亾闁告梹绮嶇换婵嬪焵椤掑嫬鐒洪柛鎰ㄦ櫃濮橈箑鈹戦埥鍡楃仯缂侇噮鍨崇划濠氬箳閹搭厾鍞甸梺濂告櫜缁茬粯绔熷鈧弻锝夆€﹂幋婵堜画閻?
  daysToLunar(lunar) {
    const solar = lunarBiz.lunar2solar(lunar);
    const date = new Date(solar.year, solar.month - 1, solar.day);
    const now = new Date();
    return Math.ceil((date - now) / (1000 * 60 * 60 * 24));
  }
};

// === 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇闈涙灍闁哄拋鍓氶幈銊ヮ潨閸℃ぞ绨婚梺浼欓檮缁矁鐏嬮梺缁橆殔閻撳爼骞嬮敐鍛闂佽瀛╅鏍窗閺嶎偅宕查柟鐗堟緲閻鏌￠崶銉ョ仼缂佲偓閸岀偛绾ч柛顐亜娴滅偤鏌曢崼顐簼缂?(CSS闂備浇宕甸崰鎰洪弽顬稑鈽夊Ο?+ JS闂傚倸鍊风欢锟犲磻閸涱厙锝夊箳閺冣偓椤? ===
const themeResources = `
<style>
  /* === 闂傚倷鑳堕…鍫㈡崲閸儱绀夌€光偓閸曨剙鍓冲銈嗗笒鐎氼剙效閸欏绻嗛柕鍫濇噺閸ｄ粙鏌熼弸顐㈠濞ｅ洤锕、娑橆渻鐠囪弓澹曢悗瑙勬礀濞层劑銆侀崨瀛樷拺闁告繂瀚倴濡炪値鍘奸悧蹇曠磽閹炬番鍋呴柛鎰╁妿閻撴垵鈹戦濮愪粶闁稿鎹囬弻娑㈡晲閸パ冨缂備礁顑呴ˇ浼村箚閺冨牆围閹兼番鍨奸崺鐐烘⒒?=== */
  :root {
    --dark-bg-primary: #111827;   /* 濠电姷鏁搁崕鎴犵礊閳ь剙霉濠婂骸澧悗?婵犳鍠楃敮妤冪矙閹烘鍨傚┑鍌滎焾绾炬寧淇婇妶鍛櫣闁?*/
    --dark-bg-secondary: #1f2937; /* 闂傚倷绀侀幉锟犮€冮幇顔筋潟闁哄洨鍠愬▍?闂備浇顕ф绋匡耿闁秴绠犻柟鐐灱閺嬪秹鏌熼悜姗嗘畷闁搞倕瀚伴幃姗€鎮欓棃娑楀闂?*/
    --dark-border: #374151;       /* 闂備礁鎼ˇ顖炴偋閹板府缍栧鑸靛姂閳ь兛鑳堕埀顒婄秵閸嬫挾妲愰敐鍡欑瘈濠电姴鍊归ˉ婊勩亜?*/
    --dark-text-main: #f9fafb;    /* 婵犵數鍋為崹鍫曞箰鐠囧弬锝夊箳濡炲皷鍋撻崨瀛樻櫇闁稿本纰嶉ˉ婵嬫⒑閹肩偛鍔€闁告侗鍠楅崰?*/
    --dark-text-muted: #9ca3af;   /* 濠电姷鏁搁崑娑㈠几閹绢喖围閹兼番鍨婚悡鎴︽⒒娴ｅ憡鎯堥柛濠勵焾鐓ら柕鍫濐槹閸?*/
  }
  html.dark body { background-color: var(--dark-bg-primary); color: var(--dark-text-muted); }
  html.dark .bg-white { background-color: var(--dark-bg-secondary) !important; color: var(--dark-text-main); }
  html.dark .bg-gray-50 { background-color: var(--dark-bg-primary) !important; }
  html.dark .bg-gray-100 { background-color: var(--dark-border) !important; }
  html.dark .shadow-md, html.dark .shadow-lg, html.dark .shadow-xl { 
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.3); 
  }
  html.dark .text-gray-900, html.dark .text-gray-800 { color: var(--dark-text-main) !important; }
  html.dark .text-gray-700 { color: #d1d5db !important; }
  html.dark .text-gray-600, html.dark .text-gray-500 { color: var(--dark-text-muted) !important; }
  html.dark .text-indigo-600 { color: #818cf8 !important; }
  html.dark .border-gray-200, html.dark .border-gray-300 { border-color: var(--dark-border) !important; }
  html.dark .divide-y > :not([hidden]) ~ :not([hidden]) { border-color: var(--dark-border) !important; }
  html.dark .divide-gray-200 > :not([hidden]) ~ :not([hidden]) { border-color: var(--dark-border) !important; }
  html.dark input, html.dark select, html.dark textarea {
    background-color: #374151 !important;
    border-color: #4b5563 !important;
    color: white !important;
  }
  html.dark input::placeholder, html.dark textarea::placeholder { color: #9ca3af; }
  html.dark input:focus, html.dark select:focus, html.dark textarea:focus {
    border-color: #818cf8 !important;
    background-color: #4b5563 !important;
  }
  html.dark nav { background-color: var(--dark-bg-secondary) !important; border-bottom: 1px solid var(--dark-border); }
  html.dark thead {
    background-color: #111827 !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  html.dark thead th {
    color: #f9fafb !important;
    background-color: #111827 !important;
    border-bottom: 1px solid #4b5563 !important;
    letter-spacing: 0.08em;
  }
  html.dark tbody tr:hover { background-color: #374151 !important; }
  html.dark tbody tr.bg-gray-100 { background-color: #374151 !important; }
  /* 闂佽瀛╅鏍窗閺嵮嶈€块梺顒€绉甸崑姗€鏌曟径娑橆洭闁崇粯妫冮獮鏍庨鈧悘顏堟煥濞戞﹩妯€闁哄矉绻濆畷濂稿閻樺磭浜梻渚€鈧偛鑻晶顔姐亜閿旇棄顥嬮柍褜鍓氶崫搴ㄥ礉閹存繄鏆?*/
  html.dark .custom-date-picker { background-color: var(--dark-bg-secondary); border-color: var(--dark-border); }
  html.dark .custom-date-picker .calendar-day { color: #e5e7eb; }
  html.dark .custom-date-picker .calendar-day:hover { background-color: #374151; }
  html.dark .custom-date-picker .calendar-day.other-month { color: #4b5563; }
  html.dark .month-option, html.dark .year-option { color: #e5e7eb; }
  html.dark .month-option:hover, html.dark .year-option:hover { background-color: #374151 !important; }
  html.dark .custom-dropdown-list { background-color: var(--dark-bg-secondary); border-color: var(--dark-border); }
  html.dark .dropdown-item { color: #d1d5db; border-bottom-color: var(--dark-border); }
  html.dark .dropdown-item:hover { background-color: #374151; color: #818cf8; }
  html.dark #mobile-menu { background-color: var(--dark-bg-secondary); border-color: var(--dark-border); }
  html.dark #mobile-menu a { color: #e5e7eb; }
  html.dark #mobile-menu a:hover { background-color: #374151; }
  html.dark #mobile-menu-btn { color: #e5e7eb; }
  html.dark #mobile-menu-btn:hover { background-color: #374151; }
  html.dark .loading-skeleton { background: linear-gradient(90deg, #374151 25%, #4b5563 50%, #374151 75%); }
  
  @media (max-width: 767px) {   /* === 缂傚倸鍊风粈渚€藝閹剁瓔鏁嬬憸搴ㄥ箞閵娾晛鐓涢柛鎰典簻瀹曘儱顪冮妶鍡欏缂佸搫娼￠崺鈧い鎺嗗亾闁哥喐娼欓锝嗙鐎ｎ亞顦ч梺鍏肩ゴ閺呮盯藟鎼淬劍鍊?婵犲痉鏉库偓鏇㈠磹瑜版帗鏅俊鐐€栧ú锕傚窗閺嶎剦鏆伴梻浣告惈閸婃悂鎮樺┑瀣垫晩濠电姴娲﹂悡? === */
    html.dark .responsive-table td:before {  /* 闂佽瀛╅鏍窗閺嶎厼绠规い鎰剁畱閺勩儲淇婇妶鍛櫣缂佺姷鏁婚弻鐔兼焽閿旇法鐩庨梺浼欒礋閸斿海妲愰幒鎾崇窞閹兼惌鍠栧▓顓熺節濞堝灝鏋撻柡鍛箘閸掓帡鍩￠崪浣规櫖濠电娀娼х€氀囧磻閹捐绀冩い鏃傚帶閸炪劑姊洪崗鑲┿偞闁哄懏绮撻幃?Label */
      color: #e5e7eb !important;    /* 闂傚倷娴囬妴鈧柛瀣崌濮婃椽顢曢敐鍥剁伇缂備讲鍋撻悗锝庡枟閻撴盯鎮楅敐鍌涙珕妞わ妇鍏橀幃妤呭垂椤愩垺璇為梺璇″灠閸熸潙鐣烽悢纰辨晢闁稿本锚娴滈箖姊绘担绛嬪殭缂佺粯鍨堕崚濠囨嚍閵壯呭骄?(闂傚倷娴囬～澶嬬娴犲纾块悗闈涙啞瀹曟煡骞栨潏鍓ф偧婵☆偒鍨遍妵鍕冀閵娧呯厑濡? */
      font-weight: 700 !important;  /* 闂傚倷绀侀幉鈥愁潖缂佹ɑ鍙忛柣鎴ｅГ閸庢鏌″搴′簮闁稿鎸搁埥澶娾枎瀹ュ嫭鍕冪紓?*/
      opacity: 1 !important;
      text-transform: uppercase;    /* 闂傚倷绀侀幉锟犳偡椤栫偛鍨傞柛顐ｆ礀閻掑灚銇勯幒鍡椾壕濡炪伇鈧崑鎾剁磽娴ｆ垝鍚褎顨婂鏌ュ醇閺囩喎鈧兘鏌熺紒妯轰刊婵炶壈椴哥换婵嬪閻橀潧鐏梺鍛婂姂閸斿秴鈻嶉姀锛勭閺夊牆澧介崚浼存煟韫囨梻绠炵€规洩绲鹃妶锝夊礃閵娿儱绁梺璇查叄濞佳囧箺濠婂啰鏆﹂柟鎵閻?*/
      letter-spacing: 0.05em;
    }
    html.dark .responsive-table tr {
      border-color: #374151 !important;
      background-color: #1f2937 !important;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3) !important; /* 闂傚倸鍊搁崐鎼佸疮椤栨凹鐒芥繛鍡樺姉闂勫嫰鏌″搴′簽闁活厽鐟ч埀顒€绠嶉崕閬嶅箠瀹ュ洩濮抽柟鎯板Г閻撴洟鏌￠崘銊モ偓鍛婄墡缂?*/
    }
    
    html.dark .responsive-table td {
      border-bottom-color: #374151 !important;
    }
    
    html.dark .td-content-wrapper {
        color: #f3f4f6;
    }
  }
</style>
<script>
  (function() {
    function applyTheme(mode) {
      const html = document.documentElement;
      const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      if (mode === 'dark' || (mode === 'system' && isSystemDark)) {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
    }

    const savedTheme = localStorage.getItem('themeMode') || 'system';
    applyTheme(savedTheme);

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      const currentMode = localStorage.getItem('themeMode') || 'system';
      if (currentMode === 'system') {
        applyTheme('system');
      }
    });

    window.addEventListener('load', async () => {
      if (window.location.pathname.startsWith('/admin')) {
        try {
          const res = await fetch('/api/config');
          const config = await res.json();
          if (config.THEME_MODE && config.THEME_MODE !== localStorage.getItem('themeMode')) {
            localStorage.setItem('themeMode', config.THEME_MODE);
            applyTheme(config.THEME_MODE);
            const select = document.getElementById('themeModeSelect');
            if (select) select.value = config.THEME_MODE;
          }
        } catch(e) {}
      }
    });
    
    window.updateAppTheme = function(mode) {
      localStorage.setItem('themeMode', mode);
      applyTheme(mode);
    };
  })();
</script>
`;
// 闂備浇顕у锕傦綖婢舵劖鍎楁い鏂垮⒔娑撳秹鏌ｉ幋鐘茬樁ML濠电姷顣藉Σ鍛村垂椤忓牆绀堟繝闈涙－閻?
const loginPage = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺С缁楀姊洪幐搴ｂ槈閻庢凹鍙冨畷鎰版倷閻㈢數锛滃銈嗙墬缁诲倿宕ラ崷顓犵＜?/title>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/2.2.19/tailwind.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
  ${themeResources}  <style>
    .login-container {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }
    .login-box {
      backdrop-filter: blur(8px);
      background-color: rgba(255, 255, 255, 0.9);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    }
    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      transition: all 0.3s;
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    .input-field {
      transition: all 0.3s;
      border: 1px solid #e2e8f0;
    }
    .input-field:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.25);
    }
    html.dark .login-container {
      background: linear-gradient(135deg, #3b4cc4 0%, #4a2b6b 100%);
    }
    html.dark .login-box {
      background-color: rgba(17, 24, 39, 0.95);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
    }
    html.dark .login-box .text-gray-800 { color: #f3f4f6; }
    html.dark .login-box .text-gray-600,
    html.dark .login-box .text-gray-700 { color: #cbd5e1; }
  </style>
</head>
<body class="login-container flex items-center justify-center">
  <div class="login-box p-8 rounded-xl w-full max-w-md">
    <div class="text-center mb-8">
      <h1 class="text-2xl font-bold text-gray-800"><i class="fas fa-calendar-check mr-2"></i>闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺С缁楀姊洪幐搴ｂ槈閻庢凹鍙冨畷鎰版倷閻㈢數锛滃銈嗙墬缁诲倿宕ラ崷顓犵＜?/h1>
      <p class="text-gray-600 mt-2">闂傚倷娴囬惃顐﹀幢閳轰焦顔勭紓鍌氬€哥粔瀵哥矓閸撲礁鍨濆┑鐘崇閺咁剟鏌涢弴銊ュ闁逞屽墰閸嬨倝寮婚悢纰辨晩闁告繂瀚‖瀣攽閻愯尙澧涢柛銊ョ秺楠炲繒鈧綆鍠栭～鍛存煏閸繃锛嶆繛鍏煎姍濮婃椽宕烽鐘茬闂佸憡姊归悷鈺佺暦?/p>
    </div>
    
    <form id="loginForm" class="space-y-6">
      <div>
        <label for="username" class="block text-sm font-medium text-gray-700 mb-1">
          <i class="fas fa-user mr-2"></i>闂傚倷鐒﹀鍨焽閸ф绀夌€广儱顦弰銉︾箾閹存瑥鐏╅悷?
        </label>
        <input type="text" id="username" name="username" required
          class="input-field w-full px-4 py-3 rounded-lg text-gray-700 focus:outline-none">
      </div>
      
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
          <i class="fas fa-lock mr-2"></i>闂備浇顕ч柊锝咁焽瑜嶈灋婵炴垯鍨洪崑?
        </label>
        <input type="password" id="password" name="password" required
          class="input-field w-full px-4 py-3 rounded-lg text-gray-700 focus:outline-none">
      </div>
      
      <button type="submit" 
        class="btn-primary w-full py-3 rounded-lg text-white font-medium focus:outline-none">
        <i class="fas fa-sign-in-alt mr-2"></i>闂傚倷娴囬惃顐﹀幢閳轰焦顔勭紓?
      </button>
      
      <div id="errorMsg" class="text-red-500 text-center"></div>
    </form>
  </div>
  
  <script>
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      
      const button = e.target.querySelector('button');
      const originalContent = button.innerHTML;
      button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>闂傚倷娴囬惃顐﹀幢閳轰焦顔勭紓鍌氬€哥粔瀵哥矓閻㈢數鐭?..';
      button.disabled = true;
      
      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        
        const result = await response.json();
        
        if (result.success) {
          window.location.href = '/admin';
        } else {
          document.getElementById('errorMsg').textContent = result.message || '闂傚倷鐒﹀鍨焽閸ф绀夌€广儱顦弰銉︾箾閹存瑥鐏╅悷娆欏閳ь剙绠嶉崕鍗炍涘Δ鍛€舵俊銈呮噺閸婄敻姊婚崼鐔衡姇妞ゃ儳濞€閺岋綁寮介妸褏鐓夐梺鍝勮閸斿矂鍩㈡惔銊ョ婵犻潧妫欓鈧?;
          button.innerHTML = originalContent;
          button.disabled = false;
        }
      } catch (error) {
        document.getElementById('errorMsg').textContent = '闂傚倷绀侀幉锟犳偡閿曞倸鍨傜憸鐗堝笒閺嬩線鏌熼崜褏甯涢柣鎾卞劜缁绘盯宕卞Ο杞板垔闂佹悶鍊栭悧鐘诲蓟閵娿儮妲堟俊顖濆亹閸旑喖顪冮妶鍡樺闁告挻绋撻崚鎺戔枎韫囷絽鎮戦梺鍛婁緱閸犳牠鍩€椤掑倹鏆柡灞剧洴楠炲洭顢楅崒鍌樺劦閺?;
        button.innerHTML = originalContent;
        button.disabled = false;
      }
    });
  </script>
</body>
</html>
`;

const adminPage = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺С缁楀姊洪幐搴ｂ槈閻庢凹鍙冨畷鎰版倷閻㈢數锛滃銈嗙墬缁诲倿宕ラ崷顓犵＜?/title>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/2.2.19/tailwind.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
  ${themeResources}  <style>
    .btn-primary { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); transition: all 0.3s; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-danger { background: linear-gradient(135deg, #f87171 0%, #dc2626 100%); transition: all 0.3s; }
    .btn-danger:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-success { background: linear-gradient(135deg, #34d399 0%, #059669 100%); transition: all 0.3s; }
    .btn-success:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-warning { background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%); transition: all 0.3s; }
    .btn-warning:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-info { background: linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%); transition: all 0.3s; }
    .btn-info:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .table-container { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
    .modal-container { backdrop-filter: blur(8px); }
    .readonly-input { background-color: #f8fafc; border-color: #e2e8f0; cursor: not-allowed; }
    .error-message { font-size: 0.875rem; margin-top: 0.25rem; display: none; }
    .error-message.show { display: block; }

    /* 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫅閺嬩線鏌曢崼婵愭Ц缂佺姵鐗楅妵鍕箳瀹ュ棛銈伴梺璋庡倻绐旈柡宀€鍠撶槐鎺懳熼崫鍕垫綍闂備線娼уú锔惧枈瀹ュ洠鍋撻悽闈涘付閾伙綁鏌涘┑鍡楊伌闁?*/
    .hover-container {
      position: relative;
      width: 100%;
    }
    .hover-text {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      cursor: pointer;
      transition: all 0.3s ease;
      display: block;
    }
    .hover-text:hover { color: #3b82f6; }
    .hover-tooltip {
      position: fixed;
      z-index: 9999;
      background: #1f2937;
      color: white;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.875rem;
      max-width: 320px;
      word-wrap: break-word;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      transform: translateY(-10px);
      white-space: normal;
      pointer-events: none;
      line-height: 1.4;
    }
    .hover-tooltip.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    .hover-tooltip::before {
      content: '';
      position: absolute;
      top: -6px;
      left: 20px;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-bottom: 6px solid #1f2937;
    }
    .hover-tooltip.tooltip-above::before {
      top: auto;
      bottom: -6px;
      border-bottom: none;
      border-top: 6px solid #1f2937;
    }

    /* 婵犵數濮伴崹鐓庘枖濞戞◤娲晝閸屾碍鐎梺缁樺姇閹碱偊宕ｆ繝鍥ㄧ厱闁圭偓銇炲鎺斿垝閸偆绠鹃柡澶嬪灥閹垿鏌ㄥ鑸靛€?*/
    .notes-container {
      position: relative;
      max-width: 200px;
      width: 100%;
    }
    .notes-text {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      cursor: pointer;
      transition: all 0.3s ease;
      display: block;
    }
    .notes-text:hover { color: #3b82f6; }
    .notes-tooltip {
      position: fixed;
      z-index: 9999;
      background: #1f2937;
      color: white;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.875rem;
      max-width: 320px;
      word-wrap: break-word;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      transform: translateY(-10px);
      white-space: normal;
      pointer-events: none;
      line-height: 1.4;
    }
    .notes-tooltip.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    .notes-tooltip::before {
      content: '';
      position: absolute;
      top: -6px;
      left: 20px;
      border-left: 6px solid transparent;
      border-right: 6px solid transparent;
      border-bottom: 6px solid #1f2937;
    }
    .notes-tooltip.tooltip-above::before {
      top: auto;
      bottom: -6px;
      border-bottom: none;
      border-top: 6px solid #1f2937;
    }

    /* 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲闁告瑥锕弻娑㈠箻濡炵偓顦风紒顔炬暬濮婃椽宕崟顓夈垽鏌涢姀锝呯毢婵?*/
    .lunar-display {
      font-size: 0.75rem;
      color: #6366f1;
      margin-top: 2px;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .lunar-display.show {
      opacity: 1;
    }
    
    .custom-date-picker {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      border-radius: 12px;
      width: 100%;
      max-width: 380px;
      min-width: 300px; 
    }
    
    .custom-date-picker .calendar-day {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%; 
      height: auto;
      aspect-ratio: 0.85; /* 婵犵數鍎戠徊钘壝洪敂鐐床闁告劦浜栭崑鎾诲垂椤愶綆妫冮梺鍝勮嫰閹虫ê鐣烽幒鎴旀瀻闁圭儤鍨电粻鎴︽⒒娴ｅ湱婀介柛鏂跨灱閳ь剚鐭崡鍐差嚕閾忣偅缍囬柍瑙勫劤娴滃墽鐥鐐村櫣鐞氭岸姊烘导娆忕槣闁革綇缍佸顐㈩吋閸涱垱娈曢梺閫炲苯澧存鐐存崌閺佹劖寰勬繝鍕垫П闂備胶鎳撻悺銊ф崲閸曨垼鏁傞柟缁㈠枟閸婂爼鏌ｉ幇銊︽珔濞?*/
      min-height: 45px;   /* 婵犵數鍎戠徊钘壝洪敂鐐床闁糕剝绋掗崕濠傤熆閼搁潧濮囬悗姘樀閺屽秷顧侀柛鎾寸⊕缁傚秴顫㈠畝鈧悿鈧梺鍝勬川閸嬫﹢宕犻弽顓熲拺闁告稑锕ら悘杈ㄣ亜閺囧棗鎳嶉悞濠冦亜閺嶎偄浠滈柡?*/
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative;
      padding: 2px; /* 闂傚倷绀侀幉锟犲垂閻㈠灚宕查柟鎵閸庡秵銇勯幒鎴濐仼缂佲偓閸愵喗鐓曟繛鎴炵懃椤ュ鏌ｅ┑鍡欏煟闁?*/
      font-size: 13px; /* 缂傚倸鍊风粈渚€顢栭崨顖滅煋閻庢稒顭囬々鏌ユ煛閸モ晛校閻庢凹鍓熼弻娑㈠箛閳轰礁顬嬪┑顕嗙到閻楁捇骞冨Δ鈧埥澶娾枎瀹ュ嫭鍕冪紓鍌氬€哥粔鎾敄婢舵劕钃熼柛娑欐綑绾惧吋鎱ㄥΟ鍝勮埞闁伙絻鍔庣槐鎾存媴閸撳弶歇濡炪倖娉﹂崟顒€寮块梺鍐叉惈閸熶即宕?*/
    }
    /* 闂傚倷绶氬褍螞濞嗘挸绀夐柡宥庡幖閽冪喎鈹戦悩鎻掓殲婵炲懐濞€閺岋綁骞囬崗鍝ユ寜闂佺顑嗛幑鍥嵁鐎ｎ喗鏅查柛娑卞櫘閸炲爼姊虹拠鍙夊攭妞ゎ偄顦甸幆宀勵敊閸撗傜瑝闂佺粯鏌ㄩ幗婊堝煝閺冨牊鍊甸柨婵嗛娴滄粍銇勬惔銏㈡噰闁哄被鍊濋獮鎰償閿濆洨鍘愰柣搴ゎ潐濞叉粓宕伴弽褜鍤曢柦妯侯槺閺嗗鏌熷▓鍨灓妞?(闂傚倷鐒﹀鍨焽閸ф绀夐悗锝庡墲婵櫕銇勯幒鎴濐仼闁告鍟块…鍧楀礈娓氬洨鍔搁梺?datalist) */
    .custom-dropdown-wrapper {
      position: relative;
      width: 100%;
    }
    .custom-dropdown-list {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 0.5rem;
      margin-top: 4px;
      max-height: 200px;
      overflow-y: auto;
      z-index: 60; /* 缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楅柡鍥╁У瀹曞弶鎱ㄥΟ鎸庣【闁圭懓鐖奸弻鏇熺箾閸喖濮庨悗鐢靛閹告悂婀侀梺缁樏壕顓熸櫠椤忓牊鐓曟俊顖滅帛鐏忓灚淇婇崣澶婂闁诡喒鏅滃蹇涘煛婵犲倹鍊涙繝?*/
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      display: none; /* 婵犳鍠楃敮妤冪矙閹烘せ鈧箓宕奸妷顔芥櫍婵犵數濮电喊宥夊煕閺囥垺鐓欓梺顓ㄧ畱閻忊剝銇?*/
    }
    .custom-dropdown-list.show {
      display: block;
    }
    .dropdown-item {
      padding: 10px 12px;
      font-size: 14px;
      color: #374151;
      cursor: pointer;
      border-bottom: 1px solid #f3f4f6;
      transition: background-color 0.2s;
    }
    .dropdown-item:last-child {
      border-bottom: none;
    }
    .dropdown-item:hover, .dropdown-item:active {
      background-color: #f3f4f6;
      color: #4f46e5;
    }

    .custom-date-picker .calendar-day:hover {
      background-color: #e0e7ff;
      transform: scale(1.05);
    }
    
    .custom-date-picker .calendar-day.selected {
      background-color: #6366f1;
      color: white;
      transform: scale(1.1);
      box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
    }
    
    .custom-date-picker .calendar-day.today {
      background-color: #e0e7ff;
      color: #6366f1;
      font-weight: 600;
      border: 2px solid #6366f1;
    }
    
    .custom-date-picker .calendar-day.other-month {
      color: #d1d5db;
    }
    
    .custom-date-picker .calendar-day .lunar-text {
      font-size: 11px;
      line-height: 1.2;
      margin-top: 3px;
      opacity: 0.85;
      text-align: center;
      font-weight: 500;
    }
    
    .custom-date-picker .calendar-day.selected .lunar-text {
      color: rgba(255, 255, 255, 0.9);
    }
    
    .custom-date-picker .calendar-day.today .lunar-text {
      color: #6366f1;
    }
    
    /* 闂傚倷绀侀幖顐︽偋閸℃稒鍋嬮柛娑欐綑閼稿綊鏌曢崼婵愭Ц婵＄偘绮欓幃姗€鎮欓懜娈挎闁诲函绲洪崑鎾斥攽閻愬樊鍤熷┑顔肩－閸掓帒鈻庨幘宕囧姦濡炪倖宸婚崑鎾淬亜閿旇棄顥嬮柍褜鍓氶崫搴ㄥ礉閹存繄鏆﹂柟鎯版鎯熼梺鎸庢⒐閸庢娊藟鎼淬劍鍊?*/
    .month-option, .year-option {
      transition: all 0.2s ease;
      border: 1px solid transparent;
    }
    
    .month-option:hover, .year-option:hover {
      background-color: #e0e7ff !important;
      border-color: #6366f1;
      color: #6366f1;
    }
    
    .month-option.selected, .year-option.selected {
      background-color: #6366f1 !important;
      color: white;
      border-color: #6366f1;
    }
    
    .lunar-toggle {
      display: inline-flex;
      align-items: center;
      margin-bottom: 8px;
      font-size: 0.875rem;
    }
    .lunar-toggle input[type="checkbox"] {
      margin-right: 6px;
    }

    /* 闂備浇宕甸崑鐐电矙韫囨稑绀夌€广儱顦伴崑瀣煕濠靛嫬鍔滈柡鍡樼矒閺屾盯骞囬埡浣割瀷濠电姭鍋撻柡澶嬶紩瑜版帒绀傛繛鏉戝瘨娴滅偤鍩€?*/
    .table-container {
      width: 100%;
      overflow: hidden;
    }

    .table-container table {
      table-layout: fixed;
      width: 100%;
    }

    /* 闂傚倸鍊搁崐鎼佸疮椤愩埄鍤曢柛顐ｆ处閺佸棙绻涢幋鐐殿暡闁稿锕㈤弻鏇熺節韫囨搩娲繝銏ｎ潐閸旀瑩寮诲☉銏犵疀妞ゆ帊绀佸▍锝咁渻閵堝棙鈷愰柛鏃€娲熼崺鐐哄礃椤旂⒈娼婇梺缁樏鍫曟儊?*/
    .table-container td {
      overflow: hidden;
      word-wrap: break-word;
    }

    .truncate {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* 闂傚倷绀侀幉锛勬崲閸屾粎鐭撻悗鍨摃婵娊鏌熺紒妯轰刊闁搞倖娲熼悡顐﹀炊瑜庨幑锝夋煕閻樼鑰块柡?*/
    .responsive-table { table-layout: fixed; width: 100%; }
    .td-content-wrapper { word-wrap: break-word; white-space: normal; text-align: left; width: 100%; }
    .td-content-wrapper > * { text-align: left; } /* Align content left within the wrapper */

    @media (max-width: 767px) {
      .table-container { overflow: hidden; }
      .responsive-table thead { display: none; }
      .responsive-table tbody, .responsive-table tr, .responsive-table td { display: block; width: 100%; }
      .responsive-table tr { margin-bottom: 1.5rem; border: 1px solid #ddd; border-radius: 0.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); overflow: hidden; }
      .responsive-table td { display: flex; justify-content: flex-start; align-items: center; padding: 0.75rem 1rem; border-bottom: 1px solid #eee; }
      .responsive-table td:last-of-type { border-bottom: none; }
      .responsive-table td:before { content: attr(data-label); font-weight: 600; text-align: left; padding-right: 1rem; color: #374151; white-space: nowrap; }
      .action-buttons-wrapper { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: flex-end; }
      
      .notes-container, .hover-container {
        max-width: 180px; /* Adjust for new layout */
        text-align: right;
      }
      .td-content-wrapper .notes-text {
        text-align: right;
      }
     }
    @media (max-width: 767px) {
      #systemTimeDisplay {
        display: none !important;
      }
    }
    @media (min-width: 768px) {
      .table-container { overflow: hidden; }
      /* .td-content-wrapper is aligned left by default */
    }

    /* Toast 闂傚倷绀侀幖顐ょ矓閹绢喖搴婇柤纰卞墯椤?*/
    .toast {
      position: fixed; top: 20px; right: 20px; padding: 12px 20px; border-radius: 8px;
      color: white; font-weight: 500; z-index: 1000; transform: translateX(400px);
      transition: all 0.3s ease-in-out; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .toast.show { transform: translateX(0); }
    .toast.success { background-color: #10b981; }
    .toast.error { background-color: #ef4444; }
    .toast.info { background-color: #3b82f6; }
    .toast.warning { background-color: #f59e0b; }
  </style>
</head>
<body class="bg-gray-100 min-h-screen">
  <div id="toast-container"></div>

  <nav class="bg-white shadow-md relative z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center shrink-0">
          <div class="flex items-center">
            <i class="fas fa-calendar-check text-indigo-600 text-2xl mr-2"></i>
            <span class="font-bold text-xl text-gray-800">闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺С缁楀姊洪幐搴ｂ槈閻庢凹鍙冨畷鎰版倷閻㈢數锛滃銈嗙墬缁诲倿宕ラ崷顓犵＜?/span>
          </div>
          <span id="systemTimeDisplay" class="ml-4 text-base text-indigo-600 font-normal hidden md:block pt-1"></span>
        </div>

        <div class="hidden md:flex items-center space-x-4 ml-auto">
          <a href="/admin" class="text-indigo-600 border-b-2 border-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition">
            <i class="fas fa-list mr-1"></i>闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄦ皑椤︻偄鈹戞幊閸婃洜鈧哎鍔戦崺鈧?
          </a>
          <a href="/admin/config" class="text-gray-700 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-300 px-3 py-2 rounded-md text-sm font-medium transition">
            <i class="fas fa-cog mr-1"></i>缂傚倸鍊风欢锟犲垂闂堟稓鏆﹂柣銏ゆ涧閸ㄦ繃绻涘顔荤凹闁绘挴鍋撻柣搴＄畭閸庡崬煤閵娾晛鍑?
          </a>
          <a href="/api/logout" class="text-gray-700 hover:text-red-600 border-b-2 border-transparent hover:border-red-300 px-3 py-2 rounded-md text-sm font-medium transition">
            <i class="fas fa-sign-out-alt mr-1"></i>闂傚倸鍊风欢锟犲磻閳ь剟鏌涚€ｎ偅宕岄柡灞剧洴楠炲鏁愰崱鈺€鍝楁繝鐢靛仜閹冲矂宕曢幘顔嘉?
          </a>
        </div>

        <div class="flex items-center md:hidden ml-auto">
          <button id="mobile-menu-btn" type="button" class="text-gray-600 hover:text-indigo-600 focus:outline-none p-2 rounded-md hover:bg-gray-100 active:bg-gray-200 transition-colors">
            <i class="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>
    </div>
    
    <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-b border-gray-200 w-full">
       <div class="px-4 pt-2 pb-4 space-y-2">
        <div id="mobileTimeDisplay" class="px-3 py-2 text-xs text-indigo-600 text-right border-b border-gray-100 mb-2"></div>
        <a href="/admin" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 active:bg-indigo-100 transition-colors">
          <i class="fas fa-list w-6 text-center mr-2"></i>闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄦ皑椤︻偄鈹戞幊閸婃洜鈧哎鍔戦崺鈧?
        </a>
        <a href="/admin/config" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 active:bg-indigo-100 transition-colors">
          <i class="fas fa-cog w-6 text-center mr-2"></i>缂傚倸鍊风欢锟犲垂闂堟稓鏆﹂柣銏ゆ涧閸ㄦ繃绻涘顔荤凹闁绘挴鍋撻柣搴＄畭閸庡崬煤閵娾晛鍑?
        </a>
        <a href="/api/logout" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 active:bg-red-100 transition-colors">
          <i class="fas fa-sign-out-alt w-6 text-center mr-2"></i>闂傚倸鍊风欢锟犲磻閳ь剟鏌涚€ｎ偅宕岄柡灞剧洴楠炲鏁愰崱鈺€鍝楁繝鐢靛仜閹冲矂宕曢幘顔嘉?
        </a>
      </div>
    </div>
  </nav>
  
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <h2 class="text-2xl font-bold text-gray-800">闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄦ皑椤︻偄鈹戞幊閸婃洜鈧哎鍔戦崺鈧?/h2>
        <p class="text-sm text-gray-500 mt-1">婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎殿噮鍋婃俊鑸靛緞婵犲嫷鍟囨繝鐢靛Т閿曘倝骞婃惔銊ョ；鐎广儱鎳夊Σ鍫ユ煙閻愵剙鈻曟い搴㈩殜閺屾盯濡搁妷锔藉闯闂佺粯鑹炬晶浠嬪箯閻樿鐭楀璺猴攻缁楀酣姊婚崒娆戣窗闁稿妫濆畷鐗堟償閵婏箑浠奸梺缁樺姦閸撴碍鍒婄€电硶鍋撻獮鍨姎闁绘绮撳畷銉╁磼閻愮补鎷婚梺鍛婂姂閸斿秶鈧艾鎳愮槐鎺撴綇閵娧呯暤濡炪倖娲╃紞渚€宕洪埀顒併亜閹烘垵顏╅悷娆欓檮閵囧嫰寮介妸銊ヮ棟闂佸搫鎳庡锟犲蓟濞戞鐔兼倻濮楀棙锛佹繝纰樻閸ㄤ即藝鏉堚晛鍨濋柛顐犲劚娴肩娀鏌涢弴銊ヤ函妞ゆ柨顦靛娲川婵犲懎顥濋梺鍝勭墱閸撶喖銆佸Δ鍛€烽柛婵嗗閹芥洟姊洪棃娑崇础闁告洦鍘鹃弳顖炴⒒娴ｅ憡鍟為柛鏃€鐗滈崚鎺斾沪缁涘鏅犳繝鐢靛У閼瑰墽鐚惧澶嬬厪濠㈣埖鐩顕€鏌?/p>
      </div>
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 w-full">
        <div class="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:flex-1 lg:max-w-2xl">
          <div class="relative flex-1 min-w-[200px] lg:max-w-md">
            <input type="text" id="searchKeyword" placeholder="闂傚倷鑳堕幊鎾诲触鐎ｎ剙鍨濋幖娣妼绾惧ジ鏌曟繛鐐珔閻熸瑱濡囬埀顒€绠嶉崕鍗炩枖閿曞倹鍊烽柛婵嗗珋閵夈儍褰掓晲婢跺瞼绐楀銈庡亾缁犳捇寮诲☉銏犖╅柕澶樺枛閸撻亶姊洪幖鐐插Ω闁告柨绉撮銉╁礋椤栨氨鍊為梺闈涱煭闂勫嫬鈻?.." class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm">
            <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <i class="fas fa-search"></i>
            </span>
          </div>
          <div class="sm:w-36 lg:w-32">
            <select id="modeFilter" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white text-sm">
              <option value="">闂傚倷鑳堕…鍫㈡崲閸儱绀夐柟杈剧畱绾惧潡鏌℃径瀣闁绘梻鍘ч悘宕団偓瑙勬礀濞层劑銆?/option>
              <option value="cycle">闂佽娴烽弫濠氬磻婵犲啰顩查柣鎰瀹撲線鏌涢埄鍐噭濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏?/option>
              <option value="reset">闂傚倷绀侀幉锛勬暜閻愬瓨娅犳俊銈傚亾闁挎洏鍨介弫鎾绘偐瀹曞洤甯撻柣搴＄畭閸庡崬煤閵娾晛鍑?/option>
            </select>
          </div>
          <div class="sm:w-44 lg:w-40">
            <select id="categoryFilter" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white text-sm">
              <option value="">闂傚倷鑳堕…鍫㈡崲閸儱绀夐柟杈剧畱绾惧潡鏌熺紒銏犳灈缂佲偓閸℃稒鐓曢柍鈺佸暟閹冲棙銇?/option>
            </select>
          </div>

        </div>
        <div class="flex items-center space-x-3 lg:space-x-4">
        <label class="lunar-toggle">
          <input type="checkbox" id="listShowLunar" class="form-checkbox h-4 w-4 text-indigo-600 shrink-0">
          <span class="text-gray-700">闂傚倷绀侀幖顐も偓姘煎墯閺呰埖绂掔€ｎ€附鎱ㄥΟ鎸庣【缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕?/span>
        </label>
        <button id="addSubscriptionBtn" class="btn-primary text-white px-4 py-2 rounded-md text-sm font-medium flex items-center shrink-0">
          <i class="fas fa-plus mr-2"></i>濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸欏繘鏌ｉ幇顒佹儓婵☆偅锕㈤弻鐔风暋閹殿喚鍔搁梺鍛婅壘閸婂灝顫?
        </button>
      </div>
      </div>
    </div>
    
    <div class="table-container bg-white rounded-lg overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full divide-y divide-gray-200 responsive-table">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider" style="width: 23%;">
                闂傚倷绀侀幉锟犳嚌閸撗呯煋闁诡垱澹嬮崣?
              </th>
              <th scope="col" class="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider" style="width: 13%;">
                缂傚倸鍊风欢锟犲磻婢舵劦鏁嬬憸鏃堝箖?
              </th>
              <th scope="col" class="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider" style="width: 18%;">
                闂傚倷绀侀幉锛勬暜閻愬瓨娅犳俊銈傚亾闁?<i class="fas fa-sort-up ml-1 text-indigo-500" title="闂傚倷绀佸﹢閬嶁€﹂崼銉嬪洭顢涢悙鍙夋К閻庡厜鍋撻柛鏇ㄥ亜閻濇﹢姊虹紒妯荤叆闁硅绻濊棟鐟滄柨顫忔繝姘＜婵炴垶鐟х粙鍥倵鐟欏嫭绀€闁哄牜鍓熼獮鍡涘籍閸モ晝鏉搁梺鍝勫€藉▔鏇㈡偡閳哄懏鈷?></i>
              </th>
              <th scope="col" class="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider" style="width: 10%;">
                闂傚倸鍊风粈浣割嚕閸洖鍨傞柛褎顦?
              </th>
              <th scope="col" class="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider" style="width: 13%;">
                闂傚倷绀佸﹢杈╁垝椤栫偛绀夋繛鍡樻尭閻?
              </th>
              <th scope="col" class="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider" style="width: 10%;">
                闂傚倷鑳剁划顖炩€﹂崼銉ユ槬闁哄稁鍘奸悞?
              </th>
              <th scope="col" class="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider" style="width: 13%;">
                闂傚倷鑳堕幊鎾绘倶濠靛牏鐭撶€规洖娲ㄧ粈?
              </th>
            </tr>
          </thead>
        <tbody id="subscriptionsBody" class="bg-white divide-y divide-gray-200">
        </tbody>
        </table>
      </div>
    </div>
  </div>

  <div id="subscriptionModal" class="fixed inset-0 z-50 hidden overflow-y-auto bg-gray-600 bg-opacity-50">
    <div class="relative w-auto max-w-2xl mx-4 md:mx-auto my-12 bg-white rounded-lg shadow-xl">
      <div class="bg-gray-50 px-6 py-4 border-b border-gray-200 rounded-t-lg">
        <div class="flex items-center justify-between">
          <h3 id="modalTitle" class="text-lg font-medium text-gray-900">濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸欏繘鏌ｉ幇顒佹儓婵☆偅锕㈤弻鐔风暋閹殿喚鍔搁梺鍛婅壘閸婂灝顫?/h3>
          <button id="closeModal" class="text-gray-400 hover:text-gray-600">
            <i class="fas fa-times text-xl"></i>
          </button>
        </div>
      </div>
      
      <form id="subscriptionForm" class="p-6 space-y-5">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-1">闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄤ亢琚濋柣搴＄畭閸庡崬鈻?*</label>
            <input type="text" id="name" required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
            <div class="error-message text-red-500" data-for="name"></div>
          </div>
          
          <div class="custom-dropdown-wrapper">
            <label for="customType" class="block text-sm font-medium text-gray-700 mb-1">闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺Т閺嗘鏌ｉ悩鍙夌┛閻忓繑鐟╅崺鈧?/label>
            <input type="text" id="customType" placeholder="闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倹顨ラ悙宸剶鐎殿喕绮欓、妤呭磼濠婂懎鈧娊姊绘担渚劸缂佽鐗撳畷鏇㈠箻椤旂厧鎯炲┑鐘诧工閹冲宕戦幘鑸靛枂闁告洦鍘鹃崣婵堢磽娴ｅ搫啸闁哥姵鎹囬幃顕€宕滆鐎氭岸鏌ょ喊鍗炲幋闁? autocomplete="off"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
            <div id="customTypeDropdown" class="custom-dropdown-list"></div>
          </div>

          <div class="custom-dropdown-wrapper">
            <label for="category" class="block text-sm font-medium text-gray-700 mb-1">闂傚倷绀侀幉锛勬暜閹烘嚦娑樷槈濮橆厼浠忓銈嗗姧缁犳垿宕橀埀顒勬⒑閹肩偛鍔楅柡鍛櫊瀹?/label>
            <input type="text" id="category" placeholder="闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倹顨ラ悙宸剶鐎殿喕绮欓、妤呭磼濠婂懎鈧娊姊绘担渚劸缂佽鐗撳畷鏇㈠箻椤旂厧鎯炲┑鐘诧工閹冲宕戦幘鑸靛枂闁告洦鍘鹃崣婵堢磽娴ｅ搫啸闁哥姵鐗曢锝嗙鐎ｎ亞鍊為梺鍐叉惈閿曘倖鎱? autocomplete="off"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
            <div id="categoryDropdown" class="custom-dropdown-list"></div>
            <p class="mt-1 text-xs text-gray-500">闂傚倷绀侀幉锟犳偡椤栫偛鍨傞柣銏犵仛椤愯姤銇勯幘鍗炵仼缂佲偓閸岀偞鐓忓璺虹墕閸斿瓨淇婇姘煎剰闁宠棄顦甸獮娆撳礃瑜忛崙褰掓⒑缂佹澹勭紒鑼舵硶閸掓帡鎮界粙璺ㄧ暰閻熸粍鍨归埀顒佺閻熴儵婀侀梺鎸庣箓閻楀﹦娑甸崼鏇熺厸?/"闂傚倷绀侀幉锛勬暜閹烘嚦娑樷攽閸″繑鐏?/p>
          </div>
        </div>


          <div>
             <div class="flex justify-between items-center mb-1">
                <label for="subscriptionMode" class="block text-sm font-medium text-gray-700">闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎰儑閸犳牠宕归幆褏鏆﹂柛銉㈡櫓閺€?/label>
             </div>
            <select id="subscriptionMode" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white h-10">
              <option value="cycle" selected>濠碘槅鍋撶徊浠嬪疮椤栫偛绠?闂佽娴烽弫濠氬磻婵犲啰顩查柣鎰瀹撲線鏌涢埄鍐噭濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏?/option>
              <option value="reset">闂?闂傚倷绀侀幉锛勬暜閻愬瓨娅犳俊銈傚亾闁挎洏鍨介弫鎾绘偐瀹曞洤甯撻柣搴＄畭閸庡崬煤閵娾晛鍑?/option>
            </select>
            
            <div class="mt-2 flex items-center space-x-3">
                 <label class="inline-flex items-center cursor-pointer select-none">
                  <input type="checkbox" id="showLunar" class="form-checkbox h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500">
                  <span class="ml-2 text-sm text-gray-600">闂傚倷绀侀幖顐も偓姘煎墯閺呰埖绂掔€ｎ€附鎱ㄥΟ鎸庣【缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴绀冮柨鏇楀亾闁告梹绮嶇换婵嬪焵?/span>
                </label>
                <label class="inline-flex items-center cursor-pointer select-none">
                  <input type="checkbox" id="useLunar" class="form-checkbox h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500">
                  <span class="ml-2 text-sm text-gray-600">闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲鐎瑰憡绻堥弻鏇熺節韫囨稒顎嶉梺?/span>
                </label>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="md:col-span-2">
            <label for="startDate" class="block text-sm font-medium text-gray-700 mb-1">闂佽瀛╅鏍窗閹烘纾婚柟鐐灱閺€鑺ャ亜閺冨倵鎷￠柛搴㈠姈娣囧﹪顢曢悢鍛婄彋閻?/label>
            <div class="relative">
              <input type="text" id="startDate"
                class="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                placeholder="YYYY-MM-DD">
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <i class="fas fa-calendar text-gray-400"></i>
              </div>
               <div id="startDatePicker" class="custom-date-picker hidden absolute top-full left-0 z-50 bg-white border border-gray-300 rounded-md shadow-lg p-4 w-full">
                  <div class="flex justify-between items-center mb-4">
                    <button type="button" id="startDatePrevMonth" class="text-gray-600 hover:text-gray-800"><i class="fas fa-chevron-left"></i></button>
                    <div class="flex items-center space-x-2">
                      <span id="startDateMonth" class="font-medium text-gray-900 cursor-pointer hover:text-indigo-600">1闂?/span>
                      <span class="text-gray-400">|</span>
                      <span id="startDateYear" class="font-medium text-gray-900 cursor-pointer hover:text-indigo-600">2024</span>
                    </div>
                    <button type="button" id="startDateNextMonth" class="text-gray-600 hover:text-gray-800"><i class="fas fa-chevron-right"></i></button>
                  </div>
                  <div id="startDateMonthPicker" class="hidden mb-4"><div class="flex justify-between items-center mb-3"><span class="font-medium text-gray-900">闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倻鈧鍠氶弫璇茬暦閻撳寒鐓ラ柛鎰ㄦ櫆濞?/span><button type="button" id="startDateBackToCalendar" class="text-gray-600 hover:text-gray-800"><i class="fas fa-times"></i></button></div><div class="grid grid-cols-3 gap-2"><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="0">1闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="1">2闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="2">3闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="3">4闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="4">5闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="5">6闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="6">7闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="7">8闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="8">9闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="9">10闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="10">11闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="11">12闂?/button></div></div>
                  <div id="startDateYearPicker" class="hidden mb-4"><div class="flex justify-between items-center mb-3"><span class="font-medium text-gray-900">闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倿鏌ｅ☉鍗炴灓缂佽鲸鐟╅幃鈺呭矗婢跺鐣?/span><button type="button" id="startDateBackToCalendarFromYear" class="text-gray-600 hover:text-gray-800"><i class="fas fa-times"></i></button></div><div class="flex justify-between items-center mb-3"><button type="button"  id="startDatePrevYearDecade" class="text-gray-600 hover:text-gray-800"><i class="fas fa-chevron-left"></i></button><span id="startDateYearRange" class="font-medium text-gray-900">2020-2029</span><button type="button"  id="startDateNextYearDecade" class="text-gray-600 hover:text-gray-800"><i class="fas fa-chevron-right"></i></button></div><div id="startDateYearGrid" class="grid grid-cols-3 gap-2"></div></div>
                  <div class="grid grid-cols-7 gap-2 mb-3"><div class="text-center text-sm font-semibold text-gray-600 py-2">闂?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">婵犵數鍋為崹鍫曞箰閹绢喖纾?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">婵?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">婵?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">闂?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">婵?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">闂?/div></div><div id="startDateCalendar" class="grid grid-cols-7 gap-2"></div>
                  <div class="mt-4 pt-3 border-t border-gray-200"><button type="button" id="startDateGoToToday" class="w-full px-3 py-2 text-sm text-indigo-600 hover:bg-indigo-50 rounded-md"><i class="fas fa-calendar-day mr-2"></i>闂傚倷鐒﹂幃鍫曞磿閹惰棄纾绘繛鎴欏灩閺勩儵鎮橀悙鎻掆挃妞も晛鍢查埞鎴︽偐閹绘巻鍋撻懜鐢殿洸?/button></div>
               </div>
            </div>
            <div id="startDateLunar" class="lunar-display pl-1"></div>
          </div>
          
          <div>
            <label for="periodValue" class="block text-sm font-medium text-gray-700 mb-1">闂傚倷绀侀幉锛勭矙韫囨稑绀夌€广儱鎷戦懓鍧楁煥閻斿搫孝闁哄绶氶弻鈩冨緞婵犲嫭鐨戦梺?*</label>
            <input type="number" id="periodValue" min="1" value="1" required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
          </div>
          
          <div>
            <label for="periodUnit" class="block text-sm font-medium text-gray-700 mb-1">闂傚倷绀侀幉锛勭矙韫囨稑绀夌€广儱鎷戦懓鍧楁煥閻斿搫孝缁绢厸鍋撻梻浣告惈濞诧箑顫濋妸褏鐭?*</label>
            <select id="periodUnit" required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
              <option value="day">婵?/option>
              <option value="month" selected>闂?/option>
              <option value="year">濠?/option>
            </select>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
              <label for="expiryDate" class="block text-sm font-medium text-gray-700 mb-1">闂傚倷绀侀幉锛勬暜閻愬瓨娅犳俊銈傚亾闁挎洏鍨介弫鎾绘偐閼碱剛娼夐梻渚€娼ч¨鈧梻鍕瀹?*</label>
              <div class="relative">
                <input type="text" id="expiryDate" required
                  class="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  placeholder="YYYY-MM-DD">
                <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <i class="fas fa-calendar text-gray-400"></i>
                </div>
                <div id="expiryDatePicker" class="custom-date-picker hidden absolute top-full left-0 z-50 bg-white border border-gray-300 rounded-md shadow-lg p-4 w-full">
                    <div class="flex justify-between items-center mb-4">
                      <button type="button" id="expiryDatePrevMonth" class="text-gray-600 hover:text-gray-800"><i class="fas fa-chevron-left"></i></button>
                      <div class="flex items-center space-x-2"><span id="expiryDateMonth" class="font-medium text-gray-900 cursor-pointer hover:text-indigo-600">1闂?/span><span class="text-gray-400">|</span><span id="expiryDateYear" class="font-medium text-gray-900 cursor-pointer hover:text-indigo-600">2024</span></div>
                      <button type="button" id="expiryDateNextMonth" class="text-gray-600 hover:text-gray-800"><i class="fas fa-chevron-right"></i></button>
                    </div>
                    <div id="expiryDateMonthPicker" class="hidden mb-4"><div class="flex justify-between items-center mb-3"><span class="font-medium text-gray-900">闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倻鈧鍠氶弫璇茬暦閻撳寒鐓ラ柛鎰ㄦ櫆濞?/span><button type="button" id="expiryDateBackToCalendar" class="text-gray-600 hover:text-gray-800"><i class="fas fa-times"></i></button></div><div class="grid grid-cols-3 gap-2"><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="0">1闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="1">2闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="2">3闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="3">4闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="4">5闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="5">6闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="6">7闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="7">8闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="8">9闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="9">10闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="10">11闂?/button><button type="button" class="month-option px-3 py-2 text-sm rounded hover:bg-gray-100" data-month="11">12闂?/button></div></div>
                    <div id="expiryDateYearPicker" class="hidden mb-4"><div class="flex justify-between items-center mb-3"><span class="font-medium text-gray-900">闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倿鏌ｅ☉鍗炴灓缂佽鲸鐟╅幃鈺呭矗婢跺鐣?/span><button type="button" id="expiryDateBackToCalendarFromYear" class="text-gray-600 hover:text-gray-800"><i class="fas fa-times"></i></button></div><div class="flex justify-between items-center mb-3"><button type="button" id="expiryDatePrevYearDecade" class="text-gray-600 hover:text-gray-800"><i class="fas fa-chevron-left"></i></button><span id="expiryDateYearRange" class="font-medium text-gray-900">2020-2029</span><button type="button" id="expiryDateNextYearDecade" class="text-gray-600 hover:text-gray-800"><i class="fas fa-chevron-right"></i></button></div><div id="expiryDateYearGrid" class="grid grid-cols-3 gap-2"></div></div>
                    <div class="grid grid-cols-7 gap-2 mb-3"><div class="text-center text-sm font-semibold text-gray-600 py-2">闂?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">婵犵數鍋為崹鍫曞箰閹绢喖纾?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">婵?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">婵?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">闂?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">婵?/div><div class="text-center text-sm font-semibold text-gray-600 py-2">闂?/div></div><div id="expiryDateCalendar" class="grid grid-cols-7 gap-2"></div>
                    <div class="mt-4 pt-3 border-t border-gray-200"><button type="button" id="expiryDateGoToToday" class="w-full px-3 py-2 text-sm text-indigo-600 hover:bg-indigo-50 rounded-md"><i class="fas fa-calendar-day mr-2"></i>闂傚倷鐒﹂幃鍫曞磿閹惰棄纾绘繛鎴欏灩閺勩儵鎮橀悙鎻掆挃妞も晛鍢查埞鎴︽偐閹绘巻鍋撻懜鐢殿洸?/button></div>
                </div>
              </div>
              <div id="expiryDateLunar" class="lunar-display pl-1 mb-1"></div>
              <div class="error-message text-red-500" data-for="expiryDate"></div>
          </div>

          <div class="flex items-start">
              <button type="button" id="calculateExpiryBtn" class="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md shadow-sm text-sm font-medium transition-colors flex items-center justify-center h-[42px] whitespace-nowrap">
                <i class="fas fa-calculator mr-2"></i>闂傚倷鑳堕崢褔銆冩惔銏㈩洸婵犲﹤瀚崣蹇涙煃閸濆嫬鏆炲┑顖氥偢閺屻劌鈽夊Ο渚紑闂佸搫妫崜鐔煎蓟濞戙垹绠抽柡鍌涱儥閺嗩厼鈹戦悩顐壕闂佽法鍠撴慨瀵哥尵瀹ュ鐓忓鑸电洴濡绢噣鏌?
              </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label for="reminderValue" class="block text-sm font-medium text-gray-700 mb-1">闂傚倷绀佸﹢杈╁垝椤栫偛绀夋繛鍡樻尭閻ゎ噣鎮楅敐搴℃灈缂佺姷鏁婚弻鐔兼焽閿曗偓婢ь喗銇勯妶鍛殗婵?/label>
              <div class="flex space-x-2">
                <div class="relative flex-1">
                  <input type="number" id="reminderValue" min="0" value="7"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
                </div>
                <div class="w-24 shrink-0">
                  <select id="reminderUnit"
                    class="w-full px-2 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
                    <option value="day" selected>婵?/option>
                    <option value="hour">闂備浇顕х换鎰崲閹邦喗宕查柟瀛樼箥濞?/option>
                  </select>
                </div>
              </div>
               <div class="error-message text-red-500" data-for="reminderValue"></div>
               <p class="mt-2 text-xs text-gray-500 leading-tight">
                 0 = 婵犵數鍋涢顓熸叏閹绢喖绠犻幖绮规閼版寧銇勮箛鎾跺缂佲偓閸℃稒鐓熸俊銈傚亾闁绘锕畷娲磼閻愬鍘搁梺鍛婂姦閸樺ジ鎮￠幇顔藉枑濡鑳剁粣鏃堟煛? 闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜?闂備浇顕х换鎰崲閹邦喗宕查柟瀛樼箥濞?闂傚倸鍊搁崐绋棵洪悩璇茬；闁瑰墽绮崑锟犳煛閸ャ劍鐨戞い锔肩畵閺?Worker 闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋侀崐婵嬪箖閸︻厸鍋撻敐搴濈盎闁哄棛鍋ら弻锟犲幢椤撶姷蓱缂備礁顑呴ˇ闈涚暦椤愶箑绀嬫い鎾跺枔濡叉姊绘担鍛婃儓闁哥噥鍋呴弲鑸垫償閵忊晜顔旈梺鎼炲労閸撴瑧绮婚妷褎鍠愰柟杈捐礋閳?
               </p>
            </div>

            <div>
               <label class="block text-sm font-medium text-gray-700 mb-3">闂傚倸鍊风欢锟犲磻閸曨垁鍥偨缁嬭銉р偓骞垮劚濞诧附鍒婃總鍛婄厱闁圭偓顨呴幊蹇涙倵?/label>
               <div class="flex items-center space-x-6">
                  <label class="inline-flex items-center cursor-pointer select-none group">
                    <input type="checkbox" id="isActive" checked 
                      class="form-checkbox h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 transition duration-150 ease-in-out">
                    <span class="ml-2 text-sm text-gray-700 font-medium group-hover:text-indigo-700">闂傚倷绀侀幉锟犲礄瑜版帒鍨傞柟鎯版閺嬩線鏌曢崼婵囧濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏?/span>
                  </label>
                  
                  <label class="inline-flex items-center cursor-pointer select-none group">
                    <input type="checkbox" id="autoRenew" checked 
                      class="form-checkbox h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 transition duration-150 ease-in-out">
                    <span class="ml-2 text-sm text-gray-700 font-medium group-hover:text-indigo-700">闂傚倷鑳堕崢褔銆冩惔銏㈩洸婵犲﹤瀚崣蹇涙煃閸濆嫬鏆熺痪鎯у悑閵囧嫰骞橀娑辨綉闂?/span>
                  </label>
               </div>
            </div>
        </div>

        <div>
          <label for="notes" class="block text-sm font-medium text-gray-700 mb-1">婵犵數濮伴崹鐓庘枖濞戞◤娲晝閸屾碍鐎?/label>
          <textarea id="notes" rows="2" placeholder="闂傚倷绀侀幉锟犳偡椤栫偛鍨傞梺顒€绉撮柨銈呪攽閻樺弶鎼愮紒鈧径鎰厽婵☆垵娅ｆ禒娑氱磼娴ｅ湱鍙€闁哄本绋栫粻娑㈠箻閾忣偅鐦ｆ俊鐐€х€靛矂宕滃▎鎾崇厺闁哄啫鐗嗘儫闂侀潧鐗嗙€氼喚绮诲鑸碘拺?.."
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"></textarea>
          <div class="error-message text-red-500"></div>
        </div>
        
        <input type="hidden" id="subscriptionId">

        <div class="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <button type="button" id="cancelBtn" 
            class="px-5 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 bg-white transition-colors">
            闂傚倷绀侀幉锟犳偡閿曞倹鍋嬫俊銈呭暟閻?
          </button>
          <button type="submit" 
            class="btn-primary text-white px-6 py-2 rounded-md text-sm font-medium shadow-md hover:shadow-lg transform active:scale-95 transition-all">
            <i class="fas fa-save mr-2"></i>婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑?
          </button>
        </div>
      </form>
    </div>
  </div>

  <script>
    // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懐绱撴担鑲℃垶鎱ㄥ鍕╀簻闁瑰搫绉堕ˇ锕傚箹閺夋埊鍔熼柍褜鍓濋～澶愬箖閸洖纾块梺顒€绉撮惌妤呮煕瑜庨〃鍛矆閸曨垱鐓犻柟顓熷笒閸旀粍绻?- 闂傚倷绀侀幉锟犲箰閸濄儳鐭撻柛顐ｆ处閺佸倹銇勯幒鎴濐仾闁稿顑夐弻娑㈩敃閵堝懏鐎鹃梺?
    const lunarCalendar = {
      // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲闁哄绶氶弻锝呂旈埀顒勬偋閸℃瑧鐭?(1900-2100濠?
      lunarInfo: [
        0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2, // 1900-1909
        0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977, // 1910-1919
        0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970, // 1920-1929
        0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950, // 1930-1939
        0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557, // 1940-1949
        0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0, // 1950-1959
        0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0, // 1960-1969
        0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6, // 1970-1979
        0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570, // 1980-1989
        0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0, // 1990-1999
        0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5, // 2000-2009
        0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930, // 2010-2019
        0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530, // 2020-2029
        0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45, // 2030-2039
        0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0, // 2040-2049
        0x14b63, 0x09370, 0x14a38, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x1a978, 0x16aa0, 0x0a6c0, // 2050-2059 (婵犵數鍎戠徊钘壝归崒鐐茬獥婵°倕鎷嬮弫?057: 0x1a978)
        0x0aa60, 0x16d63, 0x0d260, 0x0d950, 0x0d554, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, // 2060-2069
        0x025d0, 0x092d0, 0x0cab5, 0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, // 2070-2079
        0x15176, 0x052b0, 0x0a930, 0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, // 2080-2089
        0x0d260, 0x0ea65, 0x0d530, 0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x1a4bb, 0x0a4d0, 0x0d0b0, // 2090-2099 (婵犵數鍎戠徊钘壝归崒鐐茬獥婵°倕鎷嬮弫?099: 0x0d0b0)
        0x0d250 // 2100
      ],

      // 婵犵數濮伴崹褰掓倶閸儱鐤炬繛鎴欏灩缁€鍌炴⒑椤掆偓缁夋挳骞戦崼鏇熺厽婵°倐鍋撻柣妤€锕?
      gan: ['闂?, '婵?, '婵?, '婵?, '闂?, '闂?, '闂?, '闂?, '婵?, '闂?],
      zhi: ['闂?, '婵?, '闂?, '闂?, '闂?, '闂?, '闂?, '闂?, '闂?, '闂?, '闂?, '婵?],

      // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲閻庢艾顦甸弻娑㈩敃閿濆洨鐓€闂?
      months: ['濠?, '婵?, '婵?, '闂?, '婵?, '闂?, '婵?, '闂?, '婵?, '闂?, '闂?, '闂?],

      // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲缂侇偄绉归弻鏇熷緞濞戙垺顎嶉梺?
      days: ['闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛灞绢嚔?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍋涢惌?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍋涢惌?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐鎺楀煢閳ь剟宕?, '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛灞炬皑閺?,
             '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻⒒閸?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻婵?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻⒒缁?, '闂傚倷绀侀幉锟犲Φ閻愮數鐭嗗ù锝堫嚉?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻婵?, '闂傚倷绀侀幉锟犲Φ閻愮數鐭嗗〒姘ｅ亾鐎?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻⒒閸?, '闂傚倷绀侀幉锟犲Φ閻愮數鐭嗗〒姘ｅ亾鐎?, '闂傚倷绀侀幉锟犲Φ閻愬樊娓婚柟鐑樻煥婵剟鏌?, '婵犵數鍋涢悺銊у垝瀹€鍕殣妞ゆ牗姘ㄩ弳?,
             '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵鍋愰崡?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵澹堟慨?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵鍋愮粻?, '闂佽娴烽崑锝夊磹閺囥垺鍊舵繝闈涙灩?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵澹堟慨?, '闂佽娴烽崑锝夊磹閺囥垺鍊舵繝闈涱儏閻?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垵鍋愰崡?, '闂佽娴烽崑锝夊磹閺囥垺鍊舵繝闈涱儏閻?, '闂佽娴烽崑锝夊磹閺囥垹桅婵☆垳鍘ф慨顒勬煃?, '婵犵數鍋為崹鍫曞箰閹间絸鍥敍濮樿鲸娈?],

      // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃銉┿€冮妷鈺傚€烽悗娑欘焽缁嬪洭姊洪棃娑欐悙妞わ箓娼ч?
      lunarYearDays: function(year) {
        let sum = 348;
        for (let i = 0x8000; i > 0x8; i >>= 1) {
          sum += (this.lunarInfo[year - 1900] & i) ? 1 : 0;
        }
        return sum + this.leapDays(year);
      },

      // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎闁抽攱甯￠弻锝呂旈埀顒勬偋婵犲嫮涓嶉柟瀛樼箥閻斿棝鏌涢妸锔锯姇婵炲懎妫濋弻?
      leapDays: function(year) {
        if (this.leapMonth(year)) {
          return (this.lunarInfo[year - 1900] & 0x10000) ? 30 : 29;
        }
        return 0;
      },

      // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎闁抽攱甯￠弻锝呂旈埀顒勬偋婵犲嫮涓嶉柟杈鹃檮閻撴盯鏌涢锝囩畼濠⒀勬閺?
      leapMonth: function(year) {
        return this.lunarInfo[year - 1900] & 0xf;
      },

      // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴閱囨繝闈涚墕椤ｆ椽姊洪棃娑欐悙妞わ箓娼ч?
      monthDays: function(year, month) {
        return (this.lunarInfo[year - 1900] & (0x10000 >> month)) ? 30 : 29;
      },

      // 闂傚倷鑳堕…鍫澝瑰璺虹婵炲棗娴氶崯鍛磽娴ｈ偂鎴炴叏濠婂嫨浜滈柟鍝勬娴滈箖姊洪崫銉ユ瀾闁挎洏鍨归悾?
      solar2lunar: function(year, month, day) {
        if (year < 1900 || year > 2100) return null;

        const baseDate = Date.UTC(1900, 0, 31);
        const objDate = Date.UTC(year, month - 1, day);
        //let offset = Math.floor((objDate - baseDate) / 86400000);
        let offset = Math.round((objDate - baseDate) / 86400000);


        let temp = 0;
        let lunarYear = 1900;

        for (lunarYear = 1900; lunarYear < 2101 && offset > 0; lunarYear++) {
          temp = this.lunarYearDays(lunarYear);
          offset -= temp;
        }

        if (offset < 0) {
          offset += temp;
          lunarYear--;
        }

        let lunarMonth = 1;
        let leap = this.leapMonth(lunarYear);
        let isLeap = false;

        for (lunarMonth = 1; lunarMonth < 13 && offset > 0; lunarMonth++) {
          if (leap > 0 && lunarMonth === (leap + 1) && !isLeap) {
            --lunarMonth;
            isLeap = true;
            temp = this.leapDays(lunarYear);
          } else {
            temp = this.monthDays(lunarYear, lunarMonth);
          }

          if (isLeap && lunarMonth === (leap + 1)) isLeap = false;
          offset -= temp;
        }

        if (offset === 0 && leap > 0 && lunarMonth === leap + 1) {
          if (isLeap) {
            isLeap = false;
          } else {
            isLeap = true;
            --lunarMonth;
          }
        }

        if (offset < 0) {
          offset += temp;
          --lunarMonth;
        }

        const lunarDay = offset + 1;

        // 闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥΟ鎸庣【缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝箖濡も偓閳藉鈻庡Ο鑽ゆ毉婵＄偑鍊栭崹鎶芥倿閿斿墽鐭?
        const ganIndex = (lunarYear - 4) % 10;
        const zhiIndex = (lunarYear - 4) % 12;
        const yearStr = this.gan[ganIndex] + this.zhi[zhiIndex] + '濠?;
        const monthStr = (isLeap ? '闂? : '') + this.months[lunarMonth - 1] + '闂?;
        const dayStr = this.days[lunarDay - 1];

        return {
          year: lunarYear,
          month: lunarMonth,
          day: lunarDay,
          isLeap: isLeap,
          yearStr: yearStr,
          monthStr: monthStr,
          dayStr: dayStr,
          fullStr: yearStr + monthStr + dayStr
        };
      }
    };
	

// 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇銊︽珖闁崇懓绉甸妵鍕籍閸ヮ灝鎾绘煛閸♀晛寮柡灞诲妼閳藉螣閸噮浼冮梻浣告憸閸犳劙鏁冮姀鐘垫殾闁靛繈鍊曢獮銏℃叏濮楀棗骞橀柕鍫櫍濮婅櫣绮欓幐搴ｎ洶闂佸憡鎸婚悷銉╊敊韫囨梻绡€婵﹩鍘藉▍鏍⒑閸撴彃浜栭柛銊ヮ煼瀵娊宕卞☉娆戝幈闂佸搫绉查崝搴㈢珶閸曨厾纾奸弶鍫涘妿缁犵偤鏌＄仦鑺ュ殗鐎规洘甯掗…銊╁礋椤掍緡鍚?900-2100濠德板€楁慨鐑藉磻閻樿绠垫い蹇撴椤?
function lunar2solar(lunar) {
  for (let y = lunar.year - 1; y <= lunar.year + 1; y++) {
    for (let m = 1; m <= 12; m++) {
      for (let d = 1; d <= 31; d++) {
        const date = new Date(y, m - 1, d);
        if (date.getFullYear() !== y || date.getMonth() + 1 !== m || date.getDate() !== d) continue;
        const l = lunarCalendar.solar2lunar(y, m, d);
        if (
          l &&
          l.year === lunar.year &&
          l.month === lunar.month &&
          l.day === lunar.day &&
          l.isLeap === lunar.isLeap
        ) {
          return { year: y, month: m, day: d };
        }
      }
    }
  }
  return null;
}

// 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇銊︽珖闁崇懓绉甸妵鍕籍閸ヮ灝鎾绘煛閸♀晛寮柡灞诲妼閳藉螣閸噮浼冮梻浣告憸閸犳劙鏁冮姀鐘垫殾闁靛繈鍊曢獮銏′繆閵堝倸浜惧銈庡亾缂嶄線寮诲☉妯锋闁哄诞鍐剧€存繝鐢靛Л閸嬫捇鏌ㄩ悢鍝勑ｉ柡鍜佸墴閹﹢鎮欓懜娈挎濡炪們鍊曢幊姗€寮婚敓鐘查唶闁靛繒濮甸悘浣圭節閳封偓閸曞灚鐤侀悗?
function addLunarPeriod(lunar, periodValue, periodUnit) {
  let { year, month, day, isLeap } = lunar;
  if (periodUnit === 'year') {
    year += periodValue;
    const leap = lunarCalendar.leapMonth(year);
    if (isLeap && leap === month) {
      isLeap = true;
    } else {
      isLeap = false;
    }
  } else if (periodUnit === 'month') {
    let totalMonths = (year - 1900) * 12 + (month - 1) + periodValue;
    year = Math.floor(totalMonths / 12) + 1900;
    month = (totalMonths % 12) + 1;
    const leap = lunarCalendar.leapMonth(year);
    if (isLeap && leap === month) {
      isLeap = true;
    } else {
      isLeap = false;
    }
  } else if (periodUnit === 'day') {
    const solar = lunar2solar(lunar);
    const date = new Date(solar.year, solar.month - 1, solar.day + periodValue);
    return lunarCalendar.solar2lunar(date.getFullYear(), date.getMonth() + 1, date.getDate());
  }
  let maxDay = isLeap
    ? lunarCalendar.leapDays(year)
    : lunarCalendar.monthDays(year, month);
  let targetDay = Math.min(day, maxDay);
  while (targetDay > 0) {
    let solar = lunar2solar({ year, month, day: targetDay, isLeap });
    if (solar) {
      return { year, month, day: targetDay, isLeap };
    }
    targetDay--;
  }
  return { year, month, day, isLeap };
}

// 闂傚倷绀侀幉锟犲箰閸濄儳鐭撻柛顐ｆ处閺佸倹銇勯幒鎴濐仾闁稿顑夐弻娑㈩敃閵堝懏鐎鹃梺鍦厴娴滃爼寮?lunarBiz 闂備浇顕уù鐑藉极閹间降鈧焦绻濋崶銊ョ樁?
const lunarBiz = {
  // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲缂佲偓婢舵劖鐓熸俊顖氭惈缁狙囨煕閿濆骸鐏﹂柡宀嬬節瀹曞ジ濮€閻樺磭褰氱紓鍌欐祰妞村摜鎹㈤崘顭戠劷濠电姵鑹惧Λ姗€鏌熺粙鎸庢崳妞わ负鍎靛娲传閸曨偀鍋撶憴鍕彾闁糕剝銇涢弸鏃堟煙鏉堝墽鐣辩紒鈧崘鈺冪瘈濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴绀冮柨鏇楀亾闁告梹绮嶇换婵嬪焵椤掑嫭鏅柛鏇樺妼娴滈箖鏌ｉ姀鈽嗗晱闁衡偓娴煎瓨鐓?
  addLunarPeriod(lunar, periodValue, periodUnit) {
    return addLunarPeriod(lunar, periodValue, periodUnit);
  },
  // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懐绱撴担鑲℃垶鎱ㄥ鍕╀簻闁瑰搫妫楁禍楣冩⒑閸涘﹦鎳勬繛鑼枎閻ｇ兘濮€閵堝懎鑰垮銈嗘尵婵兘藝閳哄懏鈷掑〒姘搐婢ь喚绱掓径瀣稇妞ゆ柨绻掗幏鐘裁圭€ｎ偆浜欓梻浣告惈濞村倹绂嶉悙鐢电焼濠㈣埖鍔栭埛鎴炪亜閹扳晛鐏╅柍褜鍓欓…宄邦嚕?900-2100濠德板€楁慨鐑藉磻閻樿绠垫い蹇撴椤?
  lunar2solar(lunar) {
    return lunar2solar(lunar);
  },
  // 闂備浇宕垫慨鐑藉磿閵堝洦宕查柛鏇ㄥ灙閳ь剚鐗犲畷鍫曨敆閳ь剛绮堥崘鈺冪瘈濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴绀冮柨鏇楀亾闁告梹绮嶇换婵嬪焵椤掑嫬鐒洪柛鎰ㄦ櫃濮橈箑鈹戦埥鍡楃仯缂侇噮鍨崇划濠氬箳閹搭厾鍞甸梺濂告櫜缁茬粯绔熷鈧弻锝夆€﹂幋婵堜画閻?
  daysToLunar(lunar) {
    const solar = lunarBiz.lunar2solar(lunar);
    const date = new Date(solar.year, solar.month - 1, solar.day);
    const now = new Date();
    return Math.ceil((date - now) / (1000 * 60 * 60 * 24));
  }
};

    // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲闁告瑥锕弻娑㈠箻濡炵偓顦风紒顔炬暬濮婃椽鎮滈埡鍌涚彇濡炪値鍘奸悧鎾崇暦閿濆牜妯勯悗瑙勬礃閻熲晠骞婇悙鍝勎ㄩ柨鏃傜摂閸熲偓
    function updateLunarDisplay(dateInputId, lunarDisplayId) {
      const dateInput = document.getElementById(dateInputId);
      const lunarDisplay = document.getElementById(lunarDisplayId);
      const showLunar = document.getElementById('showLunar');

      if (!dateInput || !lunarDisplay) {
        return;
      }

      if (!dateInput.value || !showLunar || !showLunar.checked) {
        lunarDisplay.classList.remove('show');
        return;
      }

      // 闂傚倷绶氬褍螞濞嗘挸绀夐柟鐑橆殔缁犵偤鏌曟繝蹇曠暠缂佸墎鍋熼埀顒€绠嶉崕閬嶅疮閻樿纾婚柟鎹愵嚙缁狅綁鏌ｅΟ铏癸紞闁告垳绮欏铏规喆閸曨亣鍩呴梺绋挎捣椤ユ劙銆傛ィ鍐┾拺闁告繂瀚烽崕鎰版煕閺冣偓濞茬喖骞冩ウ娆炬Ь缂備緡鍣崣鍐极閸岀偞鍤勬い鏍电稻閼?"YYYY-MM-DD"闂傚倷鐒︾€笛呯矙閹达附鍎楅柛灞剧☉椤曢亶鏌嶉崫鍕櫣缂佲偓?new Date() 闂備焦鐪归崺鍕垂娴犲鈷旈柛鏇ㄥ亽閻掍粙鏌ｉ姀鐘冲暈闁稿骸绉归弻娑㈠即閵娿儱顫銇礁娲﹂悡鏇㈡煛瀹擃喖瀚崕鎾寸箾鐎涙鐭婇柟鑺ョ矌閸掓帡寮崒娑樼彴閻庣懓澹婇崰鏍р枔婵傚憡鈷戦柣鎾抽濡插鏌ｆ幊閸斿矁鐏嬮梺鍐叉惈閹冲海鈧艾顦甸弻锝夊籍閸偅顥栧┑顕嗙到閼活垶鍩ユ径鎰妞ゆ牗鐭竟鏇炩攽?
      const parts = dateInput.value.split('-');
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      const day = parseInt(parts[2], 10);
      
      const lunar = lunarCalendar.solar2lunar(year, month, day);

      if (lunar) {
        lunarDisplay.textContent = '闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩宕囶暡闁? + lunar.fullStr;
        lunarDisplay.classList.add('show');
      } else {
        lunarDisplay.classList.remove('show');
      }
    }

    function toggleLunarDisplay() {
      const showLunar = document.getElementById('showLunar');
      if (!showLunar) {
        return;
      }
      
      updateLunarDisplay('startDate', 'startDateLunar');
      updateLunarDisplay('expiryDate', 'expiryDateLunar');

      // 婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵炵偓娅嗛柛瀣ㄥ姂閺屾洘绻濊箛鏇犳殸闂佺粯鎸诲ú鐔煎蓟濞戞埃鍋撻敐搴濈敖缂佺姳鍗抽弻?
      localStorage.setItem('showLunar', showLunar.checked);
    }

    function loadLunarPreference() {
      const showLunar = document.getElementById('showLunar');
      if (!showLunar) {
        return;
      }
      
      const saved = localStorage.getItem('showLunar');
      if (saved !== null) {
        showLunar.checked = saved === 'true';
      } else {
        showLunar.checked = true; // 婵犳鍠楃敮妤冪矙閹烘せ鈧箓宕奸妷顔芥櫍婵犵數濮甸懝楣冨矗婵犲洦鐓曢柟鐐仦濡炴帞鍒?
      }
      toggleLunarDisplay();
    }

    function handleListLunarToggle() {
      const listShowLunar = document.getElementById('listShowLunar');
      // 婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵炵偓娅嗛柛瀣ㄥ姂閺屾洘绻濊箛鏇犳殸闂佺粯鎸诲ú鐔煎蓟濞戞埃鍋撻敐搴濈敖缂佺姳鍗抽弻?
      localStorage.setItem('showLunar', listShowLunar.checked);
      // 闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柣銏㈩焾閽冪喎鈹戦悩鍙夋悙缂佲偓婢舵劖鐓熸俊顖滃帶閸斿绱掓担宄板祮闁诡喛顫夐幏鍛存濞戞矮绱欐繝纰樺墲瑜板啰鈧碍婢橀悾宄邦潩椤戔晜妫冨畷鐔煎煘閹傚闂佸憡鍔忛弲婵嬨€呴悜鑺ョ厪濠㈣泛鐗嗛崝銈夋倵閻熼偊妯€闁哄矉缍侀敐鐐侯敆閳ь剚淇婃總鍛婄厱闁绘棃娼婚懓璺ㄢ偓瑙勬磸閸ㄨ棄鐣烽崡鐐嶇喖鎮滈埡鍌滀簷缂傚倸鍊风拋鏌ュ磻閹炬緞鏃堟晜缁涘鍔岄梺鍝ュ枎濞撮妲?
      renderSubscriptionTable();
    }

    function showToast(message, type = 'success', duration = 3000) {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'toast ' + type;
      
      const icon = type === 'success' ? 'check-circle' :
                   type === 'error' ? 'exclamation-circle' :
                   type === 'warning' ? 'exclamation-triangle' : 'info-circle';
      
      toast.innerHTML = '<div class="flex items-center"><i class="fas fa-' + icon + ' mr-2"></i><span>' + message + '</span></div>';
      
      container.appendChild(toast);
      setTimeout(() => toast.classList.add('show'), 100);
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
          if (container.contains(toast)) {
            container.removeChild(toast);
          }
        }, 300);
      }, duration);
    }

    function showFieldError(fieldId, message) {
      const field = document.getElementById(fieldId);
      let errorDiv = field.parentElement ? field.parentElement.querySelector('.error-message') : null;
      if (!errorDiv) {
        errorDiv = document.querySelector('.error-message[data-for="' + fieldId + '"]');
      }
      if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.add('show');
        field.classList.add('border-red-500');
      }
    }

    function clearFieldErrors() {
      document.querySelectorAll('.error-message').forEach(el => {
        el.classList.remove('show');
        el.textContent = '';
      });
      document.querySelectorAll('.border-red-500').forEach(el => {
        el.classList.remove('border-red-500');
      });
    }

    function validateForm() {
      clearFieldErrors();
      let isValid = true;

      const name = document.getElementById('name').value.trim();
      if (!name) {
        showFieldError('name', '闂備浇宕垫慨鏉懨洪妸鈺佽摕濠㈣泛鏈鑺ャ亜閹惧崬鐏╃紒鈧崒鐐寸厪濠㈣埖顭囬崢娑㈡煕濮橆剙鈧灝顫忔繝姘闁靛绠戝▍锝夋⒑鐠団€虫灍婵炲弶绮庨崚?);
        isValid = false;
      }

      const periodValue = document.getElementById('periodValue').value;
      if (!periodValue || periodValue < 1) {
        showFieldError('periodValue', '闂傚倷绀侀幉锛勭矙韫囨稑绀夌€广儱鎷戦懓鍧楁煥閻斿搫孝闁哄绶氶弻鈩冨緞婵犲嫭鐨戦梺绋款儐閹瑰洭骞冮埄鍐╁劅闁挎繂娲ㄩ弳鐘测攽閿涘嫬浜奸柛濠冪洴椤㈡俺顦瑰┑锛勬暬瀹曞爼濡歌濞?');
        isValid = false;
      }

      const expiryDate = document.getElementById('expiryDate').value;
      if (!expiryDate) {
        showFieldError('expiryDate', '闂備浇宕垫慨鏉懨洪妸鈺佺婵せ鍋撻柛鈹惧亾濡炪倖宸婚崑鎾淬亜閿旇棄顥嬮柍褜鍓氶崫搴ㄥ礉閹存繄鏆︽慨妯垮煐閸嬪鏌涢銈呮瀻闁绘帗鎮傚娲传閸曨偅娈ч梺绋垮瑜板啴鏁?);
        isValid = false;
      }

      const reminderValueField = document.getElementById('reminderValue');
      const reminderValue = reminderValueField.value;
      if (reminderValue === '' || Number(reminderValue) < 0) {
        showFieldError('reminderValue', '闂傚倷绀佸﹢杈╁垝椤栫偛绀夋繛鍡樻尭閻ゎ噣鎮楅敐搴℃灈缁炬儳缍婂濠氬磼濮樼厧娈堕梺鑽ゅ枑缁诲牓寮婚妶澶嬫優妞ゆ劑鍨绘禍浼存煟閻樺啿濮夐柛鐘虫崌楠炲繗銇愰幒鎾充簻闂佸憡绋戦敃銉╊敊?);
        isValid = false;
      }

      return isValid;
    }

    // 闂傚倷绀侀幉锛勬暜濡ゅ啰鐭欓柟瀵稿Х绾句粙鏌熼幑鎰厫闁哄棙绮撻弻銊╁籍閸ヮ煈妫勬繛瀛樼矌閸嬫挾鎹㈠☉銏犵妞ゆ挾鍋為悘宥夋偡濠婂牜鏆掗柤鍐插閸掓帡宕奸妷锔藉劒闁荤喐鐟ョ€氼噣寮抽悩缁樷拺闁告繂瀚埀顒傤焾鐓ら柨鏇楀亾闁挎洏鍨虹€靛ジ寮堕幋鐙€妲梻浣告啞閸旓附绂嶉悙鏍?
    function createHoverText(text, maxLength = 30, className = 'text-sm text-gray-900') {
      if (!text || text.length <= maxLength) {
        return '<div class="' + className + '">' + text + '</div>';
      }

      const truncated = text.substring(0, maxLength) + '...';
      return '<div class="hover-container">' +
        '<div class="hover-text ' + className + '" data-full-text="' + text.replace(/"/g, '&quot;') + '">' +
          truncated +
        '</div>' +
        '<div class="hover-tooltip"></div>' +
      '</div>';
    }

    const categorySeparator = /[\/,闂傚倷鐒︾€笛呯矙閹达富鏁嗙紒鏃戞+/;
    let subscriptionsCache = [];
    let searchDebounceTimer = null;

    function normalizeCategoryTokens(category = '') {
      return category
        .split(categorySeparator)
        .map(token => token.trim())
        .filter(token => token.length > 0);
    }

    function populateCategoryFilter(subscriptions) {
      const select = document.getElementById('categoryFilter');
      if (!select) {
        return;
      }

      const previousValue = select.value;
      const categories = new Set();

      (subscriptions || []).forEach(subscription => {
        normalizeCategoryTokens(subscription.category).forEach(token => categories.add(token));
      });

      const sorted = Array.from(categories).sort((a, b) => a.localeCompare(b, 'zh-CN'));
      select.innerHTML = '';

      const defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.textContent = '闂傚倷鑳堕…鍫㈡崲閸儱绀夐柟杈剧畱绾惧潡鏌熺紒銏犳灈缂佲偓閸℃稒鐓曢柍鈺佸暟閹冲棙銇?;
      select.appendChild(defaultOption);

      sorted.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        select.appendChild(option);
      });

      if (previousValue && sorted.map(item => item.toLowerCase()).includes(previousValue.toLowerCase())) {
        select.value = previousValue;
      } else {
        select.value = '';
      }
    }

    function getReminderSettings(subscription) {
      const fallbackDays = subscription.reminderDays !== undefined ? subscription.reminderDays : 7;
      let unit = subscription.reminderUnit || '';
      let value = subscription.reminderValue;

      if (unit !== 'hour') {
        unit = 'day';
      }

      if (unit === 'hour' && (value === undefined || value === null || isNaN(value))) {
        value = subscription.reminderHours !== undefined ? subscription.reminderHours : 0;
      }

      if (value === undefined || value === null || isNaN(value)) {
        value = fallbackDays;
      }

      value = Number(value);

      return {
        unit,
        value,
        displayText: unit === 'hour' ? '闂傚倷绀佸﹢杈╁垝椤栫偛绀夐柡鍥╁枑濞? + value + '闂備浇顕х换鎰崲閹邦喗宕查柟瀛樼箥濞? : '闂傚倷绀佸﹢杈╁垝椤栫偛绀夐柡鍥╁枑濞? + value + '婵?
      };
    }

    function attachHoverListeners() {
      function positionTooltip(element, tooltip) {
        const rect = element.getBoundingClientRect();
        const tooltipHeight = 100;
        const viewportHeight = window.innerHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        let top = rect.bottom + scrollTop + 8;
        let left = rect.left;

        if (rect.bottom + tooltipHeight > viewportHeight) {
          top = rect.top + scrollTop - tooltipHeight - 8;
          tooltip.style.transform = 'translateY(10px)';
          tooltip.classList.add('tooltip-above');
        } else {
          tooltip.style.transform = 'translateY(-10px)';
          tooltip.classList.remove('tooltip-above');
        }

        const maxLeft = window.innerWidth - 320 - 20;
        if (left > maxLeft) {
          left = maxLeft;
        }

        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
      }

      document.querySelectorAll('.notes-text').forEach(notesElement => {
        const fullNotes = notesElement.getAttribute('data-full-notes');
        const tooltip = notesElement.parentElement.querySelector('.notes-tooltip');

        if (fullNotes && tooltip) {
          notesElement.addEventListener('mouseenter', () => {
            tooltip.textContent = fullNotes;
            positionTooltip(notesElement, tooltip);
            tooltip.classList.add('show');
          });

          notesElement.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
          });

          window.addEventListener('scroll', () => {
            if (tooltip.classList.contains('show')) {
              tooltip.classList.remove('show');
            }
          }, { passive: true });
        }
      });

      document.querySelectorAll('.hover-text').forEach(hoverElement => {
        const fullText = hoverElement.getAttribute('data-full-text');
        const tooltip = hoverElement.parentElement.querySelector('.hover-tooltip');

        if (fullText && tooltip) {
          hoverElement.addEventListener('mouseenter', () => {
            tooltip.textContent = fullText;
            positionTooltip(hoverElement, tooltip);
            tooltip.classList.add('show');
          });

          hoverElement.addEventListener('mouseleave', () => {
            tooltip.classList.remove('show');
          });

          window.addEventListener('scroll', () => {
            if (tooltip.classList.contains('show')) {
              tooltip.classList.remove('show');
            }
          }, { passive: true });
        }
      });
    }

    function renderSubscriptionTable() {
      const tbody = document.getElementById('subscriptionsBody');
      if (!tbody) {
        return;
      }

      const listShowLunar = document.getElementById('listShowLunar');
      const showLunar = listShowLunar ? listShowLunar.checked : false;
      const searchInput = document.getElementById('searchKeyword');
      const keyword = searchInput ? searchInput.value.trim().toLowerCase() : '';
      const categorySelect = document.getElementById('categoryFilter');
      const selectedCategory = categorySelect ? categorySelect.value.trim().toLowerCase() : '';
      const modeSelect = document.getElementById('modeFilter');
      const selectedMode = modeSelect ? modeSelect.value : '';

      let filtered = Array.isArray(subscriptionsCache) ? [...subscriptionsCache] : [];

      if (selectedCategory) {
        filtered = filtered.filter(subscription =>
          normalizeCategoryTokens(subscription.category).some(token => token.toLowerCase() === selectedCategory)
        );
      }
      
      if (selectedMode) {
        filtered = filtered.filter(subscription => 
          (subscription.subscriptionMode || 'cycle') === selectedMode
        );
      }

      if (keyword) {
        filtered = filtered.filter(subscription => {
          const haystack = [
            subscription.name,
            subscription.customType,
            subscription.notes,
            subscription.category
          ].filter(Boolean).join(' ').toLowerCase();
          return haystack.includes(keyword);
        });
      }

      // 濠电姷鏁搁崑鐐哄箰閹间礁绠犻柟鐗堟緲閻撴﹢鏌″搴′簼闁稿锕㈤弻鏇熺節韫囨搩娲繝?
      tbody.innerHTML = '';

      if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-gray-500">濠电姷鏁搁崑娑欏緞閸ヮ剙绀堟繝闈涙４閼板灝霉閿濆牊顏犵紒鐘虫閺屻劑寮村Δ鈧禍楣冩⒑鐠団€虫灈闂佸府绲介锝夊醇閺囩偟浼嬮梺鍛婄懃椤︿粙宕戦妸鈺傗拺婵懓娲ゆ俊濂告倵濮樼厧鐏︽い銏☆焾閵囨劙骞掗幘顖涘瘧?/td></tr>';
        return;
      }

      filtered.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));

      const currentTime = new Date();
      // 闂?Intl 闂備浇顕уù鐑藉极閹间降鈧焦绻濋崶銊ョ樁闂佸憡娲﹂崢鎼佸磻閹捐鎹舵い鎾跺仒缁呯磽娴ｇ晫鍫柛搴ㄦ涧閻ｇ兘鎮╃拠鎻掑敤濡炪倖鍔曠粔顕€寮查悩鑼殾婵炲棙鎸告导鐘绘煕閺囥劌澧柛鎾跺厴濮婅櫣绱掑Ο鑲╃厾闂佹悶鍔庨弲顐⑽ｉ幇顑芥斀閻庯綆鍋嗛崝鍫曟⒑閸撹尙鍘涢柛鐘崇墱閺侇噣骞庨懞銉㈡嫼闂佸湱绮敮鐐茬摥婵＄偑鍊ч梽鍕偂閳ュ磭鏆︽慨姗嗗厴濡插牊淇婇婵嗕汗濠㈣泛瀚板娲箰鎼达絺妲堥梺缁橆殔閿曨亪骞冨Δ鍜佹晢濞达絽鎽滅粣鐐烘偡濠婂啯鍞夐柕鍥ㄥ姈缁楃喖鍩€椤掆偓閻ｇ兘鏁撻悩鑼€為梺闈涱焾閸ㄨ绂嶉崜褎鍠愰柟杈剧畱缁€鍌涙叏濡炶浜鹃梺?
      const currentDtf = new Intl.DateTimeFormat('en-US', {
          timeZone: globalTimezone,
          hour12: false,
          year: 'numeric', month: '2-digit', day: '2-digit'
      });
      // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔荤暗濞存粌缍婇弻鐔煎箚瑜嶉弳杈ㄣ亜閵堝懏鍤囬柡宀嬬節瀹曟﹢顢橀悢鎭掆偓鎰版煟韫囨挻绂嬮柛銊ョ埣楠炲棝宕橀鑲╊槹濡炪倖鍔戦崹濠氭晬閺囩喓绡€闁靛骏绲介悡鎰磼椤旇偐孝妞ゎ亜鍟村畷鎺楁倷缁瀚介梺璇插缁嬫帡鏁嬮梺缁樻尭閻楁捇寮婚妸銉㈡婵☆垳鍘ч。鍝勵渻閵堝繘妾柣鎿勭節楠炲啯绂掔€Ｑ€鍋撻敃鍌氱闁哄啫鍋嗗Σ?
      const currentParts = currentDtf.formatToParts(currentTime);
      const getCurrent = type => Number(currentParts.find(x => x.type === type).value);
      const currentDateInTimezone = Date.UTC(getCurrent('year'), getCurrent('month') - 1, getCurrent('day'), 0, 0, 0);

      const displayDtf = new Intl.DateTimeFormat('zh-CN', {
        timeZone: globalTimezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });

      // 婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎?DocumentFragment 闂備礁鎼ˇ顐﹀疾濠婂懐鐭欓柡宥庡幑閳ь兛绶氶獮瀣晝閳ь剛绮婚妷褎鍠愰柣妤€鐗嗙粭鎺撶箾閸涱偄鈧繈寮婚悢铏圭＜婵☆垵娅ｉ悷銊╂⒑閸涘﹦鎳冩俊顐ｇ箞瀵偄顓奸崶锔藉媰闂佽姤锚椤︿即顢旈敓鐘崇厽闊洦鎸剧粻鏌ユ煕閵娿儲鍋ュ┑鈥崇摠瀵板嫰骞囬褎顥堥梻渚€娼х换鍫ュ磹閺囩偐鏋嶉柕蹇嬪灮绾捐棄霉閿濆洦顏熼柛蹇ｅ墰缁辨帗娼忛妸褎鍣紓渚囧枟濮婂骞忛悩璇茬闁硅鍋呴〃鍫㈡閹烘绫嶉柟瀛樼箘娴狀參姊洪柅鐐茶嫰閸旑垶鏌涢埄鍐炬當妤犵偛顑夊铏圭矙鐠恒劎顔夋繝鐢靛仜閿曨亜顕ｉ锔绘晣闁靛繆鍓濆▍?
      const fragment = document.createDocumentFragment();

      filtered.forEach(subscription => {
        const row = document.createElement('tr');
        row.className = subscription.isActive === false ? 'hover:bg-gray-50 bg-gray-100' : 'hover:bg-gray-50';

        const calendarTypeHtml = subscription.useLunar
          ? '<div class="text-xs text-purple-600 mt-1">闂傚倷绀侀幖顐﹀疮閵娾晛纾块柛妤冨剱閸熷懘鏌ゆ慨鎰偓妤冧焊閻㈠憡鍋ｉ柛銉簻閻ㄦ椽鏌嶈閸撴盯宕楀鈧顐㈩吋閸滀焦鍍靛銈嗗坊閸嬫捇鏌￠崨顓熷仴闁?/div>'
          : '<div class="text-xs text-gray-600 mt-1">闂傚倷绀侀幖顐﹀疮閵娾晛纾块柛妤冨剱閸熷懘鏌ゆ慨鎰偓妤冧焊閻㈠憡鍋ｉ柛銉簻閻ㄦ椽鏌嶈閸撴盯宕楀鈧顐㈩吋閸滀焦鍍靛銈嗗坊閸嬫挾鎲搁弶鎸庮棦闁?/div>';

        const expiryDate = new Date(subscription.expiryDate);
        
        // 闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晛鈹戦悩瀹犲缂佲偓閸℃稒鐓熸俊銈傚亾闁绘锕畷娲磼濮樿偐鍞甸梺鎼炲妽缁嬫帒鈻嶉崱娑欑厸?
        const expiryParts = currentDtf.formatToParts(expiryDate);
        const getExpiry = type => Number(expiryParts.find(x => x.type === type).value);
        const expiryDateInTimezone = Date.UTC(getExpiry('year'), getExpiry('month') - 1, getExpiry('day'), 0, 0, 0);

        const daysDiff = Math.round((expiryDateInTimezone - currentDateInTimezone) / (1000 * 60 * 60 * 24));
        const diffMs = expiryDate.getTime() - currentTime.getTime();
        const diffHours = diffMs / (1000 * 60 * 60);

        const reminder = getReminderSettings(subscription);
        const isSoon = reminder.unit === 'hour'
          ? diffHours >= 0 && diffHours <= reminder.value
          : daysDiff >= 0 && daysDiff <= reminder.value;

        let statusHtml = '';
        if (!subscription.isActive) {
          statusHtml = '<span class="px-2 py-1 text-xs font-medium rounded-full text-white bg-gray-500"><i class="fas fa-pause-circle mr-1"></i>闂佽娴烽幊鎾诲箟闄囬妵鎰板礃閳哄喚娴勯梺缁橆焽缁垶宕?/span>';
        } else if (daysDiff < 0) {
          statusHtml = '<span class="px-2 py-1 text-xs font-medium rounded-full text-white bg-red-500"><i class="fas fa-exclamation-circle mr-1"></i>闂佽姘﹂～澶愭偤閺囩姳鐒婃い蹇撴瀹曟煡鏌涢幇闈涙灈閻?/span>';
        } else if (isSoon) {
          statusHtml = '<span class="px-2 py-1 text-xs font-medium rounded-full text-white bg-yellow-500"><i class="fas fa-exclamation-triangle mr-1"></i>闂傚倷绀侀幉锟犮€冮崨鏉戠柈闁秆勵殕閸庡秹鏌曡箛瀣偓鏇犵矆閸℃稒鐓熸俊銈傚亾闁绘锕畷?/span>';
        } else {
          statusHtml = '<span class="px-2 py-1 text-xs font-medium rounded-full text-white bg-green-500"><i class="fas fa-check-circle mr-1"></i>濠电姵顔栭崰妤冩崲閹邦喖绶ゅù鐘差儐閸?/span>';
        }

        let periodText = '';
        if (subscription.periodValue && subscription.periodUnit) {
          const unitMap = { day: '婵?, month: '闂?, year: '濠? };
          periodText = subscription.periodValue + ' ' + (unitMap[subscription.periodUnit] || subscription.periodUnit);
        }

        const autoRenewIcon = subscription.autoRenew !== false
          ? '<i class="fas fa-sync-alt text-blue-500 mr-1" title="闂傚倷鑳堕崢褔銆冩惔銏㈩洸婵犲﹤瀚崣蹇涙煃閸濆嫬鏆熺痪鎯у悑閵囧嫰骞橀娑辨綉闂?></i>'
          : '<i class="fas fa-ban text-gray-400 mr-1" title="婵犵數鍋為崹鍫曞箰閸濄儳鐭撻柣鎴ｆ閸氳绻濇繝鍌滃缂佲偓婢舵劖鐓忓┑鐐戝啯鍣洪柡鍡曞嵆閺?></i>';

        let lunarExpiryText = '';
        let startLunarText = '';
        
        // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懘鏌ゆ慨鎰偓鏍ㄥ垔婵傚憡鐓ユ繛鎴灻顐︽煛閸♀晛澧撮柡灞剧☉閳诲骸螣閸︻厾娉挎繝鐢靛Л閸嬫挻銇勮箛鎾跺妞ゃ儱妫濋弻宥堫檨闁告挻鐩獮澶愭偋閸喎顎撻柣鐔哥懃鐎氬嘲危椤栫偞鈷戦柛锔诲幘閹虫鏌涢埦鈧弲婊堝棘閳ь剟姊绘担鐟邦嚋缂佸鍨剁缓浠嬪籍閸屾粎鐣堕梺鍝勭▉閸嬪棙绋夊澶嬬厓鐟滄粓宕滈悢椋庢殾闁绘顕ч崘鈧銈嗘尰缁嬫垶绂嶆ィ鍐╃厸闁告洦鍋嗙粻鎶芥偨?
        if (showLunar) {
          const getLunarParts = (dateStr) => {
            if (!dateStr) return null;
            const datePart = dateStr.split('T')[0]; 
            const parts = datePart.split('-');
            if (parts.length !== 3) return null;
            return {
              y: parseInt(parts[0], 10),
              m: parseInt(parts[1], 10),
              d: parseInt(parts[2], 10)
            };
          };

          const expiryParts = getLunarParts(subscription.expiryDate);
          if (expiryParts) {
             const lunarExpiry = lunarCalendar.solar2lunar(expiryParts.y, expiryParts.m, expiryParts.d);
             lunarExpiryText = lunarExpiry ? lunarExpiry.fullStr : '';
          }

          if (subscription.startDate) {
            const startParts = getLunarParts(subscription.startDate);
            if (startParts) {
               const lunarStart = lunarCalendar.solar2lunar(startParts.y, startParts.m, startParts.d);
               startLunarText = lunarStart ? lunarStart.fullStr : '';
            }
          }
        }

        let notesHtml = '';
        if (subscription.notes) {
          const notes = subscription.notes;
          if (notes.length > 50) {
            const truncatedNotes = notes.substring(0, 50) + '...';
            notesHtml = '<div class="notes-container">' +
              '<div class="notes-text text-xs text-gray-500" data-full-notes="' + notes.replace(/"/g, '&quot;') + '">' +
                truncatedNotes +
              '</div>' +
              '<div class="notes-tooltip"></div>' +
            '</div>';
          } else {
            notesHtml = '<div class="text-xs text-gray-500">' + notes + '</div>';
          }
        }

        // 闂傚倷绀侀幖顐︻敄閸涱垪鍋撳顐㈠祮闁糕斁鍋撳銈嗗笒閸婄鈻撻悜绯揕闂備浇顕х€涒晝绮欓幒妞尖偓鍐醇閵夘喗鏅炴繛杈剧到濠€閬嶅煝?(闂傚倷绀侀幉锟犲垂閻㈠灚宕查柟鎵閸庡秵銇勯弽銊с€掓い鈺傜叀閺屾盯鍩勯崘鐐暥濠殿噯绲鹃崝娆撳蓟閳╁啯濯撮柣鐔煎亰閳ь剚绮撻弻锝夊Ω瑜嶉弸娑㈡煙?
        const nameHtml = createHoverText(subscription.name, 20, 'text-sm font-medium text-gray-900');
        const typeHtml = createHoverText(subscription.customType || '闂傚倷鑳堕…鍫㈡崲閹存繐鑰块柛锔诲幖閸?, 15, 'text-sm text-gray-900');
        const periodHtml = periodText ? createHoverText('闂傚倷绀侀幉锛勭矙韫囨稑绀夌€广儱鎷戦懓? ' + periodText, 20, 'text-xs text-gray-500 mt-1') : '';
        const modeLabel = (subscription.subscriptionMode === 'reset') ? '闂傚倷绀侀幉锛勬暜閻愬瓨娅犳俊銈傚亾闁挎洏鍨介弫鎾绘偐瀹曞洤甯撻柣搴＄畭閸庡崬煤閵娾晛鍑? : '闂佽娴烽弫濠氬磻婵犲啰顩查柣鎰瀹撲線鏌涢埄鍐噭濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏?;
        const modeIconClass = (subscription.subscriptionMode === 'reset') ? 'fa-hourglass-end' : 'fa-sync';
        const modeColorClass = (subscription.subscriptionMode === 'reset') ? 'text-orange-500' : 'text-blue-500';
        const modeHtml = '<div class="text-xs ' + modeColorClass + ' mt-1"><i class="fas ' + modeIconClass + ' mr-1"></i>' + modeLabel + '</div>';

        const categoryTokens = normalizeCategoryTokens(subscription.category);
        const categoryHtml = categoryTokens.length
          ? '<div class="flex flex-wrap gap-2 mt-2">' + categoryTokens.map(cat =>
              '<span class="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-xs rounded-full"><i class="fas fa-tag mr-1"></i>' + cat + '</span>'
            ).join('') + '</div>'
          : '';

        // 婵犵數濮伴崹鐓庘枖濞戞氨鐭撻柛顐ｆ礀閺嬩線鏌曢崼婵囶棞缂佸墎鍋ら弻鈥愁吋鎼粹€崇闂佸憡鏌ｉ崕鐢稿蓟?format 闂備浇顕уù鐑藉极閹间降鈧焦绻濋崶銊ョ樁?
        const expiryDateText = displayDtf.format(new Date(subscription.expiryDate));
        const lunarHtml = lunarExpiryText ? createHoverText('闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸? ' + lunarExpiryText, 25, 'text-xs text-blue-600 mt-1') : '';

        let daysLeftText = '';
        if (diffMs < 0) {
          const absDays = Math.abs(daysDiff);
          if (absDays >= 1) {
            daysLeftText = '闂佽姘﹂～澶愭偤閺囩姳鐒婃い蹇撴瀹曟煡鏌涢幇闈涙灈閻? + absDays + '婵?;
          } else {
            const absHours = Math.ceil(Math.abs(diffHours));
            daysLeftText = '闂佽姘﹂～澶愭偤閺囩姳鐒婃い蹇撴瀹曟煡鏌涢幇闈涙灈閻? + absHours + '闂備浇顕х换鎰崲閹邦喗宕查柟瀛樼箥濞?;
          }
        } else if (daysDiff >= 1) {
          daysLeftText = '闂備礁鎼ˇ顐﹀疾濠婂牊鏅┑? + daysDiff + '婵?;
        } else {
          const hoursLeft = Math.max(0, Math.ceil(diffHours));
          daysLeftText = hoursLeft > 0 ? '缂?' + hoursLeft + ' 闂備浇顕х换鎰崲閹邦喗宕查柟瀛樼箥濞撳鏌涘畝鈧崑娑氭喆閿曞倸绠圭紒顔煎帨閸嬫挸鐣烽崶褍绗撻梻? : '闂傚倷绀侀幉锟犮€冮崨鏉戠柈闁秆勵殕閸庡秹鏌曡箛瀣偓鏇犵矆閸℃稒鐓熸俊銈傚亾闁绘锕畷?;
        }

        const startDateText = subscription.startDate
          ? '闂佽瀛╅鏍窗閹烘纾婚柟鐐灱閺€? ' + displayDtf.format(new Date(subscription.startDate)) + (startLunarText ? ' (' + startLunarText + ')' : '')
          : '';
        const startDateHtml = startDateText ? createHoverText(startDateText, 30, 'text-xs text-gray-500 mt-1') : '';

        const reminderExtra = reminder.value === 0
          ? '<div class="text-xs text-gray-500 mt-1">婵犵數鍋涢顓熸叏閹绢喖绠犻幖娣妼閺勩儳鈧厜鍋撻柛鏇ㄥ亜閻濇﹢姊虹紒妯荤叆闁硅绻濊棟鐟滄棃寮婚悢铏圭＜婵☆垰鎼～鎺楁⒑?/div>'
          : (reminder.unit === 'hour' ? '<div class="text-xs text-gray-500 mt-1">闂備浇顕х换鎰崲閹邦喗宕查柟瀛樼箥濞撳鏌涚仦鍓х煂婵☆偒鍨抽幉鍛婃償閵堝啩姹楁繛鎾村焹閸嬫捇鏌?/div>' : '');
        const reminderHtml = '<div><i class="fas fa-bell mr-1"></i>' + reminder.displayText + '</div>' + reminderExtra;

        row.innerHTML =
          '<td data-label="闂傚倷绀侀幉锟犳嚌閸撗呯煋闁诡垱澹嬮崣? class="px-4 py-3"><div class="td-content-wrapper">' +
            nameHtml +
            notesHtml +
          '</div></td>' +
          '<td data-label="缂傚倸鍊风欢锟犲磻婢舵劦鏁嬬憸鏃堝箖? class="px-4 py-3"><div class="td-content-wrapper space-y-1">' +
            '<div class="flex items-center gap-1">' +
              '<i class="fas fa-layer-group text-gray-400"></i>' +
              typeHtml +
            '</div>' +
            (periodHtml ? '<div class="flex items-center gap-1">' + autoRenewIcon + periodHtml + '</div>' : '') +
            modeHtml +
            categoryHtml +
            calendarTypeHtml +
          '</div></td>' +
          '<td data-label="闂傚倷绀侀幉锛勬暜閻愬瓨娅犳俊銈傚亾闁? class="px-4 py-3"><div class="td-content-wrapper">' +
            '<div class="text-sm text-gray-900">' + expiryDateText + '</div>' +
            lunarHtml +
            '<div class="text-xs text-gray-500 mt-1">' + daysLeftText + '</div>' +
            startDateHtml +
          '</div></td>' +
          '<td data-label="闂傚倸鍊风粈浣割嚕閸洖鍨傞柛褎顦? class="px-4 py-3"><div class="td-content-wrapper">' +
            '<span class="text-xs text-gray-400">闂傚倷绀侀幖顐︽偋濠婂嫮顩查柨婵嗩樈閺佸﹪鏌￠崶鈺佇ョ痪?</span>' +
          '</div></td>' +
          '<td data-label="闂傚倷绀佸﹢杈╁垝椤栫偛绀夋繛鍡樻尭閻? class="px-4 py-3"><div class="td-content-wrapper">' +
            reminderHtml +
          '</div></td>' +
          '<td data-label="闂傚倷鑳剁划顖炩€﹂崼銉ユ槬闁哄稁鍘奸悞? class="px-4 py-3"><div class="td-content-wrapper">' + statusHtml + '</div></td>' +
          '<td data-label="闂傚倷鑳堕幊鎾绘倶濠靛牏鐭撶€规洖娲ㄧ粈? class="px-4 py-3">' +
            '<div class="action-buttons-wrapper">' +
              '<button class="edit btn-primary text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '"><i class="fas fa-edit mr-1"></i>缂傚倸鍊搁崐鎼佸磹瑜版帗鍋嬮柣鎰仛椤?/button>' +
              '<button class="view-history bg-purple-500 hover:bg-purple-600 text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '" title="闂傚倷绀侀幖顐ゆ偖椤愶箑纾块柛鎰嚋閼板潡鏌涘☉娆愮稇缂備讲鏅滈妵鍕冀閵娧勫櫘闁汇埄鍨遍惄顖炲蓟濞戞鐔兼倻濮楀棙顥ｉ柣?><i class="fas fa-history mr-1"></i>闂傚倷绀侀幉锟犳晪濠碘槅鍋呴〃澶愬Φ?/button>' +
              '<button class="test-notify btn-info text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '"><i class="fas fa-paper-plane mr-1"></i>濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸?/button>' +
              '<button class="renew-now btn-success text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '" title="缂傚倸鍊烽悞锕傚蓟閵娾晩鏁勯柛娑卞幘閺嗐倝鏌涢埄鍐噮缁炬儳鍚嬮妵鍕箻椤栨侗娼戦梺鍛婅壘閸婃悂鍩ユ径鎰妞ゆ牗鐭竟鏇炩攽閻愭潙鐏﹂柟灏栨櫆缁傚秴顭ㄩ崼婵堢枃闂佺硶鍓濈粙鎴犫偓?><i class="fas fa-sync-alt mr-1"></i>缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓氶妵?/button>' +
              '<button class="delete btn-danger text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '"><i class="fas fa-trash-alt mr-1"></i>闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换?/button>' +
              (subscription.isActive
                ? '<button class="toggle-status btn-warning text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '" data-action="deactivate"><i class="fas fa-pause-circle mr-1"></i>闂傚倷鑳堕…鍫ヮ敄閸℃瑥鍨濋幖娣妼閺?/button>'
                : '<button class="toggle-status btn-success text-white px-2 py-1 rounded text-xs whitespace-nowrap" data-id="' + subscription.id + '" data-action="activate"><i class="fas fa-play-circle mr-1"></i>闂傚倷绀侀幉锟犲礄瑜版帒鍨傞柟鎯版閺?/button>') +
            '</div>' +
          '</td>';

        fragment.appendChild(row);
      });

      tbody.appendChild(fragment);
      document.querySelectorAll('.edit').forEach(button => {
        button.addEventListener('click', editSubscription);
      });

      document.querySelectorAll('.delete').forEach(button => {
        button.addEventListener('click', deleteSubscription);
      });

      document.querySelectorAll('.toggle-status').forEach(button => {
        button.addEventListener('click', toggleSubscriptionStatus);
      });

      document.querySelectorAll('.test-notify').forEach(button => {
        button.addEventListener('click', testSubscriptionNotification);
      });

      document.querySelectorAll('.renew-now').forEach(button => {
        button.addEventListener('click', renewSubscriptionNow);
      });

      document.querySelectorAll('.view-history').forEach(button => {
        button.addEventListener('click', viewPaymentHistory);
      });

      if (window.matchMedia('(hover: hover)').matches) {
          attachHoverListeners();
      }
    }

    const searchInput = document.getElementById('searchKeyword');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(() => renderSubscriptionTable(), 200);
      });
    }

    const categorySelect = document.getElementById('categoryFilter');
    if (categorySelect) {
      categorySelect.addEventListener('change', () => renderSubscriptionTable());
    }

    const modeSelect = document.getElementById('modeFilter');
    if (modeSelect) {
      modeSelect.addEventListener('change', () => renderSubscriptionTable());
    }

    // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂佺姰鍎甸弻宥堫檨闁告挾鍠庨锝夊垂椤愩垻绐為柟鍏兼儗閸犳牠骞冮崨瀛樷拻闁稿本鑹鹃弳娆撴煙閸愭煡鍙勯柟宕囧枛閹垽鎮℃惔锝庡敹濠电姰鍨煎▔娑㈡晝閵堝鍋傞柛宀€鍋為悡娑㈡煕椤愮姴鐏╅柡瀣灦娣囧﹪鎮欓幓鎺嗗亾閸噮娼栭柤濮愬€愰崑鎾斥槈濞咁収浜炵划顓㈠箻鐠囪尙顔?
    async function loadSubscriptions(showLoading = true) {
      try {
        const listShowLunar = document.getElementById('listShowLunar');
        const saved = localStorage.getItem('showLunar');
        if (listShowLunar) {
          if (saved !== null) {
            listShowLunar.checked = saved === 'true';
          } else {
            listShowLunar.checked = true;
          }
        }

        const tbody = document.getElementById('subscriptionsBody');
        if (tbody && showLoading) {
          tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4"><i class="fas fa-spinner fa-spin mr-2"></i>闂傚倷绀侀幉鈥愁潖缂佹ɑ鍙忛柟顖ｇ亹瑜版帒鐐婇柕濞р偓閺?..</td></tr>';
        }

        const response = await fetch('/api/subscriptions');
        const data = await response.json();

        subscriptionsCache = Array.isArray(data) ? data : [];
        populateCategoryFilter(subscriptionsCache);
        renderSubscriptionTable();
      } catch (error) {
        console.error('闂傚倷绀侀幉鈥愁潖缂佹ɑ鍙忛柟顖ｇ亹瑜版帒鐐婇柍鍝勫€搁娑㈡⒑闂堟稓绠為柛濠冪墵閿濈偞寰勬繝搴ｅ數闂佽鍨辨竟鍡欒姳閸ф鍋?', error);
        const tbody = document.getElementById('subscriptionsBody');
        if (tbody) {
          tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-red-500"><i class="fas fa-exclamation-circle mr-2"></i>闂傚倷绀侀幉鈥愁潖缂佹ɑ鍙忛柟顖ｇ亹瑜版帒鐐婇柕濞垮劤缁愮偤鏌℃径濠勫⒈闁稿顦抽·鍌炴⒒娴ｇ懓顕滅紒瀣灴閹本绗熼埀顒勩€佸棰濇晢闁告洦鍋嗛ˇ顐︽⒒娴ｅ摜浠㈡い鎴濇閹繝鍩€椤掍椒绻嗛柣鎰典簻閳ь剚顨婂顐ゆ嫚瀹割喚鍔锋繛瀵稿帶閻°劑鎮￠崒婧惧亾楠炲灝鍔氶柣妤€绻愬嵄?/td></tr>';
        }
        showToast('闂傚倷绀侀幉鈥愁潖缂佹ɑ鍙忛柟顖ｇ亹瑜版帒鐐婇柍鍝勫€搁娑㈡⒑闂堟稓绠為柛濠冪墵閿濈偞寰勯幇顓犲幈闂佸湱鍎ら幖鈺佲枔濞嗘挻鐓忛柛鈩冾殔閺嗙偟鈧灚婢樼€氼厼顭囪箛娑辨晝闁?, 'error');
      }
    }
    
    async function testSubscriptionNotification(e) {
        const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
        const id = button.dataset.id;
        const originalContent = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>';
        button.disabled = true;

        try {
            const response = await fetch('/api/subscriptions/' + id + '/test-notify', { method: 'POST' });
            const result = await response.json();
            if (result.success) {
                showToast(result.message || '濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑鎾绘煟鎼达絾鍤€闁圭寽銈冧汗闁告劦鍘规禍褰掓煕瀹€鈧崑鐐烘倿?, 'success');
            } else {
                showToast(result.message || '濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑鎾绘⒒娴ｅ憡鍟為柣鐕傜畵瀹曞綊宕稿Δ鈧悞鍨亜閹达絾纭舵い锔肩畵閺屾洟宕堕妸銉т患闂?, 'error');
            }
        } catch (error) {
            console.error('濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑鎾斥攽閻橆喖鐏柛搴ゅ亹閸掓帡宕滆閸?', error);
            showToast('闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭堕柛鏂跨Ф缁辨帗鎷呴崜鎻掓闂佸綊顥撴繛鈧€殿喗鎸抽崺妤呭煛娴ｅ嘲顥氭繝娈垮枟椤牊绂嶉鍕煑闁逞屽墴濮婃椽宕崟顐ｆ濠电偛顦扮粙鏍Φ閹版澘纾奸柣鎰綑娴犳椽姊虹紒妯荤叆闁告艾顑夊鏌ュ煛閸涱喖浠?, 'error');
        } finally {
            button.innerHTML = originalContent;
            button.disabled = false;
        }
    }

    async function renewSubscriptionNow(e) {
        const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
        const id = button.dataset.id;

        try {
            const response = await fetch('/api/subscriptions/' + id);
            const subscription = await response.json();
            showRenewFormModal(subscription);
        } catch (error) {
            console.error('闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷銏℃珕濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏濠㈣泛顬芥惔銊ョ倞闁挎繂鎳庨埛澶嬬箾鐎电甯堕柟鍐茬箰椤曘儵宕熼浣虹Ф濡炪倖鍔戦崕?', error);
            showToast('闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷銏℃珕濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏濠㈣泛顬芥惔銊ョ倞闁挎繂鎳庨埛澶嬬箾鐎电甯堕柟铏锝夘敊閻愵剙纾梺鍛婄箓鐎氼喖鐣濆☉銏♀拺婵懓娲ら悘顕€鏌涢悩宕囧⒌鐎殿噮鍋呯换婵嬪礋椤掆偓閻?, 'error');
        }
    }

    function showRenewFormModal(subscription) {
        const today = new Date().toISOString().split('T')[0];
        
        // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔荤暗濞存粌缍婇弻鐔煎箚瑜嶉弳杈ㄣ亜閵堝懏鍤囬柡灞剧洴楠炴帡寮▎鐐瘔婵犵數濮崑鎾绘煥閻斿搫孝缂侇偄绉归弻鏇熺珶椤栨艾顏柡鍡欏█濮婃椽宕崟顐患婵犫拃鍌滅煓濠碉繝娼ч～婵堟崉閻戞﹩妫熼梻浣规偠閸庮垶宕濆澶婄?
        let currentExpiryDisplay = '闂?;
        if (subscription.expiryDate) {
            const datePart = subscription.expiryDate.split('T')[0];
            currentExpiryDisplay = datePart;
            if (subscription.useLunar) {
                try {
                    const parts = datePart.split('-');
                    const y = parseInt(parts[0], 10);
                    const m = parseInt(parts[1], 10);
                    const d = parseInt(parts[2], 10);
                    const lunarObj = lunarCalendar.solar2lunar(y, m, d);
                    if (lunarObj) {
                        currentExpiryDisplay += ' (闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸? ' + lunarObj.fullStr + ')';
                    }
                } catch (e) {
                    console.error('闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懘鏌ゆ慨鎰偓鏍ㄥ垔婵傚憡鐓ユ繛鎴灻顐︽煛閸♀晛澧い顓炴健楠炲棝骞嶉鍓у嫎闂?, e);
                }
            }
        }

        
        const lunarBadge = subscription.useLunar ? 
            '<span class="text-sm bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full border border-purple-200 shrink-0">闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲鐎瑰憡绻堥弻鏇熺節韫囨稒顎嶉梺?/span>' : '';

        // 闂傚倷绀侀幖顐︻敄閸涱垪鍋撳鐓庡缂?Modal HTML
        const modalHtml = 
            '<div id="renewFormModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" onclick="closeRenewFormModal(event)">' +
            '    <div class="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white" onclick="event.stopPropagation()">' +
            '        <div class="flex justify-between items-center pb-3 border-b">' +
            '            <h3 class="text-xl font-semibold text-gray-900">' +
            '                <i class="fas fa-sync-alt mr-2"></i>闂傚倷绀佺紞濠傤焽瑜旈、鏍川椤旇棄寮块梺鍐叉惈閸熸壆澹曢崗绗轰簻闁圭虎鍨遍～濠囨煕?- ' + subscription.name +
            '            </h3>' +
            '            <button onclick="closeRenewFormModal()" class="text-gray-400 hover:text-gray-500">' +
            '                <i class="fas fa-times text-2xl"></i>' +
            '            </button>' +
            '        </div>' +
            '' +
            '        <form id="renewForm" class="mt-4 space-y-4">' +
            '            <div>' +
            '                <label class="block text-sm font-medium text-gray-700 mb-1">闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶寮婚敓鐘茬闁挎洍鍋撻柛鏃€绮嶇换婵嬪焵?/label>' +
            '                <input type="date" id="renewPaymentDate" value="' + today + '"' +
            '                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">' +
            '            </div>' +
            '' +
            '' +
            '            <div>' +
            '                <div class="flex justify-between items-center mb-1">' +
            '                    <label class="block text-sm font-medium text-gray-700">缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓氶妵鍕箻瀹曞洨楔閻庤娲忛崝鎴炰繆閹间焦鏅滈柦妯侯槺閸旑垶姊?/label>' +
            '                    ' + lunarBadge + 
            '                </div>' +
            '                <div class="flex items-center space-x-2">' +
            '                    <input type="number" id="renewPeriodMultiplier" value="1" min="1" max="120"' +
            '                           class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"' +
            '                           oninput="updateNewExpiryPreview()">' +
            '                    <span class="text-gray-600">婵?/span>' + 
            '                </div>' +
            '                <p class="mt-1 text-xs text-gray-500">婵犵數鍋為崹鍫曞箰閹绢喖纾婚柟鎯ь嚟缁犻箖鏌涢垾宕囩濠⒀勭叀閺屽秷顧侀柛搴㈡倐瀹曘劑顢涘☉娆愮槥闂備浇宕垫慨鎶芥⒔瀹ュ鍨傜憸鐗堝吹閸ヮ剙绠伴幖杈剧岛閺嬫牕顪冮妶鍛閻庢凹鍙冨畷鎶筋敍閻愬鍘搁梺鍓插亖閸ㄧ懓鈻嶉幇顔剧＜閺夊牄鍔庨幊鍕?2婵犵數鍋為崹鍫曞箹閳哄倻顩叉繝闈涙４閼板潡鏌嶈閸撶喖寮?/p>' +
            '            </div>' +
            '' +
            '            <div class="bg-blue-50 rounded-lg p-4 mb-4">' +
            '                <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-3 sm:mb-2">' +
            '                    <span class="text-gray-500 text-sm shrink-0">闂佽崵鍠愮划搴㈡櫠濡ゅ懎绠伴柛娑橈攻濞呯娀鏌ｅΟ娆惧殭缂佲偓閸℃稒鐓熸俊銈傚亾闁绘锕畷?</span>' +
            '                    <span class="font-medium text-gray-900 text-sm break-words">' + currentExpiryDisplay + '</span>' +
            '                </div>' +
            '                <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">' +
            '                    <span class="text-gray-500 text-sm shrink-0">闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐎规洖鎼悾婵嬪礋椤愩垻褰夐梻浣虹帛閺屻劑骞夐敓鐘虫櫖?</span>' +
            '                    <span class="font-medium text-blue-600 text-sm break-words" id="newExpiryPreview">闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晝绱撴担璇＄劷闁?..</span>' +
            '                </div>' +
            '            </div>' +
            '' +
            '            <div>' +
            '                <label class="block text-sm font-medium text-gray-700 mb-1">婵犵數濮伴崹鐓庘枖濞戞◤娲晝閸屾碍鐎?(闂傚倷绀侀幉锟犳偡椤栫偛鍨傞柛顐ｆ礀閻?</label>' +
            '                <input type="text" id="renewNote" placeholder="婵犵數鍋為幐濠氭嚌妤ｅ喚鏁勯柛娑欑暘閳ь剙鎳撻ˇ褰掓煛娴ｅ摜孝妞ゎ偅绻堥、妤呭焵椤掑倵鍋撻敐鍌氫壕闂備胶顢婃竟鍫ュ箵椤忓棛纾芥慨妯块哺椤洘銇勯幘鍗炵仼缂佺姵宀搁弻锝咁潨閸℃鐏€闂佺顑嗛幐濠氬箯閸涱噮妲归幖杈剧磿閻ｉ箖姊绘担鍛婃儓缂佸鏀辩粩鐔煎醇閵夛箑鍓梺缁樻⒒閸樠囧几?' +
            '                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">' +
            '            </div>' +
            '' +
            '            <div class="flex justify-end space-x-3 pt-3">' +
            '                <button type="button" onclick="closeRenewFormModal()"' +
            '                        class="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md">' +
            '                    闂傚倷绀侀幉锟犳偡閿曞倹鍋嬫俊銈呭暟閻? +
            '                </button>' +
            '                <button type="submit" id="confirmRenewBtn"' +
            '                        class="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md">' +
            '                    <i class="fas fa-check mr-1"></i>缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楁繛鎴欏焺閺佸洭鏌ゆ慨鎰偓妤冨閸忕浜滈柟缁㈠灡椤﹪鏌? +
            '                </button>' +
            '            </div>' +
            '        </form>' +
            '    </div>' +
            '</div>';

        document.body.insertAdjacentHTML('beforeend', modalHtml);
        document.getElementById('renewForm').dataset.subscriptionId = subscription.id;
        document.getElementById('renewForm').dataset.subscriptionData = JSON.stringify(subscription);
        updateNewExpiryPreview();
        document.getElementById('renewForm').addEventListener('submit', handleRenewFormSubmit);
        document.getElementById('renewPeriodMultiplier').addEventListener('input', updateNewExpiryPreview);
    }

    function updateNewExpiryPreview() {
        const form = document.getElementById('renewForm');
        if (!form) return;

        const subscription = JSON.parse(form.dataset.subscriptionData);
        const multiplier = parseInt(document.getElementById('renewPeriodMultiplier').value) || 1;

        // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎闁哄嫨鍎甸弻娑樷攽閸℃浠煎┑鐐叉噺閻熲晠寮婚敓鐘茬闁挎洍鍋撻柛鏃€绮嶇换婵嬪焵椤掑嫭鏅搁柣妯挎珪濞呮牠鎮楅崗澶婁壕闂佸憡娲︽禍鐐垫濮樿埖鈷戠紒瀣硶缁犳壆绱掓径搴㈢【閻撱倝鏌涜椤ㄥ懐绮?new Date() 闂傚倷鐒﹂惇褰掑礉瀹€鈧埀顒佸嚬閸樺ジ鈥旈崘顔肩＜闁绘劘灏欓ˇ鍗炩攽閻愬弶鈻曞ù婊勭箞閺佸秹寮介‖?
        const getDateParts = (dateStr) => {
            if (!dateStr) return { year: 2024, month: 1, day: 1 };
            const part = dateStr.split('T')[0];
            const parts = part.split('-');
            return {
                year: parseInt(parts[0], 10),
                month: parseInt(parts[1], 10),
                day: parseInt(parts[2], 10)
            };
        };

        const parts = getDateParts(subscription.expiryDate);
        
        if (subscription.useLunar) {
            try {
                // 1. 闂備礁鎼ˇ閬嶅磿閹版澘绀傛繛鎴炵鐎氬鏌ｉ弮鍌氬付缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝箖濡ゅ懏鍋ㄦ繛鍫熷閺侇垶姊?
                let lunar = lunarCalendar.solar2lunar(parts.year, parts.month, parts.day);
                
                if (lunar) {
                    // 2. 闂佽娴烽弫濠氬磻婵犲啰顩查柣鎰瀹撲線鏌涢埄鍐炬▔閹艰揪绲剧€氭岸鏌熺紒妯轰刊婵炲ジ浜跺娲川婵犲嫧妫ㄩ梺鍛婃煥缁夋挳鏁?
                    let nextLunar = lunar;
                    for(let i = 0; i < multiplier; i++) {
                        nextLunar = lunarBiz.addLunarPeriod(nextLunar, subscription.periodValue, subscription.periodUnit);
                    }
                    
                    // 3. 闂備礁鎼ˇ閬嶅磿閹版澘绀堟繛鍡楃贩濞差亜鍐€妞ゆ挾鍋熼ˇ褍顪冮妶鍡楀潑闁稿鎸鹃埀?
                    const solar = lunarBiz.lunar2solar(nextLunar);
                    
                    // 闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柛顐ｆ礀绾惧鏌ㄥ┑鍡╂Ч闁哄拋鍓氶幈銊ノ熼崸妤€鎽甸梺鍝勬缁绘﹢骞冪憴鍕懝濠电姴瀚敍鐔兼⒑娴兼瑧鍒版い顓炲槻閻ｅ嘲鈻庨幘瀛樺劒闁荤喐鐟ョ€氼噣寮抽悩缁樷拺缂佸瀵х粋瀣煕閹惧鎳冩い鏂跨箲缁绘繂顫濋鍌滄綁闂備線娼ч¨鈧梻鍕瀹曟椽宕掗悙绮规嫼闂佸湱绮敮鐐寸墡闂備礁鎼懟顖炴晝椤忓牆绠犻柕蹇曞Х閺嗗鏌℃径搴㈢《闁诡喖銈搁弻锝嗘償閿濆棗娈岄梺鍝勭墱閸撶喎顕ｉ幎鑺ユ櫜濠㈣泛顑呴崜顓㈡⒑閸涘﹥澶勯柛瀣瀵煡宕稿Δ浣哄幈濠碘槅鍨抽崕銈壦夊鍕╀簻闁哄洢鍔岄弸銈夋煙閸涘﹤娴柛鈹垮劦瀹曘劑顢涘搴⑿ョ紓鍌欒兌閾忓酣宕ｆ惔銊ョ獥闁哄洨濮靛畷鍙夋叏濡寧纭鹃悗?fullStr 闂備浇顕х换鎺楀磻閻旂厧纾婚柣鎰惈閻?
                    const fullNextLunar = lunarCalendar.solar2lunar(solar.year, solar.month, solar.day);
                    
                    // 闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫮鈻夐柛鎾寸〒缁辨瑦绻濆顓犲幈?YYYY-MM-DD
                    const resultStr = solar.year + '-' + 
                                      String(solar.month).padStart(2, '0') + '-' + 
                                      String(solar.day).padStart(2, '0');
                                      
                    document.getElementById('newExpiryPreview').textContent = resultStr + ' (闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸? ' + fullNextLunar.fullStr + ')';
                } else {
                    document.getElementById('newExpiryPreview').textContent = '闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼板潡鏌ㄥ☉妯侯仾濠殿垰銈搁弻銊モ槈濡警浼€闂佸搫妫崜鐔奉潖濞差亜绠伴幖杈剧稻閸ｎ垰顪?;
                }
            } catch (e) {
                console.error(e);
                document.getElementById('newExpiryPreview').textContent = '闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晛鈹戦悩瀹犲缂佲偓閸曨剛绠剧€瑰壊鍠曠花濂告煛?;
            }
        } else {
            // 闂傚倷鑳堕…鍫澝瑰璺虹婵炲棗娴氶崯鍛存煠婵劕鈧牗鍒婃總鍛婄叆婵炴垶锚椤忣偊鏌￠崱鈺佸⒋婵﹥妞介、鏇㈡晲閸♀晜鍋ョ紓?
            const tempDate = new Date(parts.year, parts.month - 1, parts.day);
            const totalPeriodValue = subscription.periodValue * multiplier;
            
            if (subscription.periodUnit === 'day') {
                tempDate.setDate(tempDate.getDate() + totalPeriodValue);
            } else if (subscription.periodUnit === 'month') {
                tempDate.setMonth(tempDate.getMonth() + totalPeriodValue);
            } else if (subscription.periodUnit === 'year') {
                tempDate.setFullYear(tempDate.getFullYear() + totalPeriodValue);
            }
            
            // 闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫮鈻夐柛鎾寸〒缁辨瑦绻濆顓犲幈?YYYY-MM-DD
            const y = tempDate.getFullYear();
            const m = String(tempDate.getMonth() + 1).padStart(2, '0');
            const d = String(tempDate.getDate()).padStart(2, '0');
            
            document.getElementById('newExpiryPreview').textContent = y + '-' + m + '-' + d;
        }
    }

    async function handleRenewFormSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const subscriptionId = form.dataset.subscriptionId;
        const confirmBtn = document.getElementById('confirmRenewBtn');

        const options = {
            paymentDate: document.getElementById('renewPaymentDate').value,
            periodMultiplier: parseInt(document.getElementById('renewPeriodMultiplier').value) || 1,
            note: document.getElementById('renewNote').value || '闂傚倷绀佺紞濠傤焽瑜旈、鏍川椤旇棄寮块梺鍐叉惈閸熸壆澹曢崗绗轰簻闁圭虎鍨遍～濠囨煕?
        };

        const originalBtnContent = confirmBtn.innerHTML;
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓氶妵鍕箻鐠団剝缍堢紓?..';
        confirmBtn.disabled = true;

        try {
            const response = await fetch('/api/subscriptions/' + subscriptionId + '/renew', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(options)
            });
            const result = await response.json();

            if (result.success) {
                showToast(result.message || '缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓氶妵鍕箻瀹曞洨楔濡ょ姷鍋涢澶愮嵁閸ヮ剦鏁嗛柍褜鍓熼敐?, 'success');
                closeRenewFormModal();
                await loadSubscriptions(false);
            } else {
                showToast(result.message || '缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓氶妵鍕箻鐠団剝缍堥悗鍨緲鐎氼厼顭囪箛娑辨晝闁?, 'error');
                confirmBtn.innerHTML = originalBtnContent;
                confirmBtn.disabled = false;
            }
        } catch (error) {
            console.error('缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓氶妵鍕箻鐠団剝缍堥悗鍨緲鐎氼厼顭囪箛娑辨晝闁?', error);
            showToast('缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓氶妵鍕箻瀹曞洨楔閻庢鍣崰姘跺箲閸曨垰浼犻柛鏇ㄥ幖閻繈姊绘担鍦菇闁搞劌顭峰畷浼村冀椤撶偞鐎繝鐢靛Т鐎氼厾鈧?, 'error');
            confirmBtn.innerHTML = originalBtnContent;
            confirmBtn.disabled = false;
        }
    }

    window.closeRenewFormModal = function(event) {
        if (event && event.target.id !== 'renewFormModal') {
            return;
        }
        const modal = document.getElementById('renewFormModal');
        if (modal) {
            modal.remove();
        }
    };

    async function viewPaymentHistory(e) {
        const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
        const id = button.dataset.id;

        try {
            const response = await fetch('/api/subscriptions/' + id + '/payments');
            const result = await response.json();

            if (!result.success) {
                showToast(result.message || '闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂備讲鏅滈妵鍕冀閵娧勫櫘闁汇埄鍨遍惄顖炲蓟濞戞鐔兼倻濮楀棙顥ｉ柣鐔哥矋婵粙宕洪弽褜鍤楅柛鏇ㄥ墯缂嶅洦銇勯幇鈺佸壘?, 'error');
                return;
            }

            const payments = result.payments || [];
            const subscriptionResponse = await fetch('/api/subscriptions/' + id);
            const subscriptionData = await subscriptionResponse.json();
            const subscription = subscriptionData;

            showPaymentHistoryModal(subscription, payments);
        } catch (error) {
            console.error('闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂備讲鏅滈妵鍕冀閵娧勫櫘闁汇埄鍨遍惄顖炲蓟濞戞鐔兼倻濮楀棙顥ｉ柣鐔哥矋婵粙宕洪弽褜鍤楅柛鏇ㄥ墯缂嶅洦銇勯幇鈺佸壘?', error);
            showToast('闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂備讲鏅滈妵鍕冀閵娧勫櫘闁汇埄鍨遍惄顖炲蓟濞戞鐔兼倻濮楀棙顥ｉ柣鐔哥矋濠㈡﹢鎮ラ悡搴殨妞ゆ梻鍋撳畷澶愭煕濠靛棗顏€光偓濞戙垺鈷戞慨鐟版搐閻忣噣鏌涢悩宕囧⒌鐎殿噮鍋呯换婵嬪礋椤掆偓閻?, 'error');
        }
    }

    function showPaymentHistoryModal(subscription, payments) {
        const paymentCount = payments.length;

        let paymentsHtml = '';
        if (payments.length === 0) {
            paymentsHtml = '<div class="text-center text-gray-500 py-8">闂傚倷绀侀幖顐⑽涘Δ鍛９闁荤喐瀚堝☉銏犖у璺猴功閸濇顪冮妶鍡欏闁荤啙鍛殰婵炴垯鍨洪崑锝吤归敐鍫綈缂佹儼灏欑槐?/div>';
        } else {
            paymentsHtml = payments.reverse().map(payment => {
                const typeLabel = payment.type === 'initial' ? '闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍎戠紞鏍煙闁箑鏋熷┑顖氥偢閺屾洝绠涚€ｎ亖鍋撻弽顓ㄧ稏? :
                                payment.type === 'manual' ? '闂傚倷绀佺紞濠傤焽瑜旈、鏍川椤旇棄寮块梺鍐叉惈閸熸壆澹曢崗绗轰簻闁圭虎鍨遍～濠囨煕? :
                                payment.type === 'auto' ? '闂傚倷鑳堕崢褔銆冩惔銏㈩洸婵犲﹤瀚崣蹇涙煃閸濆嫬鏆熺痪鎯у悑閵囧嫰骞橀娑辨綉闂? : '闂傚倷绀侀幖顐︽偋濠婂嫮顩查柣鎰劋閸?;
                const typeClass = payment.type === 'initial' ? 'bg-blue-100 text-blue-800' :
                                payment.type === 'manual' ? 'bg-green-100 text-green-800' :
                                payment.type === 'auto' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800';
                const date = new Date(payment.date);
                const formattedDate = date.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' });
                const formattedTime = date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });

                // 闂備浇宕垫慨宕囩尵瀹ュ围闁告侗鍨崑鎾活敇閵忥紕鍘卞┑鐐村灦閻楁洘淇婇懞銉х瘈闁逞屽墴閺佹捇鎮╅幓鎺戞暏闂備胶绮幐绋棵规搴㈠厹闁逞屽墴濮?
                let periodHtml = '';
                if (payment.periodStart && payment.periodEnd) {
                    const periodStart = new Date(payment.periodStart);
                    const periodEnd = new Date(payment.periodEnd);
                    const options = { year: 'numeric', month: 'short', day: 'numeric' };
                    const startStr = periodStart.toLocaleDateString('zh-CN', options);
                    const endStr = periodEnd.toLocaleDateString('zh-CN', options);
                    periodHtml = '<div class="mt-1 ml-6 text-xs text-gray-500"><i class="fas fa-clock mr-1"></i>闂備浇宕垫慨宕囩尵瀹ュ围闁告侗鍨崑鎾活敇閵忥紕鍘卞┑鐐村灦閻楁洘淇婇懞銉х瘈闁? ' + startStr + ' - ' + endStr + '</div>';
                }

                const noteHtml = payment.note ? '<div class="mt-1 ml-6 text-sm text-gray-600">' + payment.note + '</div>' : '';
                const paymentDataJson = JSON.stringify(payment).replace(/"/g, '&quot;');
                return \`
                    <div class="border-b border-gray-200 py-3 hover:bg-gray-50">
                        <div class="flex justify-between items-start gap-3">
                            <div class="flex-1">
                                <div class="flex items-center gap-2">
                                    <i class="fas fa-calendar-alt text-gray-400"></i>
                                    <span class="font-medium">\${formattedDate} \${formattedTime}</span>
                                    <span class="px-2 py-1 rounded text-xs font-medium \${typeClass}">\${typeLabel}</span>
                                </div>
                                \${periodHtml}
                                \${noteHtml}
                            </div>
                            <div class="flex items-center gap-3">
                                <div class="text-right">
                            </div>
                            <div class="flex gap-1">
                                    <button onclick="editPaymentRecord('\${subscription.id}', '\${payment.id}')"
                                            class="text-blue-600 hover:text-blue-800 px-2 py-1"
                                            title="缂傚倸鍊搁崐鎼佸磹瑜版帗鍋嬮柣鎰仛椤?>
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button onclick="deletePaymentRecord('\${subscription.id}', '\${payment.id}')"
                                            class="text-red-600 hover:text-red-800 px-2 py-1"
                                            title="闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换?>
                                        <i class="fas fa-trash-alt"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                \`;
            }).join('');
        }

        const modalHtml = \`
            <div id="paymentHistoryModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" onclick="closePaymentHistoryModal(event)">
                <div class="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white" onclick="event.stopPropagation()">
                    <div class="flex justify-between items-center pb-3 border-b">
                        <h3 class="text-xl font-semibold text-gray-900">
                            <i class="fas fa-history mr-2"></i>\${subscription.name} - 闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶寮诲☉妯滅喖鎮滃鍡橆棧闁?
                        </h3>
                        <button onclick="closePaymentHistoryModal()" class="text-gray-400 hover:text-gray-500">
                            <i class="fas fa-times text-2xl"></i>
                        </button>
                    </div>

                    <div class="mt-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 mb-4">
                        <div class="grid grid-cols-2 gap-4">
                            <div class="text-center">
                                <div class="text-sm text-gray-600">缂傚倸鍊风欢姘辨兜閹间礁鍨傞柣銏犲閺佸洭鏌熼梻瀵割槮缂備讲鏅滈妵鍕冀閵娿劌顥濆┑?/div>
                                <div class="text-2xl font-bold text-purple-600">婵犲痉鏉库偓妤呭船?{totalAmount.toFixed(2)}</div>
                            </div>
                            <div class="text-center">
                                <div class="text-sm text-gray-600">闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡缁嬫帞鎹㈠☉銏犲耿闊洦鎸搁埛澶愭⒑?/div>
                                <div class="text-2xl font-bold text-blue-600">\${paymentCount}</div>
                            </div>
                        </div>
                    </div>

                    <div class="mt-4 max-h-96 overflow-y-auto">
                        \${paymentsHtml}
                    </div>

                    <div class="mt-4 flex justify-end">
                        <button onclick="closePaymentHistoryModal()" class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">
                            闂傚倷鑳堕…鍫㈡崲閹寸偟绠惧┑鐘蹭迹?
                        </button>
                    </div>
                </div>
            </div>
        \`;

        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }

    window.closePaymentHistoryModal = function(event) {
        if (event && event.target.id !== 'paymentHistoryModal') {
            return;
        }
        const modal = document.getElementById('paymentHistoryModal');
        if (modal) {
            modal.remove();
        }
    };

    window.deletePaymentRecord = async function(subscriptionId, paymentId) {
        if (!confirm('缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楁繛鎴欏焺閺佸洤鈹戦悩瀹犲缂佲偓閸℃稒鐓熸俊顖濆亹鐢盯鏌ｅ┑鍫濇瀾闁逛究鍔岄埞鎴﹀礋椤愮喎浜鹃柡宥庡幖閺嬩焦銇勯弮鍌涙珪妞も晠鏀辨穱濠囶敍濞戝崬鍔岄梺鍝ュ仜婢у酣骞夐幖浣瑰亱闁割偆鍠撻埞娑氱磽娴ｆ垝鍚柡浣筋嚙閻ｅ嘲顫濋懜闈涗汗缂傚倷鐒﹂…鍥亹閹达附鈷戦柛娑橈龚婢规ê螖閻樿櫕鍊愰柟顖氬暣婵偓闁靛牆妫涢崢鎺楁倵楠炲灝鍔氭俊顐ｇ懇閹繝鍩€椤掑嫭鐓熼柣妯夸含缁涘繒绱掓潏銊︾闁诡噣绠栭幊锟犲Χ閸モ晪绱查梻浣虹帛濮婄懓顪冮崸妤€瑙﹂柍褜鍓熷鐑樻姜閹峰苯鍘℃繝鈷€鍕垫當闁伙絽鐏氱粭鐔煎焵椤掍椒绻?)) {
            return;
        }

        try {
            const response = await fetch(\`/api/subscriptions/\${subscriptionId}/payments/\${paymentId}\`, {
                method: 'DELETE'
            });
            const result = await response.json();

            if (result.success) {
                showToast(result.message || '闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸鎸抽、娆掔疀濞戞顔岄梺鍦劋閸ㄨ绂掓總鍛娾拻?, 'success');
                // 闂傚倷鑳堕…鍫㈡崲閹寸偟绠惧┑鐘蹭迹濞戞艾顥氶悗锝冨妺濮规姊虹憴鍕姢闁哥喎娼¤矾闁告侗鍠曠换鍡樸亜閺嶎煈娈斿褎鐓￠弻宥堫檨闁稿繑鐩幃鐐烘晝閸屾ǚ鍋?
                closePaymentHistoryModal();
                // 闂傚倷绀侀幉锛勬暜閿熺姴缁╅梺顒€绉撮拑鐔封攽閻樻彃顏┑顖氥偢閺屾洝绠涚€ｎ亖鍋撻弽顓ㄧ稏濠㈣埖鍔栭悡鏇㈡煙閻戞ɑ鎯勬繛鍫熺懇閺?
                await loadSubscriptions(false);
            } else {
                showToast(result.message || '闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撶儐鍔夐悗鍨緲鐎氼厼顭囪箛娑辨晝闁?, 'error');
            }
        } catch (error) {
            console.error('闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撱垹寮伴悗娈垮枔閸旀垿銆佸☉妯锋瀻闁瑰瓨绻勯濂告⒑閼姐倕小闁绘帪绠戦…鍨熼懖鈺冾槸閻庡箍鍎卞Λ妤冩閻愬搫绾ч柛顐亜娴滎垳鎮?', error);
            showToast('闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撱垹寮伴悗娈垮櫘閸犳岸骞戦崟顖氫紶闁告洦鍘奸惌婵嬫⒒娴ｅ湱婀介柛銊ヮ煼瀹曚即寮介鐐寸€繝鐢靛Т鐎氼厾鈧?, 'error');
        }
    };

    window.editPaymentRecord = async function(subscriptionId, paymentId) {
        try {
            // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷銏℃珕濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏濠㈣泛顬芥惔銊ョ倞闁挎繂鎳庨埛澶嬬箾?
            const subResponse = await fetch(\`/api/subscriptions/\${subscriptionId}\`);
            const subscription = await subResponse.json();

            // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂備讲鏅滈妵鍕冀閵娧勫櫘闁汇埄鍨遍惄顖炲蓟濞戞鐔兼倻濮楀棙顥ｉ柣?
            const payResponse = await fetch(\`/api/subscriptions/\${subscriptionId}/payments\`);
            const payResult = await payResponse.json();

            const payment = payResult.payments.find(p => p.id === paymentId);
            if (!payment) {
                showToast('闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸鏁哥划娆愬緞婵犲骸鎮戦梺鍛婁緱閸ㄩ亶骞夋總鍛娾拺?, 'error');
                return;
            }

            showEditPaymentModal(subscription, payment);
        } catch (error) {
            console.error('闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂備讲鏅滈妵鍕冀閵娧勫櫘闁汇埄鍨遍惄顖炲箖鐟欏嫭濯撮悷娆忓閸戯紕绱撻崒姘毙㈢紒澶愭涧椤曘儵宕熼浣虹Ф濡炪倖鍔戦崕?', error);
            showToast('闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂備讲鏅滈妵鍕冀閵娧勫櫘闁汇埄鍨遍惄顖炲箖鐟欏嫭濯撮悷娆忓閸戯紕绱撻崒姘毙㈢紒澶屾嚀椤曪綁顢欓悙顒€纾梺鍛婄箓鐎氼喖鐣濆☉銏♀拺婵懓娲ら悘顕€鏌涢悩宕囧⒌鐎殿噮鍋呯换婵嬪礋椤掆偓閻?, 'error');
        }
    };

    function showEditPaymentModal(subscription, payment) {
        const paymentDate = new Date(payment.date);
        const formattedDate = paymentDate.toISOString().split('T')[0];

        const modalHtml = \`
            <div id="editPaymentModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" onclick="closeEditPaymentModal(event)">
                <div class="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white" onclick="event.stopPropagation()">
                    <div class="flex justify-between items-center pb-3 border-b">
                        <h3 class="text-xl font-semibold text-gray-900">
                            <i class="fas fa-edit mr-2"></i>缂傚倸鍊搁崐鎼佸磹瑜版帗鍋嬮柣鎰仛椤愯姤銇勯幇鍓佺暠缂備讲鏅滈妵鍕冀閵娧勫櫘闁汇埄鍨遍惄顖炲箖鐟欏嫭濯撮悷娆忓閸戯紕绱?
                        </h3>
                        <button onclick="closeEditPaymentModal()" class="text-gray-400 hover:text-gray-500">
                            <i class="fas fa-times text-2xl"></i>
                        </button>
                    </div>

                    <form id="editPaymentForm" class="mt-4 space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄤ亢琚濋柣搴＄畭閸庡崬鈻?/label>
                            <input type="text" value="\${subscription.name}" disabled
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶寮婚敓鐘茬闁挎洍鍋撻柛鏃€绮嶇换婵嬪焵?/label>
                            <input type="date" id="editPaymentDate" value="\${formattedDate}"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                        </div>


                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">婵犵數濮伴崹鐓庘枖濞戞◤娲晝閸屾碍鐎?/label>
                            <input type="text" id="editPaymentNote" value="\${payment.note || ''}"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                        </div>

                        <div class="flex justify-end space-x-3 pt-3">
                            <button type="button" onclick="closeEditPaymentModal()"
                                    class="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md">
                                闂傚倷绀侀幉锟犳偡閿曞倹鍋嬫俊銈呭暟閻?
                            </button>
                            <button type="submit" id="confirmEditBtn"
                                    class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md">
                                <i class="fas fa-check mr-1"></i>婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑?
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        \`;

        document.body.insertAdjacentHTML('beforeend', modalHtml);

        // 婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵犲繐顩柍鐟扮Ч閺屽秹鍩℃担鍛婃缂備浇椴搁悧鐘诲蓟濞戙垹绠抽柟鐐墯閳ь剚绮撻弻鏇㈠幢濡も偓閺嗭絿鈧?
        document.getElementById('editPaymentForm').dataset.subscriptionId = subscription.id;
        document.getElementById('editPaymentForm').dataset.paymentId = payment.id;

        // 缂傚倸鍊搁崐鐑芥倿閿曞倸鍨傞柣銏犳啞閸嬧晠鏌涢幘妤€瀚禒鎺楁⒑闂堟侗鐒鹃柛搴や含缁牏鈧綆鍠楅悡娆戠磽娴ｅ顏呮叏閸愨晜鍙忔慨妤€鐗撳顔剧磼閸屾氨肖闁逞屽墾缁叉椽寮插鍫晝?
        document.getElementById('editPaymentForm').addEventListener('submit', handleEditPaymentSubmit);
    }

    async function handleEditPaymentSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const subscriptionId = form.dataset.subscriptionId;
        const paymentId = form.dataset.paymentId;
        const confirmBtn = document.getElementById('confirmEditBtn');

        const paymentData = {
            date: document.getElementById('editPaymentDate').value,
            amount: parseFloat(document.getElementById('editPaymentAmount').value) || 0,
            note: document.getElementById('editPaymentNote').value
        };

        const originalBtnContent = confirmBtn.innerHTML;
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵犲繐顩柍?..';
        confirmBtn.disabled = true;

        try {
            const response = await fetch(\`/api/subscriptions/\${subscriptionId}/payments/\${paymentId}\`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(paymentData)
            });
            const result = await response.json();

            if (result.success) {
                showToast(result.message || '闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸鎸抽、娆掔疀濞戞鐓戞繝銏ｆ硾椤戝洭宕欐禒瀣拺?, 'success');
                closeEditPaymentModal();
                closePaymentHistoryModal();
                await loadSubscriptions(false);
            } else {
                showToast(result.message || '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樻彃鏆欑紒鍓佸仱瀵爼宕奸顫嚱閻?, 'error');
                confirmBtn.innerHTML = originalBtnContent;
                confirmBtn.disabled = false;
            }
        } catch (error) {
            console.error('闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶鎼愮紓浣叉櫆閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸娼ч銉╁礋椤掍胶绉跺銈嗗姂閸?', error);
            showToast('闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶鎼愮紒顐㈢Ч閹綊宕崟顒佸創缂備礁寮跺浠嬪蓟閿濆顫呴柕蹇曞У閻忓牓姊烘潪鎵槮闁挎洩绠撻獮?, 'error');
            confirmBtn.innerHTML = originalBtnContent;
            confirmBtn.disabled = false;
        }
    }

    window.closeEditPaymentModal = function(event) {
        if (event && event.target.id !== 'editPaymentModal') {
            return;
        }
        const modal = document.getElementById('editPaymentModal');
        if (modal) {
            modal.remove();
        }
    };

    async function toggleSubscriptionStatus(e) {
      const id = e.target.dataset.id || e.target.parentElement.dataset.id;
      const action = e.target.dataset.action || e.target.parentElement.dataset.action;
      const isActivate = action === 'activate';
      
      const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
      const originalContent = button.innerHTML;
      button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>' + (isActivate ? '闂傚倷绀侀幉锟犲礄瑜版帒鍨傞柟鎯版閺嬩線鏌曢崼婵囶棤闁?..' : '闂傚倷鑳堕…鍫ヮ敄閸℃瑥鍨濋幖娣妼閺嬩線鏌曢崼婵囶棤闁?..');
      button.disabled = true;
      
      try {
        const response = await fetch('/api/subscriptions/' + id + '/toggle-status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ isActive: isActivate })
        });
        
        if (response.ok) {
          showToast((isActivate ? '闂傚倷绀侀幉锟犲礄瑜版帒鍨傞柟鎯版閺? : '闂傚倷鑳堕…鍫ヮ敄閸℃瑥鍨濋幖娣妼閺?) + '闂傚倷鑳堕幊鎾绘偤閵娾晛绀夐柡鍥╁枑閸?, 'success');
          loadSubscriptions();
        } else {
          const error = await response.json();
          showToast((isActivate ? '闂傚倷绀侀幉锟犲礄瑜版帒鍨傞柟鎯版閺? : '闂傚倷鑳堕…鍫ヮ敄閸℃瑥鍨濋幖娣妼閺?) + '婵犵數濮伴崹娲磿閼测晛鍨濋柛鎾楀嫬鏋? ' + (error.message || '闂傚倷绀侀幖顐︽偋濠婂嫮顩查柣鎰劋閸嬪倿鏌ㄩ悢鍝勑ｉ柣鎾卞劜缁绘盯宕卞Ο杞板垔闂?), 'error');
          button.innerHTML = originalContent;
          button.disabled = false;
        }
      } catch (error) {
        console.error((isActivate ? '闂傚倷绀侀幉锟犲礄瑜版帒鍨傞柟鎯版閺? : '闂傚倷鑳堕…鍫ヮ敄閸℃瑥鍨濋幖娣妼閺?) + '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺嗗亾缂佸墎鍋ゅ鍫曞醇椤愵澀鍑介悶?', error);
        showToast((isActivate ? '闂傚倷绀侀幉锟犲礄瑜版帒鍨傞柟鎯版閺? : '闂傚倷鑳堕…鍫ヮ敄閸℃瑥鍨濋幖娣妼閺?) + '婵犵數濮伴崹娲磿閼测晛鍨濋柛鎾楀嫬鏋傞梺鎸庢礀閸婂綊寮查鍌楀亾閸忓浜鹃梺鍛婂姈閸庡啿鈻撻懠顒傜＝濞达絽澹婇崕蹇曠磼婢跺灏︽鐐插暙铻栭柛娑卞幘椤︺劑鎮楅獮鍨姎闁绘绻愬嵄?, 'error');
        button.innerHTML = originalContent;
        button.disabled = false;
      }
    }
    
    document.getElementById('addSubscriptionBtn').addEventListener('click', () => {
      document.getElementById('modalTitle').textContent = '濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸欏繘鏌ｉ幇顒佹儓婵☆偅锕㈤弻鐔风暋閹殿喚鍔搁梺鍛婅壘閸婂灝顫?;
      document.getElementById('subscriptionModal').classList.remove('hidden');
      document.body.classList.add('overflow-hidden'); // 缂傚倸鍊风粈渚€宕愰悜鑺ュ€块柨鏇炲亞閺佸棙绻涢幋娆忕仾闁搞倕瀚伴幃姗€鎮欓棃娑楀闂佺粯绻嶉崹杈╂崲濠靛洨绡€闁告劦鍘奸ˉ婵囩節?

      document.getElementById('subscriptionForm').reset();
      document.getElementById('subscriptionId').value = '';
      clearFieldErrors();

      const today = new Date().toISOString().split('T')[0]; // 闂傚倷绀侀幉锟犲箰閸濄儳鐭撻柛顐ｆ处閺佸倹銇勯幒宥囧妽濠殿垱鎸抽幃褰掑箒閹烘垵顬夐梺鍝勬缁绘﹢寮婚敓鐘查唶妞ゆ劑鍨归～鈺佲攽閻橆偄浜鹃梺鍦檸閸犳牜鐚惧澶嬬厱妞ゆ劧绲剧粈鍐煥?
      document.getElementById('startDate').value = today;
      document.getElementById('category').value = '';
      document.getElementById('reminderValue').value = '7';
      document.getElementById('reminderUnit').value = 'day';
      document.getElementById('isActive').checked = true;
      document.getElementById('autoRenew').checked = true;

      loadLunarPreference();
      calculateExpiryDate();
      setupModalEventListeners();
    });

    // 闂傚倷鑳堕崢褔銆冩惔銏㈩洸婵犲﹤鐗婇崑鈺呮煟閹伴潧澧伴柍缁樻礀椤法鎹勬笟顖氬壉闂佹寧绋戦ˇ鐢稿蓟閿熺姴閱囬柕蹇曞У閻忓牓姊洪柅鐐茶嫰婢ь喗銇勯敂钘夘棆闁逞屽墯閸濆酣宕濋幋婵堟殾闁规儼妫勬儫闂侀潧顦崕鍝勵焽椤掑嫭鈷?
    class CustomDatePicker {
      constructor(inputId, pickerId, calendarId, monthId, yearId, prevBtnId, nextBtnId) {
        console.log('CustomDatePicker 闂傚倷绀侀幖顐︻敄閸涱垪鍋撳顐㈠祮闁糕斁鍋撳銈嗗笒閸婄鐡梻浣规偠閸婃繃绂嶇捄渚殨?', { inputId, pickerId, calendarId, monthId, yearId, prevBtnId, nextBtnId });
        
        this.input = document.getElementById(inputId);
        this.picker = document.getElementById(pickerId);
        this.calendar = document.getElementById(calendarId);
        this.monthElement = document.getElementById(monthId);
        this.yearElement = document.getElementById(yearId);
        this.prevBtn = document.getElementById(prevBtnId);
        this.nextBtn = document.getElementById(nextBtnId);
        
        // 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇闈涙灈缂佲偓閸岀偞鐓曢柟鏉垮悁缁ㄨ姤銇?
        this.monthPicker = document.getElementById(pickerId.replace('Picker', 'MonthPicker'));
        this.yearPicker = document.getElementById(pickerId.replace('Picker', 'YearPicker'));
        this.backToCalendarBtn = document.getElementById(pickerId.replace('Picker', 'BackToCalendar'));
        this.backToCalendarFromYearBtn = document.getElementById(pickerId.replace('Picker', 'BackToCalendarFromYear'));
        this.goToTodayBtn = document.getElementById(pickerId.replace('Picker', 'GoToToday'));
        this.prevYearDecadeBtn = document.getElementById(pickerId.replace('Picker', 'PrevYearDecade'));
        this.nextYearDecadeBtn = document.getElementById(pickerId.replace('Picker', 'NextYearDecade'));
        this.yearRangeElement = document.getElementById(pickerId.replace('Picker', 'YearRange'));
        this.yearGrid = document.getElementById(pickerId.replace('Picker', 'YearGrid'));
        
        console.log('闂傚倷鑳堕幊鎾绘倶濮樿泛纾块柟鎯版閺勩儳鈧厜鍋撻柛鏇ㄥ墮閸擃參姊洪崨濠冨闁稿瀚弫顔嘉旈崘顏嗭紲?', {
          input: !!this.input,
          picker: !!this.picker,
          calendar: !!this.calendar,
          monthElement: !!this.monthElement,
          yearElement: !!this.yearElement,
          prevBtn: !!this.prevBtn,
          nextBtn: !!this.nextBtn
        });
        
        this.currentDate = new Date();
        this.selectedDate = null;
        this.currentView = 'calendar'; // 'calendar', 'month', 'year'
        this.yearDecade = Math.floor(this.currentDate.getFullYear() / 10) * 10;
        
        this.init();
      }
      
      init() {
        console.log('闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍎戠紞鏍煙閻楀牊绶茬紒鈧畝鍕厸鐎广儱鍟俊浠嬫煥濞戞﹩妯€闁哄矉绻濆畷濂稿閻樺磭浜梻渚€鈧偛鑻晶顔姐亜閿旇棄顥嬮柍褜鍓氶崫搴ㄥ礉閹存繄鏆﹂柟鎯靶掗埀顒婄畵楠炴帡寮崒銈喰ラ梻浣告惈椤︻垶鎮ф繝鍥х闁归棿绀侀惌妤呮煕閳╁喚娈㈡繛?', !!this.input, '闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倻鈧?', !!this.picker);
        
        // 缂傚倸鍊搁崐鐑芥倿閿曞倸鍨傞柣銏犳啞閸嬧晛螖閿濆懎鏆欓柡鍕╁劦閺岋綁骞嬮悙鍡樺灴楠炲繘宕￠悘鑽ゆ嚀椤劑宕橀幆褍澹嗘繝?
        if (this.input) {
          // 缂傚倸鍊风粈渚€藝椤栫偐鈧箑鐣￠幍铏€洪柟鍏肩暘閸ㄥ鍩㈤弴銏″€甸柨婵嗙凹缁ㄧ粯銇勯妶鍛殗闁哄矉缍佹俊鎼佸Ψ閵夘喕杩樼紓鍌欓檷閸斿﹪宕濆鍥╃焿闁圭儤顨呯粈鍫澝归敐鍛础闁挎稑娲娲川婵犲倸姣堥梺鍛婃尰閻熴儵鍩㈠澶婄婵°倓鐒﹀▍鏍⒑閸撴彃浜濈紒璇茬Т鐓ら柕鍫濐槹閻撴盯鎮楅敐搴′簽闁活厼锕弻锝嗗箠闁告梹鍨甸悾鐑芥倻鐟欙絺鍋撻敃鍌氱闁哄啫鍋嗗Σ?
          this.input.removeEventListener('click', this._forceShowHandler);
          this._forceShowHandler = () => this.forceShow();
          this.input.addEventListener('click', this._forceShowHandler);
          if (this._manualInputHandler) {
            this.input.removeEventListener('blur', this._manualInputHandler);
          }
          this._manualInputHandler = () => this.syncFromInputValue();
          this.input.addEventListener('blur', this._manualInputHandler);

          if (this._manualKeydownHandler) {
            this.input.removeEventListener('keydown', this._manualKeydownHandler);
          }
          this._manualKeydownHandler = (event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              this.syncFromInputValue();
            }
          };
          this.input.addEventListener('keydown', this._manualKeydownHandler);
        }
        
        if (this.prevBtn) {
          this.prevBtn.removeEventListener('click', this._prevHandler);
          this._prevHandler = () => this.previousMonth();
          this.prevBtn.addEventListener('click', this._prevHandler);
        }
        
        if (this.nextBtn) {
          this.nextBtn.removeEventListener('click', this._nextHandler);
          this._nextHandler = () => this.nextMonth();
          this.nextBtn.addEventListener('click', this._nextHandler);
        }
        
        // 缂傚倸鍊搁崐鐑芥倿閿曞倸鍨傞柣銏犳啞閸嬧晛螖閿濆懎鏆欓悗姘樀閺屾盯顢曢敐鍥╃厐闂佽桨鐒︾划鎾诲蓟濞戞﹩鐓ラ柛鎰靛幖椤忣參姊洪崨濠冪闁稿鎸剧划瀣箳濡や礁浠奸柣蹇曞仦閸ㄦ繈宕犻弽顓熲拺闁告稑锕ら悘杈ㄣ亜閺傚尅鍔熼柤娲憾婵℃悂鏁傜紒銏＄カ?
        if (this.monthElement) {
          this.monthElement.removeEventListener('click', this._showMonthHandler);
          this._showMonthHandler = () => this.showMonthPicker();
          this.monthElement.addEventListener('click', this._showMonthHandler);
        }
        
        if (this.yearElement) {
          this.yearElement.removeEventListener('click', this._showYearHandler);
          this._showYearHandler = () => this.showYearPicker();
          this.yearElement.addEventListener('click', this._showYearHandler);
        }
        
        // 缂傚倸鍊搁崐鐑芥倿閿曞倸鍨傞柣銏犳啞閸嬧晛螖閿濆懎鏆欓悗姘樀閺屾盯顢曢敐鍥╃厐闂佽桨鐒︾划鎾愁潖濞差亶鏁冮柕蹇婃櫆鏁堥梺璇插閸濆酣宕濋幋婵堟殾闁规儼妫勬儫闂侀潧鐗嗗ú銊モ枔閵堝棛绠?
        if (this.monthPicker) {
          this.monthPicker.removeEventListener('click', this._monthSelectHandler);
          this._monthSelectHandler = (e) => {
            if (e.target.classList.contains('month-option')) {
              const month = parseInt(e.target.dataset.month);
              this.selectMonth(month);
            }
          };
          this.monthPicker.addEventListener('click', this._monthSelectHandler);
        }
        
        if (this.backToCalendarBtn) {
          this.backToCalendarBtn.removeEventListener('click', this._backToCalendarHandler);
          this._backToCalendarHandler = () => this.showCalendar();
          this.backToCalendarBtn.addEventListener('click', this._backToCalendarHandler);
        }
        
        if (this.backToCalendarFromYearBtn) {
          this.backToCalendarFromYearBtn.removeEventListener('click', this._backToCalendarFromYearHandler);
          this._backToCalendarFromYearHandler = () => this.showCalendar();
          this.backToCalendarFromYearBtn.addEventListener('click', this._backToCalendarFromYearHandler);
        }
        
        // 缂傚倸鍊搁崐鐑芥倿閿曞倸鍨傞柣銏犳啞閸嬧晛螖閿濆懎鏆熺€规挷鑳剁槐鎾诲醇閵忕姌銏ゆ煛娴ｅ湱鐭掓慨濠冩そ椤㈡洟濮€閳哄倐褔鏌ｆ惔銏犳惛闁告梹鍨甸悾鐑藉箮閽樺）鈺呮煏閸繃宸濇繛鍫涘€栫换?
        if (this.prevYearDecadeBtn) {
        this.prevYearDecadeBtn.removeEventListener('click', this._prevYearDecadeHandler);
        this._prevYearDecadeHandler = (e) => {
            e.stopPropagation(); // 闂傚倸鍊搁崐鎼佸疮椤愩埄鍤曢柛顐ｆ处閺佸棙绻涢幋鐐垫噮妞も晜鐓￠幃妤呮晲閸屾稒鐝曞銈嗗姃缁瑩寮诲☉銏犵疀妞ゆ挾鍋熼悷鏌ユ⒑闂堚晠妾俊鐐舵閻ｅ嘲顫濈捄铏诡唵闁诲繒鍋熼崕鐢稿磻閹捐绀冩い鏃囧亹椤?
            this.previousYearDecade();
        };
        this.prevYearDecadeBtn.addEventListener('click', this._prevYearDecadeHandler);
        }

        if (this.nextYearDecadeBtn) {
        this.nextYearDecadeBtn.removeEventListener('click', this._nextYearDecadeHandler);
        this._nextYearDecadeHandler = (e) => {
            e.stopPropagation(); // 闂傚倸鍊搁崐鎼佸疮椤愩埄鍤曢柛顐ｆ处閺佸棙绻涢幋鐐垫噮妞も晜鐓￠幃妤呮晲閸屾稒鐝曞銈嗗姃缁瑩寮诲☉銏犵疀妞ゆ挾鍋熼悷鏌ユ⒑闂堚晠妾俊鐐舵閻ｅ嘲顫濈捄铏诡唵闁诲繒鍋熼崕鐢稿磻閹捐绀冩い鏃囧亹椤?
            this.nextYearDecade();
        };
        this.nextYearDecadeBtn.addEventListener('click', this._nextYearDecadeHandler);
}
        
        // 缂傚倸鍊搁崐鐑芥倿閿曞倸鍨傞柣銏犳啞閸嬧晛螖閿濆懎鏆欓柣鎰躬閺岋綁骞囬鐐电シ闂佺粯鎸搁崐鎼佹箒闂佺粯顭堥婊冾啅閵夆晜鐓忛柛銉戝本效缂備礁鍊哥粔鍫曞焵椤掑﹦宀涢柡鍛矒椤?
        if (this.goToTodayBtn) {
          this.goToTodayBtn.removeEventListener('click', this._goToTodayHandler);
          this._goToTodayHandler = () => this.goToToday();
          this.goToTodayBtn.addEventListener('click', this._goToTodayHandler);
        }
        
        // 闂傚倷鑳剁划顖炲礉濡ゅ懎绠犻柟鎹愵嚙閸氳銇勯弮鍥棄缂佸墎鍋ら弻鈥愁吋鎼粹€崇闂佸憡鏌ｉ崕鐢稿蓟濞戞粎鐤€闁哄倸绨遍弸娆忊攽?
        if (this._outsideClickHandler) {
          document.removeEventListener('click', this._outsideClickHandler);
        }
        this._outsideClickHandler = (e) => {
          if (this.picker && !this.picker.contains(e.target) && !this.input.contains(e.target)) {
            console.log('闂傚倷鑳剁划顖炲礉濡ゅ懎绠犻柟鎹愵嚙閸氳銇勯弮鍥棄缂佸墎鍋ら弻鈥愁吋鎼粹€崇闂佸憡鏌ｉ崕鐢稿蓟閵娿儮妲堟俊顖濆亹閸旑垰鈹戦悙鑼⒊缂傚秳绶氶獮鎰節閸涱垳鏉搁梺鍝勫暊閸嬫捇鏌ㄥ☉姗嗘█闁哄矉绻濆畷濂稿閻樺磭浜梻渚€鈧偛鑻晶顔姐亜閿旇棄顥嬮柍褜鍓氶崫搴ㄥ礉閹存繄鏆?);
            this.hide();
          }
        };
        document.addEventListener('click', this._outsideClickHandler);
        
        // 闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍎戠紞鏍煙閻楀牊绶茬紒鈧畝鍕厸鐎广儱鍟俊浠嬫煃缂佹ɑ鈷掔紒杈ㄥ浮閸┾偓?
        this.syncFromInputValue();
        this.render();
        this.renderYearGrid();
      }
      
      toggle() {
        console.log('toggle 闂備浇宕甸崑鐐哄礄瑜版帒纾诲鑸靛姈閸庡秹鏌ｉ弬鍨倯闁?);
        console.log('picker 闂傚倷鑳堕…鍫㈡崲閹版澘鐤柟娈垮枤閻?', this.picker);
        console.log('picker 缂傚倸鍊风欢锟犲磻婢舵劦鏁嬬憸鏃堢嵁?', this.picker ? this.picker.className : 'null');
        console.log('闂傚倷绀侀幖顐も偓姘卞厴瀹曡瀵奸弶鎴犵暰婵炴挻鍩冮崑鎾垛偓瑙勬礈婵炩偓鐎规洏鍔戦、姗€鎮㈠畡鏉款棐 hidden:', this.picker ? this.picker.classList.contains('hidden') : 'null');
        
        if (this.picker && this.picker.classList.contains('hidden')) {
          console.log('闂傚倷绀侀幖顐も偓姘煎墯閺呰埖绂掔€ｎ€附鎱ㄥΟ鎸庣【缂侇偄绉归弻鏇熷緞濞戙垺顎嶉梺绯曟櫅閸婂灝顫忓ú顏嶆晝闁靛繆鏅滄晥闂佽瀛╅崫搴ㄥ礉閹存繄鏆?);
          this.show();
        } else {
          console.log('闂傚倸鍊搁崐鎼佸箠韫囨稑绀夋俊顖欑秿濞戞鏆嗛柛鏇ㄥ亞閻嫰姊洪棃娑辨闂傚嫬瀚板畷娲磼閻愮补鎷哄銈嗗姂閸╁嫬危瑜版帗鍊垫慨妯稿劚婵倻鈧?);
          this.hide();
        }
      }
      
      // 闂佽瀛╅鏍窗閺嶎厼绠规い鎰剁畱閺勩儲淇婇妶鍛櫣闁告瑥锕弻娑㈠箻濡炵偓顦风紒顔炬暬濮婃椽宕崟顐ｆ闂佺瀛╄ぐ鍐晝閵忋倖鏅搁柣妯虹－閸斿灚绻濋姀锝嗙【妞ゆ垵鎳橀、鏃堝Ψ閳哄倻鍘?
      forceShow() {
        console.log('forceShow 闂備浇宕甸崑鐐哄礄瑜版帒纾诲鑸靛姈閸庡秹鏌ｉ弬鍨倯闁?);
        if (this.picker) {
          // 缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楅柡鍥╁У瀹曞弶鎱ㄥΟ鍨厫闁绘帟顕ч…璺ㄦ崉娓氼垰鍓板銈呯箞閸庣敻寮诲☉銏℃櫜闁告劑鍔岄‖澶娾攽閳藉棗鐏犳い锕佷含閸?
          this.picker.classList.remove('hidden');
          // 闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柛顐ｆ礃閸嬵亪鏌涢埄鍐槈缂佲偓閸℃稒鐓熸俊銈傚亾闁绘锕弫宥嗗緞閹邦厾鍘卞┑鈽嗗灣閸庛倝藟閳╁啨浜滄い鎰╁焺閸庢梻鈧?
          this.currentView = 'calendar';
          this.hideAllViews();
          this.render();
          console.log('闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼板潡鏌ㄩ悢鍝勑ｉ柣鎺曨嚙椤法鎹勬笟顖氬壈濡炪倕绻堥崕鐢稿蓟濞戙垺鏅查柛鎰╁妼椤牓姊洪崨濠傜厐缂佺粯绻傞锝嗗閺夋垹顦悷婊冾儐缁?);
        } else {
          console.error('闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼板潡鏌ㄩ悢鍝勑ｉ柣鎺曨嚙椤法鎹勬笟顖氬壈濡炪倕绻堥崕鐢稿蓟濞戙垺鏅查柛鎰╁妼椤牓姊洪崨濞氭垿骞愰幆顬綁骞囬悧鍫濅汗闁哄鐗冮弲婵嬪箟瑜版帗鐓熼幖娣灮閳洟鏌ㄥ顓犵瘈闁?);
        }
      }
      
      show() {
        if (this.picker) {
          this.picker.classList.remove('hidden');
          this.render();
        }
      }
      
      hide() {
        if (this.picker) {
          this.picker.classList.add('hidden');
        }
      }
      
      previousMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.render();
      }
      
      nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.render();
      }
      
      selectDate(date) {
        this.selectedDate = date;
        if (this.input) {
          // 婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎殿噮鍋婃俊鑸靛緞婵犲倻褰夋俊鐐€栧濠氬磻閹惧绡€闁逞屽墴楠炴﹢顢欓懖鈺冩綁闂備礁澹婇崑鍛哄鈧弫宥夋偄閸忚偐鍘搁悗骞垮劚濞层倗鏁崜浣虹＜闁规彃顑囩弧鈧悗瑙勬礈婵炩偓鐎殿喕绮欓幃浠嬫偨濞堟寧啸闂傚倸鍊风欢锟犲礈濞嗘挻鍊舵繝闈涱儏閸屻劑鏌曢崼婵愭Ц缂侇偄绉归幃褰掑传閸曨剚鍎撻梻鍌氭噺閿曘垹顫忔繝姘＜闁靛牆鎳忛悵婵嗩渻?
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          this.input.value = year + '-' + month + '-' + day;
        }
        this.hide();
        
        // 闂備浇宕甸崰鎰版偡鏉堚晝涓嶉柟杈剧祷娴滅懓菐閸ヨ埖娅梐nge婵犵數鍋涢悺銊у垝瀹€鍕垫晞闁告洦鍋€閺嬪酣鏌曡箛瀣偓鏍疾椤掑嫭鍊堕柣鎰硾娴滃湱绱掔€ｎ収鍤欓柍钘夘樀楠炴ê鐣烽崶鍡愬灲閺屾盯鎮㈡總澶婂壈闂佸磭绮Λ鍐垂妤ｅ啫绀冮柤纰卞墮鐢捇姊洪懡銈呬沪缂佸绻樺畷婵堜沪閻ｅ本娈?
        if (this.input) {
          const event = new Event('change', { bubbles: false });
          this.input.dispatchEvent(event);
        }
      }

      syncFromInputValue() {
        if (!this.input) {
          return;
        }
        const value = this.input.value.trim();
        if (!value) {
          this.selectedDate = null;
          return;
        }

        const match = value.match(/^(\\d{4})-(\\d{1,2})-(\\d{1,2})$/);
        if (!match) {
          if (typeof showToast === 'function') {
            showToast('闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼板潡鏌ㄩ悢鍝勑㈤柛鎰ㄥ亾闂備胶绮幐绋棵规搴㈠厹闁逞屽墴濮婂宕掑顓狀槺闂佺顑嗛幐鎼佸煡?YYYY-MM-DD', 'warning');
          }
          return;
        }

        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        const parsed = new Date(year, month - 1, day);
        if (isNaN(parsed.getTime()) || parsed.getFullYear() !== year || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) {
          if (typeof showToast === 'function') {
            showToast('闂備浇宕垫慨鏉懨洪妸鈺佽摕濠㈣泛鏈鑺ャ亜閹惧崬鐏╃紒鈧崒鐐寸厪濠㈣埖鐩顔剧磼閻樺啿娴柡灞稿墲閹峰懘宕妷銉㈠彙婵犵數鍋涢悧濠囧垂閸噮鍤曟い鏇楀亾濠碉紕鍏橀弫鍌炴寠婢跺苯濮?, 'warning');
          }
          return;
        }

        this.selectedDate = parsed;
        this.currentDate = new Date(parsed);
        this.render();

        const event = new Event('change', { bubbles: false });
        this.input.dispatchEvent(event);
      }
      
      render() {
        if (!this.monthElement || !this.yearElement || !this.calendar) return;
        
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶鎼愰悗姘樀閺屾盯顢曢敐鍥╃厐闂佽桨鐒︾划宥夈€冮妷鈺傚€烽柣銏㈡暩閻﹀牓姊洪崫銉ヤ杭闁稿﹥绻傞锝嗗閺夋垹顦悷婊冾儐缁?
        this.monthElement.textContent = (month + 1) + '闂?;
        this.yearElement.textContent = year;
        
        // 濠电姷鏁搁崑鐐哄箰閹间礁绠犻柟鐗堟緲閻撴﹢鏌″搴″箹缂侇偄绉归弻鏇熷緞閸繂濮庨梺?
        this.calendar.innerHTML = '';
        
        // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔荤暗濞存粌缍婇弻鐔煎箚瑜忛幗鐘电磼閻樺啿鐏╃紒杈ㄥ笒铻栧┑鐘插€搁獮鎰磽娴ｈ鐓ラ柣掳鍔岄銉╁礋椤栨氨鍘告繛杈剧悼閹虫捇顢旈鐐粹拺闁告繂瀚晶鎰版煕鐎ｎ偅宕岄柡灞剧☉椤繈顢楅崒姘瘓缂傚倷鐒﹂弻銊╂偤閵娿儺鍤?
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        // 闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥΟ鎸庣【缂侇偄绉归弻鏇熷緞閸繂濮庨梺绉嗗喛鍔熺紒杈ㄦ崌瀹曟﹢鍩℃担杞版闂?
        for (let i = 0; i < 42; i++) {
          const date = new Date(startDate);
          date.setDate(startDate.getDate() + i);
          
          const dayElement = document.createElement('div');
          dayElement.className = 'calendar-day';
          
          // 闂傚倷绀侀幉锛勬暜閸ヮ剙纾归柡宥庡幖閽冪喖鏌涢妷顔煎闁告瑥锕ラ妵鍕冀閵娧屾殹闂佺楠搁敃顏堝蓟閿熺姴绀嬮梻鍫熺〒娴犫晝绱撻崒姘毙㈡い鎴濐槸閻ｅ嘲顭ㄩ崘鎯ф倯闂佺硶鍓濋…鍥偩鏉堛劎绠?
          if (date.getMonth() !== month) {
            dayElement.classList.add('other-month');
          }
          
          // 闂傚倷绀侀幉锛勬暜閸ヮ剙纾归柡宥庡幖閽冪喖鏌涢妷顔煎闁告瑥锕ラ妵鍕冀閵娧屾殹闂佺楠搁敃顏堝蓟閿熺姴绀嬮梻鍫熺〒娴犙呯磽娓氬洤鏋熼柣妤侇殔椤?
          const today = new Date();
          if (date.toDateString() === today.toDateString()) {
            dayElement.classList.add('today');
          }
          
          // 闂傚倷绀侀幉锛勬暜閸ヮ剙纾归柡宥庡幖閽冪喖鏌涢妷顔煎闁告瑥锕ラ妵鍕冀閵娧屾殹闂佺楠搁敃顏堝蓟閿熺姴绀嬮梻鍫熺〒娴犳悂姊洪柅鐐茶嫰婢ь喗銇勯敂璇叉珝闁硅櫕鐟╅獮瀣晝閳ь剛鐚惧澶嬬厪濠㈣埖鐩顕€鏌?
          if (this.selectedDate && date.toDateString() === this.selectedDate.toDateString()) {
            dayElement.classList.add('selected');
          }
          
          // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃銈堝絹闂佹悶鍎荤徊鑺ユ櫠閹绘崡?
          let lunarText = '';
          try {
            const lunar = lunarCalendar.solar2lunar(date.getFullYear(), date.getMonth() + 1, date.getDate());
            if (lunar) {
              if (lunar.day === 1) {
                // 闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柍褜鍓涚槐鎺楀籍閳ь剟骞愰幎钘夋瀬鐎广儱娲ｅ▽顏堟煢濡警妲归梺娆惧弮濮婃椽宕崟顐患婵犫拃鍌滅煓濠碉繝娼ч～婵堟崉閸濆嫮褰夐梻浣稿閸嬪懐鍒掑畝鍕瀬?
                lunarText = lunar.isLeap ? '闂? + lunar.monthStr.replace('闂?, '') : lunar.monthStr;
              } else {
                // 婵犵數鍋為崹鍫曞箰閸濄儳鐭撻梻鍫熷厷閿濆绠瑰ù锝呮憸椤︻偄鈹戦悩缁樻锭闁硅櫕鍔欓、鏃堟焼瀹ュ棛鍙嗗┑鐐村灦钃辨繝鈧悧鍫滅箚妞ゆ牗鍑瑰Σ铏圭磼椤旇偐澧﹂柟顔界矊铻ｅù鍏肩懅缁€?
                lunarText = lunar.dayStr;
              }
            }
          } catch (error) {
            console.error('闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懐绱撴担鑲℃垶鎱ㄥ鍕╀簻闁瑰搫绉堕ˇ锕傚箹閺夋埊韬慨濠冩そ楠炴劖鎯旈敐鍡楁珯婵?', error);
          }
          
          dayElement.innerHTML =
            '<div>' + date.getDate() + '</div>' +
            '<div class="lunar-text">' + lunarText + '</div>';
          
          dayElement.addEventListener('click', () => this.selectDate(date));
          
          this.calendar.appendChild(dayElement);
        }
      }
      
      // 闂傚倷绀侀幖顐も偓姘煎墯閺呰埖绂掔€ｎ€附鎱ㄥΟ鎸庣【閻庢艾顦甸弻娑㈩敃閿濆洨鐓€闂佽桨鐒︾划鎾愁潖濞差亶鏁冮柕蹇婃櫆鏁堥梺璇插閸濆酣宕濋幋婵堟殾?
      showMonthPicker() {
        this.currentView = 'month';
        this.hideAllViews();
        if (this.monthPicker) {
          this.monthPicker.classList.remove('hidden');
          // 婵犲痉鏉库偓鏇㈠磹閸︻厽绠掗梺璇查閻忔氨鏁悢鐓幬﹂柟鐗堟緲缁犲鏌涢幇顒佲枙闁哄鍋撻梻鍌欑閹碱偊鎮ч崱娑欏亱闁告稒娼欓懜?
          const monthOptions = this.monthPicker.querySelectorAll('.month-option');
          monthOptions.forEach((option, index) => {
            option.classList.remove('selected');
            if (index === this.currentDate.getMonth()) {
              option.classList.add('selected');
            }
          });
        }
      }
      
      // 闂傚倷绀侀幖顐も偓姘煎墯閺呰埖绂掔€ｎ€附鎱ㄥΟ鍝勵暢鐎规挷鑳剁槐鎾诲醇閵忕姌銏ゆ煛娴ｅ湱鐭掓慨濠冩そ椤㈡洟濮€閳哄倐褔鏌ｆ惔銏犳惛闁告梹鍨甸悾?
      showYearPicker() {
        this.currentView = 'year';
        this.hideAllViews();
        if (this.yearPicker) {
          this.yearPicker.classList.remove('hidden');
        }
        this.renderYearGrid();
      }
      
      // 闂傚倷绀侀幖顐も偓姘煎墯閺呰埖绂掔€ｎ€附鎱ㄥΟ鎸庣【缂侇偄绉归弻鏇熷緞閸繂濮庨梺绉嗗喛韬柟顔煎槻閳诲氦绠涢弮鎴烆棧婵?
      showCalendar() {
        this.currentView = 'calendar';
        this.hideAllViews();
        this.render();
      }
      
      // 闂傚倸鍊搁崐鎼佸箠韫囨稑绀夋俊顖欑秿濞戞鏆嗛柛鏇ㄥ亞椤撳ジ姊洪柅鐐茶嫰婢у鈧鍠栭悘姘嚗閸曨剚鍎熸い鏃傛櫕缁夋椽姊?
      hideAllViews() {
        if (this.monthPicker) this.monthPicker.classList.add('hidden');
        if (this.yearPicker) this.yearPicker.classList.add('hidden');
        // 濠电姷鏁搁崑娑⑺囬銏犵鐎广儱顦粈鍫澝归悡搴ｆ憼闁哄拋鍓氶幈銊ヮ潨閸℃ぞ绨介梺鑽ゅ枑缁诲牆顫忔繝姘窛妞ゆ梻鍘ч～鎴濃攽閳藉棗浜滈柣顓炲€搁锝夘敋閳ь剚淇婇悜钘壩ㄩ柕澶堝劜缂嶅姊洪懡銈呮瀾闁荤喆鍎辫灋婵°倐鍋撻棁澶嬫叏濡炶浜鹃梺杞扮缁夎埖绂掗敃鍌涘殟闁靛／灞拘ゆ繝鐢靛仦閸ㄥ爼骞愰幖浣哥妞ゆ劧闄勯崑鈺呮煟濡鍤欓柛娆忥攻閵囧嫰寮介妸褎鍣ч梺浼欓檮缁捇骞冨畡鎵虫瀻闊洦妫忓Λ鐐测攽?
      }
      
      // 闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倻鈧鍠氶弫璇茬暦閻撳寒鐓ラ柛鎰ㄦ櫆濞?
      selectMonth(month) {
        this.currentDate.setMonth(month);
        this.showCalendar();
      }
      
      // 闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倿鏌ｅ☉鍗炴灓缂佽鲸鐟╅幃鈺呭矗婢跺鐣?
      selectYear(year) {
        this.currentDate.setFullYear(year);
        this.showCalendar();
      }
      
      // 婵犵數鍋為崹鍫曞箰閹间焦鏅濋柨婵嗘川閸楁岸鏌熺紒銏犳灈缁绢厸鍋撳┑鐐舵彧缁插潡鈥﹂崼鈶╁亾閿濆倸浜?
      previousYearDecade() {
        this.yearDecade -= 10;
        this.renderYearGrid();
      }
      
      // 婵犵數鍋為崹鍫曞箰閹间緡鏁勯柛鏇ㄥ幘閸楁岸鏌熺紒銏犳灈缁绢厸鍋撳┑鐐舵彧缁插潡鈥﹂崼鈶╁亾閿濆倸浜?
      nextYearDecade() {
        this.yearDecade += 10;
        this.renderYearGrid();
      }
      
      // 濠电姷鏁搁崑鐐哄箰缁嬫鍤曢柛顐ｆ礃閸嬪倿鎮楅敐搴℃灓鐎规挷鑳剁槐鎾诲醇閵忕姌銏ゆ煛娴ｅ湱鐭岀紒杈ㄦ崌瀹曟﹢鍩℃担杞版闂?
      renderYearGrid() {
        if (!this.yearGrid || !this.yearRangeElement) return;
        
        const startYear = this.yearDecade;
        const endYear = this.yearDecade + 9;
        
        // 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶宸濈€规挷鑳剁槐鎾诲醇閵忕姌銏ゆ煛娴ｅ湱鐭掗柡灞诲€濋幃鈩冩償閳╁啯顔勬繝鐢靛仦瑜板啫顭囬垾鎰佸殨濞村吋娼欑粈鍫㈡喐鐎ｎ偆顩?
        this.yearRangeElement.textContent = startYear + '-' + endYear;
        
        // 濠电姷鏁搁崑鐐哄箰閹间礁绠犻柟鐗堟緲閻撴﹢鏌″搴″箻鐎规挷鑳剁槐鎾诲醇閵忕姌銏ゆ煛娴ｅ湱鐭岀紒杈ㄦ崌瀹曟﹢鍩℃担杞版闂?
        this.yearGrid.innerHTML = '';
        
        // 闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥΟ鍝勵暢鐎规挷鑳剁槐鎾诲醇閵忕姌銏ゆ煛娴ｅ湱鐭掗柡宀€鍠撶划娆忊枎閻愵兘鏋呴梻?
        for (let year = startYear; year <= endYear; year++) {
          const yearBtn = document.createElement('button');
          yearBtn.type = 'button';
          yearBtn.className = 'year-option px-3 py-2 text-sm rounded hover:bg-gray-100';
          yearBtn.textContent = year;
          yearBtn.dataset.year = year;
          
          if (year === this.currentDate.getFullYear()) {
            yearBtn.classList.add('bg-indigo-100', 'text-indigo-600');
          }
          
          // 闂傚倸鍊搁崐鍝モ偓姘煎弮瀹曟繈寮撮姀鐘虫К濠德板€曢幊鎰暤娴ｈ櫣纾介柛顐犲灩瀛濋梺杞扮劍缁捇寮婚妶澶嬪亗閹肩补鍓濆▓顓炩攽?1900-2100
          if (year < 1900 || year > 2100) {
            yearBtn.disabled = true;
            yearBtn.classList.add('opacity-50', 'cursor-not-allowed');
          } else {
            yearBtn.addEventListener('click', () => this.selectYear(year));
          }
          
          this.yearGrid.appendChild(yearBtn);
        }
      }     
      goToToday() {
        this.currentDate = new Date();
        this.yearDecade = Math.floor(this.currentDate.getFullYear() / 10) * 10;
        this.showCalendar();
      }
      
      destroy() {
        this.hide();       
        
        if (this.input && this._forceShowHandler) {  // 濠电姷鏁搁崑鐐哄箰閹间礁绠犻柟鐗堟緲缁犳牕鈹戦悩鎻掓殶妞も晜鐓￠幃妤呮晲閸屾稒鐝曞銈嗗姃缁瑩寮婚敐澶婄厸闁稿本姘ㄦ禒鎾⒑鐠団€崇仩妞わ箓娼ч悾?
          this.input.removeEventListener('click', this._forceShowHandler);
        }
        if (this.input && this._manualInputHandler) {
          this.input.removeEventListener('blur', this._manualInputHandler);
        }
        if (this.input && this._manualKeydownHandler) {
          this.input.removeEventListener('keydown', this._manualKeydownHandler);
        }
        if (this.prevBtn && this._prevHandler) {
          this.prevBtn.removeEventListener('click', this._prevHandler);
        }
        if (this.nextBtn && this._nextHandler) {
          this.nextBtn.removeEventListener('click', this._nextHandler);
        }
        if (this.monthElement && this._showMonthHandler) {
          this.monthElement.removeEventListener('click', this._showMonthHandler);
        }
        if (this.yearElement && this._showYearHandler) {
          this.yearElement.removeEventListener('click', this._showYearHandler);
        }
        if (this.monthPicker && this._monthSelectHandler) {
          this.monthPicker.removeEventListener('click', this._monthSelectHandler);
        }
        if (this.backToCalendarBtn && this._backToCalendarHandler) {
          this.backToCalendarBtn.removeEventListener('click', this._backToCalendarHandler);
        }
        if (this.backToCalendarFromYearBtn && this._backToCalendarFromYearHandler) {
          this.backToCalendarFromYearBtn.removeEventListener('click', this._backToCalendarFromYearHandler);
        }
        if (this.prevYearDecadeBtn && this._prevYearDecadeHandler) {
          this.prevYearDecadeBtn.removeEventListener('click', this._prevYearDecadeHandler);
        }
        if (this.nextYearDecadeBtn && this._nextYearDecadeHandler) {
          this.nextYearDecadeBtn.removeEventListener('click', this._nextYearDecadeHandler);
        }
        if (this.goToTodayBtn && this._goToTodayHandler) {
          this.goToTodayBtn.removeEventListener('click', this._goToTodayHandler);
        }
        if (this._outsideClickHandler) {
          document.removeEventListener('click', this._outsideClickHandler);
        }
      }
    }
    
    // === 闂傚倷鑳堕崢褔銆冩惔銏㈩洸婵犲﹤鐗婇崑鈺呮煟閹伴潧澧伴柍缁樻礀椤法鎹勬笟顖浶ㄩ梺鑽ゅ枑閹瑰洭寮婚悢椋庢殝闂侇叏闄勬瓏闁荤喐绮嶅妯肩矓閻熸壆鏆﹂柨鐔哄Т閸楁娊鏌嶉崹娑欐珔濞存粓绠栭弻锟犲礋椤愩倗顔婇柣?===
    const TYPE_OPTIONS = [
      "濠电姷鏁搁崑鐔烘崲濠靛牏鐭嗗〒姘ｅ亾闁诡喕鍗抽幃銏ゅ川婵犲偆鈧?, "闂備浇宕甸崰鎰版偡閵夈儙娑樷攽鐎ｃ劉鍋撻崒鐐查唶闁哄洨濮寸粊锕傛⒑閸涘﹤濮堢憸鏉垮暣閺?, "闂傚倸鍊搁崐鎼佹晝閵堝鍌ㄩ柡宥庡亞娑撳秴霉閻撳寒鍤熺€规挷绶氶弻娑㈠箛椤撶偟绁烽梻?, "婵犵數鍋涢悺銊у垝瀹ュ鍨傞悹铏瑰皑閼板潡鏌涢妷顔煎缂佲偓?, "闂備礁鎼ˇ閬嶅磿閹版澘鍨傛い鏍ㄥ焹閺嬪酣鏌曡箛瀣仾濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏?, 
      "闂傚倷鑳剁涵鍫曞疾濠靛绐楅幖娣妼缁?, "闂傚倷绀侀幖顐︽偋閸℃瑧鐭撻悗娑櫳戦崣蹇涙煟閺冨倸甯堕梻?, "婵犵數鍋炲娆撳触鐎ｎ喗鍤屽Δ锝呭暙缁犵喖鏌熼幆鐗堫棄閻庢艾顦遍埀顒€绠嶉崕閬嶅箠鎼搭煉缍?, "闂備浇顕х€涒晠宕橀懡銈囩＝婵ê宕慨顒勬煕閺囥劌鐏ｇ€规挷绶氶弻娑㈠箛椤撶偟绁烽梻?, "闂傚倷鑳堕…鍫ヮ敄閸愵喖纾块柟缁㈠枟椤?闂備礁鎼ˇ顐﹀疾濠婂牆绀夐柡鍥╁枑閸?, 
      "濠电姷鏁搁崑鐐哄箰閹间礁绠熼柨鐔哄Т閸?, "闂傚倷绀侀幖顐﹀磹閻戣棄纭€闁告劕妯婂〒?闂傚倷绀侀幖顐λ囬鐐茬９闁告縿鍎插畷?, "闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟閭﹀劦?, "缂傚倸鍊烽懗鍫曟惞鎼淬垻顩叉繝濠傚閸庣喖鏌ｉ幋锝嗩棄缂?, "闂傚倷鑳堕…鍫㈡崲閹存繐鑰块柛锔诲幖閸?
    ];
    
    const CATEGORY_OPTIONS = [
      "婵犵數鍋為崹鍫曞箹閳哄倻顩叉繛鍡楄?, "闂備浇顕уù鐑姐€佹繝鍌楁灃婵炴垶菤濡?, "闂佽姘﹂～澶愬箖閸洖纾块柟娈垮枤缁€?, "闂傚倷鑳堕…鍫澝瑰璺虹婵炲棗娴氶崵?, "婵犵數濮烽弫鎼佸磻濞戞嚎浜瑰璺虹灱娑?, "闂備浇顕х€涒晠宕橀懡銈囩＝婵ê宕慨?, 
      "闂佽瀛╅鏍窗閹烘纾婚柟鍓х帛閻?, "闂傚倷鐒﹂惇褰掑垂婵犳艾绐楃€广儱妫▓浠嬫煕閵夘喖澧紒鈧?, "缂傚倸鍊风拋鏌ュ磻閹剧粯鐓曟繛鍡楃Т閸旀粓鏌?, "闂傚倷鑳堕…鍫ヮ敄閸愵喖纾块梺顒€绉寸粻?, "闂備浇宕垫慨鐢稿礉閹达箑鍨傞悷娆忓閸?
    ];

    function initCustomDropdown(inputId, listId, options) {
      const input = document.getElementById(inputId);
      const list = document.getElementById(listId);
      
      if (!input || !list) return;
      list.innerHTML = options.map(opt => 
        '<div class="dropdown-item">' + opt + '</div>'
      ).join('');
      const showList = (e) => {
        e.stopPropagation();
        document.querySelectorAll('.custom-dropdown-list').forEach(el => el.classList.remove('show'));
        list.classList.add('show');
      };

      input.addEventListener('focus', showList);
      input.addEventListener('click', showList); // 闂傚倸鍊风欢锟犲磻閸曨垰纾归柛褎顨呴崒銊╂煏閸繃宸濋柣顓熸崌閹綊宕堕妸銉хシ閻炴氨鍠撶槐鎾存媴鐟欏嫷妫撻梺鎼炲妽婵炲﹤鐣烽幋锔芥櫜濠㈣泛锕﹂ˇ?

      list.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target.classList.contains('dropdown-item')) {
          input.value = e.target.textContent;
          input.dispatchEvent(new Event('input'));
          list.classList.remove('show');
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.custom-dropdown-wrapper')) {
        document.querySelectorAll('.custom-dropdown-list').forEach(el => el.classList.remove('show'));
      }
    });

    function setupModalEventListeners() {     
      const calculateExpiryBtn = document.getElementById('calculateExpiryBtn'); // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢姀鐘点€€M闂傚倷鑳堕…鍫㈡崲閹版澘鐤柟娈垮枤閻?
      const useLunar = document.getElementById('useLunar');
      const showLunar = document.getElementById('showLunar');
      const startDate = document.getElementById('startDate');
      const expiryDate = document.getElementById('expiryDate');
      const cancelBtn = document.getElementById('cancelBtn');
      
      initCustomDropdown('customType', 'customTypeDropdown', TYPE_OPTIONS); // 闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍎戠紞鏍煙閻楀牊绶茬紒鈧畝鍕厸鐎广儱楠告晶顔界箾閸粌宓嗛柟顔筋殘閹叉挳宕熼鐘插綆缂傚倷鑳舵慨鐑藉窗閹邦喚鐭欏璺哄閸嬫捇鏁愭惔鈥茬盎濡炪倕瀛╅悷鈺呭蓟閵堝绠伴幖杈剧悼閻撯偓闁?
      initCustomDropdown('category', 'categoryDropdown', CATEGORY_OPTIONS);    
      
      if (calculateExpiryBtn) calculateExpiryBtn.addEventListener('click', calculateExpiryDate); // 缂傚倸鍊搁崐鐑芥倿閿曞倸鍨傞柣銏犳啞閸嬧晠鏌ｉ幇闈涘妞も晜鐓￠幃妤呮晲閸屾稒鐝曞?
      if (useLunar) useLunar.addEventListener('change', calculateExpiryDate);
      if (showLunar) showLunar.addEventListener('change', toggleLunarDisplay);
      if (startDate) startDate.addEventListener('change', () => updateLunarDisplay('startDate', 'startDateLunar'));
      if (expiryDate) expiryDate.addEventListener('change', () => updateLunarDisplay('expiryDate', 'expiryDateLunar'));
      if (cancelBtn) cancelBtn.addEventListener('click', () => {
        document.getElementById('subscriptionModal').classList.add('hidden');
        document.body.classList.remove('overflow-hidden'); // 闂傚倷娴囬鏍储瑜版帒鍨傜憸鐗堝吹閸ヮ剙钃熼柕澶涚畱濞堟垿鏌ｈ箛鏇炰户闁稿鎹囬幃鐢割敍濞戞氨鐦堟繝鐢靛Т閸熻櫕绔熷Ο琛℃斀?
      });

      ['startDate', 'periodValue', 'periodUnit'].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.addEventListener('change', calculateExpiryDate);
      });
      // 闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍎戠紞鏍煙閻楀牊绶茬紒鈧畝鍕厸鐎广儱鍟俊浠嬫煥濞戞﹩妯€闁哄矉绻濆畷濂稿閻樺磭浜梻渚€鈧偛鑻晶顔姐亜閿旇棄顥嬮柍褜鍓氶崫搴ㄥ礉閹存繄鏆?
      try {
        if (window.startDatePicker && typeof window.startDatePicker.destroy === 'function') window.startDatePicker.destroy();
        if (window.expiryDatePicker && typeof window.expiryDatePicker.destroy === 'function') window.expiryDatePicker.destroy();
        
        window.startDatePicker = null;
        window.expiryDatePicker = null;
        
        setTimeout(() => {
          window.startDatePicker = new CustomDatePicker(
            'startDate', 'startDatePicker', 'startDateCalendar', 
            'startDateMonth', 'startDateYear', 'startDatePrevMonth', 'startDateNextMonth'
          );
          window.expiryDatePicker = new CustomDatePicker(
            'expiryDate', 'expiryDatePicker', 'expiryDateCalendar', 
            'expiryDateMonth', 'expiryDateYear', 'expiryDatePrevMonth', 'expiryDateNextMonth'
          );
        }, 50);
      } catch (error) {
        console.error('闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍎戠紞鏍煙閻楀牊绶茬紒鈧畝鍕厸鐎广儱鍟俊浠嬫煥濞戞﹩妯€闁哄矉绻濆畷濂稿閻樺磭浜梻渚€鈧偛鑻晶顔姐亜閿旇棄顥嬮柍褜鍓氶崫搴ㄥ礉閹存繄鏆﹂柟鎯版鎯熼梺闈涱檧缁插ジ寮堕銏＄厽?', error);
      }
    }

	// 闂?script 闂傚倷绀侀幖顐ょ矓閺夋嚚娲Ω閳哄﹥鏅㈤梻浣哥仢椤戝啯绂嶅鍫熺厱妞ゆ劧绲剧粈鈧梺鍛婃煟閸庣敻骞冨Δ鍐╁枂闁告洦鍘鹃崣婵堢磽娴ｅ搫啸闁哥姵鐗曢悾宄拔旈崨顓団晠鏌曟竟顖氬鐎氭娊姊绘担鍛婂暈闁荤噦绠撻弫鍐閵堝懘妫?
  let isEditingLoading = false;
    // 3. 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇銊︽珖闁崇懓绉甸妵鍕籍閸ヮ灝鎾绘煛閸♀晛寮柡?calculateExpiryDate 闂傚倷绀侀幉锟犲垂閸忓吋鍙忛柕鍫濐槸濮规煡鏌ｉ弬鍨倯闁哄拋鍓熼幃姗€鎮欓棃娑楀闂佸搫妫欑划鎾诲蓟閻斿吋鈷愰柟閭﹀櫘濡差噣姊洪崫銉ユ瀾闁挎洏鍨归悾鐑藉閵堝懎鑰垮┑掳鍊撶粈浣糕枍濞嗘挻鈷戦柛婵嗗婢с垽鏌涢悩鍐插闁轰緡鍣ｅ畷鐑筋敇閻樿京鐟?    
	function calculateExpiryDate() {
    if (isEditingLoading) return;

	  const startDate = document.getElementById('startDate').value;
	  const periodValue = parseInt(document.getElementById('periodValue').value);
	  const periodUnit = document.getElementById('periodUnit').value;
	  const useLunar = document.getElementById('useLunar').checked;

	  if (!startDate || !periodValue || !periodUnit) {
		return;
	  }

	  if (useLunar) {
		// 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲缂佺姵濞婇弻鏇熺箾瑜嶉幊蹇撔?
		const start = new Date(startDate);
		const lunar = lunarCalendar.solar2lunar(start.getFullYear(), start.getMonth() + 1, start.getDate());
		let nextLunar = addLunarPeriod(lunar, periodValue, periodUnit);
		const solar = lunar2solar(nextLunar);
		
		// 婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎殿噮鍋婃俊鍫曞幢濞嗗本鐏冮梺纭呭亹鐞涖儵鍩€椤掆偓閸熻法寰婃ィ鍐┾拺闁告稑鈯曢鍕庢稑鈽夊Ο蹇氼潐瀵板嫰骞囬鍐冩洟鎮楅崗澶婁壕闂侀€炲苯澧柍缁樻崌楠炲鏁冮埀顒€螞濮椻偓閺岋綁鎮㈢粙娆炬缂佺虎鍘搁崑鎾绘⒒娴ｅ憡鍟為悽顖涱殘缁瑩骞嬮悩鐢碉紳闂佽宕橀褏鐚惧澶嬬厪濠㈣埖鐩顕€鏌? 
		const expiry = new Date(startDate); // 婵犵數鍋涢顓熸叏鐎涙﹩娈介柛婵勫劜閺嗘粍銇勯幇鍓佺ɑ闁告瑥绻橀幃妤呮晲鎼粹€茬凹闂佹寧绋戦ˇ鐢稿蓟閿熺姴閱囬柕蹇曞У閻庤崵绱撴担浠嬪摵闁搞劌鐖奸獮? 
		expiry.setFullYear(solar.year);  
		expiry.setMonth(solar.month - 1);  
		expiry.setDate(solar.day);  
		document.getElementById('expiryDate').value = expiry.toISOString().split('T')[0];
		console.log('start:', start);
		console.log('nextLunar:', nextLunar);
		console.log('expiry:', expiry);
		console.log('expiryDate:', document.getElementById('expiryDate').value);
		
		console.log('solar from lunar2solar:', solar);  
		console.log('solar.year:', solar.year, 'solar.month:', solar.month, 'solar.day:', solar.day);
		console.log('expiry.getTime():', expiry.getTime());  
		console.log('expiry.toString():', expiry.toString());
		
		
	  } else {
		// 闂傚倷鑳堕…鍫澝瑰璺虹婵炲棗娴氶崯鍛攽閻樺疇澹樼紒鐘冲▕閺屾洘绻涜閹冲繐袙?
		const start = new Date(startDate);
		const expiry = new Date(start);
		if (periodUnit === 'day') {
		  expiry.setDate(start.getDate() + periodValue);
		} else if (periodUnit === 'month') {
		  expiry.setMonth(start.getMonth() + periodValue);
		} else if (periodUnit === 'year') {
		  expiry.setFullYear(start.getFullYear() + periodValue);
		}
		document.getElementById('expiryDate').value = expiry.toISOString().split('T')[0];
		console.log('start:', start);
		console.log('expiry:', expiry);
		console.log('expiryDate:', document.getElementById('expiryDate').value);
	  }

	  // 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶鎼愮紒鈧崘鈺冪瘈濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴绀嬫い鎰ㄦ噰閹稿啴姊?
	  updateLunarDisplay('startDate', 'startDateLunar');
	  updateLunarDisplay('expiryDate', 'expiryDateLunar');
	}
    
    document.getElementById('closeModal').addEventListener('click', () => {
      document.getElementById('subscriptionModal').classList.add('hidden');
      document.body.classList.remove('overflow-hidden'); // 闂傚倷娴囬鏍储瑜版帒鍨傜憸鐗堝吹閸ヮ剙鐭楀璺虹墔缁ㄥ姊哄Ч鍥х仼闁规祴鈧剚娴栭柕濠忓缁♀偓婵犵數濮撮崯铏珶濡　鏀?
    });
    
    document.getElementById('subscriptionForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      
      if (!validateForm()) {
        return;
      }
      
      const id = document.getElementById('subscriptionId').value;
      const reminderUnit = document.getElementById('reminderUnit').value;
      const reminderValue = Number(document.getElementById('reminderValue').value) || 0;

      const subscription = {
        name: document.getElementById('name').value.trim(),
        customType: document.getElementById('customType').value.trim(),
        category: document.getElementById('category').value.trim(),
        subscriptionMode: document.getElementById('subscriptionMode').value, // 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇銊︽珖闁崇懓绉甸妵鍕籍閸ヮ灝鎾绘煛閸♀晛寮柡灞诲妼閳藉螣閼测晛濮伴梻渚€娼уΛ妤呭疮閺夋垹鏆﹂柨鐔哄Т閸楁娊鏌ｉ弮鍫闁稿﹥甯楃换娑氣偓娑櫭▓鐘绘煕婵犲啰澧い顏勫暣瀹曟帒顭ㄩ崟顒侇唶闂備焦瀵уΛ浣糕枖閺囥垺鍋?subscriptionMode 闂備浇顕х€涒晝绮欓幒妞尖偓鍐幢濞戣鲸鏅?
        notes: document.getElementById('notes').value.trim() || '',
        isActive: document.getElementById('isActive').checked,
        autoRenew: document.getElementById('autoRenew').checked,
        startDate: document.getElementById('startDate').value,
        expiryDate: document.getElementById('expiryDate').value,
        periodValue: Number(document.getElementById('periodValue').value),
        periodUnit: document.getElementById('periodUnit').value,
        reminderUnit: reminderUnit,
        reminderValue: reminderValue,
        reminderDays: reminderUnit === 'day' ? reminderValue : 0,
        reminderHours: reminderUnit === 'hour' ? reminderValue : undefined,
        useLunar: document.getElementById('useLunar').checked
      };
      
      const submitButton = e.target.querySelector('button[type="submit"]');
      const originalContent = submitButton.innerHTML;
      submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>' + (id ? '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樻彃鏆熼柍?..' : '婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵犲繐顩柍?..');
      submitButton.disabled = true;
      
      try {
        const url = id ? '/api/subscriptions/' + id : '/api/subscriptions';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
          method: method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(subscription)
        });
        
        const result = await response.json();
        
        if (result.success) {
          showToast((id ? '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑? : '濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸?) + '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄦ皑椤撴椽姊鸿ぐ鎺戜喊闁告挻鐟╅敐?, 'success');
          document.getElementById('subscriptionModal').classList.add('hidden');
          document.body.classList.remove('overflow-hidden'); // 闂傚倷娴囬鏍储瑜版帒鍨傜憸鐗堝吹閸ヮ剙钃熼柕澶涚畱濞堟垿鏌ｈ箛鏇炰户闁稿鎹囬幃鐢割敍濞戞氨鐦堟繝鐢靛Т閸熻櫕绔熷Ο琛℃斀?
          loadSubscriptions();
        } else {
          showToast((id ? '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑? : '濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸?) + '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺嗗亾缂佸墎鍋ゅ鍫曞醇椤愵澀鍑介悶? ' + (result.message || '闂傚倷绀侀幖顐︽偋濠婂嫮顩查柣鎰劋閸嬪倿鏌ㄩ悢鍝勑ｉ柣鎾卞劜缁绘盯宕卞Ο杞板垔闂?), 'error');
        }
      } catch (error) {
        console.error((id ? '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑? : '濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸?) + '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺嗗亾缂佸墎鍋ゅ鍫曞醇椤愵澀鍑介悶?', error);
        showToast((id ? '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑? : '濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸?) + '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺嗗亾缂佸墎鍋ゅ鍫曞醇椤愵澀鍑介悶姘箞濮婃椽骞愭惔锝傛闂佹椿鍘虹欢姘躲€佸棰濇晢闁稿本绮庨悡鎾绘倵楠炲灝鍔氶柟鍐茬箻瀹曟劙鎮介崨濠勫幈闂佸綊鍋婇崜娑樻毄闂?, 'error');
      } finally {
        submitButton.innerHTML = originalContent;
        submitButton.disabled = false;
      }
    });
    
	    // 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇銊︽珖闁崇懓绉甸妵鍕籍閸ヮ灝鎾绘煛閸♀晛寮柡灞诲妼閳藉螣閼测晙绱樼紓鍌欑窔绾憡绂嶅┑鍡╃劷闊洦绋戠粻锝夋煥濠靛棝顎楅柟顔兼嚇濮婂宕掑顒佹闂佺懓鍟跨换鎰扳€旈崘顔肩＜闁绘劘灏欓崐鐐烘⒑缂佹ê濮囬柣掳鍔戦崺?useLunar 闂備浇顕х€涒晝绮欓幒妞尖偓鍐幢濞戣鲸鏅?
    async function editSubscription(e) {
      const id = e.target.dataset.id || e.target.parentElement.dataset.id;
      
      try {
        const response = await fetch('/api/subscriptions/' + id);
        const subscription = await response.json();
        
        if (subscription) {
          document.getElementById('modalTitle').textContent = '缂傚倸鍊搁崐鎼佸磹瑜版帗鍋嬮柣鎰仛椤愯姤銇勯幇鈺佲偓鏍ㄥ垔婵傚憡鐓忛煫鍥ь儏閳ь剚鐗犻敐?;
          document.getElementById('subscriptionId').value = subscription.id;
          document.getElementById('name').value = subscription.name;
          document.getElementById('subscriptionMode').value = subscription.subscriptionMode || 'cycle'; // 婵犳鍠楃敮妤冪矙閹烘せ鈧箓宕奸妷顔芥櫍缂傚倷鐒﹂…鍥煝?cycle
          document.getElementById('customType').value = subscription.customType || '';
          document.getElementById('category').value = subscription.category || '';
          document.getElementById('notes').value = subscription.notes || '';
          document.getElementById('isActive').checked = subscription.isActive !== false;
          document.getElementById('autoRenew').checked = subscription.autoRenew !== false;
          document.getElementById('startDate').value = subscription.startDate ? subscription.startDate.split('T')[0] : '';
          document.getElementById('expiryDate').value = subscription.expiryDate ? subscription.expiryDate.split('T')[0] : '';
          document.getElementById('periodValue').value = subscription.periodValue || 1;
          document.getElementById('periodUnit').value = subscription.periodUnit || 'month';
          const reminderUnit = subscription.reminderUnit || (subscription.reminderHours !== undefined ? 'hour' : 'day');
          let reminderValue;
          if (reminderUnit === 'hour') {
            if (subscription.reminderValue !== undefined && subscription.reminderValue !== null) {
              reminderValue = subscription.reminderValue;
            } else if (subscription.reminderHours !== undefined) {
              reminderValue = subscription.reminderHours;
            } else {
              reminderValue = 0;
            }
          } else {
            if (subscription.reminderValue !== undefined && subscription.reminderValue !== null) {
              reminderValue = subscription.reminderValue;
            } else if (subscription.reminderDays !== undefined) {
              reminderValue = subscription.reminderDays;
            } else {
              reminderValue = 7;
            }
          }
          document.getElementById('reminderUnit').value = reminderUnit;
          document.getElementById('reminderValue').value = reminderValue;
          document.getElementById('useLunar').checked = !!subscription.useLunar;
          
          clearFieldErrors();
          loadLunarPreference();
          document.getElementById('subscriptionModal').classList.remove('hidden');
          document.body.classList.add('overflow-hidden'); // 缂傚倸鍊风粈渚€宕愰悜鑺ュ€块柨鏇炲亞閺佸棙绻涢幋娆忕仾闁搞倕瀚伴幃姗€鎮欓棃娑楀闂佺粯绻嶉崹杈╂崲濠靛洨绡€闁告劦鍘奸ˉ婵囩節?
          
          // 闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柣鎴濐潟閳ь剙鎳橀弫鍐磼濞戞瑦鐝繝娈垮枟椤牊绂嶉鈧—鍐╃鐎ｎ亞楠囬梺鍓插亞閸犲酣鎮樻潏銊ｄ簻闁规儳纾粔鐑樻叏婵犲倶鍋㈢€规洏鍔戦、娆戠驳鐎ｎ倣婵嗏攽閻愭潙鐏︽慨濠傤煼瀹曚即寮借閳ь剚甯″畷婊勬媴閻熺増姣囧┑鐐存尰閸╁啴宕戦幘缁樼厱闁挎繂妫欓崐鎰偓娈垮櫘閸撶喖鐛箛鎾舵殕濠电姴鍊瑰▍妤冪磽閸屾艾鈧悂宕板璺虹獥闁哄洨濮炬慨鎶芥煏婵犲繐顩い鈺冨厴閺屾盯骞橀懠顒€濡界紒鍓у珡閸ャ劎鍘卞┑顔筋焽閸樠勬櫠椤旂晫绠?
          setupModalEventListeners();

          // 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶鎼愮紒鈧崘鈺冪瘈濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴绀嬫い鎰ㄦ噰閹稿啴姊?
          setTimeout(() => {
            updateLunarDisplay('startDate', 'startDateLunar');
            updateLunarDisplay('expiryDate', 'expiryDateLunar');
            // 闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柣鎴濐潟閳ь剙鎳橀弫鍐磼濞戞瑦鐝繝娈垮枟閿曗晠宕滃棰濇晝濞寸姴顑呯痪褔鏌嶉崫鍕殭闁哄鐩弻娑㈡晲閸℃ê鍞夐悗娈垮枔閸旀垿鐛崱姘兼Щ濡炪値鍋撶紞浣割嚕閸洘鍊烽柟娈垮枤閻撴捇姊虹悰鈥充壕闂佹寧绻傞ˇ浼村疾椤掑倵鍋撻崗澶婁壕闂侀€炲苯澧撮柟顔芥そ楠炲鈹戦幇顒侇唫?DatePicker 闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍎戠紞鏍煙閻楀牊绶茬紒鈧畝鍕厸鐎广儱楠搁崝顕€鏌￠崶銉ョ仼闁活厽顨婇弻鐔衡偓鐢殿焾鏍￠梺?change 婵犵數鍋涢悺銊у垝瀹€鍕垫晞闁告洦鍋€閺嬪酣鏌曡箛瀣伄缁炬儳銈搁弻鐔煎箚瑜忛幗鐘绘倶?
            setTimeout(() => {
                isEditingLoading = false;
            }, 200);
          }, 100);
        }
      } catch (error) {
        console.error('闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷銏℃珕濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏濠㈣泛顬芥惔銊ョ倞闁挎繂鎳庨埛澶嬬箾鐎电甯堕柟鍐茬箰椤曘儵宕熼浣虹Ф濡炪倖鍔戦崕?', error);
        showToast('闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷銏℃珕濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏濠㈣泛顬芥惔銊ョ倞闁挎繂鎳庨埛澶嬬箾鐎电甯堕柟鍐茬箰椤曘儵宕熼浣虹Ф濡炪倖鍔戦崕?, 'error');
        isEditingLoading = false; // 闂佽瀛╅鏍窗閺嶎厼纾归柟闂寸劍閸嬪鏌涢锝嗙缂侇偄绉归弻锟犲醇閵忊剝姣勯梺浼欑畱缁夊綊骞冮悜钘夊嵆婵浜悰銏ゆ⒑闂堚晝绋婚柟绋垮暱椤曪綁濡搁敂鍝勪簼闂佸憡鍔忛弲婊堝汲?
      }
    }
    
    async function deleteSubscription(e) {
      const id = e.target.dataset.id || e.target.parentElement.dataset.id;
      
      if (!confirm('缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楅柡宥庡幗閸嬧晠鏌涢幘妤€瀚弳顐ｇ箾鏉堝墽鎮兼い顓炵墦閹﹢鍩￠崨顔规嫽闂佸憡娲嶉弲娑㈠焵椤掍胶銆掗柟骞垮灲瀵粙濡歌閺嬫牕顪冮妶鍛婵炴潙鍊垮畷銉╁磼閻愮补鎷婚梺鍛婂姂閸斿秹宕宠ぐ鎺撶厵妞ゆ柣鍔屽ú锕傚疾椤掑嫭鐓熼柡鍌氱仢椤ュ繘鏌涢弬鍨殻闁哄瞼鍠栧畷褰掝敊閹锋﹫绱曠槐鎾愁吋閸℃ǚ鎷圭紓浣割儏椤︻垶顢樻總绋垮窛妞ゆ挴妲呴崬褰掓⒒娴ｇ瓔鍤冮柛妯虹秺瀹曠銇愰幑銈呮喘瀵濡烽妷?)) {
        return;
      }
      
      const button = e.target.tagName === 'BUTTON' ? e.target : e.target.parentElement;
      const originalContent = button.innerHTML;
      button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撶儐鍔夌紓?..';
      button.disabled = true;
      
      try {
        const response = await fetch('/api/subscriptions/' + id, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          showToast('闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撱垹寮板Δ鐘靛仜椤戝鐛崶顒夋晢闁逞屽墴閿?, 'success');
          loadSubscriptions();
        } else {
          const error = await response.json();
          showToast('闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撶儐鍔夐悗鍨緲鐎氼厼顭囪箛娑辨晝闁? ' + (error.message || '闂傚倷绀侀幖顐︽偋濠婂嫮顩查柣鎰劋閸嬪倿鏌ㄩ悢鍝勑ｉ柣鎾卞劜缁绘盯宕卞Ο杞板垔闂?), 'error');
          button.innerHTML = originalContent;
          button.disabled = false;
        }
      } catch (error) {
        console.error('闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撶喐宕抽梺鐟板槻椤戝鎱ㄩ埀顒勬煏閸繃锛嶆繛鍏煎姈缁绘繈濮€閳ュ啿濮哥紓渚囧枛婢т粙骞?', error);
        showToast('闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撶儐鍔夐悗鍨緲鐎氼厼顭囪箛娑辨晝闁靛鍔栧ú鐔煎蓟閵娿儮妲堟俊顖濆亹閸旑喖顪冮妶鍡樺闁告挻绋撻崚鎺戔枎韫囷絽鎮戦梺鍛婁緱閸犳牠鍩€椤掑倹鏆柡灞剧洴楠炲洭顢楅崒鍌樺劦閺?, 'error');
        button.innerHTML = originalContent;
        button.disabled = false;
      }
    }
    
    // 闂傚倷鑳堕…鍫㈡崲閸儱绀夌€光偓閸曨剙鍓冲銈嗗笒鐎氼剛鐚惧澶嬪仯闁告繂瀚幆鍫ユ⒒閸涱噯鑰挎慨濠冩そ瀵墎鎹勯妸鎰╁€濋弻?
    let globalTimezone = 'UTC';
    
    // 濠电姷顣藉Σ鍛村磻閳ь剟鏌涚€ｎ偅灏扮紒缁樼洴瀵爼骞嬮鐐插婵犵绱曢崑娑㈠磹閸喚鏆﹂柣妯肩帛閸婄粯淇婇婵嗗惞闁告垳绮欏?
    function checkTimezoneUpdate() {
      const lastUpdate = localStorage.getItem('timezoneUpdated');
      if (lastUpdate) {
        const updateTime = parseInt(lastUpdate);
        const currentTime = Date.now();
        // 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞闁归偊鍓涢惈鍕煟閻樺弶鎯堥柟纰卞亰濮婃儳顫滈埀顒勫蓟閿熺姴鐐婄憸蹇涘箺閻樼粯鐓涢悘鐐存灮闊剛鈧娲╃紞渚€鐛€ｎ喗鍋愰柧蹇ｅ亝椤忕喖姊绘笟鈧鑽ゆ嫻閻旂厧绀夌€广儱鎳岄埀顒佸浮閹虫粓宕归鈩冨攭?缂傚倸鍊风粈渚€藝閹殿喗鏆滈柟鐑橆殔閼稿綊鏌熺紒銏犳灍闁哄拋鍓熼幃姗€鎮欓懜娈挎闂佽绻掗崰鏍蓟濞戙垹绠虫俊銈勭劍閺嗙娀姊洪崫鍕闁挎洏鍎垫俊鐢稿礋椤栨稑浠洪梺鍛婄☉閿曘儵濡?
        if (currentTime - updateTime < 5000) {
          localStorage.removeItem('timezoneUpdated');
          window.location.reload();
        }
      }
    }
    
    // 婵犵绱曢崑鎴﹀磹濡ゅ懎鏋侀悹鍥ф▕閻掕棄霉閸忓吋缍戠紒鈧径鎰厽婵☆垳鍘ч崝瀣磼娴ｅ嘲宓嗛柡宀嬬節瀹曟﹢顢橀悙闈涘缚婵＄偑鍊戦崕閬嶅箠濡警鍤曞┑鐘宠壘鍞梺鎸庢⒒閻℃柨危椤栫偞鈷戦柛娑橈功婢ч亶鏌涙惔娑樷偓鏇犲弲闂佺鍕垫當婵?
    window.addEventListener('load', () => {
      checkTimezoneUpdate();
      loadSubscriptions();
    });
    
    // 闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷戦懓鍧楁煃閵夛妇绐炴繛鎴欏灩閻掑灚銇勯幒鎴濐仼闁藉啰鍠栭弻鏇熷緞濞戙垺顎嶅銇礁娲﹂悡鏇㈡煛瀹ュ骸浜滈柛鏂款儐缁绘盯骞撻幒鎾充淮閻庢鍣崜娑㈠极椤曗偓椤㈡瑩宕滆濡茶鲸绻?缂傚倸鍊风粈渚€藝閹殿喗鏆滄俊銈呮儰婢舵劕宸濋柡澶嬪灱閹芥洟姊洪棃娑辨Ф闁稿﹥顨婇、鏃€娼忛妸褏顔曢梺绯曗偓宕囩妞ゎ偄顦辩槐?
    setInterval(checkTimezoneUpdate, 2000);

    // 闂備浇顕ф绋匡耿闁秴纾婚柣鎰▕濞撳鏌涘畝鈧崑娑㈠矗婵犲洦鐓曢柟鐐仦濡炴帞鍒掗悽鐢电＝濞撴艾娲ら悘銉р偓瑙勬礈閺佹悂宕氶幒鎳ㄦ椽顢旈崟顓犳綁闂備礁澹婇崑鍛哄鈧弫宥夋偄閸忚偐鍘卞┑鐘诧工閸燁垰锕㈤悧鍫滅箚闁绘劖褰冮埀顒€鐏濋悾?
    async function showSystemTime() {
      try {
        // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎閻熸瑱绠撻獮鏍垝閸忓浜鹃柟鎯版瑜版瑩姊婚崒娆戝妽婵犮垺顭囩划鏃堝醇閺囩喎浠鹃梺绯曞墲缁嬫帡宕曞澶嬬厱闁哄洢鍔屾晶顖涖亜锜婚崶銊у幈?
        const response = await fetch('/api/config');
        const config = await response.json();
        globalTimezone = config.TIMEZONE || 'UTC';
        
        // 闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫯鐧侀柛娑卞瀺椤忓牊鈷戦柛娑橈攻鐏忣厾绱掓径鎰锭妞ゎ亜鍟村畷鎺楁倷缁瀚?
        function formatTime(dt, tz) {
          return dt.toLocaleString('zh-CN', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
        }
        function formatTimezoneDisplay(tz) {
          try {
            // 婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎殿噮鍋婃俊鑸靛緞婵犲倸绁梻浣告惈椤︿即宕归棃娑掓瀺婵炲棙鍨瑰Λ顖涖亜閹炬鍟悘鎾斥攽閻愯尙澧涢柛銊ョ仢椤曪綁顢欓悙顒€纾梺鍛婄箓鐎氭澘鈻撻鍕拺缂佸顑欓崕蹇曠磼缂佹ê绗傜紒銊︽そ閺岋綁鎮╂潏鈺冪摌缂備浇椴稿ú鐔煎箖閻愵剛绡€婵﹩鍓氶ˉ婵嬫煟閻斿摜鎳冮悗姘煎櫍婵?
            const now = new Date();
            const dtf = new Intl.DateTimeFormat('en-US', {
              timeZone: tz,
              hour12: false,
              year: 'numeric', month: '2-digit', day: '2-digit',
              hour: '2-digit', minute: '2-digit', second: '2-digit'
            });
            const parts = dtf.formatToParts(now);
            const get = type => Number(parts.find(x => x.type === type).value);
            const target = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
            const utc = now.getTime();
            const offset = Math.round((target - utc) / (1000 * 60 * 60));
            
            // 闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊с€掗柍缁樻⒐閵囧嫰骞樼捄鐑樼€鹃梺璇插瘨閸ｏ綁寮诲☉姗嗘僵妞ゆ帒鍊愰妶鍥ㄥ仏闁靛ň鏅滈悡娑㈡煕閺囥劌骞栫€涙繈姊?
            const timezoneNames = {
              'UTC': '婵犵數鍋為崹鍫曞箰婵犳碍鍋嬫繝濠傜墕閻ょ偓銇勯幇鍓佺暠闁告劏鍋撻梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?,
              'Asia/Shanghai': '婵犵數鍋為崹鍫曞箹閳哄懎鍌ㄩ柣鎾崇瘍閻熸嫈鏃堝川椤撶偛鏁ら梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?,
              'Asia/Hong_Kong': '婵犵妲呴崑鎾跺緤妤ｅ啯鍋￠柨鏇炲€归崵鍫ユ煙閻楀牊绶茬紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?,
              'Asia/Taipei': '闂傚倷绀侀幉锟犳偡閿曗偓椤灝螣鐏忔牕浜鹃柛顭戝亜閳绘洜鈧鍣崳锝呯暦婵傜鍗抽柣鏇炲€婚崥?,
              'Asia/Singapore': '闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘俊顖滅帛閸欏繘鏌ｉ幇顒佹儓闂佽￥鍊濋弻宥夊煛娴ｅ憡娈插銇礁娲﹂埛?,
              'Asia/Tokyo': '闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼板灝霉閸忓吋缍戠紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?,
              'Asia/Seoul': '闂傚倸鍊搁崐姝屽闂佸搫鎳忕粙鎴︽箒濠德板€曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥?,
              'America/New_York': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵犵數濮撮敃銈夋偋閸℃稑绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱?,
              'America/Los_Angeles': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呴崫銉х嵁婵＄偑鍊曠换鎰偓姘嵆楠炴劙顢楁担铏诡啎闂佸湱绮敮鈺呭磿閹邦厺绻嗛柣鎰絻閳ь剙鐏濋～?,
              'America/Chicago': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵＄偑鍊栭幐鍫曞垂瑜版帒绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱?,
              'America/Denver': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀棃宕樿閸曞啴姊洪崨濠庢畼闁稿鍋ゅ畷鐔搞偅閸愨晝鍘搁梺鍛婂姂閸斿酣宕洪敐鍡曠箚?,
              'Europe/London': '闂傚倷娴囨竟鍫ヮ敋瑜嶉悾鐑筋敆閳ь剟婀佸┑掳鍊曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥?,
              'Europe/Paris': '闂佽娴烽幊鎾诲箟閿熺姴绠扮€规洖娲ら崹婵嬫煟濡鍤欑紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?,
              'Europe/Berlin': '闂傚倷绀侀幖顐︽嚐椤栨粍宕查柟杈鹃檮閸婂爼鏌涢弴銊ョ仩缂侇偄绉归弻娑㈩敃閿濆棛顦ㄩ梺?,
              'Europe/Moscow': '闂傚倷娴囬崑鎰版惞鎼淬劌纾婚柛娑欐綑閽冪喎顭跨捄铏圭伇闁活厽鎹囬弻鐔衡偓鐢殿焾娴狅附銇勮熁閸ャ劉鎷?,
              'Australia/Sydney': '闂傚倷娴囬鏍窗閺嶎厔鍥敍閻愯尙顦╅悷婊呭鐢帞鐚惧澶嬬厱妞ゆ劧绲剧粈鍐煥?,
              'Australia/Melbourne': '婵犵數濮幏鍐╂媴缁嬫鐎抽梻浣圭湽閸斿酣寮拠宸殨闁汇垹澹婇弫鍡椕归敐鍫殐婵″樊鍨跺?,
              'Pacific/Auckland': '婵犵數濞€濞佳囧磹閸洖纾块梺顒€绉撮崒銊╂煟濡鍤欑紒鈧崒鐐寸厽婵°倐鍋撻柣妤€锕棟鐟滄柨顫?
            };
            
            const offsetStr = offset >= 0 ? '+' + offset : offset;
            const timezoneName = timezoneNames[tz] || tz;
            return timezoneName + ' (UTC' + offsetStr + ')';
          } catch (error) {
            console.error('闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫮袪闁告柨绉硅棟鐟滄棃寮诲☉銏犲唨妞ゆ劑鍨规俊鍝勨攽閳藉棗鐏犳い锕佷含閸掓帡宕奸妷銉ょ炊闂佸憡娲嶉弲娆撳级椤撱垺鐓?', error);
            return tz;
          }
        }
        function update() {
          const now = new Date();
          const timeStr = formatTime(now, globalTimezone);
          const tzStr = formatTimezoneDisplay(globalTimezone);
          const el = document.getElementById('systemTimeDisplay');
          if (el) {
            el.textContent = timeStr + '  ' + tzStr;
          }
          // 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樻彃顏柣顓熸崌閹綊宕堕妸銉хシ閻炴氨鍠撶槐鎾存媴鐟欏嫷妫撻梺鎼炲妼瀹曨剝鐏掓繝銏ｆ硾閻ジ鎯?
          const mobileEl = document.getElementById('mobileTimeDisplay');
          if (mobileEl) {
            mobileEl.textContent = timeStr + ' ' + tzStr;
          }
        }
        update();
        // 濠电姵顔栭崳顖滃緤閻ｅ本宕查柟鐑橆殣缂嶆牗淇婇妶鍛櫣缂佲偓閸℃稒鈷戦柛顭戝櫘閸庢劙鏌ｉ幘顖氫壕
        setInterval(update, 1000);
        
        // 闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷戦懓鍧楁煃閵夛妇绐炴繛鎴欏灩閻掑灚銇勯幒鎴濐仼闁藉啰鍠栭弻鏇熷緞濞戙垺顎嶅銇礁娲﹂悡鏇㈡煛瀹擃喖瀚崕鎾绘偡濠婂嫭绶叉い锕傛涧閻ｇ兘鎮╃拠鎻掑敤閻熸粍鍨归埀顒佺閻熲晛顫忓ú顏勭闁圭儤鏋敐澶嬬厸閻忕偞鏋婚煬顒傗偓瑙勬礃缁诲牓骞冮埡鍛€绘俊顖滎儠閸嬫﹢姊洪懡銈呅￠梻鍕Ч瀹曞綊鎸婃竟鈺嬬秮瀹曠喖顢涘槌栨Т婵犲痉鏉库偓鏇犫偓姘ュ姂閸┾偓妞ゆ巻鍋撻柛鐔告尦瀵偄顓兼径濠囧敹闂佺粯姊婚崕銈堫杻30缂傚倸鍊风粈渚€藝閹殿喗鏆滄俊銈呮儰婢舵劕宸濋柡澶嬪灱閹芥洟姊洪棃娑辨Ф闁稿﹥顨婇、鏃€娼忛妸褏顔曢梺绯曗偓宕囩妞ゎ偄顦辩槐?
        setInterval(async () => {
          try {
            const response = await fetch('/api/config');
            const config = await response.json();
            const newTimezone = config.TIMEZONE || 'UTC';
            
            if (globalTimezone !== newTimezone) {
              globalTimezone = newTimezone;
              console.log('闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊ュ毈闁哥喎鎳橀弻娑樷枎韫囷絾效缂備胶铏庨崹鍫曞蓟閿熺姴纾奸柣鎴濇濞堛儵鏌?', globalTimezone);
              // 闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柣銏㈩焾閽冪喎鈹戦悩鍙夋悙缂佲偓婢舵劖鐓熸俊顖滃帶閸斿绱掓担宄板祮闁诡喛顫夐幏鍛存濞戞矮绱欐繝纰樺墲瑜板啰鈧碍婢橀悾宄邦潩椤戔晜妫冨畷鐔煎煘閹傚闂佸憡鍔忛弲婵嬨€呴悜鑺ョ厪濠㈣埖鐩顔剧磼缂併垹鐏﹂柡宀嬬節瀹曟帒鈽夊▎鎴濆殥闂備線娼уú銈壦囬棃娑卞殨妞ゆ劧绠戠粻顖溾偓鍏夊亾濠电姴鍊归崐搴ｇ磽?
              loadSubscriptions();
            }
          } catch (error) {
            console.error('濠电姷顣藉Σ鍛村磻閳ь剟鏌涚€ｎ偅宕岄柡宀嬬磿娴狅妇鎷犻幓鎺戭潥婵犵绱曢崑娑㈠磹閸喚鏆﹂柣妯肩帛閸婄粯淇婇婵嗗惞闁告垳绮欏娲传閸曨偀鍋撻悷閭︾唵婵せ鍋撳┑锛勬暬楠炲鎮╅崘宸紩?', error);
          }
        }, 30000);
        
        // 闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍎戠紞鏍煙閻楀牊绶茬紒鈧径鎰厽婵☆垳鍘ч崝瀣磼娴ｅ嘲宓嗛柟顔款潐閹峰懘妫冨☉姘礄婵犵鍓濊ぐ鍐偓姘緲閻ｅ嘲顫濋鈺傛瀹曠喖鍩為幆褌澹?
        loadSubscriptions();
      } catch (e) {
        // 闂傚倷绀侀幉锟犲垂鐠轰警娓诲ù鐘差儏閺嬩礁鈹戦悩鍙夋悙缂侇偄绉归弻銈囩矙鐠恒劋绮甸梺宕囩帛濮婅崵妲愰幒妤€鐒垫い鎺戝閸婄粯淇婇婊呭笡閻庢碍濞婂娲閳轰緡娲繝鈷€鍕垫當妞ゎ亜鍟村畷鎺楁倷缁瀚?
        const el = document.getElementById('systemTimeDisplay');
        if (el) {
          el.textContent = new Date().toLocaleString();
        }
      }
    }
    showSystemTime();
    // --- 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇闈涙灍闁哄拋鍓氶幈銊ノ熼懡銈嗏枈闂佸啿鎼幊搴ｇ矆婢舵劖鐓忓┑鐐戝啫顨欑紒杈ㄦ崌濮婃椽宕楅悡搴殝缂備緡鍠栭懟顖炴偩閻戣姤鍋勯柣鎾虫捣椤斿﹪鎮峰鍐х€规洖鎼灃闁告侗鍠栧▓妤€鈹戦鏂や緵闁告ü绮欓獮?---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        } else {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        }
      });           
      mobileMenu.querySelectorAll('a').forEach(link => {  // 闂傚倷鑳剁划顖炲礉濡ゅ懎绠犻柟鎹愵嚙閸氳銇勯弴妤€浜鹃梺鍦劜缁蹭粙鈥﹂妸鈺佺闁靛ě灞拘ф繝纰夌磿閸嬫垿宕愬Δ鍛偓浣圭節閸パ冩優濠电姴锕ら悧鍡欑矆婢舵劖鐓忓┑鐐茬仢閸旀氨鎲搁幍顔尖枅婵?
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
        });
      });
    }
  </script>
</body>
</html>
`;

const configPage = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>缂傚倸鍊风欢锟犲垂闂堟稓鏆﹂柣銏ゆ涧閸ㄦ繃绻涘顔荤凹闁绘挴鍋撻柣搴＄畭閸庡崬煤閵娾晛鍑?- 闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺С缁楀姊洪幐搴ｂ槈閻庢凹鍙冨畷鎰版倷閻㈢數锛滃銈嗙墬缁诲倿宕ラ崷顓犵＜?/title>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/2.2.19/tailwind.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
  ${themeResources} <style>
    .btn-primary { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); transition: all 0.3s; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    .btn-secondary { background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%); transition: all 0.3s; }
    .btn-secondary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); }
    
    .toast {
      position: fixed; top: 20px; right: 20px; padding: 12px 20px; border-radius: 8px;
      color: white; font-weight: 500; z-index: 1000; transform: translateX(400px);
      transition: all 0.3s ease-in-out; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .toast.show { transform: translateX(0); }
    .toast.success { background-color: #10b981; }
    .toast.error { background-color: #ef4444; }
    .toast.info { background-color: #3b82f6; }
    .toast.warning { background-color: #f59e0b; }
    
    .config-section { 
      border: 1px solid #e5e7eb; 
      border-radius: 8px; 
      padding: 16px; 
      margin-bottom: 24px; 
    }
    .config-section.active { 
      background-color: #f8fafc; 
      border-color: #6366f1; 
    }
    .config-section.inactive { 
      background-color: #f9fafb; 
      opacity: 0.7; 
    }
    /* === Config Page 闂傚倷绀侀幖顐⑽涘▎鎾扁偓鍐╃節閸曨偄鐏婇梺鎸庢磵閸嬫捇鎽堕敐澶嬬厓闁靛鍎抽敍宥囩棯椤撴稑浜炬繝鐢靛剳缁茶棄霉閸岀偛绐楅柡宥庡帞?=== */
    html.dark .config-section {
      border-color: #374151;
    }
    html.dark .config-section.active {
      background-color: rgba(31, 41, 55, 0.5); /* #1f2937 with opacity */
      border-color: #818cf8;
    }
    html.dark .config-section.inactive {
      background-color: #111827;
      opacity: 0.5;
    }
    html.dark .bg-indigo-50 {
        background-color: rgba(55, 65, 81, 0.5) !important; /* 濠电姷鏁搁崕鎴犵礊閳ь剙霉濠婂骸澧悗闈涖偢瀹曞崬鈽夊▎蹇旂杽闂備礁婀辩划顖滄暜閻愬搫鏋侀柕濞炬櫆閳锋垶銇勯幇鈺佺伄缂佺姴寮舵穱?*/
        border-color: #4b5563 !important;
    }
    html.dark .text-indigo-700 {
        color: #a5b4fc !important; /* 濠电姷鏁搁崑鐐差焽濞嗘挸绠犳俊顖欒閻掔晫鎲搁弮鍫濈?*/
    }
  </style>
</head>
<body class="bg-gray-100 min-h-screen">
  <div id="toast-container"></div>

  <nav class="bg-white shadow-md relative z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center shrink-0">
          <div class="flex items-center">
            <i class="fas fa-calendar-check text-indigo-600 text-2xl mr-2"></i>
            <span class="font-bold text-xl text-gray-800">闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺С缁楀姊洪幐搴ｂ槈閻庢凹鍙冨畷鎰版倷閻㈢數锛滃銈嗙墬缁诲倿宕ラ崷顓犵＜?/span>
          </div>
          <span id="systemTimeDisplay" class="ml-4 text-base text-indigo-600 font-normal hidden md:block pt-1"></span>
        </div>
          
        <div class="hidden md:flex items-center space-x-4 ml-auto">
          <a href="/admin" class="text-gray-700 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-300 px-3 py-2 rounded-md text-sm font-medium transition">
            <i class="fas fa-list mr-1"></i>闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄦ皑椤︻偄鈹戞幊閸婃洜鈧哎鍔戦崺鈧?
          </a>
          <a href="/admin/config" class="text-indigo-600 border-b-2 border-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition">
            <i class="fas fa-cog mr-1"></i>缂傚倸鍊风欢锟犲垂闂堟稓鏆﹂柣銏ゆ涧閸ㄦ繃绻涘顔荤凹闁绘挴鍋撻柣搴＄畭閸庡崬煤閵娾晛鍑?
          </a>
          <a href="/api/logout" class="text-gray-700 hover:text-red-600 border-b-2 border-transparent hover:border-red-300 px-3 py-2 rounded-md text-sm font-medium transition">
            <i class="fas fa-sign-out-alt mr-1"></i>闂傚倸鍊风欢锟犲磻閳ь剟鏌涚€ｎ偅宕岄柡灞剧洴楠炲鏁愰崱鈺€鍝楁繝鐢靛仜閹冲矂宕曢幘顔嘉?
          </a>
        </div>

        <div class="flex items-center md:hidden ml-auto">
          <button id="mobile-menu-btn" type="button" class="text-gray-600 hover:text-indigo-600 focus:outline-none p-2 rounded-md hover:bg-gray-100 active:bg-gray-200 transition-colors">
            <i class="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>
    </div>

    <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-b border-gray-200 w-full">
      <div class="px-4 pt-2 pb-4 space-y-2">
        <div id="mobileTimeDisplay" class="px-3 py-2 text-xs text-indigo-600 text-right border-b border-gray-100 mb-2"></div>
        <a href="/admin" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 active:bg-indigo-100 transition-colors">
          <i class="fas fa-list w-6 text-center mr-2"></i>闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄦ皑椤︻偄鈹戞幊閸婃洜鈧哎鍔戦崺鈧?
        </a>
        <a href="/admin/config" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 active:bg-indigo-100 transition-colors">
          <i class="fas fa-cog w-6 text-center mr-2"></i>缂傚倸鍊风欢锟犲垂闂堟稓鏆﹂柣銏ゆ涧閸ㄦ繃绻涘顔荤凹闁绘挴鍋撻柣搴＄畭閸庡崬煤閵娾晛鍑?
        </a>
        <a href="/api/logout" class="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 active:bg-red-100 transition-colors">
          <i class="fas fa-sign-out-alt w-6 text-center mr-2"></i>闂傚倸鍊风欢锟犲磻閳ь剟鏌涚€ｎ偅宕岄柡灞剧洴楠炲鏁愰崱鈺€鍝楁繝鐢靛仜閹冲矂宕曢幘顔嘉?
        </a>
      </div>
    </div>
  </nav>
  
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div class="bg-white rounded-lg shadow-md p-6">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">缂傚倸鍊风欢锟犲垂闂堟稓鏆﹂柣銏ゆ涧閸ㄦ繃绻涘顔荤凹闁绘挴鍋撻柣搴＄畭閸庡崬煤閵娾晛鍑?/h2>
      
      <form id="configForm" class="space-y-8">
        <div class="border-b border-gray-200 pb-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">缂傚倸鍊烽懗鑸靛垔鐎靛憡顫曢柡鍥ュ灩缁犳牕鈹戦悩鍙夋悙鐎瑰憡绻冩穱濠囶敍濮樺彉铏庡銈忚吂閺呯娀寮?/h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="adminUsername" class="block text-sm font-medium text-gray-700">闂傚倷鐒﹀鍨焽閸ф绀夌€广儱顦弰銉︾箾閹存瑥鐏╅悷?/label>
              <input type="text" id="adminUsername" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
            </div>
            <div>
              <label for="adminPassword" class="block text-sm font-medium text-gray-700">闂備浇顕ч柊锝咁焽瑜嶈灋婵炴垯鍨洪崑?/label>
              <input type="password" id="adminPassword" placeholder="婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掑嫷妫戠紒顕呭幗瀵板嫮鈧綆鍏橀弨鍐差渻閵堝棙顥嗗┑顔哄€濆鎶筋敇閵忊€斥偓鐢告⒒閸喓鈯曟い銉у█閺岋綁寮介妸褏鐓夐梺杞扮缁夋挳鎮惧┑瀣闁诡垎鍕靛敼闂傚倷妞掔槐顔惧緤妤ｅ啯鍋＄憸鏃堝春? class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <p class="mt-1 text-sm text-gray-500">闂傚倷妞掔槐顔惧緤妤ｅ啯鍋＄憸鏃堝春閻愬搫鍐€妞ゆ劧绲芥禒鎺楁⒑闂堟丹娑欐媴妞嬪酣鈹忔繝鐢靛仦閸ㄥ爼骞愰崫銉х煋闁规儼妫勭粻鐐烘煏婵炵偓娅呯紓浣叉櫊閺岋綁鎮㈢粙娆炬缂備礁顦妶鎼佸蓟濞戙垹绠荤€规洖娉﹂姀銈嗙厽闁挎棁妫勯悘鎾煙?/p>
            </div>
          </div>
        </div>
        
        <div class="border-b border-gray-200 pb-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">闂傚倷绀侀幖顐も偓姘煎墯閺呰埖绂掔€ｎ€附鎱ㄥΟ鍧楀摵濠殿垰銈搁弻娑㈠箻濡も偓閹冲繘鎮?/h3>
          
          <div class="mb-6">
            <label for="themeModeSelect" class="block text-sm font-medium text-gray-700 mb-1">婵犵數鍋為崹鍫曞箰閹间讲鈧箓鎮滄慨鎰ㄥ亾閸岀偞瀵犲鍏夋櫇閸犳牠宕归幆褏鏆﹂柛銉㈡櫓閺€?/label>
            <select id="themeModeSelect" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white sm:text-sm">
              <option value="light">濠碘槅鍋撶徊浠嬪疮椤愶附鍎?濠电姷鏁搁崑鐐差焽濞嗘挸绠犻柟鎯ь嚟閻濊泛鈹戦悩韫抗闁绘梻鍘ч悘宕団偓瑙勬礀濞层劑銆?/option>
              <option value="dark">濠碘槅鍋撶徊浠嬪疮椤愶富鏁?闂傚倷绀侀幖顐⑽涘▎鎾扁偓鍐╃節閸曨偄鐏婇梺鎸庢磵閸嬫捇鎽堕敐澶嬬厓闁靛鍎抽敍宥囩棯椤撴稑浜?/option>
              <option value="system">濠碘槅鍋撶徊浠嬪疮椤栫偞鍊堕梺顒€绉甸悡?闂備浇宕垫慨鎯р枍閿濆绐楅柡宓偓閺嬫棃鏌曡箛瀣仼閻庡灚鐓￠弻銈嗘叏閹邦兘鍋撳Δ鍛槬?/option>
            </select>
            <p class="mt-1 text-sm text-gray-500">闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵″潡鏌涢弽銊у⒌闁圭绻濇俊鍫曞炊瑜忛崢鐑芥⒒娴ｅ湱婀介柛鏂跨灱閳ь剚鍑归崜鐔绘闂佺厧顫曢崐鏍窗閸℃稒鐓曠€光偓閳ь剟宕曢幇顑╂盯骞嬮敂鐣屽幐?/p>
          </div>
          
          <div class="mb-6">
            <label class="inline-flex items-center">
              <input type="checkbox" id="showLunarGlobal" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" checked>
              <span class="ml-2 text-sm text-gray-700">闂傚倷绶氬鑽ゆ嫻閻旂厧绀夐柟杈剧畱閻掑灚銇勯幒宥囧妽闁汇劍鍨块弻锝夊箻椤栨艾鈷夌紓浣割儏椤︾敻銆佸鈧幃銏㈠寲閺囩喓浜欑紓鍌氬€风拋鏌ュ磻閹剧粯鐓曟繝闈涙椤忊晠鏌￠崨顓熷仴闁哄本绋戣灒闁绘垶锕╁Λ鈥斥攽閳藉棗浜愰柡鍛Т椤?/span>
            </label>
            <p class="mt-1 text-sm text-gray-500">闂傚倷鑳堕、濠囨儗閸ヮ剙绀冮柕濞у啫绠戦梻鍌欑閹碱偆鈧氨鍏樺畷瑙勫閺夋垹鐣炬繛鎾村焹閸嬫挾鈧娲滈崗妯讳繆閹间礁鐓橀柟顖嗗倸顥氭繝娈垮枟椤牊绂嶉鍕煑闁逞屽墮閳规垿鎮欓弶鎴犱淮闂佺粯顨呴敃銉р偓闈涖偢瀹曘劑顢欓柨顖涚亙婵＄偑鍊栭幐楣冨磻濞戙垺鍎婇柛顐ｆ礃閻撴洘鎱ㄥΟ鐓庡付濞存粍绮撻弻娑㈡偄闂堚晞鈧法鈧娲忛崹钘夌暦閸楃倣鐔稿濞嗘垹顦梻鍌欑閹碱偊鎮ц箛娑樼獥鐎广儱妫涢埞宥呪攽閻樺弶鎼愮紒?/p>
          </div>
        </div>


        <div class="border-b border-gray-200 pb-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊х煁濠殿垰銈搁弻娑㈠箻濡も偓閹冲繘鎮?/h3>
          <div class="mb-6">
          <label for="timezone" class="block text-sm font-medium text-gray-700 mb-1">闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽顐沪闁绘帟顕ч…璺ㄦ崉娓氼垰鍓板?/label>
          <select id="timezone" name="timezone" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white">
            <option value="UTC">婵犵數鍋為崹鍫曞箰婵犳碍鍋嬫繝濠傜墕閻ょ偓銇勯幇鍓佺暠闁告劏鍋撻梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲濞戙垹閿ゆ俊銈勭劍濞呮牠姊洪棃鈺侇洭婵犮垺寮?0闂?/option>
            <option value="Asia/Shanghai">婵犵數鍋為崹鍫曞箹閳哄懎鍌ㄩ柣鎾崇瘍閻熸嫈鏃堝川椤撶偛鏁ら梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲濞戙垹閿ゆ俊銈勭劍濞呮牠姊洪棃鈺侇洭婵犮垺寮?8闂?/option>
            <option value="Asia/Hong_Kong">婵犵妲呴崑鎾跺緤妤ｅ啯鍋￠柨鏇炲€归崵鍫ユ煙閻楀牊绶茬紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂佹寧绋撻崰鏍蓟閵娿儮妲堟俊顖涙鐎氭┏C+8闂?/option>
            <option value="Asia/Taipei">闂傚倷绀侀幉锟犳偡閿曗偓椤灝螣鐏忔牕浜鹃柛顭戝亜閳绘洜鈧鍣崳锝呯暦婵傜鍗抽柣鏇炲€婚崥褰掓⒒娴ｇ懓顕滅紒瀣灥閿曘垻绮嬮妴?8闂?/option>
            <option value="Asia/Singapore">闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘俊顖滅帛閸欏繘鏌ｉ幇顒佹儓闂佽￥鍊濋弻宥夊煛娴ｅ憡娈插銇礁娲﹂埛鎺楁煕鐏炲墽绠栫憸鎶婂懐纾奸弶鍫涘妷閺€绯+8闂?/option>
            <option value="Asia/Tokyo">闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼板灝霉閸忓吋缍戠紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂佹寧绋撻崰鏍蓟閵娿儮妲堟俊顖涙鐎氭┏C+9闂?/option>
            <option value="Asia/Seoul">闂傚倸鍊搁崐姝屽闂佸搫鎳忕粙鎴︽箒濠德板€曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥濞戞艾鏋涢柡灞诲妼閳藉螣閺勫繐鐝疶C+9闂?/option>
            <option value="America/New_York">缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵犵數濮撮敃銈夋偋閸℃稑绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱濠囶敃閵忊€充淮闂佽桨绀佺粔鐟扮暦閻戣姤鍎撶紒?5闂?/option>
            <option value="America/Chicago">缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵＄偑鍊栭幐鍫曞垂瑜版帒绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱濠囶敃閵忊€充淮闂佽桨绀佺粔鐟扮暦閻戣姤鍎撶紒?6闂?/option>
            <option value="America/Denver">缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀棃宕樿閸曞啴姊洪崨濠庢畼闁稿鍋ゅ畷鐔搞偅閸愨晝鍘搁梺鍛婂姂閸斿酣宕洪敐鍡曠箚妞ゆ劑鍨洪崑銉╂煛娴ｅ摜效鐎规洜鍏橀幆鍫㈠姬?7闂?/option>
            <option value="America/Los_Angeles">缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呴崫銉х嵁婵＄偑鍊曠换鎰偓姘嵆楠炴劙顢楁担铏诡啎闂佸湱绮敮鈺呭磿閹邦厺绻嗛柣鎰絻閳ь剙鐏濋～蹇曠磼濡崵绉堕梺鍛婃寙閸滀焦袩UTC-8闂?/option>
            <option value="Europe/London">闂傚倷娴囨竟鍫ヮ敋瑜嶉悾鐑筋敆閳ь剟婀佸┑掳鍊曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥濞戞艾鏋涢柡灞诲妼閳藉螣閺勫繐鐝疶C+0闂?/option>
            <option value="Europe/Paris">闂佽娴烽幊鎾诲箟閿熺姴绠扮€规洖娲ら崹婵嬫煟濡鍤欑紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂佹寧绋撻崰鏍蓟閵娿儮妲堟俊顖涙鐎氭┏C+1闂?/option>
            <option value="Europe/Berlin">闂傚倷绀侀幖顐︽嚐椤栨粍宕查柟杈鹃檮閸婂爼鏌涢弴銊ョ仩缂侇偄绉归弻娑㈩敃閿濆棛顦ㄩ梺鎸庣〒閸犳牠寮婚妸銉㈡婵☆垱妲掔€氭┏C+1闂?/option>
            <option value="Europe/Moscow">闂傚倷娴囬崑鎰版惞鎼淬劌纾婚柛娑欐綑閽冪喎顭跨捄铏圭伇闁活厽鎹囬弻鐔衡偓鐢殿焾娴狅附銇勮熁閸ャ劉鎷婚梺绋挎湰缁诲啳銇愯缁辨帗娼忛妸銏℃暱TC+3闂?/option>
            <option value="Australia/Sydney">闂傚倷娴囬鏍窗閺嶎厔鍥敍閻愯尙顦╅悷婊呭鐢帞鐚惧澶嬬厱妞ゆ劧绲剧粈鍐煥濞戞艾鏋涢柡灞诲妼閳藉螣閺勫繐鐝疶C+10闂?/option>
            <option value="Australia/Melbourne">婵犵數濮幏鍐╂媴缁嬫鐎抽梻浣圭湽閸斿酣寮拠宸殨闁汇垹澹婇弫鍡椕归敐鍫殐婵″樊鍨跺濠氬磼濮橆兘鍋撴禒瀣妞ゅ繐妫欓～鏇熸叏濡ゅ啠鍚€C+10闂?/option>
            <option value="Pacific/Auckland">婵犵數濞€濞佳囧磹閸洖纾块梺顒€绉撮崒銊╂煟濡鍤欑紒鈧崒鐐寸厽婵°倐鍋撻柣妤€锕棟鐟滄柨顫忔繝姘＜婵犻潧娲ゅ☉褏绱撴担浠嬪摵闁宠鈧潬+12闂?/option>
          </select>
            <p class="mt-1 text-sm text-gray-500">闂傚倸鍊风欢锟犲磻閸曨垁鍥箥椤旂懓浜炬慨妯稿劚婵倹淇婇锛勭獢闁糕斁鍋撳銈嗗笒閸婂綊宕崫鍔藉綊鏁愰崨顓熜╅梺瀹狀嚙缁绘﹢寮婚敐澶涚稏妞ゆ巻鍋撳┑陇濮ゆ穱濠囨倷閹绘巻鍋撻崹顔炬殾闁绘绮崑鏍倵闂堟稒鎲告い锔诲枤缁辨挻绗熼崶褏浠撮悗瑙勬礈閺佹悂宕氶幒妤佸€绘俊顖欒閸ゃ倕鈹戦鏂や緵闁告ê銈搁幆浣圭節濮橆厼浠梺鎼炲劘閸庨亶宕濆鍕箚闁绘劖褰冮埀顒€鐏濋悾鐑芥偐閻愯棄浜板┑鐐叉閸庢娊骞冩担铏圭＝濞达絽鎼牎濡炪們鍔岄幊蹇涘疾閸洖绠伴幖娣灩椤庢挸鈹戦悙鍙夘棡闁告梹鐗犺棟鐟滄柨顫忔繝姘＜婵犻潧娲ゅ☉褏绱撴担浠嬪摵闁荤啿鏅犻悰顕€骞樼拠鑼杸闂佸搫顦扮€笛冣枍?Cron 婵犵數鍋涢顓熸叏鐎靛摜鐭撻柟缁㈠枟閸嬪嫰鏌嶈閸撴瑩婀?UTC闂傚倷鐒︾€笛呯矙閹达附鍎楀〒姘ｅ亾妞ゃ垺宀搁、妤呭礋椤愶絽绁?Cloudflare 闂傚倷鑳堕、濠囨儗閸ヮ剙绀冮柕濞у啫绠戦梻鍌欑閹诧繝鎮疯閺呰泛螖閳ь剟鎮鹃悜鑺ュ殤妞ゆ帒鍊风粭澶娾攽鎺抽崐鏇犫偓姘嚇瀵挳濮€閻樼數鍘梻浣烘嚀椤曨參宕戦悙鏍稿洩顦规慨濠傤煼瀹曟帒鈹戦崶褎閿紓?/p>
          </div>
        </div>

        
        <div class="border-b border-gray-200 pb-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄥ☉妯侯仾濠殿垰銈搁弻娑㈠箻濡も偓閹冲繘鎮?/h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label for="notificationHours" class="block text-sm font-medium text-gray-700">闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈢紒顐㈢Ч閺屻倝宕ㄦ繝搴℃櫛闂佸摜鍋樼划娆撳蓟閵娿儮妲堟俊顖涙鐎氭┏C闂?/label>
              <input type="text" id="notificationHours" placeholder="婵犵數鍋為幐濠氭嚌妤ｅ喚鏁勯柛娑欑暘閳ь剙鎳撻ˇ褰掓煛?8, 12, 20 闂傚倷鑳堕幊鎾绘偤閵娾晜鍋嬮柣鎰仛椤愯姤銇勯幘鍗炵仼缂佲偓?* 闂備浇宕甸崑鐐电矙韫囨稑绀夐幖娣妼妗呭┑顔筋焾濞夋稓绮堥崒鐐寸厪濠电偛鐏濋崝妯好?
                class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <p class="mt-1 text-sm text-gray-500">闂傚倷绀侀幉锟犳偡椤栫偛鍨傞柣銏犵仛椤愯姤銇勯幘鍗炵仼缂佲偓閸岀偞鐓忓璺虹墕閸斿瓨淇婇姘煎剰闁宠棄顦甸獮娆撳礃瑜忛惄搴ㄦ⒑濞茶崵鍘涢柛鎾跺枎椤曪綁顢欓悙顒€顎涢梺闈╁瘜閸橀箖藝椤旂晫绠鹃弶鍫濆⒔缁夘剚绻涙径瀣鐎殿噮鍋婃俊鑸靛緞鐎ｎ剙濮锋繝寰锋澘鈧劙宕戦幘鑸靛枑闁哄瀵ч崑銉︻殽閻愬樊鍎旂€殿喕绮欓、鏇㈡偄閸涘﹥鐝楅梻鍌欑閹碱偆绮旈崼鏇炲偍鐟滄柨鐣风憴鍕劅闁靛鑵归幐鍕⒑閸濆嫬鏆為柟鎼佺畺閻涱噣濮€閵堝棛鍘介梺鎸庣箓濡盯骞婇崨瀛樼厓閻熸瑥瀚晶鐢碘偓瑙勬礃閼归箖鍩㈡惔銊ョ閻犻缚娅ｉ濂告⒑閼姐倕小闂傚嫬绉瑰畷鎰板冀椤撶喎鍓ㄩ梺鏂ユ櫅閸燁偆娆㈤悙鐑樼厓闁告繂瀚埀顒佹倐閸╂盯寮崼鐔蜂哗濠电偞鍨堕敋妞ゃ劍鐟х槐鎺楀籍閳ь剙顭囧▎鎾崇厺閹兼番鍔岄悘鎶芥煕濞嗗浚妲搁幖鏉戯躬濮婃椽宕ㄦ繝鍐幐闂侀€炲苯澧柛鐔绘硶缁﹪顢氶埀顒勫蓟?/p>
            </div>
            <div class="bg-indigo-50 border border-indigo-100 rounded-md p-3 text-sm text-indigo-700">
              <p class="font-medium mb-1">闂傚倷绀佸﹢杈╁垝椤栫偛绀夋俊銈呮噹妗?/p>
              <p>Cloudflare Workers Cron 婵?UTC 闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晛鈹戦悩宕囶暡闁哄拋鍓熼幃姗€鎮欑捄杞版睏婵炴潙鍚嬮崝鏇㈠煘閹达箑鐏抽柛鎰ゴ閸嬫捇宕妷銏犱壕濞达絽鍟悵顏嗙磼閸屾氨效妞ゃ垺顨嗛幏鍛嫚閳╁唭婵嬫⒒?08:00 闂傚倸鍊搁崐绋棵洪悩璇茬；闁瑰墽绮崑锝吤归敐鍥剁劸闁抽攱妫冮弻?Cron 婵?<code>0 0 * * *</code> 濠德板€楁慨鐑藉磻閻樻祴鏋栨繛鎴烇公閼版寧銇勮箛鎾愁伌婵為棿鍗抽弻鏇㈠醇濠靛洤鐝旂紓鍌氱У閻楃娀寮?08闂?/p>
              <p class="mt-1">闂?Cron 闂佽姘﹂～澶愭偤閺囩姳鐒婃い蹇撶墱閺佸﹪鏌￠崶鈺佇ョ痪鍓у亾閵囧嫰寮埀顒€危閹烘梻鐭嗛悗锝庡亝閸欏繘鏌ㄥ┑鍡樺櫧缂佺姳鍗抽弻锝夆€﹂幋婵嗏拫閻庢鍣崳锝夊箠濠婂牊顥堟繛鎴炲笚鐎垫牠姊洪懡銈呬沪缂佸鍨块幆灞惧緞鐏炵虎娼熷┑鐘绘涧椤戝懘鎯屽Δ浣典簻闁哄秲鍔庨惌瀣煛閸℃绠婚柟顔肩秺瀹曞爼濡烽妷銉ヮ潛闂備胶鍎垫慨宥夊礃閿濆棛浜栭梻浣圭湽閸ㄥ綊骞夐敓鐙€鏁佹繛鍡樻尰閻撴洟鏌熼悜妯荤缁绢參绠栭弻锝夊Χ閸涱収浼冨┑顔硷梗缁瑥鐣烽妸鈺婃晣闁绘劙娼ч惌婵嬫⒒閸屾瑧璐伴柛瀣€块幃鐐烘晝娴ｅ吀姹楁繛鎾村焹閸嬫捇鏌＄仦绛嬪剶妤犵偞甯″顕€鍩€椤掑嫭鍋╅梺顒€绉甸崐鍫曠叓閸ャ劍灏电紒鐘插级娣囧﹪鎮欓幓鎺嗗亾閹间礁鐓濋柟鍓х帛閸婄兘鏌涜箛鎿冩Ц濞?/p>
            </div>
          </div>
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-3">闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈡俊顐ｏ耿閺岋綁鎮㈢粙娆炬缂佺虎鍘搁崑鎾绘⒒娴ｇ懓顕滅紒瀣灴閹囧幢濮樸儰姹楅梺鍛婄懃椤︻垳娆㈤悙瀛樺弿婵☆垵娅ｆ禍顏堟煕鐎ｎ偅灏扮€垫澘瀚埥澶婎潩妲屾牗孝</label>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="telegram" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">Telegram</span>
              </label>
              
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="webhook" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">Webhook 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸?/span>
              </label>
              
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="email" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500">
                <span class="ml-2 text-sm text-gray-700">闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕</span>
              </label>
              <label class="inline-flex items-center">
                <input type="checkbox" name="enabledNotifiers" value="dingtalk" class="form-checkbox h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" checked>
                <span class="ml-2 text-sm text-gray-700 font-semibold">闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︻垳鈧艾顦甸弻娑樷攽閸℃浠鹃梺缁樼缚閸婃洟婀?/span>
              </label>
            </div>
            <div class="mt-2 flex flex-wrap gap-4">
              
              <a href="https://webhook.site" target="_blank" class="text-indigo-600 hover:text-indigo-800 text-sm">
                <i class="fas fa-external-link-alt ml-1"></i> Webhook 闂備浇宕垫慨鎾敄閸涙潙鐤柟鎯板Г閸庡﹥銇勯弽銊ュ毈闁哥喎鎳橀弻鏇熷緞閸繂濮庨悗?
              </a>
              
              <a href="https://developers.cloudflare.com/workers/tutorials/send-emails-with-resend/" target="_blank" class="text-indigo-600 hover:text-indigo-800 text-sm">
                <i class="fas fa-external-link-alt ml-1"></i> 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴?Resend API Key
              </a>
              <a href="https://open.dingtalk.com/document/orgapp/obtain-the-webhook-address-of-a-custom-robot" target="_blank" class="text-indigo-600 hover:text-indigo-800 text-sm">
                <i class="fas fa-external-link-alt ml-1"></i> 闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︿即鎮￠埀顒勬倵楠炲灝鍔氭繛灞傚姂瀵悂宕掗悙瀵稿幐闂佺鏈喊宥嗗緞閸曨垱鐓?
              </a>
            </div>
          </div>

          <div class="mb-6">
            <label for="thirdPartyToken" class="block text-sm font-medium text-gray-700">缂傚倸鍊烽悞锕傘€冭箛娑樼婵炴垶姘ㄧ粻鏂裤€掑锝呬壕閻?API 闂備浇宕垫慨宕囩矆娴ｅ壊鐒介柍銉︾窞濞戙垺鍤嬮柣銏☆問濞村嫰姊洪棃娑氬婵炲眰鍊濊矾?/label>
            <div class="mt-1 flex flex-col sm:flex-row sm:items-center gap-3">
              <input type="text" id="thirdPartyToken" placeholder="闂佽娴烽崑锝夊磹濠靛牏纾芥慨姗€顤傞弫濠囨煕濞戝崬鏋熷┑顖涙尦閹綊骞侀幒鎴濐瀴闂佸搫妫楃换妯侯潖婵犳艾宸濇い鎾跺Х椤斿鈹戦悩娆屽亾闁稿鎹囬弻锝嗘償閵忊懇濮囧銈冨妼閻楁捇銆侀弽銊﹀闁革富鍘搁弸鏍煟閻樺弶鍘傞柛娑卞灱濡插嘲鈹戦悙瀛樺鞍闁煎綊绠栭、鏍川濞ｎ兘鍋撻崨閭︽▌闂佽桨绀佺粔鎾綖閵忋倕违?s9vB3..."
                class="flex-1 border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <button type="button" id="generateThirdPartyToken" class="btn-info text-white px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap">
                <i class="fas fa-magic mr-2"></i>闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥ鍡楀箻妞も晝鍏橀弻鏇㈠醇濠靛洦鎮欏?
              </button>
            </div>
            <p class="mt-1 text-sm text-gray-500">闂備浇宕垫慨鎾敄閸涙潙鐤ù鍏兼綑閺?/api/notify/{token} 闂傚倷娴囬～澶嬬娴犲纾块弶鍫亖娴滆绻涢幋娆忕仼缂侇偄绉归弻娑㈩敃閿濆棛顦ㄦ繛瀵稿У閿曘垽寮婚悢鍏煎亗閹兼番鍨洪崕鎾绘⒑濮瑰洤鐒洪柛瀣閿濈偤濮€閵堝憘褔鏌涢弴銊ュ鐞氭﹢姊绘担铏瑰笡妞ゃ劌鎳橀幆灞惧緞鐏炵虎娼熼梻渚囧墮缁夌敻宕戦埡鍌滅闁糕剝锚閻忓秹鏌℃担绋款伃闁诡喛娉涢埥澶愬冀瑜嶉‖瀣⒑闂堟稒澶勬慨妯稿妿閸掓帞鈧綆鍋呮刊鎾煟閹寸倖鎴濃枔閵忋垻纾藉ù锝堫嚃濞堛垽鏌涜箛鏃傘€掔紒顕呭幗缁楃喖鍩€椤掆偓椤?API 闂傚倷娴囬～澶嬬娴犲绀夐柟杈剧畱閻掑灚銇勯幋婵囧仴婵″墽鍏橀弻?/p>
          </div>
          
          <div id="telegramConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">Telegram 闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑?/h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label for="tgBotToken" class="block text-sm font-medium text-gray-700">Bot Token</label>
                <input type="text" id="tgBotToken" placeholder="婵?@BotFather 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴? class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              </div>
              <div>
                <label for="tgChatId" class="block text-sm font-medium text-gray-700">Chat ID</label>
                <input type="text" id="tgChatId" placeholder="闂傚倷绀侀幉锟犳偡椤栫偛鍨傛い鏍ㄧ矊閸?@userinfobot 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴? class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              </div>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testTelegramBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸?Telegram 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸?
              </button>
            </div>
          </div>
          
          

          <div id="webhookConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">Webhook 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸?闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑?/h4>
            <div class="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label for="webhookUrl" class="block text-sm font-medium text-gray-700">Webhook 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸?URL</label>
                <input type="url" id="webhookUrl" placeholder="https://your-webhook-endpoint.com/path" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">闂備浇宕垫慨鏉懨洪妶澶婂簥闁哄被鍎查弲鏌ユ煟閹邦剚鎯堢紒鈧崘鈺冪闁糕剝锚缁楁帗绻涢崼鐔奉棆闁逞屽墰閸嬶綁宕愬Δ鍛？闁靛牆鎷戦懓鍧楁煕閵夘喖澧紒鈧径鎰厓闁宠桨绀侀弳娆撴煟韫囨棏娈樼紒杈ㄥ笒铻栧┑鐘插€搁獮鎰磽娴ｅ箍浠︾紒鑸佃壘椤曪綁顢楅崟顒€浠繛瀵稿帶閻°劎浜稿▎鎾粹拺闁告稑锕﹂幊鍛熆瑜庨〃澶愬Φ閹邦厽濯撮柛锔诲幘閹虫繂鈹戦悙鏉戠仸缁炬澘绉归幃?Webhook 闂傚倷绶氬濠氭⒔閸曨偒鐔嗘俊顖欒閻掍粙鏌涢幇闈涙灍闁哄拋鍓熼幃姗€鎮欑捄杞版睏婵炴潙鍚嬮崝鏇㈠煘?<code>https://your-webhook-endpoint.com/path</code></p>
              </div>
              <div>
                <label for="webhookMethod" class="block text-sm font-medium text-gray-700">闂備浇宕垫慨鏉懨洪銏犵哗闂侇剙绉甸崕鎴澝归崗鍏肩稇婵☆偅锕㈤幃宄扳枎韫囨搩浼€闂?/label>
                <select id="webhookMethod" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                  <option value="POST">POST</option>
                  <option value="GET">GET</option>
                  <option value="PUT">PUT</option>
                </select>
              </div>
              <div>
                <label for="webhookHeaders" class="block text-sm font-medium text-gray-700">闂傚倷鑳堕崢褔銆冩惔銏㈩洸婵犲﹤鐗婇崑鈺呮煟閹伴潧澧伴柍缁樻礀椤法鎹勯崫鍕О闂佹悶鍊楅崑鐐哄箞閵娾晜鍋￠柡澶婄氨閸嬫捇骞栨担鑲?(JSON闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘娅曞▍鏍煟韫囨洖浠╂俊顐㈠閹峰寮婚妷锔规嫼?</label>
                <textarea id="webhookHeaders" rows="3" placeholder='{"Authorization": "Bearer your-token", "Content-Type": "application/json"}' class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
                <p class="mt-1 text-sm text-gray-500">JSON闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘ê鍟块崜顓㈡⒑閸涘﹥澶勯柛鐘崇墪閳绘挻瀵肩€涙ê鈧敻鎮峰▎蹇擃伀闁绘搩鍨崇槐鎺楁偐闂堟稒鐏侀梺褰掝棑婵炩偓闁哄被鍔庨埀顒婄秵閸撴岸宕熼悙顒傜瘈闁靛繆鈧啿濮搁梺瑙勬た娴滅偛危閹邦兘鏀介悗锝庡亜娴犵厧鈹戦悙鍙夘棡闁搞劎鍠栧顐﹀礋椤愨偓瑜版帗鏅查柛顐ゅ枔閵嗗﹪姊烘潪浼存闁稿﹥鐗犻垾鏃堝焵椤掍椒绻嗘い鏍ㄤ緱閸庛儵鏌?/p>
              </div>
              <div>
                <label for="webhookTemplate" class="block text-sm font-medium text-gray-700">濠电姷鏁搁崑鐐哄垂閻㈠憡鍋嬪┑鐘插暙椤曢亶鏌涘☉鍗炲福闁绘梻鍘ч悞娲煕閹般劍娅囬柛?(JSON闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘娅曞▍鏍煟韫囨洖浠╂俊顐㈠閹峰寮婚妷锔规嫼?</label>
                <textarea id="webhookTemplate" rows="4" placeholder='{"title": "{{title}}", "content": "{{content}}", "timestamp": "{{timestamp}}"}' class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
                <p class="mt-1 text-sm text-gray-500">闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褉妲堥梺浼欏瘜閸ｏ綁寮诲☉妯锋瀻闁圭増鍎奸埀顒€娼￠弻? {{title}}, {{content}}, {{timestamp}}闂傚倷绶氬褍螞濡ゅ懎纾瑰┑鐘宠壘濮规煡鏌嶈閸撴稓妲愰幒鎴犳殕闁告劏鏂傞埀顒€鍟埞鎴︽倷閸欏鏋犻梺璇″枙缁瑦淇婇幖浣哥厸闁告劑鍔庨濂告⒑閼姐倕小闂傚嫬绉瑰畷鎰板冀椤撶喎浜辩紓浣割儐椤戞瑩宕?/p>
              </div>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testWebhookBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸?Webhook 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸?
              </button>
            </div>
          </div>

          

          <div id="emailConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕 闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑?/h4>
            <div class="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label for="resendApiKey" class="block text-sm font-medium text-gray-700">Resend API Key</label>
                <input type="text" id="resendApiKey" placeholder="re_xxxxxxxxxx" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">婵?<a href="https://resend.com/api-keys" target="_blank" class="text-indigo-600 hover:text-indigo-800">Resend闂傚倷鑳堕、濠囨儗閸ヮ剙绀冮柕濞у啫绠戦梻?/a> 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎闁?API Key</p>
              </div>
              <div>
                <label for="emailFrom" class="block text-sm font-medium text-gray-700">闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛鎰ゴ閺嬪酣鏌曡箛銉х？妞も晛寮剁换娑橆啅椤旇崵鐩庢繛瀵稿Т缁绘帞妲?/label>
                <input type="email" id="emailFrom" placeholder="noreply@yourdomain.com" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">闂傚倸顭崑鍕洪妶澶婄疇婵せ鍋撳┑锛勵棎缁犳稑鈽夊Ο鍝勬尋婵＄偑鍊栭悧妤呮嚌妤ｅ啫鍚归柟鐑橆殕閻撴洟鏌ㄩ弮鍌涘殌闁抽攱鏀╯end婵犲痉鏉库偓妤佹叏閹绢喗鍎楀〒姘ｅ亾闁诡垯鐒﹀鍕箛椤撶偛澹勯梻浣告啞濞诧箓宕戦崱娑樺偍闁汇垹鎲￠悡鏇熸叏濮楀棗澧伴弫鍫ユ⒑缁嬫鍎愰柣妤佺矌閸?/p>
              </div>
              <div>
                <label for="emailFromName" class="block text-sm font-medium text-gray-700">闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛鎰ゴ閺嬪酣鏌曡箛銉х？妞も晜鐓￠弻娑樷攽閸℃浠鹃梺绋匡工绾绢厾妲?/label>
                <input type="text" id="emailFromName" placeholder="闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄦ皑椤斿矂姊洪崷顓烆暭婵犮垺锕㈠鏌ヮ敂閸℃瑧锛滃銈嗙墬缁诲倿宕ラ崷顓犵＜? class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">闂傚倷绀侀幖顐も偓姘煎墯閺呰埖绂掔€ｎ€附鎱ㄥΟ鎸庣【闁圭懓鐖奸弻鏇熺箾閻愵剚鐝旀繛瀵稿Т缁绘劙婀侀梺缁橆焾濞呮洟寮搁崟顖涚厾闁割煈鍋勯悘鎾煙椤栨艾鏆ｇ€规洜鍠栭、鏇㈠閵忕姷鐓楁繝鐢靛仜椤曨厽鎱ㄩ棃娑宠€块柣鐔兼緩瑜庡鍕箛椤掑唭鏇㈡倵楠炲灝鍔氭繛?/p>
              </div>
              <div>
                <label for="emailTo" class="block text-sm font-medium text-gray-700">闂傚倷娴囬妴鈧柛瀣崌閺岋繝宕煎┑鍫滅驳濡炪倖鍔樺Λ鍕箒濠电姴锕ょ€氼參濡靛┑瀣厱閻庯綆鍋嗘晶杈╃磼?/label>
                <input type="text" id="emailTo" placeholder="user1@example.com,user2@example.com" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">闂傚倷娴囬～澶嬬娴犲纾块柡灞诲劚閺嬩胶鎲搁悧鍫濈瑲闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑鎾绘⒒閸屾瑧璐伴柛娆忛叄瀹曚即寮撮悙鈺傜€婚梺闈涚箞閸婃牠宕曞澶嬬厱闁哄洢鍔岄悘鐘裁归悩鑼缂佽鲸甯￠幃鈺呭箵閹烘洖鐓樻繝鐢靛Л閸嬫捇鏌熺紒銏犳灈闂佽￥鍊濋弻宥堫檨闁告挾鍠栧顐㈩吋閸ワ附鍕冪紓浣圭☉椤戝棝鍩㈤崗鑲╃闁瑰鍋為幆鍕瑰鍕疄鐎殿噮鍋嗛幉鎾礋椤撗勭カ闂備礁鎼悧鍡涙倶濮樿埖鍎戝ù鐘差儐閻撶喐銇勯顐㈠濠殿喒鍋撻梺璇插绾板秵绻涙繝鍌ゅ殨妞ゆ帒瀚悙濠冦亜閹达絾顥夊ù婊呭亾娣囧﹪濡堕崒姘闁荤喐绮嶅妯侯焽閳ュ磭鏆︽慨妯挎硾楠炪垺绻涢幋鐐垫噽闁?/p>
              </div>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testEmailBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸?闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕
              </button>
            </div>
          </div>

          <div id="dingtalkConfig" class="config-section">
            <h4 class="text-md font-medium text-gray-900 mb-3">闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︻垳鈧艾顦甸弻娑樷攽閸℃浠鹃梺缁樼缚閸婃洟婀?闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑?/h4>
            <div class="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label for="dingtalkAccessToken" class="block text-sm font-medium text-gray-700">Access Token</label>
                <input type="text" id="dingtalkAccessToken" placeholder="闂傚倷绀侀幖顐︽偋閸℃稑绠规い鎰ㄦ噰閺嬪秹鏌熼悜妯诲暗妞も晜鐓￠弻褑绠涘鍏肩秷闂?Access Token" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              </div>
              <div>
                <label for="dingtalkSecret" class="block text-sm font-medium text-gray-700">闂傚倷绀侀幉鈥愁潖缂佹ɑ鍙忛柣鎴犵摂閺佸棗顪冪€ｎ亞宀搁柛瀣崌濡啫鈽夊▎妯伙紗闂?(Secret)</label>
                <input type="text" id="dingtalkSecret" placeholder="闂備浇顕уù鐑藉箠閹惧嚢鍥敍閻愯尙鐓戦棅顐㈡处濞叉ɑ鍒婃總鍛婄厱闁圭偓顨呴幊蹇涙倵椤撶喓绠鹃柟瀵稿仦閹嫰鏌涘Ο璇插姢闁崇粯鎹囬獮瀣晝閳ь剛绮堟径鎰厽婵☆垱妞块崯蹇涙煕閺冩垵娅嶉柟顔筋殜濡啫鈽夊▎妯伙紗闂? class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              </div>
              <div>
                <label for="dingtalkHost" class="block text-sm font-medium text-gray-700">API闂傚倷绶氬濠氭⒔閸曨偒鐔嗘俊顖欒閻?(闂傚倷绀侀幉锟犳偡椤栫偛鍨傞柛顐ｆ礀閻?</label>
                <input type="text" id="dingtalkHost" placeholder="https://oapi.dingtalk.com" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <p class="mt-1 text-sm text-gray-500">闂傚倷妞掔槐顔惧緤妤ｅ啯鍋＄憸鏃堝春閻愬搫鍐€闁靛绠戦鎾绘煟閻樺厖鑸柛鏂跨Ч瀵疇绠涢幙鍐╁仴濠电偞鍨堕悷顖炴倿閻愵兙浜滈柟鐐墯閻撹偐鈧娲滈崗妯侯嚕閸洖绠伴幖杈剧悼閵?/p>
              </div>
            </div>
            <div class="flex justify-end">
              <button type="button" id="testDingtalkBtn" class="btn-secondary text-white px-4 py-2 rounded-md text-sm font-medium">
                <i class="fas fa-paper-plane mr-2"></i>濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸?闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︿即鎮炵紒妯诲弿婵☆垰銇橀崥顐︽煕濞嗗苯浜?
              </button>
            </div>
          </div>
        </div>

        <div class="flex justify-end">
          <button type="submit" class="btn-primary text-white px-6 py-2 rounded-md text-sm font-medium">
            <i class="fas fa-save mr-2"></i>婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵炵偓娅嗛柣鎾亾闁诲骸绠嶉崕鍗灻洪妸鈺佸嚑?
          </button>
        </div>
      </form>
    </div>
  </div>

  <script>
    function showToast(message, type = 'success', duration = 3000) {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'toast ' + type;
      
      const icon = type === 'success' ? 'check-circle' :
                   type === 'error' ? 'exclamation-circle' :
                   type === 'warning' ? 'exclamation-triangle' : 'info-circle';
      
      toast.innerHTML = '<div class="flex items-center"><i class="fas fa-' + icon + ' mr-2"></i><span>' + message + '</span></div>';
      
      container.appendChild(toast);
      setTimeout(() => toast.classList.add('show'), 100);
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
          if (container.contains(toast)) {
            container.removeChild(toast);
          }
        }, 300);
      }, duration);
    }

    async function loadConfig() {
      try {
        const response = await fetch('/api/config');
        const config = await response.json();

        document.getElementById('adminUsername').value = config.ADMIN_USERNAME || '';
        document.getElementById('themeModeSelect').value = config.THEME_MODE || 'system';  // 闂傚倷鐒﹂幃鍫曞磿閹惰棄纾婚柣鎰棘閻旂绶為悗锝庡厴閺嬫牗绻濋悽闈浶ｉ柛鎴濈秺瀵娊顢涢悙鏉戜化婵炶揪绲块…鍫ュ煕閺冨牊鐓?
        document.getElementById('tgBotToken').value = config.TG_BOT_TOKEN || '';
        document.getElementById('tgChatId').value = config.TG_CHAT_ID || '';
                document.getElementById('webhookUrl').value = config.WEBHOOK_URL || '';
        document.getElementById('webhookMethod').value = config.WEBHOOK_METHOD || 'POST';
        document.getElementById('webhookHeaders').value = config.WEBHOOK_HEADERS || '';
        document.getElementById('webhookTemplate').value = config.WEBHOOK_TEMPLATE || '';
                document.getElementById('resendApiKey').value = config.RESEND_API_KEY || '';
        document.getElementById('emailFrom').value = config.EMAIL_FROM || '';
        document.getElementById('emailFromName').value = config.EMAIL_FROM_NAME || '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄦ皑椤斿矂姊洪崷顓烆暭婵犮垺锕㈠鏌ヮ敂閸℃瑧锛滃銈嗙墬缁诲倿宕ラ崷顓犵＜?;
        document.getElementById('emailTo').value = config.EMAIL_TO || '';
        document.getElementById('dingtalkAccessToken').value = config.DINGTALK_ACCESS_TOKEN || '';
        document.getElementById('dingtalkSecret').value = config.DINGTALK_SECRET || '';
        document.getElementById('dingtalkHost').value = config.DINGTALK_HOST || '';
        document.getElementById('thirdPartyToken').value = config.THIRD_PARTY_API_TOKEN || '';
        const notificationHoursInput = document.getElementById('notificationHours');
        if (notificationHoursInput) {
          // 闂備浇顕х换鎰崲閹邦儵娑樷攽鐎ｎ亞鍔﹀銈嗗笂閻掞箓鎯冮幋锔界厽闁瑰灝瀚壕鍨瑰鍕憙缂佺姵鐩顕€鍩€椤掑媻鍥樄闁哄备鍓濋幏鍛存偡闁附顥嬬紓鍌欑贰閸犳牜绮旈悷閭﹀殨濞寸姴顑嗛崑鍌炲箹鏉堝墽鎮兼い銏犳嚇濮婃椽宕ㄦ繝鍕潷闂佺粯顨嗗濠氬箯瑜版帗鍋勯柛蹇氬亹閸旈潧鈹戞幊閸婃劙宕戦幘鑸靛枑闁哄瀵ч崑銉р偓瑙勬礃瀹€绋跨暦閸楃偐妲堟繛鍡樏幃鈺呮⒒娴ｅ湱婀介柛鏂跨灱閳ь剚鍑归崜鐔煎箖妤︽妲剧紓渚囧櫘閸欏啴寮崒鐐村殑妞ゆ牭绲鹃懜褰掓⒒娴ｇ懓顕滅紒瀣灦缁轰粙寮崒婊呯厰闂佺厧鎽滈弫鎼併€呴弻銉ョ閺夊牆澧界粔鐢告煕濮橈絽浜鹃梻鍌欐祰瀹曠敻宕戝☉妯滄稑螖閸涱厾鐤呴梺瑙勫劶濡嫰鎷戦悢鍏肩厪濠㈣鍨扮€氼噣鎮鹃懞銉х闁瑰鍋炵亸顓熺箾閹绢噮妫戞俊鍙夊姍椤㈡棃宕ㄩ鍓?
          const hours = Array.isArray(config.NOTIFICATION_HOURS) ? config.NOTIFICATION_HOURS : [];
          notificationHoursInput.value = hours.join(', ');
        }
        
        // 闂傚倷绀侀幉鈥愁潖缂佹ɑ鍙忛柟顖ｇ亹瑜版帒鐐婃い鎺嗗亾缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴绀嬫い鎰ㄦ噰閹稿啴姊洪棃娑欏婵ǜ鍔戦獮蹇曗偓锝庡枛缁€鍫㈡喐韫囨稑鍑?
        document.getElementById('showLunarGlobal').checked = config.SHOW_LUNAR === true;

        // 闂傚倷绀侀幉锟犲蓟閿濆绀夌€广儱顦悞鍨亜閹达絽鍔甸柛蹇撶焸閺屸剝鎷呯憴鍕３濡ょ姷鍋涢澶愮嵁閸ヮ剦鏁囬柣鏇氱劍琚ч梻鍌欑閹诧繝鎮уΔ鈧—鍐╃鐎ｎ亞鍔﹀銈嗗坊閸嬫挻銇勯敂鐐毈濠碘剝娼欓鍏煎緞鐎ｎ偅鐝梺璇茬箳閸嬫盯鍩€椤掑倸鏋庨柣婵愬灦閺岋綁鎮╂潏鈺婃М婵犫拃鍌滅煓闁诡喖娼″畷鍗炍熺亸鏍ㄦ暤婵犵數濞€濞佳兾涘☉銏犵闁绘绮悡鐔兼煏婵炲灝鍔氭い蹇婃櫊閺?
        generateTimezoneOptions(config.TIMEZONE || 'UTC');

        // 婵犵數濮伴崹鐓庘枖濞戞埃鍋撳鐓庢珝妤犵偛鍟换婵嬪礃閵娧呯嵁婵犳鍠楅敋闁诲繐鐗撳畷鎴﹀箻閺夋垹绐為梺纭呭焽閸斿本绂嶉悙顒佸弿婵☆垰銇橀崥顐︽煕濞嗗苯浜惧┑鐘垫暩閸嬬偤骞愰悙顒傜闁逞屽墮闇?
        const enabledNotifiers = config.ENABLED_NOTIFIERS || ['dingtalk'];
        document.querySelectorAll('input[name="enabledNotifiers"]').forEach(checkbox => {
          checkbox.checked = enabledNotifiers.includes(checkbox.value);
        });

        toggleNotificationConfigs(enabledNotifiers);
      } catch (error) {
        console.error('闂傚倷绀侀幉鈥愁潖缂佹ɑ鍙忛柟顖ｇ亹瑜版帒鐐婃い鎺嶈兌閸樻劙鎮楅獮鍨姎婵炲眰鍔戝鎼佸磼濮樿偐鍞甸梺璇″灡婢瑰棛鑺遍崸妤佸仭?', error);
        showToast('闂傚倷绀侀幉鈥愁潖缂佹ɑ鍙忛柟顖ｇ亹瑜版帒鐐婃い鎺嶈兌閸樻劙鎮楅獮鍨姎婵炲眰鍔戝鎼佸磼濮樿偐鍞甸梺璇″灡婢瑰棛鑺遍崸妤佸仭婵炲棙鐟ч悾鐢告煛娴ｅ摜孝闁伙絾绻堝畷姗€骞嗚椤斿姊绘担鍛婂暈閻㈩垽绻濆銊╂焼瀹ュ懓鎽曟繝鐢靛Т閸熴劍绂嶅鍫熺厽闁靛繒濮甸崯鐐翠繆濡炵厧濮傛慨濠冩そ楠炴捇骞掗弬婵勫劦閺?, 'error');
      }
    }
    
    // 闂傚倷绀侀幉锟犲蓟閿濆绀夌€广儱顦悞鍨亜閹达絽鍔甸柛蹇撶焸閺屸剝鎷呯憴鍕３濡ょ姷鍋涢澶愮嵁閸ヮ剦鏁囬柣鏇氱劍琚ч梻鍌欑閹诧繝鎮уΔ鈧—鍐╃鐎ｎ亞鍔﹀銈嗗坊閸嬫挻銇勯敂鐐毈濠?
    function generateTimezoneOptions(selectedTimezone = 'UTC') {
      const timezoneSelect = document.getElementById('timezone');
      
      const timezones = [
        { value: 'UTC', name: '婵犵數鍋為崹鍫曞箰婵犳碍鍋嬫繝濠傜墕閻ょ偓銇勯幇鍓佺暠闁告劏鍋撻梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?, offset: '+0' },
        { value: 'Asia/Shanghai', name: '婵犵數鍋為崹鍫曞箹閳哄懎鍌ㄩ柣鎾崇瘍閻熸嫈鏃堝川椤撶偛鏁ら梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?, offset: '+8' },
        { value: 'Asia/Hong_Kong', name: '婵犵妲呴崑鎾跺緤妤ｅ啯鍋￠柨鏇炲€归崵鍫ユ煙閻楀牊绶茬紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?, offset: '+8' },
        { value: 'Asia/Taipei', name: '闂傚倷绀侀幉锟犳偡閿曗偓椤灝螣鐏忔牕浜鹃柛顭戝亜閳绘洜鈧鍣崳锝呯暦婵傜鍗抽柣鏇炲€婚崥?, offset: '+8' },
        { value: 'Asia/Singapore', name: '闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘俊顖滅帛閸欏繘鏌ｉ幇顒佹儓闂佽￥鍊濋弻宥夊煛娴ｅ憡娈插銇礁娲﹂埛?, offset: '+8' },
        { value: 'Asia/Tokyo', name: '闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼板灝霉閸忓吋缍戠紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?, offset: '+9' },
        { value: 'Asia/Seoul', name: '闂傚倸鍊搁崐姝屽闂佸搫鎳忕粙鎴︽箒濠德板€曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥?, offset: '+9' },
        { value: 'America/New_York', name: '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵犵數濮撮敃銈夋偋閸℃稑绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱?, offset: '-5' },
        { value: 'America/Chicago', name: '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵＄偑鍊栭幐鍫曞垂瑜版帒绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱?, offset: '-6' },
        { value: 'America/Denver', name: '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀棃宕樿閸曞啴姊洪崨濠庢畼闁稿鍋ゅ畷鐔搞偅閸愨晝鍘搁梺鍛婂姂閸斿酣宕洪敐鍡曠箚?, offset: '-7' },
        { value: 'America/Los_Angeles', name: '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呴崫銉х嵁婵＄偑鍊曠换鎰偓姘嵆楠炴劙顢楁担铏诡啎闂佸湱绮敮鈺呭磿閹邦厺绻嗛柣鎰絻閳ь剙鐏濋～?, offset: '-8' },
        { value: 'Europe/London', name: '闂傚倷娴囨竟鍫ヮ敋瑜嶉悾鐑筋敆閳ь剟婀佸┑掳鍊曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥?, offset: '+0' },
        { value: 'Europe/Paris', name: '闂佽娴烽幊鎾诲箟閿熺姴绠扮€规洖娲ら崹婵嬫煟濡鍤欑紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?, offset: '+1' },
        { value: 'Europe/Berlin', name: '闂傚倷绀侀幖顐︽嚐椤栨粍宕查柟杈鹃檮閸婂爼鏌涢弴銊ョ仩缂侇偄绉归弻娑㈩敃閿濆棛顦ㄩ梺?, offset: '+1' },
        { value: 'Europe/Moscow', name: '闂傚倷娴囬崑鎰版惞鎼淬劌纾婚柛娑欐綑閽冪喎顭跨捄铏圭伇闁活厽鎹囬弻鐔衡偓鐢殿焾娴狅附銇勮熁閸ャ劉鎷?, offset: '+3' },
        { value: 'Australia/Sydney', name: '闂傚倷娴囬鏍窗閺嶎厔鍥敍閻愯尙顦╅悷婊呭鐢帞鐚惧澶嬬厱妞ゆ劧绲剧粈鍐煥?, offset: '+10' },
        { value: 'Australia/Melbourne', name: '婵犵數濮幏鍐╂媴缁嬫鐎抽梻浣圭湽閸斿酣寮拠宸殨闁汇垹澹婇弫鍡椕归敐鍫殐婵″樊鍨跺?, offset: '+10' },
        { value: 'Pacific/Auckland', name: '婵犵數濞€濞佳囧磹閸洖纾块梺顒€绉撮崒銊╂煟濡鍤欑紒鈧崒鐐寸厽婵°倐鍋撻柣妤€锕棟鐟滄柨顫?, offset: '+12' }
      ];
      
      // 濠电姷鏁搁崑鐐哄箰閹间礁绠犻柟鐗堟緲閻撴﹢鏌″搴″箺闁稿绻堥弻锝呂旈埀顒勬偋婵犲嫮涓嶉柟鐑橆殕閳锋垶銇勯幇鈺佺労婵☆垪鍋撻梻?
      timezoneSelect.innerHTML = '';
      
      // 濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸欏繘鏌ｉ幇顒佹儓婵☆偅锚闇夐柤娴嬫櫈钘熼梺绋款儐閹歌顕ラ崟顖氱疀闁宠鍎虫禍?
      timezones.forEach(tz => {
        const option = document.createElement('option');
        option.value = tz.value;
        option.textContent = tz.name + '闂傚倷鐒︾€笛呯矙閹存繐鑰跨紒鍌樷偓? + tz.offset + '闂?;
        timezoneSelect.appendChild(option);
      });
      
      // 闂備浇宕垫慨宕囩矆娴ｈ娅犲ù鐘差儐閸嬵亪鏌涢埄鍐姇闁绘帟顕ч…璺ㄦ崉娓氼垱歇闂佸憡锕╅崜鐔煎蓟閿濆惟闁靛鍎烘禒鎯р攽閿涘嫬浠滈柛濠傜仢閻?
      timezoneSelect.value = selectedTimezone;
    }
    
    function toggleNotificationConfigs(enabledNotifiers) {
      const telegramConfig = document.getElementById('telegramConfig');
            const webhookConfig = document.getElementById('webhookConfig');
            const emailConfig = document.getElementById('emailConfig');
      const dingtalkConfig = document.getElementById('dingtalkConfig');

      // 闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柛顐ｆ礃閸嬵亪鏌涢埄鍐槈缂佺姰鍎甸弻宥堫檨闁告挾鍠庨锝夊垂椤愩垻绐為梺褰掑亰閸撴瑧鎸х€ｎ剛纾介柛灞捐壘閺嬨倝鏌涢悩宕囧⒈濞存粍鎮傞、娑㈡倷閸欏袣?
      [telegramConfig, webhookConfig, emailConfig, dingtalkConfig].forEach(config => {
        config.classList.remove('active', 'inactive');
        config.classList.add('inactive');
      });

      // 濠电姷鏁告慨鐑姐€傛禒瀣；闁规儳顕粻楣冩煙缂佹ê淇柣鎾炽偢閺屽秷顧侀柛鎾寸懇钘濇い鏇楀亾闁硅櫕鐟╅獮瀣晜閽樺澹勯梻浣告啞濞诧箓宕归幍顔芥殰鐎规洖娲ㄧ壕浠嬫煕閹邦厼鍔ら柡瀣洴閹绠涢敐鍛桓閻?
      enabledNotifiers.forEach(type => {
        if (type === 'telegram') {
          telegramConfig.classList.remove('inactive');
          telegramConfig.classList.add('active');
        } else if (type === 'dingtalk') {
          dingtalkConfig.classList.remove('inactive');
          dingtalkConfig.classList.add('active');
        }
      });
    }

    document.querySelectorAll('input[name="enabledNotifiers"]').forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        const enabledNotifiers = Array.from(document.querySelectorAll('input[name="enabledNotifiers"]:checked'))
          .map(cb => cb.value);
        toggleNotificationConfigs(enabledNotifiers);
      });
    });
    
    document.getElementById('configForm').addEventListener('submit', async (e) => {
      e.preventDefault();

      const enabledNotifiers = Array.from(document.querySelectorAll('input[name="enabledNotifiers"]:checked'))
        .map(cb => cb.value);

      if (enabledNotifiers.length === 0) {
        showToast('闂備浇宕垫慨鏉懨洪妸鈺佽摕濠㈣埖鍔曢崥褰掓煥閺傚灝缍栭柣鎺戯躬閺岀喐娼忛幑鎰倕闂佺顑嗛幐璇差嚗閸曨厸鍋撻敐搴濇喚濞寸姴鐡ㄧ换娑㈠箣閻愭潙鐨戦梺绋款儐閹稿墽妲愰幒鎾崇窞濠电姴瀚呰閺屽秷顧侀柛鎾磋壘椤繈濡搁埡鍌氫簵闂佽法鍠撴慨鏉懳涘鈧弻锝夋偄缁嬫妫嗙紒缁㈠幐閸?, 'warning');
        return;
      }

      const config = {
        ADMIN_USERNAME: document.getElementById('adminUsername').value.trim(),
        THEME_MODE: document.getElementById('themeModeSelect').value,      // 婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵犲繐顩柍缁樻煥閳规垿鎮╅崘鎻掓瘓闂佸搫妫崹鍫曞箖鐟欏嫭濯寸紒瀣氨閹稿啴姊?
        TG_BOT_TOKEN: document.getElementById('tgBotToken').value.trim(),
        TG_CHAT_ID: document.getElementById('tgChatId').value.trim(),
                WEBHOOK_URL: document.getElementById('webhookUrl').value.trim(),
        WEBHOOK_METHOD: document.getElementById('webhookMethod').value,
        WEBHOOK_HEADERS: document.getElementById('webhookHeaders').value.trim(),
        WEBHOOK_TEMPLATE: document.getElementById('webhookTemplate').value.trim(),
        SHOW_LUNAR: document.getElementById('showLunarGlobal').checked,
                RESEND_API_KEY: document.getElementById('resendApiKey').value.trim(),
        EMAIL_FROM: document.getElementById('emailFrom').value.trim(),
        EMAIL_FROM_NAME: document.getElementById('emailFromName').value.trim(),
        EMAIL_TO: document.getElementById('emailTo').value.trim(),
        DINGTALK_ACCESS_TOKEN: document.getElementById('dingtalkAccessToken').value.trim(),
        DINGTALK_SECRET: document.getElementById('dingtalkSecret').value.trim(),
        DINGTALK_HOST: document.getElementById('dingtalkHost').value.trim(),
        ENABLED_NOTIFIERS: enabledNotifiers,
        TIMEZONE: document.getElementById('timezone').value.trim(),
        THIRD_PARTY_API_TOKEN: document.getElementById('thirdPartyToken').value.trim(),
        // 闂傚倷绀侀幉锟犲箰閸濄儳鐭撻柛顐ｆ处閺佸倹銇勯幒鎴濐仼缂佲偓閸岀偞鐓曟い鎰靛墰缁夌敻鏌￠埀顒佺鐎ｎ偆鍘告繛杈剧到婢瑰﹪宕甸悢鍏肩厵妞ゆ梻銆嬮煬顒勬煛鐏炶姤鍣规い顐ｇ箖濞煎繘鍩℃担鍝ュ摋闂備浇顕х换鎰崲閹邦喗宕查柟瀛樼箥濞撳鏌涘畝鈧崑娑氱矆閸℃ü绻嗛柕鍫濇噹椤忋儵鏌嶈閸撴瑩宕幘顔兼瀬鐎广儱娲ｅ▽顏堟煠閹帒鍔氶柍褜鍓涢弫鍝ユ閹烘绫嶉柟瀛樼箘娴犙呯磽娓氬洤鏋熺紒瀣笧閳ь剛鏁搁崢褔锝炲┑瀣垫晢闁逞屽墴瀵彃鈻庨幇顔绢啎闂佺硶鈧磭绠板褎鐓￠弻锝呂旈埀顒傗偓娑掓櫊閵?
        NOTIFICATION_HOURS: (() => {
          const raw = document.getElementById('notificationHours').value.trim();
          if (!raw) {
            return [];
          }
          return raw
            .split(/[,闂傚倷鐒︾€笛呯矙閹达富鏁嗙紒鏃戞+/)
            .map(item => item.trim())
            .filter(item => item.length > 0);
        })()
      };

      const passwordField = document.getElementById('adminPassword');
      if (passwordField.value.trim()) {
        config.ADMIN_PASSWORD = passwordField.value.trim();
      }

      const submitButton = e.target.querySelector('button[type="submit"]');
      const originalContent = submitButton.innerHTML;
      submitButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵犲繐顩柍?..';
      submitButton.disabled = true;

      try {
        const response = await fetch('/api/config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(config)
        });

        const result = await response.json();

        if (result.success) {
          showToast('闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕閳╁喚鐒介柍鐟扮У缁绘繈妫冨☉娆樻￥闂佸湱鏅繛鈧柡宀€鍠撻埀顒佺⊕閿氬┑顔兼搐閳?, 'success');
          if (window.updateAppTheme) {    // 婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵炵偓娅呯紒鐙呯秮閺岀喖鏌囬敃鈧晶顔姐亜椤愩倕鈻堥柡灞剧☉椤繈顢楁担鐟伴棷闂備胶绮换鍐儎椤栨氨鏆﹂柨鐔哄Т缁€鍐煠绾板崬澧柣锝冨姂濮婂搫煤缂佹ê鈻忛梺鍛婃煥椤戝洭鍩€椤掑嫭娑ч柡鍫墴閺佸秹骞囬澶嬪缓闂佸壊鍋侀崹濠毸囬鈧娲传閸曨偅娈舵繝鐢靛亹閸嬫挸鈹戦悙瀛樺碍闁绘牜鍘ч悾宄邦潩閼哥數鍙嗛柣搴秵閸嬪棝宕?
            window.updateAppTheme(config.THEME_MODE);
          }
          passwordField.value = '';
          
          // 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶鎼愮紒鈧崒鐐寸厪濠电偛鐏濋崝銈嗙節閳ь剚瀵肩€涙鍘搁梺鍛婂姦閸樼晫娑垫ィ鍐╁€堕煫鍥风到閻忥箓鏌ｅ☉鍗炴珝鐎规洖銈稿鎾倷閹碱厺鎴烽梻鍌欑閹碱偊宕愮紒妯绘珷婵°倐鍋撻摶锝咁熆鐠鸿櫣鐏遍柣顓炴閺岋綁骞嬮悙鍡樺灴钘濈憸鏂款潖?
          globalTimezone = config.TIMEZONE;
          showSystemTime();
          
          // 闂傚倷绀侀幖顐ょ矓閺夋嚚娲煛閸滀焦鏅╅梺鎼炲労閸撴瑧鐚惧澶嬪仯闁告繂瀚幆鍫ユ⒒閸涱噮鐒介柍褜鍓欏﹢閬嶁€﹂崼婵愬殨閻犲搫銈藉ú顏勯敜婵°倐鍋撴俊顐ｏ耿閹粙顢涢敐鍛亾缂備讲鍋撳璺侯焾閳ь剚甯掗～婵嬵敇閻橆偅顫嶉梻浣告啞閻熝囧磻閹惧墎鐭夐柟鐑橆殔閸愨偓濡炪倖鎸绘竟鏇㈠磻閹炬潙绶為柟閭﹀弾濡啴姊洪棃娑氱畾婵℃彃鎳庨～蹇涙倷椤掑倻顔?
          localStorage.setItem('timezoneUpdated', Date.now().toString());
          
          // 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞閹煎瓨绋愬Ч妤呮⒑鐟欏嫬鍔ら柛鐔锋健璺柛娑樼摠閻撴洟鏌ㄩ弬鎸庢儓濠殿喒鍋撴俊鐐€栭幐鍝ョ礊婵犲偆娼栧┑鍌滎焾瀹告繃銇勯幘璺轰户濞寸姵宀搁弻锝夋倷鐎电硶妫ㄩ梺鍛婃⒐閸ㄦ寧淇婄€涙ê绶為柟閭﹀弾濡啫顪冮妶搴′航闁哥姵姘ㄧ划鍫熷緞閹邦厾鍘遍梺鍦劋閹搁箖骞婇崱娑欑厱闁靛牆妫涢惌鎺斺偓瑙勬礃缁诲牊淇婇幖浣肝ㄩ柕澹啫绠為梻鍌欑閹碱偊宕愰悜钘夌闁规儼妫勮繚婵犮垼鍩栭崝鏍夐崼鐔翠簻妞ゆ劦鍋勯獮鎺旂磼閵娿倕宓嗛柡宀嬬節瀹曟儼顦撮柟鐣屽█閺岋紕浠﹂弬銈堝惈閻庢鍣崰姘跺箲閸曨垰浼犻柛鏇ㄥ灡椤斿啴姊绘担鍛婃儓閻庢凹鍓氶弲鑸电鐎ｎ€?
          if (window.location.pathname === '/admin') {
            window.location.reload();
          }
        } else {
          showToast('闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕閳╁喚鐒介柍鐟扮У缁绘繈妫冨☉娆樻￥闂佸湱鏅慨鎾€﹂崸妤€绠氶柟娈垮枤缂堥亶鏌? ' + (result.message || '闂傚倷绀侀幖顐︽偋濠婂嫮顩查柣鎰劋閸嬪倿鏌ㄩ悢鍝勑ｉ柣鎾卞劜缁绘盯宕卞Ο杞板垔闂?), 'error');
        }
      } catch (error) {
        console.error('婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵炵偓娅嗛柣鎾亾闁诲骸绠嶉崕鍗灻洪妸鈺佸嚑闁稿本鍑归悢鍡涙煙椤栨稑顥嬬紒銊ユ健閹?', error);
        showToast('婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵炵偓娅嗛柣鎾亾闁诲骸绠嶉崕鍗灻洪妸鈺佸嚑闁稿本鍑归悢鍡涙煙椤栨稑顥嬬紒銊ユ健閹嘲鈻庡▎鎴犳殼闂佽桨绀佺粔鎾偩濠靛绀冮柟顖嗗嫷鍞圭紓鍌氬€风粈渚€顢栭崨顖滅煋闁圭虎鍠栫粻鏍ㄤ繆閵堝懏鍣圭紒鈧崘顏佸亾楠炲灝鍔氶柣妤€绻愬嵄?, 'error');
      } finally {
        submitButton.innerHTML = originalContent;
        submitButton.disabled = false;
      }
    });
    
    async function testNotification(type) {
      const buttonId = type === 'telegram' ? 'testTelegramBtn' :
                       type === 'dingtalk' ? 'testDingtalkBtn' :
                       type === 'email' ? 'testEmailBtn' : 'testWebhookBtn';
      const button = document.getElementById(buttonId);
      if (!button) return;
      
      const originalContent = button.innerHTML;
      const serviceName = type === 'telegram' ? 'Telegram' :
                          type === 'dingtalk' ? '闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︻垳鈧艾顦甸弻娑樷攽閸℃浠鹃梺缁樼缚閸婃洟婀? :
                          type === 'email' ? '闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕' : 'Webhook 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸?;

      button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽銊с€掗柍?..';
      button.disabled = true;

      const config = {};
      if (type === 'telegram') {
        config.TG_BOT_TOKEN = document.getElementById('tgBotToken').value.trim();
        config.TG_CHAT_ID = document.getElementById('tgChatId').value.trim();
        if (!config.TG_BOT_TOKEN || !config.TG_CHAT_ID) {
          showToast('闂備浇宕垫慨鏉懨洪妶澶婂簥闁哄被鍎遍崒銊︾箾閹寸偟鎳呯紒鐘崇懄閵囧嫰骞囬埡浣轰患闂?Telegram Bot Token 闂?Chat ID', 'warning');
          button.innerHTML = originalContent; button.disabled = false; return;
        }
      } else if (type === 'dingtalk') {
        config.DINGTALK_ACCESS_TOKEN = document.getElementById('dingtalkAccessToken').value.trim();
        config.DINGTALK_SECRET = document.getElementById('dingtalkSecret').value.trim();
        config.DINGTALK_HOST = document.getElementById('dingtalkHost').value.trim();
        if (!config.DINGTALK_ACCESS_TOKEN || !config.DINGTALK_SECRET) {
          showToast('闂備浇宕垫慨鏉懨洪妶澶婂簥闁哄被鍎遍崒銊︾箾閹寸偟鎳呯紒鐘崇懄閵囧嫰骞囬埡浣轰患闂佸搫鎳忛幃鍌氼潖濞差亝瀵犲鑸瞪戦埢鍫ユ⒑?Access Token 闂?Secret', 'warning');
          button.innerHTML = originalContent; button.disabled = false; return;
        }
      } else if (type === 'webhook') {
        config.WEBHOOK_URL = document.getElementById('webhookUrl').value.trim();
        config.WEBHOOK_METHOD = document.getElementById('webhookMethod').value;
        config.WEBHOOK_HEADERS = document.getElementById('webhookHeaders').value.trim();
        config.WEBHOOK_TEMPLATE = document.getElementById('webhookTemplate').value.trim();
        if (!config.WEBHOOK_URL) {
          showToast('闂備浇宕垫慨鏉懨洪妶澶婂簥闁哄被鍎查弲鏌ユ煟閹邦剚鎯堢紒鈧?Webhook URL', 'warning');
          button.innerHTML = originalContent; button.disabled = false; return;
        }
      } else if (type === 'email') {
        config.RESEND_API_KEY = document.getElementById('resendApiKey').value.trim();
        config.EMAIL_FROM = document.getElementById('emailFrom').value.trim();
        config.EMAIL_TO = document.getElementById('emailTo').value.trim();
        if (!config.RESEND_API_KEY || !config.EMAIL_FROM || !config.EMAIL_TO) {
          showToast('闂備浇宕垫慨鏉懨洪妶澶婂簥闁哄被鍎查弲鏌ユ煟閹邦剚鎯堢紒鈧崘鈺冪闁糕剝顨堢粻鎶芥煛閸℃ê鍝洪柡灞稿墲閹峰懘宕滈幓鎺擃啀婵犵數鍋涢悧濠囧垂閸ф钃熼柛銉墻閺佸﹦绱撴担鐧镐緵闁稿鍔戝缁樻媴鐟欏嫮鍑＄紓浣割槸閻栧ジ骞?, 'warning');
          button.innerHTML = originalContent; button.disabled = false; return;
        }
      }

      try {
        const response = await fetch('/api/test-notification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: type, ...config })
        });
        const result = await response.json();
        if (result.success) {
          showToast(serviceName + ' 濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐粶缂佺媴缍侀弻鐔兼焽閿曗偓婢ь喗銇勯銈呪枅闁?, 'success');
        } else {
          showToast(serviceName + ' 濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽銊р槈缂佸墎鍋ゅ鍫曞醇椤愵澀鍑介悶? ' + (result.message || '闂傚倷绀侀幖顐︽偋濠婂嫮顩查柣鎰劋閸嬪倿鏌ㄩ悢鍝勑ｉ柣鎾卞劜缁绘盯宕卞Ο杞板垔闂?), 'error');
        }
      } catch (error) {
        showToast('闂備浇宕垫慨鏉懨洪銏犵哗闂侇剙绉甸崕鎴︽煟濡も偓閻楀棛娆㈤悙鍝勭骇闁割偒鍋勬禍顖滄偖濠靛鈷戦柟绋挎捣閳藉鏌ｉ婵堢獢妞ゃ垺宀搁、妤呭焵椤掑啰浜遍梻渚€鈧偛鑻晶瀵糕偓娈垮枛椤攱淇婇悿顖ｆЬ缂備礁顦﹢杈╂?, 'error');
      } finally {
        button.innerHTML = originalContent;
        button.disabled = false;
      }
    }
    
    document.getElementById('testTelegramBtn')?.addEventListener('click', () => testNotification('telegram'));
    document.getElementById('testDingtalkBtn')?.addEventListener('click', () => testNotification('dingtalk'));
    document.getElementById('testWebhookBtn')?.addEventListener('click', () => testNotification('webhook'));
    document.getElementById('testEmailBtn')?.addEventListener('click', () => testNotification('email'));

    document.getElementById('generateThirdPartyToken').addEventListener('click', () => {
      try {
        // 闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸?32 婵犵數鍋犻幓顏嗗緤閻ｅ瞼鐭撻柣鐔稿閺嬫棃鏌曡箛瀣偓鏇犫偓姘樀瀵爼鎮欓棃娑辨毉婵犳鍠撻崹浠嬪蓟閿濆憘鏃堝焵椤掑嫭鍎楀璺烘湰椤洘绻濋棃娑卞剱闁绘帒銈搁弻娑⑩€﹂幋婵囩亪闁汇埄鍨辨繛濠囧蓟濞戙垹绠ｉ柨婵嗘－娴犫晛螖閻橀潧浠滄繛宸弮楠炲啳顦撮柟鍙夋尦瀹曠喖顢橀悢鍓插悪闂備浇顕х€涒晝绮欓幒妞尖偓鍐醇閵夘喗鏅炴繛鎾村焹閸嬫捇鏌℃担鍝バゅù鐙呯畵閹瑩顢楅崒姘婵犵數鍋為幐濠氭嚌妤ｅ啯鍊舵繝闈涱儏閻ゎ噣鏌熼幑鎰靛殭缂佲偓?URL
        const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const buffer = new Uint8Array(32);
        window.crypto.getRandomValues(buffer);
        const token = Array.from(buffer).map(v => charset[v % charset.length]).join('');
        const input = document.getElementById('thirdPartyToken');
        input.value = token;
        input.dispatchEvent(new Event('input'));
        showToast('闂佽姘﹂～澶愭偤閺囩姳鐒婃繛鍡樻尭閺嬩線鏌熼幑鎰靛殭缂佺媴缍侀弻鐔兼焽閿曗偓楠炴鏌ｉ幘顖氫壕闂傚倷鐒﹂惇褰掑礉瀹€鈧埀顒佸嚬閸ｏ綁銆侀弽顓炵倞闁靛ě鈧弸鏍ㄧ節閵忥絾纭炬い鎴濇閹?API 婵犵數鍋涢顓熸叏娴兼潙纾规俊銈勭劍濞呯姵绻濋棃娑卞剱闁哄拋鍓涢埀顒€鍘滈崑鎾绘煕閹邦厼鍔ゆ繛鍫濆级缁绘盯鏁愰崨顔碱槱缂備浇顕ч崐鍧楀箖濞差亜惟闁冲搫鍊婚崢鎰版倵楠炲灝鍔氭繛灞傚姂瀵悂宕掗悙瀵稿幈濠殿喗锕╅崜姘跺箲閿濆鐓涘ù锝堫潐瀹曞瞼鈧?, 'info');
      } catch (error) {
        console.error('闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥ鍡楀箻妞も晝鍏橀弻鏇㈠醇濠靛洦鎮欏銈冨€曢崐鎼佲€﹂崸妤€绠氶柟娈垮枤缂堥亶鏌?', error);
        showToast('闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥ鍡楀箻妞も晝鍏橀弻鏇㈠醇濠靛洦鎮欏銈冨€曢崐鎼佲€﹂崸妤€绠氶柟娈垮枤缂堥亶鏌ｉ悢鍝ユ嚂缂佺姵鎹囧顐㈩吋閸涱垱娈曢梺鍛婂姈閸庡啿鈻撻弻銉︹拺鐟滅増甯楀☉褎銇勯幋婵囧櫤闁逛究鍔戦崺锟犲磼濞戞氨肖闂備浇顫夐崕鎶藉疮閸噮鍤?, 'error');
      }
    });

    window.addEventListener('load', loadConfig);
    
    // 闂傚倷鑳堕…鍫㈡崲閸儱绀夌€光偓閸曨剙鍓冲銈嗗笒鐎氼剛鐚惧澶嬪仯闁告繂瀚幆鍫ユ⒒閸涱噯鑰挎慨濠冩そ瀵墎鎹勯妸鎰╁€濋弻?
    let globalTimezone = 'UTC';
    
    // 闂備浇顕ф绋匡耿闁秴纾婚柣鎰▕濞撳鏌涘畝鈧崑娑㈠矗婵犲洦鐓曢柟鐐仦濡炴帞鍒掗悽鐢电＝濞撴艾娲ら悘銉р偓瑙勬礈閺佹悂宕氶幒鎳ㄦ椽顢旈崟顓犳綁闂備礁澹婇崑鍛哄鈧弫宥夋偄閸忚偐鍘卞┑鐘诧工閸燁垰锕㈤悧鍫滅箚闁绘劖褰冮埀顒€鐏濋悾?
    async function showSystemTime() {
      try {
        // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎閻熸瑱绠撻獮鏍垝閸忓浜鹃柟鎯版瑜版瑩姊婚崒娆戝妽婵犮垺顭囩划鏃堝醇閺囩喎浠鹃梺绯曞墲缁嬫帡宕曞澶嬬厱闁哄洢鍔屾晶顖涖亜锜婚崶銊у幈?
        const response = await fetch('/api/config');
        const config = await response.json();
        globalTimezone = config.TIMEZONE || 'UTC';
        
        // 闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫯鐧侀柛娑卞瀺椤忓牊鈷戦柛娑橈攻鐏忣厾绱掓径鎰锭妞ゎ亜鍟村畷鎺楁倷缁瀚?
        function formatTime(dt, tz) {
          return dt.toLocaleString('zh-CN', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
        }
        function formatTimezoneDisplay(tz) {
          try {
            // 婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎殿噮鍋婃俊鑸靛緞婵犲倸绁梻浣告惈椤︿即宕归棃娑掓瀺婵炲棙鍨瑰Λ顖涖亜閹炬鍟悘鎾斥攽閻愯尙澧涢柛銊ョ仢椤曪綁顢欓悙顒€纾梺鍛婄箓鐎氭澘鈻撻鍕拺缂佸顑欓崕蹇曠磼缂佹ê绗傜紒銊︽そ閺岋綁鎮╂潏鈺冪摌缂備浇椴稿ú鐔煎箖閻愵剛绡€婵﹩鍓氶ˉ婵嬫煟閻斿摜鎳冮悗姘煎櫍婵?
            const now = new Date();
            const dtf = new Intl.DateTimeFormat('en-US', {
              timeZone: tz,
              hour12: false,
              year: 'numeric', month: '2-digit', day: '2-digit',
              hour: '2-digit', minute: '2-digit', second: '2-digit'
            });
            const parts = dtf.formatToParts(now);
            const get = type => Number(parts.find(x => x.type === type).value);
            const target = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
            const utc = now.getTime();
            const offset = Math.round((target - utc) / (1000 * 60 * 60));
            
            // 闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊с€掗柍缁樻⒐閵囧嫰骞樼捄鐑樼€鹃梺璇插瘨閸ｏ綁寮诲☉姗嗘僵妞ゆ帒鍊愰妶鍥ㄥ仏闁靛ň鏅滈悡娑㈡煕閺囥劌骞栫€涙繈姊?
            const timezoneNames = {
              'UTC': '婵犵數鍋為崹鍫曞箰婵犳碍鍋嬫繝濠傜墕閻ょ偓銇勯幇鍓佺暠闁告劏鍋撻梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?,
              'Asia/Shanghai': '婵犵數鍋為崹鍫曞箹閳哄懎鍌ㄩ柣鎾崇瘍閻熸嫈鏃堝川椤撶偛鏁ら梻浣规偠閸庢粓宕橀埡鍐ㄨ闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?,
              'Asia/Hong_Kong': '婵犵妲呴崑鎾跺緤妤ｅ啯鍋￠柨鏇炲€归崵鍫ユ煙閻楀牊绶茬紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?,
              'Asia/Taipei': '闂傚倷绀侀幉锟犳偡閿曗偓椤灝螣鐏忔牕浜鹃柛顭戝亜閳绘洜鈧鍣崳锝呯暦婵傜鍗抽柣鏇炲€婚崥?,
              'Asia/Singapore': '闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘俊顖滅帛閸欏繘鏌ｉ幇顒佹儓闂佽￥鍊濋弻宥夊煛娴ｅ憡娈插銇礁娲﹂埛?,
              'Asia/Tokyo': '闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼板灝霉閸忓吋缍戠紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?,
              'Asia/Seoul': '闂傚倸鍊搁崐姝屽闂佸搫鎳忕粙鎴︽箒濠德板€曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥?,
              'America/New_York': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵犵數濮撮敃銈夋偋閸℃稑绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱?,
              'America/Los_Angeles': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呴崫銉х嵁婵＄偑鍊曠换鎰偓姘嵆楠炴劙顢楁担铏诡啎闂佸湱绮敮鈺呭磿閹邦厺绻嗛柣鎰絻閳ь剙鐏濋～?,
              'America/Chicago': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀梹鎷呯悰鈩冪亙婵＄偑鍊栭幐鍫曞垂瑜版帒绀夐柕澶嗘櫆閻撴盯鏌涢幇鈺佸闁糕晪绲炬穱?,
              'America/Denver': '缂傚倸鍊搁崐绋棵洪妶鍡╂缂佸锛曢悷鎷旀棃宕樿閸曞啴姊洪崨濠庢畼闁稿鍋ゅ畷鐔搞偅閸愨晝鍘搁梺鍛婂姂閸斿酣宕洪敐鍡曠箚?,
              'Europe/London': '闂傚倷娴囨竟鍫ヮ敋瑜嶉悾鐑筋敆閳ь剟婀佸┑掳鍊曢幊搴ｇ尵瀹ュ鐓曟い鎰剁稻缁€鍐煥?,
              'Europe/Paris': '闂佽娴烽幊鎾诲箟閿熺姴绠扮€规洖娲ら崹婵嬫煟濡鍤欑紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂?,
              'Europe/Berlin': '闂傚倷绀侀幖顐︽嚐椤栨粍宕查柟杈鹃檮閸婂爼鏌涢弴銊ョ仩缂侇偄绉归弻娑㈩敃閿濆棛顦ㄩ梺?,
              'Europe/Moscow': '闂傚倷娴囬崑鎰版惞鎼淬劌纾婚柛娑欐綑閽冪喎顭跨捄铏圭伇闁活厽鎹囬弻鐔衡偓鐢殿焾娴狅附銇勮熁閸ャ劉鎷?,
              'Australia/Sydney': '闂傚倷娴囬鏍窗閺嶎厔鍥敍閻愯尙顦╅悷婊呭鐢帞鐚惧澶嬬厱妞ゆ劧绲剧粈鍐煥?,
              'Australia/Melbourne': '婵犵數濮幏鍐╂媴缁嬫鐎抽梻浣圭湽閸斿酣寮拠宸殨闁汇垹澹婇弫鍡椕归敐鍫殐婵″樊鍨跺?,
              'Pacific/Auckland': '婵犵數濞€濞佳囧磹閸洖纾块梺顒€绉撮崒銊╂煟濡鍤欑紒鈧崒鐐寸厽婵°倐鍋撻柣妤€锕棟鐟滄柨顫?
            };
            
            const offsetStr = offset >= 0 ? '+' + offset : offset;
            const timezoneName = timezoneNames[tz] || tz;
            return timezoneName + ' (UTC' + offsetStr + ')';
          } catch (error) {
            console.error('闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫮袪闁告柨绉硅棟鐟滄棃寮诲☉銏犲唨妞ゆ劑鍨规俊鍝勨攽閳藉棗鐏犳い锕佷含閸掓帡宕奸妷銉ょ炊闂佸憡娲嶉弲娆撳级椤撱垺鐓?', error);
            return tz;
          }
        }
        function update() {
          const now = new Date();
          const timeStr = formatTime(now, globalTimezone);
          const tzStr = formatTimezoneDisplay(globalTimezone);
          const el = document.getElementById('systemTimeDisplay');
          if (el) {
            el.textContent = timeStr + '  ' + tzStr;
          }
          // 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樻彃顏柣顓熸崌閹綊宕堕妸銉хシ閻炴氨鍠撶槐鎾存媴鐟欏嫷妫撻梺鎼炲妼瀹曨剝鐏掓繝銏ｆ硾閻ジ鎯?(闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠?
          const mobileEl = document.getElementById('mobileTimeDisplay');
          if (mobileEl) {
            mobileEl.textContent = timeStr + ' ' + tzStr;
          }
        }
        update();
        // 濠电姵顔栭崳顖滃緤閻ｅ本宕查柟鐑橆殣缂嶆牗淇婇妶鍛櫣缂佲偓閸℃稒鈷戦柛顭戝櫘閸庢劙鏌ｉ幘顖氫壕
        setInterval(update, 1000);
        
        // 闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷戦懓鍧楁煃閵夛妇绐炴繛鎴欏灩閻掑灚銇勯幒鎴濐仼闁藉啰鍠栭弻鏇熷緞濞戙垺顎嶅銇礁娲﹂悡鏇㈡煛瀹擃喖瀚崕鎾绘偡濠婂嫭绶叉い锕傛涧閻ｇ兘鎮╃拠鎻掑敤閻熸粍鍨归埀顒佺閻熲晛顫忓ú顏勭闁圭儤鏋敐澶嬬厸閻忕偞鏋婚煬顒傗偓瑙勬礃缁诲牓骞冮埡鍛€绘俊顖滎儠閸嬫﹢姊洪懡銈呅￠梻鍕Ч瀹曞綊鎸婃竟鈺嬬秮瀹曠喖顢涘槌栨Т婵犲痉鏉库偓鏇犫偓姘ュ姂閸┾偓妞ゆ巻鍋撻柛鐔告尦瀵偄顓兼径濠囧敹闂佺粯姊婚崕銈堫杻30缂傚倸鍊风粈渚€藝閹殿喗鏆滄俊銈呮儰婢舵劕宸濋柡澶嬪灱閹芥洟姊洪棃娑辨Ф闁稿﹥顨婇、鏃€娼忛妸褏顔曢梺绯曗偓宕囩妞ゎ偄顦辩槐?
        setInterval(async () => {
          try {
            const response = await fetch('/api/config');
            const config = await response.json();
            const newTimezone = config.TIMEZONE || 'UTC';
            
            if (globalTimezone !== newTimezone) {
              globalTimezone = newTimezone;
              console.log('闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽銊ュ毈闁哥喎鎳橀弻娑樷枎韫囷絾效缂備胶铏庨崹鍫曞蓟閿熺姴纾奸柣鎴濇濞堛儵鏌?', globalTimezone);
              // 闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柣銏㈩焾閽冪喎鈹戦悩鍙夋悙缂佲偓婢舵劖鐓熸俊顖滃帶閸斿绱掓担宄板祮闁诡喛顫夐幏鍛存濞戞矮绱欐繝纰樺墲瑜板啰鈧碍婢橀悾宄邦潩椤戔晜妫冨畷鐔煎煘閹傚闂佸憡鍔忛弲婵嬨€呴悜鑺ョ厪濠㈣埖鐩顔剧磼缂併垹鐏﹂柡宀嬬節瀹曟帒鈽夊▎鎴濆殥闂備線娼уú銈壦囬棃娑卞殨妞ゆ劧绠戠粻顖溾偓鍏夊亾濠电姴鍊归崐搴ｇ磽?
              loadSubscriptions();
            }
          } catch (error) {
            console.error('濠电姷顣藉Σ鍛村磻閳ь剟鏌涚€ｎ偅宕岄柡宀嬬磿娴狅妇鎷犻幓鎺戭潥婵犵绱曢崑娑㈠磹閸喚鏆﹂柣妯肩帛閸婄粯淇婇婵嗗惞闁告垳绮欏娲传閸曨偀鍋撻悷閭︾唵婵せ鍋撳┑锛勬暬楠炲鎮╅崘宸紩?', error);
          }
        }, 30000);
      } catch (e) {
        // 闂傚倷绀侀幉锟犲垂鐠轰警娓诲ù鐘差儏閺嬩礁鈹戦悩鍙夋悙缂侇偄绉归弻銈囩矙鐠恒劋绮甸梺宕囩帛濮婅崵妲愰幒妤€鐒垫い鎺戝閸婄粯淇婇婊呭笡閻庢碍濞婂娲閳轰緡娲繝鈷€鍕垫當妞ゎ亜鍟村畷鎺楁倷缁瀚?
        const el = document.getElementById('systemTimeDisplay');
        if (el) {
          el.textContent = new Date().toLocaleString();
        }
      }
    }
    showSystemTime();
    // --- 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇闈涙灍闁哄拋鍓氶幈銊ノ熼懡銈嗏枈闂佸啿鎼幊搴ｇ矆婢舵劖鐓忓┑鐐戝啫顨欑紒杈ㄦ崌濮婃椽宕楅悡搴殝缂備緡鍠栭懟顖炴偩閻戣姤鍋勯柣鎾虫捣椤斿﹪鎮峰鍐х€规洖鎼灃闁告侗鍠栧▓妤€鈹戦鏂や緵闁告ü绮欓獮?---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        } else {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        }
      });
      
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
        });
      });
    }
  </script>
</body>
</html>
`;

// 缂傚倸鍊烽懗鑸靛垔鐎靛憡顫曢柡鍥ュ灩缁犳牕鈹戦悩鎻掓殧濞存粍绮撻弻锝夊閻樺啿鏆堝┑?
// 婵犵數鍋為崹鍫曞箰閸涘娈介柛娑橈攻濞呯娀鏌ｅΟ鍏兼毄闁告纰嶉妵鍕冀閵娧勫櫘濡炪倕绻樻禍鍫曞蓟閵堝懐鏆嬮梺顓ㄧ畱濞堣泛鈹戦悙鑼闁搞劌鐏濋悾宄邦潩鐠哄搫鑰垮┑鐐叉鐢晛顭囬崼鏇熲拺闁告稑锕ょ粭鎺撶箾鐏炲倸鈧牜绮╅悢鍝ョ瘈闁稿被鍊栧銊╂⒑閹稿海绠撻柟鍐查叄閹﹢鎮㈤崗鑲╁弳濠电偞鍨堕…鍥倶闁秵鐓涘ù锝夋涧閳ь剚鐗滅划瀣吋閸℃ê鍔呴梺闈涚箳婵兘宕愰幒妤佲拺闁告稑锕﹂幊鍕煟濡や緡娈滈柟顔哄劦閺佹劙宕堕埡鍛敽闂備礁鎲￠悷锝夊磿閹殿喗宕查柛鈩冪⊕閻?
const CATEGORY_SEPARATOR_REGEX = /[\/,闂傚倷鐒︾€笛呯矙閹达富鏁嗙紒鏃戞+/;

function extractTagsFromSubscriptions(subscriptions = []) {
  const tagSet = new Set();
  (subscriptions || []).forEach(sub => {
    if (!sub || typeof sub !== 'object') {
      return;
    }
    if (Array.isArray(sub.tags)) {
      sub.tags.forEach(tag => {
        if (typeof tag === 'string' && tag.trim().length > 0) {
          tagSet.add(tag.trim());
        }
      });
    }
    if (typeof sub.category === 'string') {
      sub.category.split(CATEGORY_SEPARATOR_REGEX)
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)
        .forEach(tag => tagSet.add(tag));
    }
    if (typeof sub.customType === 'string' && sub.customType.trim().length > 0) {
      tagSet.add(sub.customType.trim());
    }
  });
  return Array.from(tagSet);
}

const admin = {
  async handleRequest(request, env, ctx) {
    try {
      const url = new URL(request.url);
      const pathname = url.pathname;

      console.log('[缂傚倸鍊烽懗鑸靛垔鐎靛憡顫曢柡鍥ュ灩缁犳牕鈹戦悩鎻掓殧濞存粍绮撻弻锝夊閻樺啿鏆堝┑鈩冦仜閺嗏偓 闂備浇宕垫慨宕囩矆娴ｅ壊鐒介柍銉︾窞濞戙垹绀堝ù锝囨嚀绾绢垰顪冮妶鍡欏婵ǜ鍔庣划?', pathname);

      const token = getCookieValue(request.headers.get('Cookie'), 'token');
      console.log('[缂傚倸鍊烽懗鑸靛垔鐎靛憡顫曢柡鍥ュ灩缁犳牕鈹戦悩鎻掓殧濞存粍绮撻弻锝夊閻樺啿鏆堝┑鈩冦仜閺嗏偓 Token闂備浇顕х€涒晝绮欓幒妤佹櫔婵犵數濮崑?', !!token);

      const config = await getConfig(env);
      const user = token ? await verifyJWT(token, config.JWT_SECRET) : null;

      console.log('[缂傚倸鍊烽懗鑸靛垔鐎靛憡顫曢柡鍥ュ灩缁犳牕鈹戦悩鎻掓殧濞存粍绮撻弻锝夊閻樺啿鏆堝┑鈩冦仜閺嗏偓 闂傚倷鐒﹀鍨焽閸ф绀夌€广儱顦弰銉︾箾閹寸偟鎳愭繛鍫㈡櫕閳ь剙鍘滈崑鎾绘煕閹板吀绨兼い顐㈢Ф缁辨捇宕掑▎鎴濆闂佸湱顭堥…鐑藉箖?', !!user);

      if (!user) {
        console.log('[缂傚倸鍊烽懗鑸靛垔鐎靛憡顫曢柡鍥ュ灩缁犳牕鈹戦悩鎻掓殧濞存粍绮撻弻锝夊閻樺啿鏆堝┑鈩冦仜閺嗏偓 闂傚倷鐒﹀鍨焽閸ф绀夌€广儱顦弰銉︾箾閹存瑥鐏╅悗姘槹閵囧嫯绠涢幘鎼！濡炪倕绻堥崹濠氬箟閹间焦鍋嬮柛顐ゅ枔閳规稓绱撴担浠嬪摵缂佽鐗撳鑽や沪缁涘鎮戦梺鍛婁緱閸ㄥ崬袙鎼淬劍鈷戦柛娑橈功椤ｆ煡鏌涢妸褎鏆€规洖鎼悾婵嬪礋椤掆偓閸擃剟鏌ｉ悩鍙夌┛閻忓繑鐟х划鏃堝垂椤曞懏瀵岄梺闈涚墕濞诧箓寮抽浣虹?);
        return new Response('', {
          status: 302,
          headers: { 'Location': '/' }
        });
      }

      if (pathname === '/admin/config') {
        return new Response(configPage, {
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        });
      }


      return new Response(adminPage, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      });
    } catch (error) {
      console.error('[缂傚倸鍊烽懗鑸靛垔鐎靛憡顫曢柡鍥ュ灩缁犳牕鈹戦悩鎻掓殧濞存粍绮撻弻锝夊閻樺啿鏆堝┑鈩冦仜閺嗏偓 婵犵數濮伴崹鐓庘枖濞戞埃鍋撳鐓庢珝妤犵偛鍟换婵嬪礋椤掆偓閻濅即姊绘担鍝ヤ虎妞ゆ垵娲ら敃銏ゅ箻椤旂晫鍘搁梺鍛婂姦閸樼晫娑垫ィ鍐╃厱闁靛牆楠稿顕€鏌?', error);
      return new Response('闂傚倷绀侀幖顐︽偋閸℃瑧鐭撻悗娑櫳戦崣蹇涙煟閺冨倸甯堕梻鍌ゅ灦閺屾洘绻涢崹顔煎闂佽桨绀侀悥鐓庮潖濞差亶鏁婇柛婵嗗椤洭姊烘潪鎵槮闁挎洩绠撻獮?, {
        status: 500,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  }
};

// 婵犵數濮伴崹鐓庘枖濞戞埃鍋撳鐓庢珝妤犵偛鍟鍕礊閻欘亪姊洪懡銈呅㈡繛宸弮瀵劑鏌嗗鍡楀壋?
const api = {
  async handleRequest(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.slice(4);
    const method = request.method;

    const config = await getConfig(env);

    if (path === '/login' && method === 'POST') {
      const body = await request.json();

      if (body.username === config.ADMIN_USERNAME && body.password === config.ADMIN_PASSWORD) {
        const token = await generateJWT(body.username, config.JWT_SECRET);

        return new Response(
          JSON.stringify({ success: true }),
          {
            headers: {
              'Content-Type': 'application/json',
              'Set-Cookie': 'token=' + token + '; HttpOnly; Path=/; SameSite=Strict; Max-Age=86400'
            }
          }
        );
      } else {
        return new Response(
          JSON.stringify({ success: false, message: '闂傚倷鐒﹀鍨焽閸ф绀夌€广儱顦弰銉︾箾閹存瑥鐏╅悷娆欏閳ь剙绠嶉崕鍗炍涘Δ鍛€舵俊銈呮噺閸婄敻姊婚崼鐔衡姇妞ゃ儳濞€閺岋綁寮介妸褏鐓夐梺鍝勮閸斿矂鍩㈡惔銊ョ婵犻潧妫欓鈧? }),
          { headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    if (path === '/logout' && (method === 'GET' || method === 'POST')) {
      return new Response('', {
        status: 302,
        headers: {
          'Location': '/',
          'Set-Cookie': 'token=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0'
        }
      });
    }

    const token = getCookieValue(request.headers.get('Cookie'), 'token');
    const user = token ? await verifyJWT(token, config.JWT_SECRET) : null;

    if (!user && path !== '/login') {
      return new Response(
        JSON.stringify({ success: false, message: '闂傚倷绀侀幖顐︽偋濠婂嫮顩叉繝闈涙－閸熷懘鏌涜椤ㄥ懐鐥閺屾盯骞囬棃娑樺闂佸摜鍠庣换妯侯潖? }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (path === '/config') {
      if (method === 'GET') {
        const { JWT_SECRET, ADMIN_PASSWORD, ...safeConfig } = config;
        return new Response(
          JSON.stringify(safeConfig),
          { headers: { 'Content-Type': 'application/json' } }
        );
      }

      if (method === 'POST') {
        try {
          const newConfig = await request.json();

          const updatedConfig = {
            ...config,
            ADMIN_USERNAME: newConfig.ADMIN_USERNAME || config.ADMIN_USERNAME,
            THEME_MODE: newConfig.THEME_MODE || 'system', // 婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵犲繐顩柍缁樻煥閳规垿鎮╅崘鎻掓瘓闂佸搫妫崹璺侯潖濞差亜绾ч悹鎭掑壉閵堝鐓?
            TG_BOT_TOKEN: newConfig.TG_BOT_TOKEN || '',
            TG_CHAT_ID: newConfig.TG_CHAT_ID || '',
                        WEBHOOK_URL: newConfig.WEBHOOK_URL || '',
            WEBHOOK_METHOD: newConfig.WEBHOOK_METHOD || 'POST',
            WEBHOOK_HEADERS: newConfig.WEBHOOK_HEADERS || '',
            WEBHOOK_TEMPLATE: newConfig.WEBHOOK_TEMPLATE || '',
            SHOW_LUNAR: newConfig.SHOW_LUNAR === true,
                        RESEND_API_KEY: newConfig.RESEND_API_KEY || '',
            EMAIL_FROM: newConfig.EMAIL_FROM || '',
            EMAIL_FROM_NAME: newConfig.EMAIL_FROM_NAME || '',
            EMAIL_TO: newConfig.EMAIL_TO || '',
            DINGTALK_ACCESS_TOKEN: newConfig.DINGTALK_ACCESS_TOKEN || '',
            DINGTALK_SECRET: newConfig.DINGTALK_SECRET || '',
            DINGTALK_HOST: newConfig.DINGTALK_HOST || '',
            ENABLED_NOTIFIERS: newConfig.ENABLED_NOTIFIERS || ['dingtalk'],
            TIMEZONE: newConfig.TIMEZONE || config.TIMEZONE || 'UTC',
            THIRD_PARTY_API_TOKEN: newConfig.THIRD_PARTY_API_TOKEN || ''
          };

          const rawNotificationHours = Array.isArray(newConfig.NOTIFICATION_HOURS)
            ? newConfig.NOTIFICATION_HOURS
            : typeof newConfig.NOTIFICATION_HOURS === 'string'
              ? newConfig.NOTIFICATION_HOURS.split(',')
              : [];

          const sanitizedNotificationHours = rawNotificationHours
            .map(value => String(value).trim())
            .filter(value => value.length > 0)
            .map(value => {
              const upperValue = value.toUpperCase();
              if (upperValue === '*' || upperValue === 'ALL') {
                return '*';
              }
              const numeric = Number(upperValue);
              if (!isNaN(numeric)) {
                return String(Math.max(0, Math.min(23, Math.floor(numeric)))).padStart(2, '0');
              }
              return upperValue;
            });

          updatedConfig.NOTIFICATION_HOURS = sanitizedNotificationHours;

          if (newConfig.ADMIN_PASSWORD) {
            updatedConfig.ADMIN_PASSWORD = newConfig.ADMIN_PASSWORD;
          }

          // 缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楅柡鍥╁У瀹曞弶绻涢崱娆戙偣T_SECRET闂備浇顕х€涒晝绮欓幒妤佹櫔婵犵數濮崑鎾淬亜韫囨挻鍣介柍缁樻閺岋繝宕掑┑鍥┿€婇梺鍝勬濡啴寮?
          if (!updatedConfig.JWT_SECRET || updatedConfig.JWT_SECRET === 'your-secret-key') {
            updatedConfig.JWT_SECRET = generateRandomSecret();
            console.log('[闂備浇顕уù鐑藉箠閹惧嚢鍥敍閻愯尙鐓戦悗?闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥΟ鎸庣【婵☆偅锕㈤弻鐔封枔閸喗鐏嶉梺浼欑悼濞叉槜T闂備浇顕ч柊锝咁焽瑜嶈灋婵犻潧顑呯粻?);
          }

          await env.SUBSCRIPTIONS_KV.put('config', JSON.stringify(updatedConfig));

          return new Response(
            JSON.stringify({ success: true }),
            { headers: { 'Content-Type': 'application/json' } }
          );
        } catch (error) {
          console.error('闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕閳╁喚鐒介柍鐟扮У缁绘繈妫冨☉娆樻￥闂佸湱鏅繛鈧慨濠冩そ楠炴劖鎯旈敐鍡楁珯婵?', error);
          return new Response(
            JSON.stringify({ success: false, message: '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶澶勯柣鎾亾闁诲骸绠嶉崕鍗灻洪妸鈺佸嚑闁稿本鍑归悢鍡涙煙椤栨稑顥嬬紒銊ユ健閹? ' + error.message }),
            { status: 400, headers: { 'Content-Type': 'application/json' } }
          );
        }
      }
    }


    if (path === '/test-notification' && method === 'POST') {
      try {
        const body = await request.json();
        let success = false;
        let message = '';

        if (body.type === 'telegram') {
          const testConfig = { ...config, TG_BOT_TOKEN: body.TG_BOT_TOKEN, TG_CHAT_ID: body.TG_CHAT_ID };
          const content = '*濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑?\n\n闂備礁鎼ˇ顐﹀疾濠婂牊鍋￠柨鏇楀亾閸楅亶鏌涘☉姗堝姛闁崇粯妫冮弻宥堫檨闁告挾鍠庨锝夊醇閺囩偟鍔撮梺鍛婂姦娴滄宕戦悙鐑樼厽闁绘ê寮舵径鍕箾閼碱剙鏋涢柛鈹惧亾濡炪倖甯婇悞锕傛儍閹达附鐓熼柟鍨缁♀偓闂佽桨绀佺粔鎾偩濠靛鐒垫い鎺戝閺嬩線鏌曢崼婵囶棤妞も晜鐓￠獮鏍庨鈧俊璺ㄢ偓瑙勬穿缂嶄線骞冭ぐ鎺戠倞闁挎柨澧介弳鐖€legram闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈡潻?;
          success = await sendTelegramNotification(content, testConfig);
          message = success ? 'Telegram闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈤柣顓燁殜閺岀喐娼忛幑鎰倕闂佺顑嗛幐濠氬箯閸涘瓨鍋￠柟娈垮枙濞寸兘姊? : 'Telegram闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈤柣顓燁殜閺岀喐娼忛幑鎰倕闂佺顑嗛幐濠氬箯閸涙潙绠归柣鎰濠⑩偓闂?;
        } else if (body.type === 'dingtalk') {
          const testConfig = { ...config, DINGTALK_ACCESS_TOKEN: body.DINGTALK_ACCESS_TOKEN, DINGTALK_SECRET: body.DINGTALK_SECRET, DINGTALK_HOST: body.DINGTALK_HOST };
          const content = '闂備礁鎼ˇ顐﹀疾濠婂牊鍋￠柨鏇楀亾閸楅亶鏌涘☉姗堝姛闁崇粯妫冮弻宥堫檨闁告挾鍠庨锝夊醇閺囩偟鍔撮梺鍛婂姦娴滄宕戦悙鐑樼厽闁绘ê寮舵径鍕箾閼碱剙鏋涢柛鈹惧亾濡炪倖甯婇悞锕傛儍閹达附鐓熼柟鍨缁♀偓闂佽桨绀佺粔鎾偩濠靛鐒垫い鎺戝閺嬩線鏌曢崼婵囶棤妞も晜鐓￠獮鏍庨鈧俊璺ㄢ偓瑙勬穿缂嶄線骞冭ぐ鎺戠倞闁挎柨澧介悰銏ゆ⒑鐟欏嫮浠涢柛濠冪箞瀵鏁傞挊澶岀獮闁诲函缍嗛崑鍡涙儍婵犳碍鈷戦梻鍫氭櫇缁佺兘鏌涢弬娆惧剰閺佸牆顭块懜闈涘鏉?;
          success = await sendDingTalkNotification('濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑?, content, testConfig);
          message = success ? '闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︿即鎮炵紒妯诲弿婵☆垰銇橀崥顐︽煕濞嗗苯浜鹃梻鍌欑閹诧繝鎮烽敃鍌氬瀭闁秆勵殔閻掑灚銇勯幋锝嗙《闁告柨绉归弻娑㈠Ω閿曗偓閸濊櫣鈧? : '闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︿即鎮炵紒妯诲弿婵☆垰銇橀崥顐︽煕濞嗗苯浜鹃梻鍌欑閹诧繝鎮烽敃鍌氬瀭闁秆勵殔閻掑灚銇勯幋锝嗙《妞わ讣绠撻弻鏇㈠炊閵娿儳浠奸梺?;
        } else if (body.type === 'webhook') {
          const testConfig = { ...config, WEBHOOK_URL: body.WEBHOOK_URL, WEBHOOK_METHOD: body.WEBHOOK_METHOD, WEBHOOK_HEADERS: body.WEBHOOK_HEADERS, WEBHOOK_TEMPLATE: body.WEBHOOK_TEMPLATE };
          success = await sendWebhookNotification('濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑?, '闂備礁鎼ˇ顐﹀疾濠婂牊鍋￠柨鏇楀亾閸楅亶鏌涘☉姗堝姛闁崇粯妫冮弻宥堫檨闁告挾鍠庨锝夊醇閺囨ǚ鍋撻埀顒佺節閺囩姭鍋撴總绶妎k濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑鎾绘⒒?, testConfig);
          message = success ? 'Webhook闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈤柣顓燁殜閺岀喐娼忛幑鎰倕闂佺顑嗛幐濠氬箯閸涘瓨鍋￠柟娈垮枙濞寸兘姊? : 'Webhook闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭舵い锔肩畵閺屾洟宕堕妸銉т患闂?;
        } else if (body.type === 'email') {
          const testConfig = { ...config, RESEND_API_KEY: body.RESEND_API_KEY, EMAIL_FROM: body.EMAIL_FROM, EMAIL_TO: body.EMAIL_TO };
          const content = '闂備礁鎼ˇ顐﹀疾濠婂牊鍋￠柨鏇楀亾閸楅亶鏌涘☉姗堝姛闁崇粯妫冮弻宥堫檨闁告挾鍠庨锝夊醇閺囩偟鍔撮梺鍛婂姦娴滄宕戦悙鐑樼厽闁绘ê寮舵径鍕箾閼碱剙鏋涢柛鈹惧亾濡炪倖甯婇悞锕傛儍閹达附鐓熼柟鍨缁♀偓闂佽桨绀佺粔鎾偩濠靛鐒垫い鎺戝閺嬩線鏌曢崼婵囶棤妞も晜鐓￠獮鏍庨鈧俊璺ㄢ偓瑙勬穿缂嶄線骞冭ぐ鎺戠倞闁挎柨澧介悰銏ゆ⒑缁嬫鍎愰柣妤侇殘缁骞掑Δ鈧柋鍥煛閸ヮ煈娈斿ù婊呭亾閹便劌螣婢剁鎯堥梺鍛婄憿閸嬫捇姊绘担鍛婂暈婵﹤顭峰畷浼村即閵忕姷顦у┑顔姐仜閸嬫挸鈹?;
          success = await sendEmailNotification('濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑?, content, testConfig);
          message = success ? '闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏇㈡儗濡ゅ懏鐓欓弶鍫熷礃閸氬倿鏌涚€ｎ偅灏伴柟宄版嚇閹兘骞嶉缁樻崳闂? : '闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏇㈡儗濡ゅ懏鐓欓弶鍫熷礃閸氬倿鏌涚€ｎ偅灏伴柟宄版嚇楠炴牠鎮欓悧鍫熺窔闂?;
        }

        return new Response(
          JSON.stringify({ success, message }),
          { headers: { 'Content-Type': 'application/json' } }
        );
      } catch (error) {
        console.error('濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑鎾斥攽閻橆喖鐏柛搴ゅ亹閸掓帡宕滆閸?', error);
        return new Response(
          JSON.stringify({ success: false, message: '濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑鎾斥攽閻橆喖鐏柛搴ゅ亹閸掓帡宕滆閸? ' + error.message }),
          { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    if (path === '/subscriptions') {
      if (method === 'GET') {
        const subscriptions = await getAllSubscriptions(env);
        return new Response(
          JSON.stringify(subscriptions),
          { headers: { 'Content-Type': 'application/json' } }
        );
      }

      if (method === 'POST') {
        const subscription = await request.json();
        const result = await createSubscription(subscription, env);

        return new Response(
          JSON.stringify(result),
          {
            status: result.success ? 201 : 400,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }
    }

    if (path.startsWith('/subscriptions/')) {
      const parts = path.split('/');
      const id = parts[2];

      if (parts[3] === 'toggle-status' && method === 'POST') {
        const body = await request.json();
        const result = await toggleSubscriptionStatus(id, body.isActive, env);

        return new Response(
          JSON.stringify(result),
          {
            status: result.success ? 200 : 400,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }

      if (parts[3] === 'test-notify' && method === 'POST') {
        const result = await testSingleSubscriptionNotification(id, env);
        return new Response(JSON.stringify(result), { status: result.success ? 200 : 500, headers: { 'Content-Type': 'application/json' } });
      }

      if (parts[3] === 'renew' && method === 'POST') {
        let options = {};
        try {
          const body = await request.json();
          options = body || {};
        } catch (e) {
          // 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞濠电偟鍋撻悡銏ゆ⒑閺傘儲娅呴柛鐕佸灣缁骞掑Δ浣镐化闂佹悶鍎洪崜姘跺极闁秵鐓熸い蹇撴椤ｅジ鏌熷畡鐗堝殗妤犵偞鐟╁畷鐔碱敇閻欌偓濡插嘲鈹戦悙鑸靛涧缂傚秮鍋撳┑鐐差槹濞茬喎顕ｉ锕€围闁糕檧鏅滄禒妯衡攽閳藉棗鐏℃い鎴炵懇瀹曘儵宕堕埡鍐紲闁诲繒鍋犳慨銈夊箚閸喆浜滈柡鍥ュ妼閺嬨倝鏌?
        }
        const result = await manualRenewSubscription(id, env, options);
        return new Response(JSON.stringify(result), { status: result.success ? 200 : 400, headers: { 'Content-Type': 'application/json' } });
      }

      if (parts[3] === 'payments' && method === 'GET') {
        const subscription = await getSubscription(id, env);
        if (!subscription) {
          return new Response(JSON.stringify({ success: false, message: '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺戝€甸弸鏍倵楠炲灝鍔氶柟铏姍楠炴鎮╃紒妯煎幈? }), { status: 404, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response(JSON.stringify({ success: true, payments: subscription.paymentHistory || [] }), { headers: { 'Content-Type': 'application/json' } });
      }

      if (parts[3] === 'payments' && parts[4] && method === 'DELETE') {
        const paymentId = parts[4];
        const result = await deletePaymentRecord(id, paymentId, env);
        return new Response(JSON.stringify(result), { status: result.success ? 200 : 400, headers: { 'Content-Type': 'application/json' } });
      }

      if (parts[3] === 'payments' && parts[4] && method === 'PUT') {
        const paymentId = parts[4];
        const paymentData = await request.json();
        const result = await updatePaymentRecord(id, paymentId, paymentData, env);
        return new Response(JSON.stringify(result), { status: result.success ? 200 : 400, headers: { 'Content-Type': 'application/json' } });
      }

      if (method === 'GET') {
        const subscription = await getSubscription(id, env);

        return new Response(
          JSON.stringify(subscription),
          { headers: { 'Content-Type': 'application/json' } }
        );
      }

      if (method === 'PUT') {
        const subscription = await request.json();
        const result = await updateSubscription(id, subscription, env);

        return new Response(
          JSON.stringify(result),
          {
            status: result.success ? 200 : 400,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }

      if (method === 'DELETE') {
        const result = await deleteSubscription(id, env);

        return new Response(
          JSON.stringify(result),
          {
            status: result.success ? 200 : 400,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }
    }

    // 婵犵數濮伴崹鐓庘枖濞戞埃鍋撳鐓庢珝妤犵偛鍟换婵嬪礋椤撶姷鏆ユ俊鐐€栭崹鐓庘枖閺囥垺鍋￠煫鍥ㄧ⊕閻撴盯鏌涚仦鐐殤缂佸妞介弻宥堫檨闁告挻鑹鹃～婵嬪Ω閳哄倸浜楀銈傗偓铏揑
    if (path.startsWith('/notify/')) {
      const pathSegments = path.split('/');
      // 闂傚倷鑳堕…鍫㈡崲鐎ｎ€㈠綊宕堕澶嬫櫓闂婎偄娲︾粙鎺楁倿缂佹ɑ鍙忔俊顖濇閿涘秶绱掗悩宕囧⒌闁诡喛顫夌粭鐔碱敍濮樺彉鍝楃紓鍌欑婢у酣宕戦妶鍡曠箚閻庢稒顭囬埢鏃堟煕閹捐櫕绶焗orization 婵犵數濮伴崹鐓庘枖濞戙垺鍋ら柕濞炬櫅閸ㄥ倿鏌曟繛鐐珔闁藉啰鍠栭弻鏇熷緞濡厧甯ラ梺鎼炲€曠€氫即寮诲☉妯锋瀻闊洦鎸撮崑鎾广亹閹烘垶杈堥梺缁樻煥閹芥粓鍩㈤弬娆剧唵閻犻缚娅ｉ悞鐐箾閸忕厧鍝洪柡宀嬬節瀹曟帒顭ㄩ崟顐ｇ暚缂傚倷鐒︽晶搴ㄥ礈濠靛牃鍋撻棃娑栧仮闁诡喒鏅犻獮鎾诲箳閹寸偠绶㈤梻浣藉吹婵磭绮堟担鍓茬劷闁炽儲绶炲☉銏″殝闁汇垺顔栧ù鍕⒑闂堟稓澧曟繛灞傚€濊矾?
      const tokenFromPath = pathSegments[2] || '';
      const tokenFromHeader = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
      const tokenFromQuery = url.searchParams.get('token') || '';
      const providedToken = tokenFromPath || tokenFromHeader || tokenFromQuery;
      const expectedToken = config.THIRD_PARTY_API_TOKEN || '';

      if (!expectedToken) {
        return new Response(
          JSON.stringify({ message: '缂傚倸鍊烽悞锕傘€冭箛娑樼婵炴垶姘ㄧ粻鏂裤€掑锝呬壕閻?API 闂佽姘﹂～澶愭偤閺囩姳鐒婃繛鍡樻尪閳ь剙鎳橀弫鍐磼濞戞ü缂撴俊鐐€ら崢鐣屾暜閻愮數鐭嗗鑸靛姈閸嬶綁鏌涢妷鎴濆暞浜涙繝鐢靛Л閸嬫挻銇勮箛鎾跺閻熸瑱绠撻獮鏍垝閸忓浜鹃柟鎯版瑜版瑩姊婚崒娆戝妽婵犮垺顭囩划鏃堝醇閺囩喎浠鹃梺绯曞墲閻燂附鍒婃總鍛婄厱鐟滃酣銆冮崱娑欐櫖闁哄稁鐏愯ぐ鎺撳亹妞ゆ柨鐨烽崑鎾澄旀担瑙勭彿濠电娀娼ч鍛喆閿曞倸绠归悗娑欘焽缁犳捇鏌嶇拠鑼闁? }),
          { status: 403, headers: { 'Content-Type': 'application/json' } }
        );
      }

      if (!providedToken || providedToken !== expectedToken) {
        return new Response(
          JSON.stringify({ message: '闂備浇宕垫慨宕囩矆娴ｅ壊鐒介柍銉︾窞濞戙垹閱囬柡鍥╁仜閻濇ê顪冮妶鍛闁瑰啿閰ｉ獮瀣锤濡や胶鍘告繝銏ｆ硾閿曘倝寮搁敂鍓х＜閺夊牄鍔庣粻鏍磼閸屾稑娴┑鈥崇埣瀹曟儼顧侀柡澶嬫そ濮婃椽宕崟顐ｆ婵犳鍠氶弫璇差嚕閺屻儱唯闁宠桨鑳堕娲⒑閸濆嫮鈻夐柛瀣閹广垺鎷呴崜鑼數? }),
          { status: 401, headers: { 'Content-Type': 'application/json' } }
        );
      }

      if (method === 'POST') {
        try {
          const body = await request.json();
          const title = body.title || '缂傚倸鍊烽悞锕傘€冭箛娑樼婵炴垶姘ㄧ粻鏂裤€掑锝呬壕閻庢鍣崜婵嬪Φ閹版澘绠抽柛鈩冦仦婢规洖鈹戦绛嬬劸濞存粠鍓熷畷锝夊焵?;
          const content = body.content || '';

          if (!content) {
            return new Response(
              JSON.stringify({ message: '缂傚倸鍊搁崐鎼佸磹閹间礁绠规い鎰堕檮閸庡秵銇勯弽銊х畼闁汇倐鍋撻梻浣告啞娓氭宕ｈ箛鏇犵闁哄稁鍘介悡鏇熺箾閸℃绠伴柍褜鍓欑紞濠傤嚕?content' }),
              { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
          }

          const config = await getConfig(env);
          const bodyTagsRaw = Array.isArray(body.tags)
            ? body.tags
            : (typeof body.tags === 'string' ? body.tags.split(/[,闂傚倷鐒︾€笛呯矙閹达富鏁嗙紒鏃戞+/) : []);
          const bodyTags = Array.isArray(bodyTagsRaw)
            ? bodyTagsRaw.filter(tag => typeof tag === 'string' && tag.trim().length > 0).map(tag => tag.trim())
            : [];

          // 婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎殿噮鍋婃俊鍫曞幢濡ゅ啰鐛繝娈垮枟閿曗晠宕㈡ィ鍐炬晞闁割偁鍎查埛鎴炪亜閹哄秶鍔嶉悘蹇ｅ幘閹叉悂寮堕崹顔瑰亾閸ф钃熼柛娑卞枤閻熷綊鏌嶈閸撶喖宕洪埀顒併亜閹哄秶鍔嶉柣銊﹀灴閺?
          await sendNotificationToAllChannels(title, content, config, '[缂傚倸鍊烽悞锕傘€冭箛娑樼婵炴垶姘ㄧ粻鏂裤€掑锝呬壕閻庢鍣崜娑氬垝椤撱垺鍎屾慨妤婃攻', {
            metadata: { tags: bodyTags }
          });

          return new Response(
            JSON.stringify({
              message: '闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭堕柛鏂跨Ч閺屾盯濡搁敃鈧崫铏光偓?,
              response: {
                errcode: 0,
                errmsg: 'ok',
                msgid: 'MSGID' + Date.now()
              }
            }),
            { headers: { 'Content-Type': 'application/json' } }
          );
        } catch (error) {
          console.error('[缂傚倸鍊烽悞锕傘€冭箛娑樼婵炴垶姘ㄧ粻鏂裤€掑锝呬壕閻庢鍣崜娑氬垝椤撱垺鍎屾慨妤婃攻 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭剁紒鎰閺屽秷顧侀柛鎾磋壘椤繈濡搁埡鍌氫簵闂佹枼鏅涢崯顐ゆ閻愬搫绾ч柛顐亜娴滎垳鎮?', error);
          return new Response(
            JSON.stringify({
              message: '闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭舵い锔肩畵閺屾洟宕堕妸銉т患闂?,
              response: {
                errcode: 1,
                errmsg: error.message
              }
            }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
          );
        }
      }
    }

    return new Response(
      JSON.stringify({ success: false, message: '闂傚倷绀侀幖顐︽偋濠婂嫮顩叉繝闈涙川閻濊埖鎱ㄥ璇蹭壕閻庤娲樺畝鎼佺嵁韫囨挾鏆嗗┑鐘插€归澶嬬節濞堝灝鏋ら柟铏崌瀹曟劗鎷犲ù瀣亖闂佺懓顕慨鐢典焊鎼淬劍鐓曢柡鍥ュ妼婢т即鏌? }),
      { status: 404, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

// 闂佽姘﹂～澶愬箖閸洖纾块梺顒€绉撮惌妤呮煕瑜庨〃鍛矆閸曨垱鐓犻柟顓熷笒閸旀粍绻?
function generateRandomSecret() {
  // 闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥ鍡楀箻闁崇粯妫冮弻宥堫檨闁告挻姘ㄧ划?4闂備浇顕х€涒晝绮欓幒妞尖偓鍐醇閵夘喗鏅炴繛鎾村焹閸嬫捇鏌熼姘殻鐎规洜鍠栭、娑樷槈閸楃偞鍊曢梻鍌欑閹碱偊鎮ч崱娑樼妞ゆ劧闄勯崕濠囨煙鏉堥箖妾柣?
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let result = '';
  for (let i = 0; i < 64; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

async function getConfig(env) {
  try {
    if (!env.SUBSCRIPTIONS_KV) {
      console.error('[闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕?KV闂備浇顕х€涒晝绮欓幒妤佹櫔闂備胶顭堥鍛矓閻熼偊鍤曢柣銏犲閺佸倿鏌涢埄鍐噭閻庢皜鍥ㄧ厽?);
      throw new Error('KV闂備浇顕х€涒晝绮欓幒妤佹櫔闂備胶顭堥鍛矓閻熼偊鍤曢柣銏犲閺佸倿鏌涢埄鍐噭閻庢皜鍥ㄧ厽?);
    }

    const data = await env.SUBSCRIPTIONS_KV.get('config');
    console.log('[闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕?婵犵數鍋涢顓熸叏閹绢喖绀冮柣鐐存礋閺岋綁鎮╅崣澶屸敍濡炪倖娉﹂崱鎰睏闂佹悶鍎洪崜姘舵偂閳ь剟鎮楅獮鍨姎婵炲眰鍔戝?', data ? '闂傚倷鑳堕幊鎾绘偤閵娾晛绀夐柡鍥╁枑閸? : '缂傚倸鍊风粈渚€寮甸鈧—鍐╃鐎ｎ亜鍋嶉梺闈涚墕濞层劎澹?);

    const config = data ? JSON.parse(data) : {};

    // 缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楅柡鍥╁У瀹曞弶绻涢崱娆戙偣T_SECRET闂傚倷鐒﹂惇褰掑礉瀹€鈧埀顒佸嚬娴滅偟鍒掗埡鍛妞ゆ棁妫勫▓婊堟煟鎼淬垻鈯曢懣銈夋煕?
    let jwtSecret = config.JWT_SECRET;
    if (!jwtSecret || jwtSecret === 'your-secret-key') {
      jwtSecret = generateRandomSecret();
      console.log('[闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕?闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥΟ鎸庣【婵☆偅锕㈤弻鐔封枔閸喗鐏嶉梺浼欑悼濞叉槜T闂備浇顕ч柊锝咁焽瑜嶈灋婵犻潧顑呯粻?);

      // 婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵炵偓娅呮俊顐ｏ耿閺岀喎鈻撻崹顔界亶闂佷紮绲垮ú鏄桾闂備浇顕ч柊锝咁焽瑜嶈灋婵犻潧顑呯粻?
      const updatedConfig = { ...config, JWT_SECRET: jwtSecret };
      await env.SUBSCRIPTIONS_KV.put('config', JSON.stringify(updatedConfig));
    }

    const finalConfig = {
      ADMIN_USERNAME: config.ADMIN_USERNAME || 'admin',
      ADMIN_PASSWORD: config.ADMIN_PASSWORD || 'password',
      JWT_SECRET: jwtSecret,
      TG_BOT_TOKEN: config.TG_BOT_TOKEN || '',
      TG_CHAT_ID: config.TG_CHAT_ID || '',
            WEBHOOK_URL: config.WEBHOOK_URL || '',
      WEBHOOK_METHOD: config.WEBHOOK_METHOD || 'POST',
      WEBHOOK_HEADERS: config.WEBHOOK_HEADERS || '',
      WEBHOOK_TEMPLATE: config.WEBHOOK_TEMPLATE || '',
      SHOW_LUNAR: config.SHOW_LUNAR === true,
            RESEND_API_KEY: config.RESEND_API_KEY || '',
      EMAIL_FROM: config.EMAIL_FROM || '',
      EMAIL_FROM_NAME: config.EMAIL_FROM_NAME || '',
      EMAIL_TO: config.EMAIL_TO || '',
      DINGTALK_ACCESS_TOKEN: config.DINGTALK_ACCESS_TOKEN || '',
      DINGTALK_SECRET: config.DINGTALK_SECRET || '',
      DINGTALK_HOST: config.DINGTALK_HOST || '',
      ENABLED_NOTIFIERS: config.ENABLED_NOTIFIERS || ['dingtalk'],
      THEME_MODE: config.THEME_MODE || 'system', // 婵犳鍠楃敮妤冪矙閹烘せ鈧箓宕奸妷顔芥櫍缂傚倷鐒﹂…鍥煝閺傚簱鏀介柣妯哄暱閸ゎ剟鏌￠崱鈺佺仩闁宠棄顦甸獮姗€鎳￠妶鍥╃崶缂傚倷鐒﹂崝褏鎹㈠┑鍡╂綎闁硅鍔楅悿鈧梺鍝勬储閸ㄥ綊宕㈠▎鎴犵＝?
      TIMEZONE: config.TIMEZONE || 'UTC', // 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇闈涙灈缂侇偄绉归幃褰掑传閸曨剚鍎撻梻鍌氭噺閿曘垽骞冨Δ鈧埥澶娾枎濡崵鏆︽俊?
      NOTIFICATION_HOURS: Array.isArray(config.NOTIFICATION_HOURS) ? config.NOTIFICATION_HOURS : [],
      THIRD_PARTY_API_TOKEN: config.THIRD_PARTY_API_TOKEN || ''
    };

    console.log('[闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕?闂傚倷绀侀幖顐︽偋閸愵喖纾婚柟鎯у绾捐棄霉閿濆懏鎲稿褝绠撻弻娑樜熺粙搴撳亾濡ゅ啯顫曢柡鍐ㄧ墱閺佸﹪鏌ｉ幇闈涘婵炲牄鍨藉铏规喆閸曨剛绋囬梺鎼炲灪閻擄繝鐛?', finalConfig.ADMIN_USERNAME);
    return finalConfig;
  } catch (error) {
    console.error('[闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕?闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎闁绘挴鍋撻柣搴＄畭閸庡崬煤閵娾晛鍑犻柛灞惧嚬閻斿棝鏌熼娑橆棆缂併劌娼￠幃?', error);
    const defaultJwtSecret = generateRandomSecret();

    return {
      ADMIN_USERNAME: 'admin',
      ADMIN_PASSWORD: 'password',
      JWT_SECRET: defaultJwtSecret,
      TG_BOT_TOKEN: '',
      TG_CHAT_ID: '',
            WEBHOOK_URL: '',
      WEBHOOK_METHOD: 'POST',
      WEBHOOK_HEADERS: '',
      WEBHOOK_TEMPLATE: '',
      SHOW_LUNAR: true,
            RESEND_API_KEY: '',
      EMAIL_FROM: '',
      EMAIL_FROM_NAME: '',
      EMAIL_TO: '',
      ENABLED_NOTIFIERS: ['dingtalk'],
      NOTIFICATION_HOURS: [],
      TIMEZONE: 'UTC', // 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇闈涙灈缂侇偄绉归幃褰掑传閸曨剚鍎撻梻鍌氭噺閿曘垽骞冨Δ鈧埥澶娾枎濡崵鏆︽俊?
      THIRD_PARTY_API_TOKEN: ''
    };
  }
}

async function generateJWT(username, secret) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = { username, iat: Math.floor(Date.now() / 1000) };

  const headerBase64 = btoa(JSON.stringify(header));
  const payloadBase64 = btoa(JSON.stringify(payload));

  const signatureInput = headerBase64 + '.' + payloadBase64;
  const signature = await CryptoJS.HmacSHA256(signatureInput, secret);

  return headerBase64 + '.' + payloadBase64 + '.' + signature;
}

async function verifyJWT(token, secret) {
  try {
    if (!token || !secret) {
      console.log('[JWT] Token闂傚倷鑳堕幊鎾绘偤閵娿儻鑰挎い褏甯猺et婵犵數鍋為崹鍫曞箲娴ｇ硶鏋嶉柨婵嗩槸閻?);
      return null;
    }

    const parts = token.split('.');
    if (parts.length !== 3) {
      console.log('[JWT] Token闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘ê纾崣鍡椻攽閻愬弶顥為悽顖楁櫊瀹曠敻寮介鐔哄弳濠电偞鍨堕…鍥倿閹间焦鐓曢幖娣灪鐏忥妇鈧娲樺畝绋跨暦閸楃倣鐔虹磼濮楀棗鏅欓梻?', parts.length);
      return null;
    }

    const [headerBase64, payloadBase64, signature] = parts;
    const signatureInput = headerBase64 + '.' + payloadBase64;
    const expectedSignature = await CryptoJS.HmacSHA256(signatureInput, secret);

    if (signature !== expectedSignature) {
      console.log('[JWT] 缂傚倸鍊烽悞锔剧矙閹烘纾块柟鎯版缁犳牠鏌￠崶鈺佹珡婵炲牏鏅埀顒€鍘滈崑鎾绘煕閹板吀绨兼い顐㈢У缁绘繈濮€閳ュ啿濮哥紓渚囧枛婢т粙骞?);
      return null;
    }

    const payload = JSON.parse(atob(payloadBase64));
    console.log('[JWT] 婵犲痉鏉库偓妤佹叏閹绢喗鍎楀〒姘ｅ亾闁诡垯鐒﹀鍕箛椤掑偆鍚呴梻浣哥秺閸嬪﹪宕滃▎鎿勭稏闁绘绮悡銉︾箾閹寸儐鐒介柣蹇涗憾閺屸剝鎷呴棃娑掑亾濠靛宓?', payload.username);
    return payload;
  } catch (error) {
    console.error('[JWT] 婵犲痉鏉库偓妤佹叏閹绢喗鍎楀〒姘ｅ亾闁诡垯鐒﹀鍕偓锝庡亗濮橈箓姊洪幖鐐插姉闁哄倷绶氬濠氬Χ婢跺鍘遍梺鐟邦嚟閸嬬偤濡靛┑瀣厸?', error);
    return null;
  }
}

async function getAllSubscriptions(env) {
  try {
    const data = await env.SUBSCRIPTIONS_KV.get('subscriptions');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
}

async function getSubscription(id, env) {
  const subscriptions = await getAllSubscriptions(env);
  return subscriptions.find(s => s.id === id);
}

// 2. 婵犵數鍎戠徊钘壝归崒鐐茬獥婵°倕鎳庨弸?createSubscription闂傚倷鐒︾€笛呯矙閹达箑瀚夋い鎺戝閺嬩焦銇勯弴妤€浜惧Δ?useLunar 闂備浇顕х€涒晝绮欓幒妞尖偓鍐幢濞戣鲸鏅?
async function createSubscription(subscription, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);

    if (!subscription.name || !subscription.expiryDate) {
      return { success: false, message: '缂傚倸鍊搁崐鎼佸磹閹间礁绠规い鎰堕檮閸庡秵銇勯弽銊х畼闁汇倐鍋撻梻浣告啞娓氭宕ｈ箛鏇犵闁哄稁鍘介崐鍨箾閹寸偟鎳愭繛鍫熸礃閵? };
    }

    let expiryDate = new Date(subscription.expiryDate);
    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || 'UTC';
    const currentTime = getCurrentTimeInTimezone(timezone);
    

    let useLunar = !!subscription.useLunar;
    if (useLunar) {
      let lunar = lunarCalendar.solar2lunar(
        expiryDate.getFullYear(),
        expiryDate.getMonth() + 1,
        expiryDate.getDate()
      );
      
      if (lunar && subscription.periodValue && subscription.periodUnit) {
        // 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞闁归偊鍓涢ˇ顐︽⒑缂佹﹩娈旈柣妤€锕畷娲磼閻愬鍘?=婵犵數鍋涢顓熸叏閹绢喗鏅濋柕鍫濐槸妗呮繝銏ｅ煐閸旀牠寮查鍌楀亾閸忓浜鹃梺鍛婂姂閸斿秹顢欓崶顒佲拺闁告稑锕ラ悡鐔兼煕閺傝法肖闁轰緡鍣ｅ畷鐑筋敇閻樿京鐟濇繝寰锋澘鈧劙宕戦幘缁樼厱闁宠桨鐒﹀﹢鎵磼鐎ｎ亶妲洪柍褜鍓ㄧ徊娲疾濠靛鏁傞柛妤冨亹濡插牓鏌熼崹顔兼殨缂併劌顭烽弻鐔煎礃閸欏妫﹂悗?
        while (expiryDate <= currentTime) {
          lunar = lunarBiz.addLunarPeriod(lunar, subscription.periodValue, subscription.periodUnit);
          const solar = lunarBiz.lunar2solar(lunar);
          expiryDate = new Date(solar.year, solar.month - 1, solar.day);
        }
        subscription.expiryDate = expiryDate.toISOString();
      }
    } else {
      if (expiryDate < currentTime && subscription.periodValue && subscription.periodUnit) {
        while (expiryDate < currentTime) {
          if (subscription.periodUnit === 'day') {
            expiryDate.setDate(expiryDate.getDate() + subscription.periodValue);
          } else if (subscription.periodUnit === 'month') {
            expiryDate.setMonth(expiryDate.getMonth() + subscription.periodValue);
          } else if (subscription.periodUnit === 'year') {
            expiryDate.setFullYear(expiryDate.getFullYear() + subscription.periodValue);
          }
        }
        subscription.expiryDate = expiryDate.toISOString();
      }
    }

    const reminderSetting = resolveReminderSetting(subscription);

    const initialPaymentDate = subscription.startDate || currentTime.toISOString();
    const newSubscription = {
      id: Date.now().toString(), // 闂傚倷绀侀幉锟犲箰閸濄儳鐭撻柛顐ｆ处閺佸倹銇勯幒宥囧妽濠殿垱鎸抽幃褰掑箒閹烘垵顬夐梺鍝勬缁绘﹢寮婚敓鐘查唶妞ゆ劑鍨归～鈺佲攽閻橆偄浜鹃梺鍦檸閸犳牜鐚惧澶嬬厱妞ゆ劧绲剧粈鍐煥濞戞艾鏋涢柡?
      name: subscription.name,
      subscriptionMode: subscription.subscriptionMode || 'cycle', // 婵犳鍠楃敮妤冪矙閹烘せ鈧箓宕奸妷顔芥櫍闁荤姴娲ゅΟ濠囧吹濡や降浜滈煫鍥ㄦ尰椤ユ粎绱掗悩鍐插摵闁诡喛顫夐幏鍛存濞戞矮绱欐繝?
      customType: subscription.customType || '',
      category: subscription.category ? subscription.category.trim() : '',
      startDate: subscription.startDate || null,
      expiryDate: subscription.expiryDate,
      periodValue: subscription.periodValue || 1,
      periodUnit: subscription.periodUnit || 'month',
      reminderUnit: reminderSetting.unit,
      reminderValue: reminderSetting.value,
      reminderDays: reminderSetting.unit === 'day' ? reminderSetting.value : undefined,
      reminderHours: reminderSetting.unit === 'hour' ? reminderSetting.value : undefined,
      notes: subscription.notes || '',
      lastPaymentDate: initialPaymentDate,
      paymentHistory: [],
      isActive: subscription.isActive !== false,
      autoRenew: subscription.autoRenew !== false,
      useLunar: useLunar,
      createdAt: new Date().toISOString()
    };

    subscriptions.push(newSubscription);

    await env.SUBSCRIPTIONS_KV.put('subscriptions', JSON.stringify(subscriptions));

    return { success: true, subscription: newSubscription };
  } catch (error) {
    console.error("闂傚倷绀侀幉锛勬暜濡ゅ啰鐭欓柟瀵稿Х绾句粙鏌熼幑鎰厫濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏濠㈣泛澶囬崑鎾斥枔閸喗鐏堥梺绋匡攻閹倿骞冮妷鈺侀唶闁哄洨鍠愬▍?, error && error.stack ? error.stack : error);
    return { success: false, message: error && error.message ? error.message : '闂傚倷绀侀幉锛勬暜濡ゅ啰鐭欓柟瀵稿Х绾句粙鏌熼幑鎰厫濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏濠㈣泛顭悢鍡涙煙椤栨稑顥嬬紒銊ユ健閹? };
  }
}

// 3. 婵犵數鍎戠徊钘壝归崒鐐茬獥婵°倕鎳庨弸?updateSubscription闂傚倷鐒︾€笛呯矙閹达箑瀚夋い鎺戝閺嬩焦銇勯弴妤€浜惧Δ?useLunar 闂備浇顕х€涒晝绮欓幒妞尖偓鍐幢濞戣鲸鏅?
async function updateSubscription(id, subscription, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex(s => s.id === id);

    if (index === -1) {
      return { success: false, message: '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺戝€甸弸鏍倵楠炲灝鍔氶柟铏姍楠炴鎮╃紒妯煎幈? };
    }

    if (!subscription.name || !subscription.expiryDate) {
      return { success: false, message: '缂傚倸鍊搁崐鎼佸磹閹间礁绠规い鎰堕檮閸庡秵銇勯弽銊х畼闁汇倐鍋撻梻浣告啞娓氭宕ｈ箛鏇犵闁哄稁鍘介崐鍨箾閹寸偟鎳愭繛鍫熸礃閵? };
    }

    let expiryDate = new Date(subscription.expiryDate);
    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || 'UTC';
    const currentTime = getCurrentTimeInTimezone(timezone);

let useLunar = !!subscription.useLunar;
if (useLunar) {
  let lunar = lunarCalendar.solar2lunar(
    expiryDate.getFullYear(),
    expiryDate.getMonth() + 1,
    expiryDate.getDate()
  );
  if (!lunar) {
    return { success: false, message: '闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲缂侇偄绉归弻鏇熷緞濞戙垺顎嶉梺绯曟櫅閸婂潡骞冨ú顏勭闁瑰鍋涘▍锝夋⒑閹肩偛鈧倝宕ｉ崘顭戝殨闁靛ň鏅╅弫宥嗙箾閹寸儐鐒芥俊鑼厴濮婃椽鎳栭埡浣镐粯闂佸摜鍣ラ崑鍕弲闂佺鍕垫畷闁?900-2100濠德板€楁慨鐑藉磻閻樿绠垫い蹇撴椤? };
  }
  if (lunar && expiryDate < currentTime && subscription.periodValue && subscription.periodUnit) {
    // 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐠侯垶鏌涢幇闈涙灍闁哄拋鍓氶幈銊ヮ潨閸℃顫梺绋垮濞茬喖寮婚敐鍜佺叆閹艰揪绱曟禒鈺傜節濞堝灝鏋ら柛瀣ㄥ€曢悾鐑藉Ω閳轰絼鈺呮煥閺冨洦顥夐柣鎺撴倐濮婃椽骞愭惔锝傛闂佹椿鍓涢崢褏鍙呴梺绉嗗嫷娈旂紒鈧?expiryDate > currentTime
    do {
      lunar = lunarBiz.addLunarPeriod(lunar, subscription.periodValue, subscription.periodUnit);
      const solar = lunarBiz.lunar2solar(lunar);
      expiryDate = new Date(solar.year, solar.month - 1, solar.day);
    } while (expiryDate < currentTime);
    subscription.expiryDate = expiryDate.toISOString();
  }
} else {
      if (expiryDate < currentTime && subscription.periodValue && subscription.periodUnit) {
        while (expiryDate < currentTime) {
          if (subscription.periodUnit === 'day') {
            expiryDate.setDate(expiryDate.getDate() + subscription.periodValue);
          } else if (subscription.periodUnit === 'month') {
            expiryDate.setMonth(expiryDate.getMonth() + subscription.periodValue);
          } else if (subscription.periodUnit === 'year') {
            expiryDate.setFullYear(expiryDate.getFullYear() + subscription.periodValue);
          }
        }
        subscription.expiryDate = expiryDate.toISOString();
      }
    }

    const reminderSource = {
      reminderUnit: subscription.reminderUnit !== undefined ? subscription.reminderUnit : subscriptions[index].reminderUnit,
      reminderValue: subscription.reminderValue !== undefined ? subscription.reminderValue : subscriptions[index].reminderValue,
      reminderHours: subscription.reminderHours !== undefined ? subscription.reminderHours : subscriptions[index].reminderHours,
      reminderDays: subscription.reminderDays !== undefined ? subscription.reminderDays : subscriptions[index].reminderDays
    };
    const reminderSetting = resolveReminderSetting(reminderSource);

    const oldSubscription = subscriptions[index];

    subscriptions[index] = {
      ...subscriptions[index],
      name: subscription.name,
      subscriptionMode: subscription.subscriptionMode || subscriptions[index].subscriptionMode || 'cycle', // 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞濠电偟鍋撻悡銏ゆ⒑閺傘儲娅呴柛鐕佸灣缁骞掑Δ浣哄幍缂傚倷鐒﹂敋濠殿喖鍟扮槐?subscriptionMode闂傚倷鐒︾€笛呯矙閹达附鍤愭い鏍仜閸ㄥ倹銇勯弽銊р姇濠殿垱鎸抽幃褰掑箒閹烘垵顬夐梺鍝勬缁绘﹢寮婚敓鐘茬闁告洦鍋呴崳娲煟?subscriptionMode
      customType: subscription.customType || subscriptions[index].customType || '',
      category: subscription.category !== undefined ? subscription.category.trim() : (subscriptions[index].category || ''),
      startDate: subscription.startDate || subscriptions[index].startDate,
      expiryDate: subscription.expiryDate,
      periodValue: subscription.periodValue || subscriptions[index].periodValue || 1,
      periodUnit: subscription.periodUnit || subscriptions[index].periodUnit || 'month',
      reminderUnit: reminderSetting.unit,
      reminderValue: reminderSetting.value,
      reminderDays: reminderSetting.unit === 'day' ? reminderSetting.value : undefined,
      reminderHours: reminderSetting.unit === 'hour' ? reminderSetting.value : undefined,
      notes: subscription.notes || '',
      lastPaymentDate: subscriptions[index].lastPaymentDate || subscriptions[index].startDate || subscriptions[index].createdAt || currentTime.toISOString(),
      paymentHistory: oldSubscription.paymentHistory || [],
      isActive: subscription.isActive !== undefined ? subscription.isActive : subscriptions[index].isActive,
      autoRenew: subscription.autoRenew !== undefined ? subscription.autoRenew : (subscriptions[index].autoRenew !== undefined ? subscriptions[index].autoRenew : true),
      useLunar: useLunar,
      updatedAt: new Date().toISOString()
    };

    await env.SUBSCRIPTIONS_KV.put('subscriptions', JSON.stringify(subscriptions));

    return { success: true, subscription: subscriptions[index] };
  } catch (error) {
    return { success: false, message: '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樻彃顏┑顖氥偢閺屾洝绠涚€ｎ亖鍋撻弽顓ㄧ稏濠㈣泛顭悢鍡涙煙椤栨稑顥嬬紒銊ユ健閹? };
  }
}

async function deleteSubscription(id, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const filteredSubscriptions = subscriptions.filter(s => s.id !== id);

    if (filteredSubscriptions.length === subscriptions.length) {
      return { success: false, message: '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺戝€甸弸鏍倵楠炲灝鍔氶柟铏姍楠炴鎮╃紒妯煎幈? };
    }

    await env.SUBSCRIPTIONS_KV.put('subscriptions', JSON.stringify(filteredSubscriptions));

    return { success: true };
  } catch (error) {
    return { success: false, message: '闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撶喐宕抽梺鐟板槻椤戝鎱ㄩ埀顒勬煏閸繃锛嶆繛鍏煎姈缁绘繈濮€閳ュ啿濮哥紓渚囧枛婢т粙骞? };
  }
}

async function manualRenewSubscription(id, env, options = {}) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex(s => s.id === id);

    if (index === -1) {
      return { success: false, message: '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺戝€甸弸鏍倵楠炲灝鍔氶柟铏姍楠炴鎮╃紒妯煎幈? };
    }

    const subscription = subscriptions[index];

    if (!subscription.periodValue || !subscription.periodUnit) {
      return { success: false, message: '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄨ壘閻濇ê顪冮妶鍛婵炴潙鍊垮畷顖涙償閿濆洨锛濋梺鍛婂姈閸庢娊寮搁妶澶嬬厽闁靛骏绲介崥褰掓煙瀹勯偊鍎斿┑顔瑰亾闂佺粯锚閸熷灝鈻嶅▎鎾粹拺? };
    }

    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || 'UTC';
    const currentTime = getCurrentTimeInTimezone(timezone);
    const todayMidnight = getTimezoneMidnightTimestamp(currentTime, timezone);

    // 闂傚倷绀侀幉锟犳偡閵夆晛纾圭憸鐗堝笒濮规煡鏌ｉ弮鍌ょ劸缂佸墎鍋ら弻娑㈠即閵娿儱绠洪梺?
    const paymentDate = options.paymentDate ? new Date(options.paymentDate) : currentTime;
    const periodMultiplier = options.periodMultiplier || 1;
    const note = options.note || '闂傚倷绀佺紞濠傤焽瑜旈、鏍川椤旇棄寮块梺鍐叉惈閸熸壆澹曢崗绗轰簻闁圭虎鍨遍～濠囨煕?;
    const mode = subscription.subscriptionMode || 'cycle'; // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷銏℃珕濠殿垰銈搁弻鏇＄疀鐎ｎ亖鍋撻弽顓ㄧ稏濠㈣泛顑勭换鍡樸亜閺嶃劊浠滈柛瀣尭閻ｇ兘宕堕埡濠冩暏

    let newStartDate;
    let currentExpiryDate = new Date(subscription.expiryDate);

    // 1. 缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楅柡宥庡幗閸嬧晛螖閿濆懎鏆欐俊顐ｏ耿閺岀喎鈻撻崹顔界亶闂佷紮缍佹禍鍫曞蓟濞戞ǚ妲堥柡宓喚鐎存繝鐢靛Л閸嬫捇鏌ㄥ☉妯侯仾閻忓繐娴烽埀顒傛嚀鐎氫即宕戞繝鍌ょ劷婵°倕鎳忛悡?(New Start Date)
    if (mode === 'reset') {
      // 闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柛顐ｆ礃閸嬵亪鏌涢埄鍐︿簵闁绘梻鍘ч悘宕団偓瑙勬礀濞层劑銆侀崨瀛樷拺闁圭娴烽埊鏇㈡煠瑜版帞鐣烘鐐茬箻閹粓鎳為妷銉ゆ偅闂備線娼ч¨鈧梻鍕閺佸秶鈧綆鍠楅悡鐔兼煏婵炲灝鍔氭い蹇婃櫊閺屾盯鍩℃担铏瑰姱閻庢鍠氶弫濠氬箖閵忋倕宸濆┑鐘茬箳缁€鍡涙⒒娴ｇ懓顕滅紒瀣灦缁轰粙寮崒姘亰闂佺粯锚绾绢參銆呭畡鎵虫斀闁绘ɑ褰冮埀顒冨煐缁傚秹顢涢悙瀵稿弳濠电偞鍨堕…鍥ㄦ櫠濞戙垺鐓曢柕濠忕到婵倻鈧鍠撻崝鎴︺€佸☉妯锋瀻闁瑰瓨绻勯濂告⒒娴ｅ憡鎯堥柛鐔村姂瀹曟洟鎳￠妶鍡╂綗濠殿喗锕╅崜锕傚吹閺囥垺鐓冪憸婊堝礈濮樿泛绠?
      newStartDate = new Date(paymentDate);
    } else {
      // 闂佽娴烽弫濠氬磻婵犲啰顩查柣鎰瀹撲線鏌涢埄鍐︿簵闁绘梻鍘ч悘宕団偓瑙勬礀濞层劑銆?(Cycle)
      // 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞閹煎瓨绋愬Ч妤呮⒑鐟欏嫬鍔ら柛鐔锋健璺柛娑欐綑缁狙囨煃閸濆嫪绱ラ柟杈鹃檮閸庡鏌涘☉鍗炴灍濞存嚎鍊濋弻娑㈠Ψ閿濆懎顬夐梺绯曟櫅閸婂潡寮婚妸銉㈡婵☆垯璀﹀▓顓犵磽娓氬洤鏋ゅ┑鐐╁亾閻庢鍣崰娑⑺囩€涙绠?expiryDate 闂傚倷娴囬～澶嬬娴犲纾块柛鎰▕閻掍粙鏌涢幇鍏哥敖濞?(闂傚倷绀侀幖顐﹀疮閻楀牊鍙忓瀣椤洜鈧娲栧ú锕傚磻濮椻偓閺岋繝宕橀敐鍛闂?
      // 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞濠电姴楠搁弲鐘绘⒑閼测斁鎷￠柛鎾寸洴閹偓闁告稒娼欑痪褔鏌嶆潪鎵妽濠㈣泛瀚换婵嬪焵椤掑嫬鐒洪柛鎰典憾濞叉悂姊虹化鏇燁潑闁告ê澧界划鍫熷緞婵炵偓顫嶉梺瑙勫礃椤濡撮崘顏嗙＜妞ゎ厽甯炵弧鈧梺鍝勮嫰濡繂鐣疯ぐ鎺濇晩闁绘挸姘︾粊鎾⒑閼姐倕浠︾紒瀣箻瀹曟洟寮跺▎鐐兊闂佹寧妫佹慨銈嗙閵堝鐓曢柕澶嬪灥閸熶即顢欏畝鈧槐鎾存媴閸濄儳鍔┑鐐叉嫅缂嶄線骞冩导鏉懳ㄩ柍杞扮閻濇﹢姊虹紒妯烩拻闁稿簺鍊濋幃楣冩焼瀹ュ棗浠梺褰掑亰閸犳顢旈悢铏圭＜閺夊牄鍔庣粻鐐烘煛鐏炶姤鍣规い顐ｇ箞椤㈡宕掑鍗炲箑婵犵數鍋涢顓熸叏鐎垫瓕濮抽柤娴嬫櫅閸ㄦ繈鏌″鍐ㄥ缂佸墎鍋ら弻宥嗘姜閹峰苯鍘＄紒鐐礃椤曆囧煘閹达富鏁婄痪鏉垮船閸撴娊姊烘导娆戝埌妞ゎ厾鍏樺顐㈩吋婢跺﹪鍞堕梺缁樻椤ユ挻绂掗幇鐗堚拺闁稿繐鍚嬬欢鏌ユ煙閸愯尙肖缂佽京鍋涢～婊堝焵椤掆偓閻ｇ兘鏁愭径妯绘櫖濠电偛妫楀ù鐑芥瀹ュ鈷掑〒姘搐娴滄粍銇勯敂钘夘棆闁逞屽墯閸濆酣宕濇惔銊ョ畺濞村吋娼欏敮闂佸啿鎼崯鏉挎毄闂傚倷鐒︾€笛呯矙閹达附鍎楀ù锝囧劋瀹曟煡鏌″搴″箺闁绘挸鍊婚埀顒€鍘滈崑鎾绘煕閺囥劌浜濋柣婵呭嵆濮婂搫煤缂佹ê鈻忛梺鍛婃⒐閸ㄥ潡宕洪埀顒併亜閹哄秶鍔嶉柣銊﹀灴閺屸剝鎷呴棃娑掑亾濠靛钃熼柛娑欐綑閸欏﹪鐓崶銊︾缂佹柨銈稿娲箰鎼达絺濮囨繛锝呮穿濞咃綁骞戦姀銈呯妞ゆ梻鍘ч悵姗€姊虹紒妯荤叆闁搞垺鐓￠幃姗€鎮㈢拋鍨秺閹晠鎳犻鈧崵顒傜磽娓氬洤鏋熼柣妤侇殔椤曘儵宕熼姘卞幐婵炶揪缍€濞咃綁鏁嶅☉娆戠瘈婵炲牆鐏濋弸娑欍亜閹寸偛鐏╂俊?
      if (currentExpiryDate.getTime() > paymentDate.getTime()) {
        newStartDate = new Date(currentExpiryDate);
      } else {
        newStartDate = new Date(paymentDate);
      }
    }

    // 2. 闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晛鈹戦悩瀹犲婵☆偅锕㈤弻鐔封枔閸喗鐏嶉梺浼欑秮娴滃爼寮诲☉銏犵闁哄倹顑欓弳顓炩攽閻橆偄浜鹃梺璺ㄥ枔婵鐚?(New Expiry Date)
    let newExpiryDate;
    if (subscription.useLunar) {
       // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩宕囶暡闁绘帒顭烽弻锟犲礋椤愩倗顔婇柣?
       const solarStart = {
          year: newStartDate.getFullYear(),
          month: newStartDate.getMonth() + 1,
          day: newStartDate.getDate()
       };
       let lunar = lunarCalendar.solar2lunar(solarStart.year, solarStart.month, solarStart.day);
       
       let nextLunar = lunar;
       for (let i = 0; i < periodMultiplier; i++) {
          nextLunar = lunarBiz.addLunarPeriod(nextLunar, subscription.periodValue, subscription.periodUnit);
       }
       const solar = lunarBiz.lunar2solar(nextLunar);
       newExpiryDate = new Date(solar.year, solar.month - 1, solar.day);
    } else {
       // 闂傚倷鑳堕…鍫澝瑰璺虹婵炲棗娴氶崯鍛攽閻樺磭顣查柣鎺戭煼閺岋繝宕熼銈囶唺闁?
       newExpiryDate = new Date(newStartDate);
       const totalPeriodValue = subscription.periodValue * periodMultiplier;
       
       if (subscription.periodUnit === 'day') {
          newExpiryDate.setDate(newExpiryDate.getDate() + totalPeriodValue);
       } else if (subscription.periodUnit === 'month') {
          newExpiryDate.setMonth(newExpiryDate.getMonth() + totalPeriodValue);
       } else if (subscription.periodUnit === 'year') {
          newExpiryDate.setFullYear(newExpiryDate.getFullYear() + totalPeriodValue);
       }
    }

    const paymentRecord = {
      id: Date.now().toString(),
      date: paymentDate.toISOString(),
      amount: amount,
      type: 'manual',
      note: note,
      periodStart: newStartDate.toISOString(), // 闂備浇宕垫慨鎶芥倿閿曗偓椤灝螣閼测晝顦悗骞垮劚濞茬娀宕戦幘璇叉嵍妞ゆ挾鍋樺Σ鎰攽閿涘嫯妾搁柛銊ョ埣楠炲棝宕橀鑲╊槹濡炪倖娲栭幊搴ㄥ箖娓氣偓閺岋綁鎮╅崘鎻掝潕闂佺娅曢幐鎯ｉ幇鏉跨闁绘劖娼欏鍧楁煟鎼搭垳绉甸柛瀣嚇閺?
      periodEnd: newExpiryDate.toISOString()
    };

    const paymentHistory = subscription.paymentHistory || [];
    paymentHistory.push(paymentRecord);

    subscriptions[index] = {
      ...subscription,
      startDate: newStartDate.toISOString(), // 闂傚倷鑳堕…鍫㈡崲閹寸偟绠惧┑鐘叉搐閺嬩焦銇勯幘璺烘灁闁崇懓绉甸妵鍕籍閸屾瀚涘┑鈩冨絻椤兘寮婚妸銉㈡婵炲棙鍩堥弳鈥斥攽閻愭潙绲绘繛灏栤偓鎰佸殨?startDate闂傚倷鐒︾€笛呯矙閹达附鍎楀ù锝囧劋瀹曟煡鏌″搴″箹闁告劏鍋撻梻浣哄亾閼归箖宕愭繝姘仭闁规儳顕粻楣冩煕閳藉棗骞樼痪鎹愭硶缁辨帗顫戦弽锔惧嚬濠电偟鍘х换姗€鐛€ｎ喗鍊烽柟纰卞幗琚ч梻鍌欑劍鐎笛呯矙閹达富鏁嗛柣婊咁劆rt + Period = Expiry 闂傚倷鑳堕幊鎾绘偤閵娾晛绀夋俊銈呮噺閸?
      expiryDate: newExpiryDate.toISOString(),
      lastPaymentDate: paymentDate.toISOString(),
      paymentHistory
    };

    await env.SUBSCRIPTIONS_KV.put('subscriptions', JSON.stringify(subscriptions));

    return { success: true, subscription: subscriptions[index], message: '缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓氶妵鍕箻瀹曞洨楔濡ょ姷鍋涢澶愮嵁閸ヮ剦鏁嗛柍褜鍓熼敐? };
  } catch (error) {
    console.error('闂傚倷绀佺紞濠傤焽瑜旈、鏍川椤旇棄寮块梺鍐叉惈閸熸壆澹曢崗绗轰簻闁圭虎鍨遍～濠囨煕濮橆剙鈧悂鈥﹂崸妤€绠氶柟娈垮枤缂堥亶鏌?', error);
    return { success: false, message: '缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓氶妵鍕箻鐠団剝缍堥悗鍨緲鐎氼厼顭囪箛娑辨晝闁? ' + error.message };
  }
}

async function deletePaymentRecord(subscriptionId, paymentId, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex(s => s.id === subscriptionId);

    if (index === -1) {
      return { success: false, message: '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺戝€甸弸鏍倵楠炲灝鍔氶柟铏姍楠炴鎮╃紒妯煎幈? };
    }

    const subscription = subscriptions[index];
    const paymentHistory = subscription.paymentHistory || [];
    const paymentIndex = paymentHistory.findIndex(p => p.id === paymentId);

    if (paymentIndex === -1) {
      return { success: false, message: '闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸鏁哥划娆愬緞婵犲骸鎮戦梺鍛婁緱閸ㄩ亶骞夋總鍛娾拺? };
    }

    const deletedPayment = paymentHistory[paymentIndex];

    // 闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撱垹寮伴悗娈垮枔閸旀垿銆佸☉妯锋瀻闁瑰瓨绻勯濂告⒑閼姐倕小闁绘帪绠戦…鍨熼懖鈺冾槸?
    paymentHistory.splice(paymentIndex, 1);

    // 闂傚倷鐒﹂幃鍫曞磿閹惰棄纾婚柕鍫濐槸閻掑灚銇勯幋锝嗩棄濞存粓绠栭弻锝夋偐闁秵顎栭梺鎼炲姀濡嫬宓勯梺鍛婃处閸ㄦ澘顔忓┑瀣厪濠电姴绻樺顕€鏌涢埡浣糕偓鍧楀蓟濞戞﹩鐓ラ柛鎰ㄦ櫆閹峰崬鈹戦悙鏉戠祷婵炲皷鈧剚鍤?lastPaymentDate
    let newExpiryDate = subscription.expiryDate;
    let newLastPaymentDate = subscription.lastPaymentDate;

    if (paymentHistory.length > 0) {
      // 闂傚倷鑳堕幊鎾绘倶濮樿泛纾块柟鎯版閺勩儳鈧厜鍋撻柛鏇ㄥ亞椤︻參姊虹€圭姰鈧偓闁稿鎸剧槐鎾愁吋閸℃浼岄悗娈垮枔閸旀垿銆佸☉妯锋瀻闁瑰瓨绻勯濂告⒑閼姐倕小闁绘帪绠戦…鍨熼懖鈺冾槸閻庡箍鍎卞Λ娑㈠煝?periodEnd 闂傚倷绀侀幖顐︽偋閸愵喖纾婚柟鍓х帛閻撴盯鏌涘☉鍗炴灍闁汇劍鍨剁换娑㈠醇閻旈浼岄梺鍝勮嫰濞差參寮幇鏉垮耿婵☆垱瀵х€氼剟姊绘担鐟邦嚋缂佸鍨块幃褎绻濋崒妯峰亾閹烘閱囬柡鍥╁仦椤ユ繈姊虹憴鍕靛晱闁哥姵顨婇幃鐐綇閳哄啰锛濇繛鎾磋壘濞层倕顕ｉ妸锔轰簻闁规儳纾粔娲煛?
      const sortedByPeriodEnd = [...paymentHistory].sort((a, b) => {
        const dateA = a.periodEnd ? new Date(a.periodEnd) : new Date(0);
        const dateB = b.periodEnd ? new Date(b.periodEnd) : new Date(0);
        return dateB - dateA;
      });

      // 闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄧ☉閸擃參姊洪崨濠冨闁稿瀚伴幃锟犲磼閻愬鍘搁梺鍓插亖閸ㄥ綊寮搁幋鐐扮箚妞ゆ劗鍠愬▍濠勨偓娈垮枤閺佸骞冮姀鈽嗘Ч閹艰揪绱曢弳鏃堟⒑閼姐倕孝婵炲眰鍨藉畷鏇㈠箵閹诡煉缍侀獮鏍ㄦ媴缁嬭法褰夐梻渚€鈧偛鑻晶瀵糕偓娈垮櫘閸撶喖鐛澶樻晩闁绘劦鍓氬В搴ㄦ⒑閼姐倕小闂傚嫬绉瑰畷鍦嫚濞村鐏?periodEnd
      if (sortedByPeriodEnd[0].periodEnd) {
        newExpiryDate = sortedByPeriodEnd[0].periodEnd;
      }

      // 闂傚倷鑳堕幊鎾绘倶濮樿泛纾块柟鎯版閺勩儳鈧厜鍋撻柛鏇ㄥ亜閻濇﹢姊洪柅鐐茶嫰婢у鈧鍣崜鐔肩嵁瀹ュ鏁婇柣锝呮湰濞堟悂姊绘担濮愨偓鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸鎳撻锝夘敋閳ь剚淇婇悜鑺ユ櫆闁芥ê顦遍崝?
      const sortedByDate = [...paymentHistory].sort((a, b) => new Date(b.date) - new Date(a.date));
      newLastPaymentDate = sortedByDate[0].date;
    } else {
      // 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞濠电偟鍋撻悡銏ゆ⒑閺傘儲娅呴柛鐕佸灣缁骞掑Δ浣哄幐闂侀€炲苯澧存い銏＄☉閳诲酣骞嬪┑鍫仹闂備浇宕垫慨鎶芥倿閿曗偓椤灝螣閼测晝顦悗骞垮劚濡盯銆呴弻銉︾厱闁宠棄妫楅獮妯肩磼閳ь剚寰勯幇顓犲幈闂侀潧锛忛崘褎顫曢梻渚€鈧偛鑻崢鎾煕鐎ｎ偅宕岄柡灞剧洴楠炴帡骞樼€电鍤掗梻浣规偠閸斿矂鎮樺璺虹疄闁靛ě鈧崑鎾绘晲鎼粹€愁潻缂佹鍨垮?
      // expiryDate 婵犵數鍎戠徊钘壝洪敂鐐床闁告劦浜栭崑鎾诲垂椤愶絺鎷圭紓浣割儏椤︻垶顢樻總绋垮窛妞ゆ挾濮疯ⅵ闂傚倷鑳堕幊鎾绘偤閵娾晜鍋嬮柡鍐ｅ亾缂佺粯鐩畷鍫曨敆娴ｉ晲缂?periodStart闂傚倷鐒︾€笛呯矙閹达附鍋嬮柛鈩冪◤閳ь剙鎳撻ˇ鍦偓娈垮枤椤牓鈥﹂妸鈺佺闁靛ě鍌涘亝闂傚倸鍊搁崐鍝モ偓姘ュ姂瀹曟劕螖閳ь剟鍩㈤幘璇茬闁绘ê鍟块娑㈡⒑閸濆嫷妲兼繛澶嬫礈缁棃宕稿Δ浣哄幐闂佸壊鍋呯换宥咁瀶瑜忕槐?
      if (deletedPayment.periodStart) {
        newExpiryDate = deletedPayment.periodStart;
      }
      newLastPaymentDate = subscription.startDate || subscription.createdAt || subscription.expiryDate;
    }

    subscriptions[index] = {
      ...subscription,
      expiryDate: newExpiryDate,
      paymentHistory,
      lastPaymentDate: newLastPaymentDate
    };

    await env.SUBSCRIPTIONS_KV.put('subscriptions', JSON.stringify(subscriptions));

    return { success: true, subscription: subscriptions[index], message: '闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸鎸抽、娆掔疀濞戞顔岄梺鍦劋閸ㄨ绂掓總鍛娾拻? };
  } catch (error) {
    console.error('闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撱垹寮伴悗娈垮枔閸旀垿銆佸☉妯锋瀻闁瑰瓨绻勯濂告⒑閼姐倕小闁绘帪绠戦…鍨熼懖鈺冾槸閻庡箍鍎卞Λ妤冩閻愬搫绾ч柛顐亜娴滎垳鎮?', error);
    return { success: false, message: '闂傚倷绀侀幉锛勬暜閻愬绠鹃柍褜鍓氱换娑㈠川椤撶儐鍔夐悗鍨緲鐎氼厼顭囪箛娑辨晝闁? ' + error.message };
  }
}

async function updatePaymentRecord(subscriptionId, paymentId, paymentData, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex(s => s.id === subscriptionId);

    if (index === -1) {
      return { success: false, message: '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺戝€甸弸鏍倵楠炲灝鍔氶柟铏姍楠炴鎮╃紒妯煎幈? };
    }

    const subscription = subscriptions[index];
    const paymentHistory = subscription.paymentHistory || [];
    const paymentIndex = paymentHistory.findIndex(p => p.id === paymentId);

    if (paymentIndex === -1) {
      return { success: false, message: '闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸鏁哥划娆愬緞婵犲骸鎮戦梺鍛婁緱閸ㄩ亶骞夋總鍛娾拺? };
    }

    // 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶鎼愮紓浣叉櫆閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽?
    paymentHistory[paymentIndex] = {
      ...paymentHistory[paymentIndex],
      date: paymentData.date || paymentHistory[paymentIndex].date,
      note: paymentData.note !== undefined ? paymentData.note : paymentHistory[paymentIndex].note
    };

    // 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑?lastPaymentDate 婵犵數鍋為崹鍫曞箰妤ｅ啫纾块柕鍫濇噷閳ь剚甯″畷濂稿即閻愭惌妫熼梻浣筋潐椤旀牠宕板Δ鍛仼闂侇剙绉甸悡娑㈡煃瑜滈崜鐔笺€佸☉妯锋瀻闁瑰瓨绻勯濂告⒑閼姐倕小闁绘帪绠戦…鍨熼懖鈺冾槸閻庡箍鍎遍ˇ顖滅尵瀹ュ鐓忓鑸电洴濡绢噣鏌?
    const sortedPayments = [...paymentHistory].sort((a, b) => new Date(b.date) - new Date(a.date));
    const newLastPaymentDate = sortedPayments[0].date;

    subscriptions[index] = {
      ...subscription,
      paymentHistory,
      lastPaymentDate: newLastPaymentDate
    };

    await env.SUBSCRIPTIONS_KV.put('subscriptions', JSON.stringify(subscriptions));

    return { success: true, subscription: subscriptions[index], message: '闂傚倷娴囬妴鈧柛瀣尰閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸鎸抽、娆掔疀濞戞鐓戞繝銏ｆ硾椤戝洭宕欐禒瀣拺? };
  } catch (error) {
    console.error('闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樺弶鎼愮紓浣叉櫆閵囧嫰寮介妸褎鍣柣銏╁灡閻╊垶骞冪憴鍕閻熸瑥瀚崙锛勭磽閸屾氨孝缂佸娼ч銉╁礋椤掍胶绉跺銈嗗姂閸?', error);
    return { success: false, message: '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樻彃鏆欑紒鍓佸仱瀵爼宕奸顫嚱閻? ' + error.message };
  }
}

async function toggleSubscriptionStatus(id, isActive, env) {
  try {
    const subscriptions = await getAllSubscriptions(env);
    const index = subscriptions.findIndex(s => s.id === id);

    if (index === -1) {
      return { success: false, message: '闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎺戝€甸弸鏍倵楠炲灝鍔氶柟铏姍楠炴鎮╃紒妯煎幈? };
    }

    subscriptions[index] = {
      ...subscriptions[index],
      isActive: isActive,
      updatedAt: new Date().toISOString()
    };

    await env.SUBSCRIPTIONS_KV.put('subscriptions', JSON.stringify(subscriptions));

    return { success: true, subscription: subscriptions[index] };
  } catch (error) {
    return { success: false, message: '闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樻彃顏┑顖氥偢閺屾洝绠涚€ｎ亖鍋撻弽顓ㄧ稏濠㈣埖鍔栭悡鐔镐繆椤栨氨浠㈤柣鎾村姍閺屽秷顧侀柛蹇旂〒缁牊绗熼埀顒佷繆閻㈢绠ｉ柣妯哄暱椤? };
  }
}

async function testSingleSubscriptionNotification(id, env) {
  try {
    const subscription = await getSubscription(id, env);
    if (!subscription) {
      return { success: false, message: '闂傚倷绀侀幖顐︽偋濠婂嫮顩叉繝闈涙川閻濊埖鎱ㄥ璇蹭壕閻庤娲樺畝鎼佺嵁韫囨挾鏆嗗┑鐘插€归悾浠嬫⒑閼姐倕小闂傚嫬绉瑰畷褰掓寠婢? };
    }
    const config = await getConfig(env);

    const title = `闂傚倷绀佺紞濠傤焽瑜旈、鏍川椤旇棄寮块梺瀹犳〃閹儵宕烽娑樹壕闁挎繂楠搁獮妯讳繆閸欏鍊愭慨濠冩そ椤㈡洟鏁愰崱娆愵吇闂? ${subscription.name}`;

    // 濠电姷顣藉Σ鍛村磻閳ь剟鏌涚€ｎ偅宕岄柡宀嬬磿娴狅妇鎷犻幓鎺戭潥婵犵鈧啿绾ч柟顔煎€搁悾鐑藉Ψ閳哄倹娅嗛梺鍏间航閸庮噣寮搁弽顐ょ＝濞达絾褰冩禍楣冩⒑閸涘﹦绠撻悗姘煎墴瀵煡宕稿Δ浣哄幈濠碘槅鍨抽崕銈夋晬閺冨倻纾奸弶鍫涘妿閹冲嫮绱掗崒娑樼瑲闁诡垱妫冩俊鎼佸Ψ閵夈劎銈寸紓鍌氬€搁崐鎼佸窗濮樿泛绐楅柡鍥ュ灪閸ゅ牓鏌熸潏楣冩闁搞倖姊婚埀顒傛嚀鐎氼厼顭垮Ο鐓庣筏闁秆勵殕閻撱儲绻涢幋鐑嗙劷闁绘帒鎽滅槐鎺楊敋閸涱厾浠梺鐟板槻椤戝淇婇崼鏇炵妞ゆ挾濮甸崰鎺楁⒒娴ｅ憡鎯堥悗姘煎墯閺呰埖绂掔€ｎ€附鎱ㄥΟ鍨厫闁?
    const showLunar = config.SHOW_LUNAR === true;
    let lunarExpiryText = '';

    if (showLunar) {
      // 闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晛鈹戦悩瀹犲缂佲偓閸愨晝绡€濠电姴鍊搁弳娆撴煕瑜嶉敃顏堝蓟閿熺姴绀冮柨鏇楀亾闁告梹绮嶇换婵嬪焵?
      const expiryDateObj = new Date(subscription.expiryDate);
      const lunarExpiry = lunarCalendar.solar2lunar(expiryDateObj.getFullYear(), expiryDateObj.getMonth() + 1, expiryDateObj.getDate());
      lunarExpiryText = lunarExpiry ? ` (闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸? ${lunarExpiry.fullStr})` : '';
    }

    // 闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫯鐧侀柛鎰典簻鐢捇姊绘担鍛婃儓闁绘绻樺畷浼村箛椤戔晜鐩崺锟犲川椤撶偟褰夐梻浣虹帛濞叉牠宕愰懡銈囩焼闁告洦鍊嬭ぐ鎺撴櫜闁割偆鍠撻妴濠囨⒑鏉炰即妾烽柛濠冪箞閻涱喖顓兼径濠勫姦濡炪倖甯掔€氼參鎮炵拠宸唵閻犺桨璀﹂崕鎰亜锜婚崶銊у幈闂佸搫绋侀崑鍕儍閹寸姷纾?
    const timezone = config?.TIMEZONE || 'UTC';
    const formattedExpiryDate = formatTimeInTimezone(new Date(subscription.expiryDate), timezone, 'date');
    const currentTime = formatTimeInTimezone(new Date(), timezone, 'datetime');
    
    // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂侇偄绉归弻鏇熷緞閸繂濮庨梺绉嗗喛鍔熺紒杈ㄥ浮椤㈡洟濡烽鍏碱唲闂備浇顕уù鐑藉礂濡櫣鏆︽い蹇撳閺嗗棝鏌涢幇鈺佸妞ゆ柨娲娲川婵犲啰鍘介梺鍛婃煥闁帮綁骞冮懞銉х瘈婵﹩鍓欓悵姗€姊虹紒妯荤叆闁圭⒈鍋嗛悷褔姊?
    const calendarType = subscription.useLunar ? '闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸? : '闂傚倷鑳堕…鍫澝瑰璺虹婵炲棗娴氶崯?;
    const autoRenewText = subscription.autoRenew ? '闂? : '闂?;
    const commonContent = `**闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺枎閻濅即姊洪幐搴㈩梿婵☆偄瀚板畷?*
闂傚倷绀侀幉锛勬暜閻愬瓨娅犳俊銈傚亾闁挎洏鍨介弫鎾绘偐閼碱剛娼夐梻渚€娼ч¨鈧梻鍕瀹? ${formattedExpiryDate}${lunarExpiryText}
婵犵數濮伴崹鐓庘枖濞戞◤娲晝閸屾碍鐎? ${subscription.notes || '闂?}
闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭堕柛鏂跨У娣囧﹪鎮欓幓鎺嗗亾閸噮娼? ${currentTime}
闂佽崵鍠愮划搴㈡櫠濡ゅ懎绠伴柛娑橈攻濞呯娀鏌ｅΟ娆惧殭缂侇偄绉归幃褰掑传閸曨剚鍎撻梻? ${formatTimezoneDisplay(timezone)}`;

    // 婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎殿噮鍋婃俊鍫曞幢濡ゅ啰鐛繝娈垮枟閿曗晠宕㈡ィ鍐炬晞闁割偁鍎查埛鎴炪亜閹哄秶鍔嶉悘蹇ｅ幘閹叉悂寮堕崹顔瑰亾閸ф钃?
    const tags = extractTagsFromSubscriptions([subscription]);
    await sendNotificationToAllChannels(title, commonContent, config, '[闂傚倷绀佺紞濠傤焽瑜旈、鏍川椤旇棄寮块梺瀹犳〃閹儵宕烽娑樹壕闁挎繂楠搁獮妯讳繆閼碱剛褰?, {
      metadata: { tags }
    });

    return { success: true, message: '濠电姷鏁搁崑鐐差焽濞嗘搩鏁勯柛顐犲劜閸庡﹥銇勯弽顐沪闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑鎾绘煟鎼达絾鍤€闁圭寽銈冧汗闁告劦鍘规禍褰掓煕瀹€鈧崑鐐烘倿鐠囪褰掓晲閸ュ墎鍔搁梺缁樻尭閸婂潡寮婚悢鍝勬瀳婵☆垵妗ㄦ竟鏇㈡⒒娴ｅ憡鎯堥柣妤€妫濊棟妞ゆ牜鍋涚粻姘跺箹濞ｎ剙濡介柛瀣ㄥ姂閺屾洘绻涜鐎氼噣寮抽悩娴嬫斀闁绘劕鐡ㄧ亸闈涒攽閻愨晛浜惧┑? };

  } catch (error) {
    console.error('[闂傚倷绀佺紞濠傤焽瑜旈、鏍川椤旇棄寮块梺瀹犳〃閹儵宕烽娑樹壕闁挎繂楠搁獮妯讳繆閼碱剛褰?闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭舵い锔肩畵閺屾洟宕堕妸銉т患闂?', error);
    return { success: false, message: '闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭堕柛鏂跨У娣囧﹪鎮欓幓鎺嗗亾閸喚鏆﹂柨婵嗩槸缁狅綁鏌ｅΟ鎸庣彧婵炲懌鍨藉缁樻媴閻熼偊鍤嬮梺鑽ゅ枂閸旀垿銆? ' + error.message };
  }
}

async function sendWebhookNotification(title, content, config, metadata = {}) {
  try {
    if (!config.WEBHOOK_URL) {
      console.error('[Webhook闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倹銇?闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈤悗姘槹閵囧嫯绠涢幘璺侯暫闁汇埄鍨扮壕顓犳閹捐绀冮柟顖嗗嫮褰茬紓鍌欐祰妞村摜鎹㈤崟顓燁潟闁规崘顕ф导鐘绘煕閺囥劌骞楅柣锔界熅RL');
      return false;
    }

    console.log('[Webhook闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倹銇?闂佽瀛╅鏍窗閹烘纾婚柟鐐灱閺€鑺ャ亜閺冨倵鎷￠柛搴＄箳閹叉悂寮堕崹顔瑰亾閸ф钃熼柛娑卞枤閻熷綊鏌嶈閸撶喖宕洪埀顒併亜閹哄秶鍔嶉柣銊﹀灴閺岋綁骞欓崟顓犵槇閻? ' + config.WEBHOOK_URL);

    let requestBody;
    let headers = { 'Content-Type': 'application/json' };

    // 婵犵數濮伴崹鐓庘枖濞戞埃鍋撳鐓庢珝妤犵偛鍟换婵嬪炊閵娿儲鐤佹俊鐐€曠换鎰偓姘煎櫍瀵娊寮舵惔鎾搭潔闂佸搫鍊归娆徫ｉ崗绗轰簻闁哄洢鍔屾晶顕€寮崼銉︾厱閻忕偞鍎抽幖绋棵?
    if (config.WEBHOOK_HEADERS) {
      try {
        const customHeaders = JSON.parse(config.WEBHOOK_HEADERS);
        headers = { ...headers, ...customHeaders };
      } catch (error) {
        console.warn('[Webhook闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倹銇?闂傚倷鑳堕崢褔銆冩惔銏㈩洸婵犲﹤鐗婇崑鈺呮煟閹伴潧澧伴柍缁樻礀椤法鎹勯崫鍕О闂佹悶鍊楅崑鐐哄箞閵娾晜鍋￠柡澶婄氨閸嬫捇骞栨担鑲濓箓鏌￠崘銊у闁告劏鍋撻梻浣虹帛閹哥霉妞嬪孩鍏滈柍褜鍓熷缁樻媴閻熼偊鍤嬮梺鑽ゅ枂閸旀垿銆佸璺何у璺侯儐濞呮牠鏌ｈ箛鏇炰户闁告鍥х厺闊洦绋掗悡鐔搞亜椤愵偄澧┑顔煎€荤槐鎺楊敋閸涱厾浠梺鐟板槻椤戝淇婇崼鏇為唶妞ゆ劑鍨洪澶嬬節濞堝灝鏋ら柟铏崌瀹曟劙骞栨担鑲?);
      }
    }

    const tagsArray = Array.isArray(metadata.tags)
      ? metadata.tags.filter(tag => typeof tag === 'string' && tag.trim().length > 0).map(tag => tag.trim())
      : [];
    const tagsBlock = tagsArray.length ? tagsArray.map(tag => `- ${tag}`).join('\n') : '';
    const tagsLine = tagsArray.length ? '闂傚倷绀侀幖顐ょ矓閺夋嚚娲Ω閳哄﹥鏅㈤梺缁樺灱婵倝寮? + tagsArray.join('闂?) : '';
    const timestamp = formatTimeInTimezone(new Date(), config?.TIMEZONE || 'UTC', 'datetime');
    const formattedMessage = [title, content, tagsLine, `闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭堕柛鏂跨У娣囧﹪鎮欓幓鎺嗗亾閸噮娼栫紓浣股戠紞鍥煕閹炬鎳愬畷?{timestamp}`]
      .filter(section => section && section.trim().length > 0)
      .join('\n\n');

    const templateData = {
      title,
      content,
      tags: tagsBlock,
      tagsLine,
      rawTags: tagsArray,
      timestamp,
      formattedMessage,
      message: formattedMessage
    };

    const escapeForJson = (value) => {
      if (value === null || value === undefined) {
        return '';
      }
      return JSON.stringify(String(value)).slice(1, -1);
    };

    const applyTemplate = (template, data) => {
      const templateString = JSON.stringify(template);
      const replaced = templateString.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key) => {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
          return escapeForJson(data[key]);
        }
        return '';
      });
      return JSON.parse(replaced);
    };

    // 婵犵數濮伴崹鐓庘枖濞戞埃鍋撳鐓庢珝妤犵偛鍟换婵嬪磼濡や緡娼旈梻浣稿閸嬪棝宕板鍥潟闁哄秲鍔嬬换鍡樸亜閺嶎煈娈斿褍寮剁换?
    if (config.WEBHOOK_TEMPLATE) {
      try {
        const template = JSON.parse(config.WEBHOOK_TEMPLATE);
        requestBody = applyTemplate(template, templateData);
      } catch (error) {
        console.warn('[Webhook闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倹銇?濠电姷鏁搁崑鐐哄垂閻㈠憡鍋嬪┑鐘插暙椤曢亶鏌涘☉鍗炲福闁绘梻鍘ч悞娲煕閹般劍娅囬柛鎴節濮婃椽宕崟顓夈倝鏌涘Ο鐘叉噺椤洟鏌ㄩ悢鍝勑ｉ柣鎾卞劜缁绘盯宕卞Ο杞板垔闂佹悶鍊栭悧鐘诲蓟閵娿儮妲堟俊顖欒濞堫厽绻濋悽闈涗粶婵炲樊鍙冮獮鍐╃鐎ｎ€晠鏌嶉崫鍕殭缂佹绻濋弻锝夋偐闁秵顎栭梺绋匡攻閻楃娀骞冭缁瑥鈻庨幆褎顓?);
        requestBody = {
          title,
          content,
          tags: tagsArray,
          tagsLine,
          timestamp,
          message: formattedMessage
        };
      }
    } else {
      requestBody = {
        title,
        content,
        tags: tagsArray,
        tagsLine,
        timestamp,
        message: formattedMessage
      };
    }

    const response = await fetch(config.WEBHOOK_URL, {
      method: config.WEBHOOK_METHOD || 'POST',
      headers: headers,
      body: JSON.stringify(requestBody)
    });

    const result = await response.text();
    console.log('[Webhook闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倹銇?闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絽鍔甸柛蹇撶灱缁辨帡顢欓崫鍕潎閻?', response.status, result);
    return response.ok;
  } catch (error) {
    console.error('[Webhook闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倹銇?闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭剁紒鎰閺屽秷顧侀柛鎾磋壘椤繈濡搁埡鍌氫簵闂佹枼鏅涢崯顐ゆ閻愬搫绾ч柛顐亜娴滎垳鎮?', error);
    return false;
  }
}

// 婵犵數鍋炲娆撳触鐎ｎ喗鏅梺璇查閻忔岸鎮￠敓鐘茶摕闁告侗鍙庡鈺呭级閸碍娅呯€殿喓鍔戝娲川婵犲倸顫岄梺鐟板暱闁帮綁銆佸▎鎾崇疀闁哄鐏濋崬銊╂⒑缂佹ɑ灏繛鎾棑濞戠敻鍩€?
function resolveReminderSetting(subscription) {
  const defaultDays = subscription && subscription.reminderDays !== undefined ? Number(subscription.reminderDays) : 7;
  let unit = subscription && subscription.reminderUnit === 'hour' ? 'hour' : 'day';

  let value;
  if (unit === 'hour') {
    if (subscription && subscription.reminderValue !== undefined && subscription.reminderValue !== null && !isNaN(Number(subscription.reminderValue))) {
      value = Number(subscription.reminderValue);
    } else if (subscription && subscription.reminderHours !== undefined && subscription.reminderHours !== null && !isNaN(Number(subscription.reminderHours))) {
      value = Number(subscription.reminderHours);
    } else {
      value = 0;
    }
  } else {
    if (subscription && subscription.reminderValue !== undefined && subscription.reminderValue !== null && !isNaN(Number(subscription.reminderValue))) {
      value = Number(subscription.reminderValue);
    } else if (!isNaN(defaultDays)) {
      value = Number(defaultDays);
    } else {
      value = 7;
    }
  }

  if (value < 0 || isNaN(value)) {
    value = 0;
  }

  return { unit, value };
}

function shouldTriggerReminder(reminder, daysDiff, hoursDiff) {
  if (!reminder) {
    return false;
  }
  if (reminder.unit === 'hour') {
    if (reminder.value === 0) {
      return hoursDiff >= 0 && hoursDiff < 1;
    }
    return hoursDiff >= 0 && hoursDiff <= reminder.value;
  }
  if (reminder.value === 0) {
    return daysDiff === 0;
  }
  return daysDiff >= 0 && daysDiff <= reminder.value;
}

function formatNotificationContent(subscriptions, config) {
  const showLunar = config.SHOW_LUNAR === true;
  const timezone = config?.TIMEZONE || 'UTC';
  let content = '';

  for (const sub of subscriptions) {
    const typeText = sub.customType || '闂傚倷鑳堕…鍫㈡崲閹存繐鑰块柛锔诲幖閸?;
    const periodText = (sub.periodValue && sub.periodUnit) ? `(闂傚倷绀侀幉锛勭矙韫囨稑绀夌€广儱鎷戦懓? ${sub.periodValue} ${ { day: '婵?, month: '闂?, year: '濠? }[sub.periodUnit] || sub.periodUnit})` : '';
    const categoryText = sub.category ? sub.category : '闂傚倷绀侀幖顐︽偋濠婂嫮顩叉繝濠傜墕閸ㄥ倿骞栨潏鍓ф偧閻?;
    const reminderSetting = resolveReminderSetting(sub);

    // 闂傚倷绀侀幖顐ょ矓閸洖鍌ㄧ憸蹇撐ｉ幇鐗堟櫢闁绘灏欓ˇ閬嶆⒑閸濆嫯鐧侀柛鎰典簻鐢捇姊绘担鍛婃儓闁绘绻樺畷浼村箛椤戔晜鐩崺锟犲川椤撶偟褰夐梻浣虹帛濞叉牠宕愰懡銈囩焼闁告洦鍊嬭ぐ鎺撴櫜闁割偆鍠撻妴濠囨⒑鏉炰即妾烽柛濠冪箞閻涱喖顓兼径濠勫姦濡炪倖甯掔€氼參鎮炵拠宸唵閻犺桨璀﹂崕鎰亜锜婚崶銊у幈闂佸搫绋侀崑鍕儍閹寸姷纾?
    const expiryDateObj = new Date(sub.expiryDate);
    const formattedExpiryDate = formatTimeInTimezone(expiryDateObj, timezone, 'date');
    
    // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲缂侇偄绉归弻鏇熷緞濞戙垺顎嶉梺?
    let lunarExpiryText = '';
    if (showLunar) {
      const lunarExpiry = lunarCalendar.solar2lunar(expiryDateObj.getFullYear(), expiryDateObj.getMonth() + 1, expiryDateObj.getDate());
      lunarExpiryText = lunarExpiry ? `
闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲缂侇偄绉归弻鏇熷緞濞戙垺顎嶉梺? ${lunarExpiry.fullStr}` : '';
    }

    // 闂傚倷鑳剁划顖炩€﹂崼銉ユ槬闁哄稁鍘奸悞鍨亜閹达絾纭舵い锔肩畵閺岀喖鎽庨崒姘ギ閻庤娲樺畝鎼佸箖瑜斿畷濂告偄妞嬪骸濮遍梻鍌欑閹碱偊宕锔藉亯闁绘挸瀹?
    let statusText = '';
    let statusEmoji = '';
    if (sub.daysRemaining === 0) {
      statusEmoji = '闂傚倷绀侀悿鍥р枖閺囩喎鍨旈悗闈涙憸缁?;
      statusText = '婵犵數鍋涢顓熸叏閹绢喗鏅濋柕鍫濐槸妗呮繝銏ｅ煐閸旀洜绮堥崱娑欑厽婵°倐鍋撻柣妤€锕畷娲磼閻愬鍙?;
    } else if (sub.daysRemaining < 0) {
      statusEmoji = '濠碘槅鍋撶徊浠嬪疮椤栫偞鍎?;
      statusText = `闂佽姘﹂～澶愭偤閺囩姳鐒婃い蹇撴瀹曟煡鏌涢幇闈涙灈閻?${Math.abs(sub.daysRemaining)} 婵犵數濮伴崹鑲╃礄娴兼潙绀?
    } else {
      statusEmoji = '濠碘槅鍋撶徊浠嬪疮椤栫偛绠?;
      statusText = `闂備浇顕х换鎰崲閹邦儵娑樜旈埀顒勬晝?${sub.daysRemaining} 婵犵數濮伴崹褰掓倶閸儱鐤炬繛鎴欏灩缁犳牗淇婇妶鍛櫣缂佲偓閸℃稒鐓熸俊銈傚亾闁绘锕畷鐑樼┍?
    }

    const reminderSuffix = reminderSetting.value === 0
      ? '闂傚倷鐒︾€笛呯矙閹达附鍋嬮柛娑卞灠閸ㄦ繈骞栧ǎ顒€濡肩紒鈧崱娑欑厽婵°倐鍋撻柣妤€锕畷娲磼閻愬鍘搁梺鍛婂姦閸樺ジ鎮￠幇顔藉枑濡鑳剁粣鏃堟煛鐏炵瓔鍎旀鐐村浮閹瑩鎮藉▓鎸幮?
      : (reminderSetting.unit === 'hour' ? '闂傚倷鐒︾€笛呯矙閹达附鍋嬮柛鈩冪⊕閸庡秵銇勯幒鎴濐仼缂侇偄绉归弻娑㈠箻閼碱剛鐛㈤梺缁樼⊕閹瑰洭寮婚悢铏圭＜婵☆垰鎼～鎺楁⒑閸濄儱鏋庢い鎴濐樀瀵? : '');
    const reminderText = reminderSetting.unit === 'hour'
      ? `闂傚倷绀佸﹢杈╁垝椤栫偛绀夋繛鍡樻尭閻ゎ噣鎮楅敐搴″濡炶濞婇弻鈥愁吋鎼粹€茬凹濠? 闂傚倷绀佸﹢杈╁垝椤栫偛绀夐柡鍥╁枑濞?${reminderSetting.value} 闂備浇顕х换鎰崲閹邦喗宕查柟瀛樼箥濞?{reminderSuffix}`
      : `闂傚倷绀佸﹢杈╁垝椤栫偛绀夋繛鍡樻尭閻ゎ噣鎮楅敐搴″濡炶濞婇弻鈥愁吋鎼粹€茬凹濠? 闂傚倷绀佸﹢杈╁垝椤栫偛绀夐柡鍥╁枑濞?${reminderSetting.value} 婵?{reminderSuffix}`;

    // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎缂侇偄绉归弻鏇熷緞閸繂濮庨梺绉嗗喛鍔熺紒杈ㄥ浮椤㈡洟濡烽鍏碱唲闂備浇顕уù鐑藉礂濡櫣鏆︽い蹇撳閺嗗棝鏌涢幇鈺佸妞ゆ柨娲娲川婵犲啰鍘介梺鍛婃煥闁帮綁骞冮懞銉х瘈婵﹩鍓欓悵姗€姊虹紒妯荤叆闁圭⒈鍋嗛悷褔姊?
    const calendarType = sub.useLunar ? '闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸? : '闂傚倷鑳堕…鍫澝瑰璺虹婵炲棗娴氶崯?;
    const autoRenewText = sub.autoRenew ? '闂? : '闂?;

    // 闂傚倷绀侀幖顐︻敄閸涱垪鍋撳鐓庡缂佽鲸鎹囬獮妯兼嫚閹绘帒鏁ら梻浣虹帛閹哥霉妞嬪孩鍏滈柍褜鍓熷娲川婵犲嫬顫ч梺缁橆殕缁矂鍩㈤幘璇茬闁挎梻鏅崝闈涒攽椤旂瓔鐒惧ù婊庡墴瀹曪綁鍩€椤掑嫭鈷戦柛娑橈工婵洭鏌熼崘鏌ュ弰妞?
    const subscriptionContent = `${statusEmoji} **${sub.name}**
闂傚倷绀侀幉锛勬暜閻愬瓨娅犳俊銈傚亾闁挎洏鍨介弫鎾绘偐閼碱剛娼夐梻渚€娼ч¨鈧梻鍕瀹? ${formattedExpiryDate}${lunarExpiryText}
${reminderText}
闂傚倷绀侀幉锛勬暜閻愬瓨娅犳俊銈傚亾闁挎洏鍨介弫鎾绘偐閸愯弓姹楅梻浣哄帶閹芥粓銆傛禒瀣；? ${statusText}`;

    // 濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸欏繘鏌ｉ幇顓熺稇缂佸墎鍋ら弻娑㈠Ψ閿濆懎顬夐梺?
    let finalContent = sub.notes ? 
      subscriptionContent + `\n婵犵數濮伴崹鐓庘枖濞戞◤娲晝閸屾碍鐎? ${sub.notes}` : 
      subscriptionContent;

    content += finalContent + '\n\n';
  }

  // 濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸欏繘鏌ｉ幇顒佹儓闁活厽顨婇弻鐔告綇閹规劕鎮呴梺绋款儐閹稿骞忛崨顖涘枂闁告洖鐏氳ⅶ闂傚倸鍊搁崐鎼佸磹閻熼偊鐒芥繛鍡樻尭缁狀垰霉閸忓吋缍戠紒顐㈢Ч閹綊宕崟顒佸創闂傚倸鎳忛敋閼挎劙鏌涢妷顖滃埌濠⒀勫絻闇?
  const currentTime = formatTimeInTimezone(new Date(), timezone, 'datetime');
  content += `闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭堕柛鏂跨У娣囧﹪鎮欓幓鎺嗗亾閸噮娼? ${currentTime}\n闂佽崵鍠愮划搴㈡櫠濡ゅ懎绠伴柛娑橈攻濞呯娀鏌ｅΟ娆惧殭缂侇偄绉归幃褰掑传閸曨剚鍎撻梻? ${formatTimezoneDisplay(timezone)}`;

  return content;
}

async function sendNotificationToAllChannels(title, commonContent, config, logPrefix = '[闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋掑Σ?, options = {}) {
  const metadata = options.metadata || {};
    if (!config.ENABLED_NOTIFIERS || config.ENABLED_NOTIFIERS.length === 0) {
        console.log(`${logPrefix} 闂傚倷绀侀幖顐︽偋濠婂嫮顩叉繝濠傜墕缁犳岸骞栧ǎ顒€濡介柛瀣ㄥ姂閺屾洘绻涢崹顔瑰亾閺嵮呮殾闁圭粯宕¤ぐ鎺撴櫜闁糕剝顭囬ˇ浼存⒑闁偛鑻晶顖涙叏濡濮傞柟顕嗙節閸ㄩ箖鎮欑憴锝呬壕闁圭儤顨嗛崑鎰版偣娴ｇ鏆辨い銉﹀哺濮婃椽妫冨☉娆樻缂?;
        return;
    }

    if (config.ENABLED_NOTIFIERS.includes('telegram')) {
        const telegramContent = `*${title}*\n\n${commonContent}`;
        const success = await sendTelegramNotification(telegramContent, config);
        console.log(`${logPrefix} 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭堕柣锝囨附legram闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸?${success ? '闂傚倷鑳堕幊鎾绘偤閵娾晛绀夐柡鍥╁枑閸? : '婵犵數濮伴崹娲磿閼测晛鍨濋柛鎾楀嫬鏋?}`);
    }
    if (config.ENABLED_NOTIFIERS.includes('webhook')) {
        const webhookContent = commonContent.replace(/(\**|\*|##|#|`)/g, '');
        const success = await sendWebhookNotification(title, webhookContent, config, metadata);
        console.log(`${logPrefix} 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭堕柣锝囩倰bhook闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸?${success ? '闂傚倷鑳堕幊鎾绘偤閵娾晛绀夐柡鍥╁枑閸? : '婵犵數濮伴崹娲磿閼测晛鍨濋柛鎾楀嫬鏋?}`);
    }
    if (config.ENABLED_NOTIFIERS.includes('email')) {
        const emailContent = commonContent.replace(/(\**|\*|##|#|`)/g, '');
        const success = await sendEmailNotification(title, emailContent, config);
        console.log(`${logPrefix} 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭剁紒鎰閺屾稓鈧綆鍋嗘晶顒傜磼閸屾稑娴€规洖銈稿鏉懳旈埀顒佺閻愵剚鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕 ${success ? '闂傚倷鑳堕幊鎾绘偤閵娾晛绀夐柡鍥╁枑閸? : '婵犵數濮伴崹娲磿閼测晛鍨濋柛鎾楀嫬鏋?}`);
    }
    if (config.ENABLED_NOTIFIERS.includes('dingtalk')) {
        const dingtalkContent = commonContent.replace(/(\*\*|\*|##|#|`)/g, '');
        const success = await sendDingTalkNotification(title, dingtalkContent, config);
        console.log(`${logPrefix} 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭剁紒鎰閺岀喖寮搁鈶╁亾濠靛钃熼柨鏃囨缁剁偤鏌熼懜顒€濡煎ù婊呭亾閹便劌螣婢剁鎯堥梺鍛婄憿閸?${success ? '闂傚倷鑳堕幊鎾绘偤閵娾晛绀夐柡鍥╁枑閸? : '婵犵數濮伴崹娲磿閼测晛鍨濋柛鎾楀嫬鏋?}`);
    }
}

async function sendTelegramNotification(message, config) {
  try {
    if (!config.TG_BOT_TOKEN || !config.TG_CHAT_ID) {
      console.error('[Telegram] 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈤悗姘槹閵囧嫯绠涢幘璺侯暫闁汇埄鍨扮壕顓犳閹捐绀冮柟顖嗗嫮褰茬紓鍌欐祰妞村摜鎹㈤崟顓燁潟闁规崘顕ф导鐘绘煕閺囥劌骞楅柣锔界獋ot Token闂傚倷鑳堕幊鎾绘偤閵娿儯鈧帞缂撻·顪?ID');
      return false;
    }

    console.log('[Telegram] 闂佽瀛╅鏍窗閹烘纾婚柟鐐灱閺€鑺ャ亜閺冨倵鎷￠柛搴＄箳閹叉悂寮堕崹顔瑰亾閸ф钃熼柛娑卞枤閻熷綊鏌嶈閸撶喖宕洪埀顒併亜閹哄秶鍔嶉柣銊﹀灴閺岋綁骞欓崟顓犵槇閻?Chat ID: ' + config.TG_CHAT_ID);

    const url = 'https://api.telegram.org/bot' + config.TG_BOT_TOKEN + '/sendMessage';
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: config.TG_CHAT_ID,
        text: message,
        parse_mode: 'Markdown'
      })
    });

    const result = await response.json();
    console.log('[Telegram] 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絽鍔甸柛蹇撶灱缁辨帡顢欓崫鍕潎閻?', result);
    return result.ok;
  } catch (error) {
    console.error('[Telegram] 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭剁紒鎰閺屽秷顧侀柛鎾磋壘椤繈濡搁埡鍌氫簵闂佹枼鏅涢崯顐ゆ閻愬搫绾ч柛顐亜娴滎垳鎮?', error);
    return false;
  }
}

async function sendDingTalkNotification(title, content, config) {
  try {
    if (!config.DINGTALK_ACCESS_TOKEN || !config.DINGTALK_SECRET) {
      console.error('[闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︿即鎮炵紒妯诲弿婵☆垰銇橀崥顐︽煕濞嗗苯浜綸 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈤悗姘槹閵囧嫯绠涢幘璺侯暫闁汇埄鍨扮壕顓犳閹捐绀冮柟顖嗗嫮褰茬紓鍌欐祰妞村摜鎹㈤崟顓燁潟闁规崘顕ф导鐘绘煕閺囥劌骞楅柣锔界炕oken闂傚倷鑳堕幊鎾绘偤閵娿儻鑰挎い褏甯猺et');
      return false;
    }

    const timestamp = Date.now().toString();
    const secret = config.DINGTALK_SECRET;
    const stringToSign = `${timestamp}\n${secret}`;

    const encoder = new TextEncoder();
    const keyData = encoder.encode(secret);
    const key = await crypto.subtle.importKey("raw", keyData, {name: "HMAC", hash: "SHA-256"}, false, ["sign"]);
    const signatureBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(stringToSign));
    const signatureBase64 = btoa(String.fromCharCode(...new Uint8Array(signatureBuffer)));
    const sign = encodeURIComponent(signatureBase64);

    const host = (config.DINGTALK_HOST || 'https://oapi.dingtalk.com').replace(/\/+$/, '');
    const url = `${host}/robot/send?access_token=${config.DINGTALK_ACCESS_TOKEN}&timestamp=${timestamp}&sign=${sign}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        msgtype: 'text',
        text: { content: `闂?{title}闂傚倷绶氬褍螞濞嗘挸鐭楁慨?{content}` },
        at: { isAtAll: false }
      })
    });

    const result = await response.json();
    console.log('[闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︿即鎮炵紒妯诲弿婵☆垰銇橀崥顐︽煕濞嗗苯浜綸 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絽鍔甸柛蹇撶灱缁辨帡顢欓崫鍕潎閻?', result);
    return result.errcode === 0;
  } catch (error) {
    console.error('[闂傚倸鍊峰ù鍥涢崟顖€鍥偨缁嬭法顔嗛梺闈涚墕椤︿即鎮炵紒妯诲弿婵☆垰銇橀崥顐︽煕濞嗗苯浜綸 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭剁紒鎰閺屽秷顧侀柛鎾磋壘椤繈濡搁埡鍌氫簵闂佹枼鏅涢崯顐ゆ閻愬搫绾ч柛顐亜娴滎垳鎮?', error);
    return false;
  }
}

async function sendEmailNotification(title, content, config) {
  try {
    if (!config.RESEND_API_KEY || !config.EMAIL_FROM || !config.EMAIL_TO) {
      console.error('[闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕] 闂傚倸鍊风欢锟犲磻閸涱収娼╅柕濞炬櫆閸嬪倿鏌ㄩ悢鍝勑㈤悗姘槹閵囧嫯绠涢幘璺侯暫闁汇埄鍨扮壕顓犳閹捐绀冮柟顖嗗嫮褰茬紓鍌欐祰妞村摜鎹㈤崟顓燁潟闁规崘顕ф导鐘绘煕閺囥劌骞楅柣锔界矒濡懘顢曢姀鈩冩倷闂佺娅曢幑鍥Υ閸涘瓨鏅濋柛灞炬皑閻撴垿姊虹粙鎸庢拱缂佸甯掗埢?);
      return false;
    }

    const recipients = config.EMAIL_TO.split(',').map(e => e.trim()).filter(e => e);
    if (recipients.length === 0) {
      console.error('[闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕] 濠电姷鏁搁崑娑欏緞閸ヮ剙绀堟繝闈涙４閼板灝銆掑锝呬壕閻庢鍠栭悘姘嚗閸曨厸鍋撻敐搴′簼闁绘繐绻濆鍝勑ч崶褍顬堥柣搴㈠嚬閸欏啫顕ｉ銈嗗枂闁告洦鍙庡ù鍕⒑閸濆嫮澧曢柣蹇斿哺閹洦绂掔€ｎ偆鍘遍梺鎸庢婵倗娆㈤崣澶岀?);
      return false;
    }
    console.log('[闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕] 闂佽瀛╅鏍窗閹烘纾婚柟鐐灱閺€鑺ャ亜閺冨倵鎷￠柛搴＄箳閹叉悂寮堕崹顔瑰亾閸ф钃熼柛娑卞枤閻熷綊鏌嶈閸撶喎鐣烽幋锕€鍐€闁靛ě灞剧カ闂佽崵濮撮幖顐﹀箹椤愶附鍋? ' + recipients.join(', '));

    // 闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹绻涢崱娆戞綒ML闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏇犵矆閸愵喗鐓曟繛鎴濆船瀵箖鏌?
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5; }
        .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px 20px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 24px; }
        .content { padding: 30px 20px; }
        .content h2 { color: #333; margin-top: 0; }
        .content p { color: #666; line-height: 1.6; margin: 16px 0; }
        .footer { background-color: #f8f9fa; padding: 20px; text-align: center; color: #666; font-size: 14px; }
        .highlight { background-color: #e3f2fd; padding: 15px; border-radius: 8px; margin: 20px 0; }
        .button { display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>濠碘槅鍋撶徊浠嬪疮椤栫偛绠?${title}</h1>
        </div>
        <div class="content">
            <div class="highlight">
                ${content.replace(/\n/g, '<br>')}
            </div>
            <p>濠电姵顔栭崰妤冪紦閸ф纾规繝闈涱儏绾惧鏌″鍐ㄥ妞も晝鍏橀弻娑㈠箻閼碱剙濡介梺鍝勬婵炩偓闁诡喛顫夐幏鍛存濞戞矮绱欐繝纰樺墲瑜板啰鈧凹鍠氶崚鎺撶節濮橆厽娅栭梺鍛婃处閸撴瑩鍩€椤掑倸浠х紒杈ㄥ浮椤㈡稑鈹戦崱妤佸劒缂傚倷绶￠崰妤€顪冩禒瀣疇婵炴垯鍩勯弫鍌炴煕閺囥劌鈧絽螖閸涱喚鍘卞┑鐐叉閸旀洟鎮橀幘顔界厓鐟滄粓宕楀☉姘偨闁靛牆娲﹂～鏇熺節闂堟稓澧涢悗姘皑閳ь剛鎳撶€氼厼顭垮鈧獮鎰板Χ婢跺鍘搁梺鍛婂姦閸樼晫娑甸悙顑句簻闁挎棁顫夊▍濠囨煙椤旇偐鍩ｇ€规洖宕埢搴ㄥ箛椤斿搫浠滈梻鍌欒兌椤牏鎹㈤幇鐗堝仾闁搞儺鍓﹂弫鍥╂喐閻楀牆绗氶柍閿嬫崌閺屾稑鈽夐崡鐐差潾闂佹眹鍔嶉崹鍧楀蓟濞戙垹妫橀柛娑卞枛椤ユ劙鏌?/p>
        </div>
        <div class="footer">
            <p>闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鎾跺С缁楀姊洪幐搴ｂ槈閻庢凹鍙冨畷鎰版倷閻㈢數锛滃銈嗙墬缁诲倿宕ラ崷顓犵＜?| 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭堕柛鏂跨У娣囧﹪鎮欓幓鎺嗗亾閸噮娼? ${formatTimeInTimezone(new Date(), config?.TIMEZONE || 'UTC', 'datetime')}</p>
        </div>
    </div>
</body>
</html>`;

    const fromEmail = config.EMAIL_FROM_NAME ?
      `${config.EMAIL_FROM_NAME} <${config.EMAIL_FROM}>` :
      config.EMAIL_FROM;

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: recipients,
        subject: title,
        html: htmlContent,
        text: content // 缂傚倸鍊烽懗鍫曟惞鎼淬劌鍨傞梺顒€绉撮崙鐘绘煕閹伴潧鏋涢悗姘槹閵囧嫰骞掗崱妞惧婵＄偑鍊х€靛矂宕滈悢鐓庣畺?
      })
    });

    const result = await response.json();
    console.log('[闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕] 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絽鍔甸柛蹇撶灱缁辨帡顢欓崫鍕潎閻?', response.status, result);

    if (response.ok && result.id) {
      console.log('[闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕] 闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏇㈡儗濡ゅ懏鐓欓弶鍫熷礃閸氬倿鏌涚€ｎ偅灏伴柟宄版嚇閹兘骞嶉缁樻崳闂傚倷绀侀幉鈥愁潖婵犳艾闂柨鏃傚亾椤洘绻濇繝鍕菇:', result.id);
      return true;
    } else {
      console.error('[闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕] 闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏇㈡儗濡ゅ懏鐓欓弶鍫熷礃閸氬倿鏌涚€ｎ偅灏伴柟宄版嚇楠炴牠鎮欓悧鍫熺窔闂?', result);
      return false;
    }
  } catch (error) {
    console.error('[闂傚倸鍊风欢锟犲矗鎼淬劌绐楅柡鍥╁亹閺嬪酣鏌曡箛瀣偓鏍倿缂佹ɑ鍙忔俊顖氥仒閸氼偊鏌涘▎灞戒壕] 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭剁紒鎰閺屾稓鈧綆鍋嗘晶顒傜磼閸屾稑绗ч柟鐟板楠炰線骞掑鍡樼窔闂?', error);
    return false;
  }
}

async function sendNotification(title, content, description, config) {
  return await sendTelegramNotification(content, config);
}

// 4. 婵犵數鍎戠徊钘壝归崒鐐茬獥婵°倕鎳庨弸渚€鏌ゅù瀣澒闁稿鎸鹃幉鎾礋椤撗勬婵犵绱曢崑娑㈠磹閸︻厾鐭夐柟鐑樻⒐鐎氭岸鏌熺紒妯轰刊婵?checkExpiringSubscriptions闂傚倷鐒︾€笛呯矙閹达箑瀚夋い鎺戝閺嬩焦銇勯弴妤€浜惧Δ鐘靛仦閸旀牠骞忛崨顖滅煓闁圭瀛╅锕傛⒒娴ｅ憡鍟為柨姘繆椤愶綆娈滄鐐诧躬瀹曞崬鈽夊Ο铏瑰綁闂備胶绮Λ渚€顢氳閳绘挻瀵肩€涙鍘遍梺鍝勫€介褎淇婇崸妤佺厽闁靛骏绲介崥褰掓煙瀹勯偊鍎斿┑顔瑰亾闂佺粯锚閸熷潡顢旈鐐粹拺闁告稑锕ゆ慨鍫㈢磼椤旇壈瀚版い鏂跨箲缁绘繂顫濋鍌ゅ斀闂備礁婀辨晶妤€顭垮鈧?
async function checkExpiringSubscriptions(env) {
  try {
    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || 'UTC';
    const currentTime = getCurrentTimeInTimezone(timezone);
    
    // 缂傚倸鍊搁崐鐑芥嚄閸洖绐楃€广儱娲ㄩ崡姘舵倵闂堟稒鍟炲┑顖氥偢閺屻劌鈽夊Ο渚紑闂佸搫妫崜娑㈠箟閹间焦鍋嬮柛顐ゅ枎绾板秹姊洪棃娑欐悙妞わ妇鏁婚獮鍡涘礃椤旇偐顦板銈嗙墬缁嬫捇濡堕埡鍛拺缂備焦锚婵本銇勯銏╂Ц妞ゎ亜鍟村畷鎺楁倷缁瀚介梺鍝勵槸閻楀棙鏅堕悾宀€鐭嗗鑸靛姈閻撶喐銇勯顐㈠濠德ゆ缁辨帡鈥﹂幋婵嗩潻閻炴碍鐟╅弻锟犲礃閵婏箑绐涚紓浣瑰姈缁嬫垿鈥﹂崸妤€鍨傛繛鎴炵懄閻濇洟姊洪崫鍕棤闁哥姴閰ｉ、娆掔疀濞戣鲸鏅╅梺鍏肩ゴ閺呮繈鏁?
    const currentMidnight = getTimezoneMidnightTimestamp(currentTime, timezone);

    console.log(`[闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋掑Σ?闂佽瀛╅鏍窗閹烘纾婚柟鐐灱閺€鑺ャ亜閺冨倵鎷￠柛搴㈠姈閵囧嫰濡烽妷锕€娈楅悗?- 闂佽崵鍠愮划搴㈡櫠濡ゅ懎绠伴柛娑橈攻濞呯娀鏌ｅΟ娆惧殭缂侇偄绉归弻娑㈩敃閿濆棛顦ㄩ梺? ${currentTime.toISOString()} (${timezone})`);

    // --- 濠电姷顣藉Σ鍛村磻閳ь剟鏌涚€ｎ偅宕岄柡宀嬬磿娴狅妇鎷犻幓鎺戭潛缂傚倸鍊哥粔鎾敄婢跺﹦鏆︽繝濠傚枤閸氬鏌涘☉鍗炵仭闁伙附鎹囧娲传閸曨偅娈洪梺绯曟櫆閻楁洖宓勯梺褰掓？缁€浣烘喆閿曞倹鐓ラ柡鍥殔娴滈箖姊洪崨濞氭垿宕硅ぐ鎺戠閻庯綆鍓涢惌娆撴煕椤垵鏋ょ€光偓濞戙垺鈷掑〒姘搐娴滄绱掗懜闈涘摵闁糕斁鍋撳銈嗗笂閻掞箓鎯冮幋锔界厽?---
    const rawNotificationHours = Array.isArray(config.NOTIFICATION_HOURS) ? config.NOTIFICATION_HOURS : [];
    const normalizedNotificationHours = rawNotificationHours
      .map(value => String(value).trim())
      .filter(value => value.length > 0)
      .map(value => value === '*' ? '*' : value.toUpperCase() === 'ALL' ? 'ALL' : value.padStart(2, '0'));
    
    const allowAllHours = normalizedNotificationHours.includes('*') || normalizedNotificationHours.includes('ALL');
    const hourFormatter = new Intl.DateTimeFormat('en-US', { timeZone: timezone, hour12: false, hour: '2-digit' });
    const currentHour = hourFormatter.format(currentTime);
    const shouldNotifyThisHour = allowAllHours || normalizedNotificationHours.length === 0 || normalizedNotificationHours.includes(currentHour);

    const subscriptions = await getAllSubscriptions(env);
    const expiringSubscriptions = [];
    const updatedSubscriptions = [];
    let hasUpdates = false;

    for (const subscription of subscriptions) {
      // 1. 闂備浇宕垫慨鎾箹椤愶附鍋柛銉㈡櫆瀹曟煡鏌涢幇闈涙灈閻庢艾顦伴妵鍕疀閹炬剚浠鹃梺绋垮閻熲晠寮婚敐澶涚稏妞ゆ巻鍋撳┑鈩冨缁绘盯宕奸悢椋庝患闂佺懓鍢查澶嬫叏閳ь剟鏌曢崼婵囷紞婵?
      if (subscription.isActive === false) {
        continue;
      }

      const reminderSetting = resolveReminderSetting(subscription);
      
      // 闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晠鏌￠崟顐ょ疄濞存粌缍婇弻鐔煎箚瑜嶉弳杈ㄣ亜閵堝懏鍤囬柡灞剧洴楠炴﹢顢涘☉娆戝絻缂傚倸鍊哥粔鐢稿垂閸噮鍤曟い鏇楀亾鐎规洖銈稿鎾偆閸屾粌鎯為梻鍌欑劍鐎笛呯矙閹达附鍋嬮柛鈩冪⊕閸嬪嫰鏌嶈閸撴盯鎯€椤忓牜鏁囨繛鎴灻兼竟鏇㈡⒑閼姐倕小缂佽翰鍊楀Σ鎰板即閵忊€充患婵犵數濮电喊宥夊疾?
      let expiryDate = new Date(subscription.expiryDate);
      
      // 婵犵數鍋為崹鍫曞箲娴ｅ壊娴栭柕濞у棗小闂佽法鍠撴慨瀵哥矆閸曨垱鐓曢柍鈺佸暟閹插潡鏌嶈閸撴岸鈥﹂崶顒€绠悗锝庡枟閺咁剟鏌涢弴銊ュ箺婵?daysDiff闂傚倷鐒︾€笛呯矙閹达附鍎楅柛灞惧搸閳ь剚甯″畷婊勬媴閻熺増姣囧┑鐐舵彧缁茶棄锕㈡潏銊х彾鐎光偓閸曨剛鍘甸柣鐘叉礌閳ь剝娅曢悘鍫ユ⒑閸濄儱鏋戦柨鏇樺灩閻ｇ兘濮€閵堝懎鑰垮┑鈽嗗灥濞咃絾绂掗幇鐗堚拺缂佸瀵х粋瀣煕閹惧鎳冩い鏂跨箲缁绘繂顫濋鐐搭吘闁诲海鎳撶€氼厼顭垮Ο鐓庣筏?闂傚倸鍊风欢锟犲磻閸涱厙锝夊箳閺冣偓椤愯姤銇勯幇鍓佹偧闁崇粯鏌ㄩ埞鎴︽偐閹绘帩浠鹃梺浼欑秮娴滃爼寮诲☉妯滄棃鍩€椤掑嫭鍋嬮柛鈩冩€犻妸锔剧懝闁逞屽墮椤曪綁顢氶埀顒€鐣锋總绋垮嵆闁绘洖鍊婚崥?
      let expiryMidnight;
      if (subscription.useLunar) {
        const lunar = lunarCalendar.solar2lunar(expiryDate.getFullYear(), expiryDate.getMonth() + 1, expiryDate.getDate());
    if(lunar) {
         const solar = lunarBiz.lunar2solar(lunar);
         const lunarDate = new Date(solar.year, solar.month - 1, solar.day);
         expiryMidnight = getTimezoneMidnightTimestamp(lunarDate, timezone);
    } else {
         expiryMidnight = getTimezoneMidnightTimestamp(expiryDate, timezone);
    }
} else {
    expiryMidnight = getTimezoneMidnightTimestamp(expiryDate, timezone);
}

// 1. 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔荤暗濞存粌缍婇弻鐔煎箚瑜嶉弳杈ㄣ亜閵堝懏鍤囬柡宀嬬節瀹曟﹢濡歌閻撶喎鈹戦埥鍡椾簻婵炵》绻濋獮?UTC 闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲濞戙垹閿ゆ俊銈傚亾缂?
const nowTs = currentTime.getTime();

const tzOffset = getTimezoneOffset(timezone); 
// 婵犵數鍎戠徊钘壝归崒鐐茬獥婵°倕鎷嬮弫鍡樼節婵犲倻澧曢悷娆欑畵楠炴牗娼忛崜褏蓱闂佷紮缍佹禍鍫曞蓟濞戙垹绠抽柡鍌涱儥閺嗩厼鈹戦悩顐壕闂佽法鍠撴慨瀵哥尵瀹ュ鐓曟い鎰剁稻缁€鍐煥?= 闂傚倷绀侀幉锟犫€﹂崶顒€绐楅幖鎼厜缂嶆牠鏌熼鍌滃灴C闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲?- 闂傚倷绀侀幖顐﹀疮閸愭祴鏋栨繛鎴炵煯閻掑﹥銇勯弽顐粶缁炬儳顭烽悡顐﹀炊閵婏箓鏆遍梺鍐叉惈閸熲晠鎮炴繝鍥╁彄闁搞儯鍔嶉埛鎰亜?
const adjustedExpiryTime = expiryDate.getTime() - (tzOffset * MS_PER_HOUR);

let daysDiff = Math.round((expiryMidnight - currentMidnight) / MS_PER_DAY);
// 婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎殿噮鍋婃俊鍫曞幢濞嗗本鏁垫俊鐐€栧濠氭偤閺冨牆绀夐柍褜鍓熷娲川婵犲懎顥濆┑鐐存綑閸㈡煡鍩㈤幘璇茬闁挎洍鍋撶紒顐㈢Ч閺屾盯顢曢敐鍡欘槰闂佹寧绋撻崰鏍箖鐟欏嫮鐟瑰┑鐘插閿涚喖姊烘导娆戠К妞ゆ泦鍥舵晩闊洦渚楅弫濠囨倶韫囨梻澧ù?
let diffMs = adjustedExpiryTime - currentTime.getTime(); 
let diffHours = diffMs / MS_PER_HOUR;

      // ==========================================
      // 闂傚倷绀侀幖顐ょ矓閸洍鈧箓宕奸姀銏㈠婵°倧绲介崯顖炴倿婵犳碍鐓涢柛鏇ㄥ亞缁犳娊鎮介姘棦闁哄被鍔岄埥澶娾枎鎼存繂顒㈤梻浣规偠閸婃牜鍒掗幘宕囨殾婵犻潧顑呮儫閻熸粌绻樺顐ｃ偅閸愨晛浠梺褰掑亰閸犳宕甸埀顒€顪冮妶蹇氬悅闁哄懐濞€楠?
      // ==========================================
      if (daysDiff < 0 && subscription.periodValue && subscription.periodUnit && subscription.autoRenew !== false) {
        console.log(`[闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋掑Σ?闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級?"${subscription.name}" 闂佽姘﹂～澶愭偤閺囩姳鐒婃い蹇撴瀹曟煡鏌涢幇闈涙灈閻?(${daysDiff}婵?闂傚倷鐒︾€笛呯矙閹达附鍤愭い鏍仜闂傤垱銇勯弽銊р槈缂佸墎鍋ら弻娑㈠Ψ椤旇崵鐩庡┑鐐茬墔閸楁娊寮诲☉銏犳閻犲洦褰冮‖瀣⒑濮瑰洤鐏辩€规洜鏁婚獮?..`);
        
        const mode = subscription.subscriptionMode || 'cycle'; // cycle | reset
        
        // 1. 缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楅柡宥庡幗閸嬧晠鏌涢幘妤€瀚娑㈡⒑閹稿海鈽夐悗姘煎櫍瀵娊顢楅崟顒傚幈闂佸疇妗ㄩ悞锕傚箚閸儲鐓曢柨婵嗛閻忥箓鏌?(Base Point)
        // newStartDate 闂備浇顕х换鎰崲閹邦儵娑㈠籍閸屾粎顦梺鍝勫暊閸嬫挾绱掔€ｎ亶妯€闁诡喗绮岃灒闁煎鍊曠敮搴ㄦ⒒娴ｅ憡鍟炵紒瀣箻瀹曟繂顓奸崪鍐偓鍧楁煥閻斿搫校闁?闂佽瀛╅鏍窗閹烘纾婚柟鐐灱閺€鑺ャ亜閺冨倵鎷￠柛搴㈠姈娣囧﹪顢曢悢鍛婄彋閻?婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵炵偓娅呯紒鈧崱娑欑厽婵°倐鍋撻柣妤€锕ら埢鎾诲醇閺囩喓鍘甸柣鐘叉礌閳ь剝娅曢悘鍫㈢磽娴ｉ潧濮傚ù婊冪埣瀵偄顓奸崨顖涙畷闂佸憡鍔曢崯顖滄暜閳ュ磭鏆︽慨妞诲亾鐎规洘锕㈤獮鎾诲箳濠靛洨鈧偆绱撻崒娆戝妽婵☆偄绻樺畷鐟扮暦閸ヮ煈娼熷銈呯箰閹冲繒绱為崶顒佺厵閻庣數顭堟禒锔姐亜锜婚崶銊у幐闂佸憡鍔х粻鎴﹀礉濠婂嫮绡€闁逞屽墴閺佹捇鎮╁畷鍥у汲婵犵數鍋涘Λ妤€顫濋敂鐐厹闁逞屽墴濮婂宕掑顑跨敖闂侀潻缍囩紞渚€濡?
        let newStartDate;
        
        if (mode === 'reset') {
          // 濠电姷鏁搁崑娑⑺囬銏犵鐎广儱顦粈鍫澝归悡搴ｆ憼闁哄拋鍓氶幈銊ヮ潨閸℃ぞ鍑界紓浣插亾閻庯綆鈧垻鎳撻…銊╁礃閳哄﹥锛侀梻浣告惈濡寰婇悾灞藉疾濠电偞鎸婚懝楣冩晝閿斿墽鐭嗗鑸靛姈閳锋垶銇勯幇鍓佺К濠㈣锕㈤弻锝夊冀椤掆偓閻撴劗绱掗崒娑樼瑲闁诡垱妫冮弫宥夊礋椤撳浜濈换婵嬪閻樺吀閭梺鍝勬噺缁诲倿鍩?00:00 闂傚倷鑳堕幊鎾绘偤閵娾晜鍋嬮柡鍥╁Х缁€濠囨倵閿濆骸鏋涚紒鈧崼鈶╁亾楠炲灝鍔氭俊顐ｇ懇钘濈憸鏂款潖婵犳艾纾兼繛鎴炵懅缁嬪洨绱撴担浠嬪摵闁搞劌鐖奸獮鍫ュΩ瑜夐崑鎾绘晲閸涱収鏆㈢紓浣插亾濠㈣埖鍔曠痪褔鏌嶉崫鍕偓濠氬箠閸ヮ剚鐓曢柨婵嗘搐閸樺鈧?currentTime 婵犵數鍎戠徊钘壝洪敂鐐床闁告劦浜栭崑鎾诲垂椤愶絺鎷婚梺鍛婂笚鐢€崇暦濠婂棭妲烽梺?
          newStartDate = new Date(currentTime);
        } else {
          // Cycle 濠电姷顣藉Σ鍛村垂椤忓牆鐒垫い鎺嗗亾缁剧虎鍘惧☉鐢稿焵椤掑嫭鈷戦柟绋挎捣閳洜鐥弶璺ㄐ㈤摶鐐烘煏閸繃宸濈痪鎹愬Г缁绘繈妫冨☉娆愭倷婵犮垼娉涚粔鍓佹閹惧鐟归柛銉戝啩绱熺紓鍌欐祰妞村摜鎹㈤崘顏嗙焿?闂傚倷绀侀幖顐﹀船閺屻儱宸濇い鏃傚亾濞堟悂姊绘担鍛婂暈閻㈩垳鍋為弲璺何旈埀顒勬晝閵忋倖鏅搁柣妯垮皺閻?闂佽瀛╅鏍窗閹烘纾婚柟鐐灱閺€?
          newStartDate = new Date(subscription.expiryDate);
        }

        // 2. 闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晛鈹戦悩瀹犲婵☆偅锕㈤弻鐔封枔閸喗鐏嶉梺浼欑秮娴滃爼寮诲☉銏犵闁哄倹顑欓弳顓炩攽閻橆偄浜鹃梺璺ㄥ枔婵鐚?(闂佽娴烽弫濠氬磻婵犲啰顩查柣鎰瀹撲線鏌涢埄鍐噭闁稿锕㈤弻鏇熷緞閸℃ɑ鐝栫紓浣割槺閸忔﹢寮婚敐澶婄厸闁稿本绋撶粙鍥⒑缁洘娅呴柣顓炲€搁锝夋偨閸撳弶鏅滈梺鍛婁緱閸ｏ絽顬?
        let newExpiryDate = new Date(newStartDate); // 闂傚倷绀侀幉锛勬暜濡ゅ啯宕查柛宀€鍎戠紞鏍煙閻楀牊绶茬紒鈧?
        let periodsAdded = 0;

        // 闂備浇顕у锕傦綖婢舵劖鍎楁い鏂垮⒔娑撳秹鏌ｉ弬鎸庡暈婵炲懐濞€閺岋綁骞囬鐐电シ濡炪値鍋撶徊浠嬪煡婢舵劕绠绘い鏍ㄧ煯婢规洖鈹戦悙鏉戠仸闁瑰皷鏅滅粋宥咁煥閸繄鐤囬梺绯曞墲缁嬫垹鈧艾顦甸弻锝夊籍閸屾艾濡洪梺浼欑秮娴滃爼寮诲☉銏犵闁挎繂鎲涢幘缁樼厸?(闂傚倷绀侀幉锟犳嚌妤ｅ啫瀚夋い鎺嗗亾妞ゎ亜鍟村畷鎺戔槈濡偐鐛梻浣告啞濞诧箓宕㈡禒瀣９?newStartDate 闂?newExpiryDate 闂傚倷鐒﹂惇褰掑礉瀹€鈧埀顒佸嚬閸橀箖寮鐐枂闁告洦鍏涘?
        const addOnePeriod = (baseDate) => {
           let targetDate; 
           if (subscription.useLunar) {
              const solarBase = { year: baseDate.getFullYear(), month: baseDate.getMonth() + 1, day: baseDate.getDate() };
              let lunarBase = lunarCalendar.solar2lunar(solarBase.year, solarBase.month, solarBase.day);
              // 闂傚倷绀侀幉锟犲礉閺嶎偄鍨濋悘鐐电摂閸熷懎鈹戦悩瀹犲缂佲偓婢舵劖鐓熸俊顖氭惈缁狙囨煕閿濆骸鐏﹂柡?
              let nextLunar = lunarBiz.addLunarPeriod(lunarBase, subscription.periodValue, subscription.periodUnit);
              const solarNext = lunarBiz.lunar2solar(nextLunar);
              targetDate = new Date(solarNext.year, solarNext.month - 1, solarNext.day);
           } else {
              targetDate = new Date(baseDate);
              if (subscription.periodUnit === 'day') targetDate.setDate(targetDate.getDate() + subscription.periodValue);
              else if (subscription.periodUnit === 'month') targetDate.setMonth(targetDate.getMonth() + subscription.periodValue);
              else if (subscription.periodUnit === 'year') targetDate.setFullYear(targetDate.getFullYear() + subscription.periodValue);
           }
           return targetDate;
        };
        // Reset濠电姷顣藉Σ鍛村垂椤忓牆鐒垫い鎺嗗亾缁剧虎鍘惧☉鐢稿焵椤掍胶绠?newStartDate 闂傚倷绀侀幖顐も偓姘卞厴瀹曞綊顢涘鍐ㄧ亰闂佸搫绉查崝宀€娆㈤悙鐑樼厓闁告繂瀚烽崕鎴犵磼閳ь剚寰勯幇顓犲幈闂佸搫鍟崐绋跨毈缂傚倷鐒﹀鐟邦焽濞嗘挸鐓濋幖娣妽椤庢劙姊虹粙娆惧剱妞ゃ劌鐗撻崺鈧い鎺戝枤濞兼劙鏌ょ憴鍕姢闁挎洏鍨介、鏃堝醇濠靛棛褰夋俊鐐€曠换鎰板箠韫囨稒鈷旂€广儱顦伴悡銉︾箾閹寸儐鐒鹃悗姘嵆閺岀喖顢涘鎹愬惈闂佽鍠楁繛濠囥€佸☉姗嗘僵妞ゆ帊绶氶弫顏勨攽閻愬瓨缍戦柛姘儑閸犲﹤顓奸崱妯荤彿闂佷紮绲介張顒勫磻濮椻偓閹﹢鎮欑捄杞版睏濡炪倕绻楁ご鍝ユ崲?
        do {
            // 闂傚倷绶氬鑽ゆ嫻閻旂厧绀夌€广儱娲﹂弳婊堟偡濞嗗繐顏ù婧垮€栫换娑㈠箣閻忔椿浜幃锟犲磼閻愬鍘搁梺鍓插亖閸ㄥ綊寮搁幋鐐扮箚妞ゆ劗鍠愬▍鍡欑磼鐎ｎ亷鍔熼柍褜鍓ㄧ紞鍡樼濠婂煪鐑藉川鐎涙鍙嗗┑鐐村灦椤洭鎮樻潏顭戞闁绘劕寮堕崰妯尖偓娈垮枛閻忔艾顕ラ崟顓濇勃闁告挆鍕啅 newExpiryDate 闂備浇顕х换鎰崲閹邦剛鏆︽い鎺戝暔娴滅懓顭块懜闈涘缂佺媴缍侀弻鐔兼焽閿旇法鏁栭梺鍝ュ枎閿曨亜顕ｉ崼鏇炵厸闁稿本绮嶉崳銉х磽娴ｈ鐓ラ柣掳鍔岄…鍥敂閸偅鏅╅梺缁樺姦閸撴盯寮?闂佽瀛╅鏍窗閹烘纾婚柟鐐灱閺€鑺ャ亜閺冨倵鎷￠柛搴㈠姈娣?
            // (婵犵數鍋涢顓熸叏閹绢喖绠犻幖绮规閼版寧銇勮箛鎾跺妞ゃ儱鐗撻弻锝夊箛椤撗冩櫛闂佺瀛╅崹鐢稿煡婢舵劕绠绘い鏍ㄧ煯婢规洘绻濋悽闈涗粶婵☆偄鐭傞崺鈧い鎺戝暞閻濐亪鏌涙惔銏＄闁哄矉绲介…銊︽償閿涘嫪鐢绘繝纰夌磿閸嬫盯宕愰崹顕呭殨闁割煈鍋勭欢鐐烘倵閿濆骸浜濋柣婵撶節濮婃椽骞愭惔锝傛闂佹椿鍓欓妶绋款嚕椤愶箑围闁糕剝鐟ú?Cycle 濠电姷顣藉Σ鍛村垂椤忓牆鐒垫い鎺嗗亾缁剧虎鍘惧☉鐢稿焵椤掑嫭鈷戦悷娆忓閼割亪鏌涢弬璺ㄧ闁?start 闂傚倷绀侀幖顐﹀疮閵娾晛纾块柟缁樺釜閼?
            if (periodsAdded > 0) {
                newStartDate = new Date(newExpiryDate);
            }
            
            // 闂備浇宕垫慨宕囨閵堝洦顫曢柡鍥ュ灪閸嬧晝绱撴担璇＄劷闁崇粯妫冮幃妤呮晲閸屾稒鐝栧銈呯箰瀹曨剟鍩ユ径鎰闁告剬鍛晨闂備胶纭堕弲娑㈡儗閸屾凹鍤曢柣銏犳啞閸嬪嫰鏌涘☉姗嗙叚缂?
            newExpiryDate = addOnePeriod(newStartDate);
            periodsAdded++;
            
            // 闂傚倷绀侀崥瀣磿閹惰棄搴婇柤鑹扮堪娴滃綊鏌涢妷顔煎婵☆偅锕㈤弻鈩冨緞婵犲嫪铏庨梺缁樻尭閸婂潡寮婚敓鐘查唶闁靛繒濮甸悗鎯р攽閳藉棗浜愰柡鍛█楠炲棝宕橀鑲╊槹濡炪倖鍔戦崹濠氭晬閺囩喓绡€闁靛骏绲介悡鎰磼椤旇偐孝妞ゎ亜鍟村畷鎺楁倷缁瀚介梺璇查叄濞佳囧箟閿熺姴姹查煫鍥ㄦ媼閻熼偊鐓ラ柛鎰靛櫘閳ь剚顨婇弻娑㈠Ω閵堝洨鐓撻悗娈垮櫘閸撶喖銆佸鈧幃銏ゅ箛閻曞倻鐣甸柡灞剧☉椤繈宕滆缁愭绱撴笟鍥ф灍缂佸甯掗…鍥ㄧ節濮橆剛鍊為梺闈涱煭缁犳垿鎮?
            const newExpiryMidnight = getTimezoneMidnightTimestamp(newExpiryDate, timezone);
            daysDiff = Math.round((newExpiryMidnight - currentMidnight) / MS_PER_DAY);
            
        } while (daysDiff < 0); // 闂傚倷绀侀幉锟犳偡椤栨稓顩查柨婵嗩槶閳ь剙鎳橀弫鍌炴嚍閵夈倖鍞夋繝纰樻閸ㄩ潧鈻旈弴鐘典笉闁哄稁鍘介悡娑㈡煕椤愮姴鐏╂繛鍛姉缁辨帗娼忛妸褏鐣兼繛瀛樼矊閹测€愁焽韫囨稑鐓涢柛灞炬皑閸樿京绱撻崒姘偓椋庢閿熺姴鍌ㄩ柛蹇撳悑閸?

        console.log(`[闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋掑Σ?缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓熼弻娑㈠Ω閵夈儮鍋撴繝姘劦妞ゆ帒鍊归崵鈧梺鍝勭墱閸撶喎鐣? 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘俊顖氬悑椤洟鏌熺€电浠﹂柛娆忕箻閹鏁愭惔鈥茬凹闂? ${newStartDate.toISOString()}, 闂傚倷绀侀幖顐﹀磹閻熼偊鐔嗘慨妞诲亾鐎规洖鎼悾婵嬪礋椤愩垻褰夐梻浣虹帛閺屻劑骞夐敓鐘虫櫖? ${newExpiryDate.toISOString()}`);
        // 3. 闂傚倷鐒﹂惇褰掑垂婵犳艾绐楅柟鐗堟緲閸ㄥ倹鎱ㄥΟ鎸庣【缂備讲鏅滈妵鍕冀閵娧勫櫘闁汇埄鍨遍惄顖炲箖鐟欏嫭濯撮悷娆忓閸戯紕绱?
        const paymentRecord = {
          id: Date.now().toString() + '_' + Math.random().toString(36).substr(2, 9),
          date: currentTime.toISOString(), // 闂備浇顕ф绋匡耿闁秴纾婚柕鍫濇媼閻庤埖銇勯弽顐粶缂佺姰鍎甸弻銊モ攽閸℃﹫绱為梺绋跨昂閸庣敻寮婚敓鐘茬闁靛ě鍐幗婵犵妲呴崑鍕焽閳ユ剚鍤曞ù鍏兼儗閺佸秵绻濇繝鍌氭殶闁汇倐鍋撻梻?
          type: 'auto',
          note: `闂傚倷鑳堕崢褔銆冩惔銏㈩洸婵犲﹤瀚崣蹇涙煃閸濆嫬鏆熺痪鎯у悑閵囧嫰骞橀娑辨綉闂?(${mode === 'reset' ? '闂傚倸鍊烽悞锕併亹閸愵亞鐭撻柛顐ｆ礃閸嬵亪鏌涢埄鍐︿簵闁绘梻鍘ч悘宕団偓瑙勬礀濞层劑銆? : '闂傚倷娴囬～澶嬬娴犲纾块柟鎯板Г閸嬨劑鎮归崶褍妫橀柣鏃傚帶閻忓磭鈧娲栧ú銊┿€?}${periodsAdded > 1 ? ', 闂備浇宕甸崑鐐电矙韫囨稑纾块柣銏㈡暩缁€? + periodsAdded + '闂傚倷绀侀幉锛勭矙韫囨稑绀夌€广儱鎷戦懓? : ''})`,
          periodStart: newStartDate.toISOString(), // 闂備浇宕垫慨鎶芥倿閿曗偓椤灝螣閼测晝顦悗骞垮劚椤︻垳绮堥崟顖涚厱闁斥晛鍟伴幉鍧楁煃瑜滈崜姘舵晝閵忋倕绠氶柛鎰靛枛缁€瀣亜閺囩偞鍣归柟顔荤窔閺岋綁鎮╅崘鎻掝潕闂佺娅曢幑鍥嵁婵犲洤骞㈡繛鎴灻悵姗€姊虹紒妯活棃妞ゃ儲鎸炬竟鏇犳嫚濞村鏂€?
          periodEnd: newExpiryDate.toISOString()
        };

        const paymentHistory = subscription.paymentHistory || [];
        paymentHistory.push(paymentRecord);
        // 4. 闂傚倷绀侀幖顐⒚洪妶澶嬪仱闁靛ň鏅涢拑鐔封攽閻樻彃顏┑顖氥偢閺屾洝绠涚€ｎ亖鍋撻弽顓ㄧ稏濠㈣埖鍔栭崐鐢告煟閵忊槅鍟忛柡鈧导瀛樼參?
        const updatedSubscription = {
          ...subscription,
          startDate: newStartDate.toISOString(), 
          expiryDate: newExpiryDate.toISOString(),
          lastPaymentDate: currentTime.toISOString(),
          paymentHistory
        };
        
        updatedSubscriptions.push(updatedSubscription);
        hasUpdates = true;

        // 5. 濠电姷顣藉Σ鍛村磻閳ь剟鏌涚€ｎ偅宕岄柡宀嬬磿娴狅妇鎷犻幓鎺懶戦梻浣圭湽閸ㄧ厧鐣烽悽绋跨鐟滅増甯楅崑锟犳煟濡も偓閻楀棝鍩€椤掑倹鏆柡宀嬬節瀹曠喖妫冨☉姘摋闂備浇顕栭崹顖滄濮橆儵娑欑瑹閳ь剟宕洪埀顒併亜閹烘垵鈧綊宕崫鍔藉綊鏁愰崼鐕佷哗閻熸粍婢橀惌鍌炲蓟濞戞鏃堝礋椤掑倸娑ч柣鐔哥矒椤ｏ妇娆㈠璺鸿摕?(婵犵數鍋為幐濠氭嚌妤ｅ喚鏁勯柛娑欑暘閳ь剙鎳撻ˇ瀵哥磼鏉堛劌娴い銏★耿閸ㄦ儳鐣烽崶锝呬壕妞ゆ挶鍨洪悡鏇熸叏濮楀棗澧存い搴㈩殘閹叉悂骞庢繝鍌涙悙缂佲偓?婵?
        diffMs = newExpiryDate.getTime() - currentTime.getTime();
        diffHours = diffMs / MS_PER_HOUR;
        const shouldRemindAfterRenewal = shouldTriggerReminder(reminderSetting, daysDiff, diffHours);
        
        if (shouldRemindAfterRenewal) {
          expiringSubscriptions.push({
            ...updatedSubscription,
            daysRemaining: daysDiff,
            hoursRemaining: Math.round(diffHours)
          });
        }
        
        continue; // 婵犵數濮伴崹鐓庘枖濞戞埃鍋撳鐓庢珝妤犵偛鍟换婵嬪礃椤忎焦鐏冮梺璇插嚱缁叉椽寮插┑瀣垫晜闁告鍋愬Σ鍫ユ煙閸喖鏆曟繛鎾敱閵囧嫰骞樺畷鍥┬ㄥ┑?
      }

      // ==========================================
      // 闂傚倷绀侀幖顐﹀箯鐎ｎ喖闂柨婵嗩槸閻掑灚銇勯幒宥堝厡妞わ綀灏欓幉鍛婏紣娴ｈ櫣鐛㈤梺鍝勮嫰椤戝鐛幒鎴富閻犲洩寮撴竟鏇㈡⒑閸濆嫬顏╃紒缁樺笧閺?(闂傚倷绀侀幖顐︽偋濠婂嫮顩查柨婵嗘处瀹曟煡鏌涢幇闈涙灈閻庢艾顦甸弻锝夊即閻愭祴鍋撻懡銈囩焼濠㈣埖鍔栭悡娆撴倵濞戞瑯鐒藉褍纾槐鎺旀嫚閹绘帗娈婚悗娈垮枤閺佸骞冮姀銈呯濞达綀宓庨幋鐐电闁瑰鍋炵亸顓犵磼婢跺苯鍘寸€规洟娼ч…銊╁醇濠靛牜妲烽梻渚€娼ц噹闁告侗鍠楀В搴ㄦ⒑?
      // ==========================================
      const shouldRemind = shouldTriggerReminder(reminderSetting, daysDiff, diffHours);

      if (daysDiff < 0 && subscription.autoRenew === false) {
        // 闂佽姘﹂～澶愭偤閺囩姳鐒婃い蹇撴瀹曟煡鏌涢幇闈涙灈閻庢艾顦甸弻锝夊棘閸噮鏆㈤梺鑽ゅ櫏閸撴瑩鍩ユ径鎰鐎规洖娉﹂妷鈺傜厱闁靛牆妫涢惌鎺斺偓瑙勬礃缁诲牊淇婂宀婃Ь闂佽桨绶氱粻鏍箖?-> 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹寸偛顕滅紒浣瑰缁辨帞鎷犻幓鎺撴閻庢鍠氶弫濠氬箖閵忣澀鐒婇柡宓倸顥氭繝娈垮枟椤牊绂嶉鍕煑闁?
        expiringSubscriptions.push({
          ...subscription,
          daysRemaining: daysDiff,
          hoursRemaining: Math.round(diffHours)
        });
      } else if (shouldRemind) {
        // 濠电姵顔栭崰妤冩崲閹邦喖绶ゅù鐘差儐閸嬪鏌涢锝嗙缂佲偓閸℃稒鐓熸俊銈傚亾闁绘锕畷娲磼閻愬鍘电紓鍌欑劍閿氬┑顔肩Ч閺?
        expiringSubscriptions.push({
          ...subscription,
          daysRemaining: daysDiff,
          hoursRemaining: Math.round(diffHours)
        });
      }
    }

    // --- 婵犵數鍎戠徊钘壝洪敂鐐床闁稿瞼鍋為崑銈夋煏婵炵偓娅呴柛妤佸▕閹鈽夊▍铏灴瀵?---
    if (hasUpdates) {
      const mergedSubscriptions = subscriptions.map(sub => {
        const updated = updatedSubscriptions.find(u => u.id === sub.id);
        return updated || sub;
      });
      await env.SUBSCRIPTIONS_KV.put('subscriptions', JSON.stringify(mergedSubscriptions));
      console.log(`[闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋掑Σ?闂佽楠稿﹢閬嶁€﹂崼婵愬殨閻犲搫銈藉ú顏勯敜婵°倐鍋撴俊?${updatedSubscriptions.length} 婵犵數鍋為崹鍫曞箹閳哄倻顩查柨婵嗩槸閸氳绻濇繝鍌滃缂佲偓婢舵劖鐓忓┑鐐戝啯鍣洪柡鍡曞嵆閺岋綁鎮╅崘鎻掝潕濡炪們鍨归敃顏堛€佸Ο瑁や汗闁圭儤鎸撮幐鈧梻?;
    }

    // --- 闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞鍨亜閹达絾纭剁紒鎰閺屽秷顧侀柛鎾磋壘椤繈濡搁埡鍌氫簵?---
    if (expiringSubscriptions.length > 0) {
      if (!shouldNotifyThisHour) {
        console.log(`[闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋掑Σ?闂佽崵鍠愮划搴㈡櫠濡ゅ懎绠伴柛娑橈攻濞呯娀鏌ｅΟ鍝勬倎闁绘帒锕悡顐﹀炊閵婏腹鎷瑰?${currentHour} 闂傚倷绀侀幖顐︽偋濠婂嫮顩叉繝濠傚枦閼版寧銇勮箛鎾跺闁绘帞绮幈銊ノ熸径绋挎儓闂佸憡鐟㈤崑鎾绘⒒娴ｅ憡鎯堥柛鐔稿▕瀹曟椽寮介褎鏅╅悗鍏夊亾闁告洦鍋嗛ˇ?(${normalizedNotificationHours.join(',')})闂傚倷鐒︾€笛呯矙閹达附鍎楀〒姘ｅ亾闁诡喗绮撻弫鍌炴嚍閵夈倖鍞夐梻浣规偠閸庢粓宕橀鍕厳闂傚倸鍊风欢锟犲磻閸屾凹娼?;
      } else {
        console.log(`[闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋掑Σ?闂傚倷绀侀幉锟犳偡閿曞倸鍨傞柛褎顨呴悞?${expiringSubscriptions.length} 闂傚倷绀侀幖顐λ囬锕€绀堟繝闈涱焾娴滅懓銆掑锝呬壕闂佸搫鑻澶愮嵁閹烘埈娓婚悹鍥紦婢规洖鈹戦绛嬬劸濞存粠鍓熷畷锝夊焵閻?;
        // 闂傚倷绀佸﹢閬嶁€﹂崼銉嬪洭顢涢悙鍙夋К閻庡厜鍋撻柛鏇ㄥ亜閻濇﹢姊虹紒妯荤叆闁硅绻濊棟鐟滄柨顫忔繝姘＜婵椴搁幉濂告煟閵忊晛鐏￠柟绋款煼楠?
        expiringSubscriptions.sort((a, b) => a.daysRemaining - b.daysRemaining);

        const commonContent = formatNotificationContent(expiringSubscriptions, config);
        const metadataTags = extractTagsFromSubscriptions(expiringSubscriptions);

        await sendNotificationToAllChannels('闂備浇宕垫慨鎶芥⒔瀹ュ鍨傞柦妯猴級閿濆绀嬫い鏍ㄦ皑椤︻偊姊虹紒姗嗘當闁绘锕畷?缂傚倸鍊搁崐椋庢閿熺姴鐭楅柍褜鍓熼弻娑㈠Ω閵夈儮鍋撻崸妤冨祦闁规崘顕х粻娑㈡煛婢跺顕滄繛?, commonContent, config, '[闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋掑Σ?, {
          metadata: { tags: metadataTags }
        });
      }
    }
  } catch (error) {
    console.error('[闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋掑Σ?闂傚倷绀佸﹢閬嶆偡閹惰棄骞㈤柍鍝勫€归弶绋库攽閻橆喖鐏柛搴ゅ亹閸掓帡宕滆閸?', error);
  }
}

function getCookieValue(cookieString, key) {
  if (!cookieString) return null;

  const match = cookieString.match(new RegExp('(^| )' + key + '=([^;]+)'));
  return match ? match[2] : null;
}

async function handleRequest(request, env, ctx) {
  return new Response(loginPage, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}

const CryptoJS = {
  HmacSHA256: function(message, key) {
    const keyData = new TextEncoder().encode(key);
    const messageData = new TextEncoder().encode(message);

    return Promise.resolve().then(() => {
      return crypto.subtle.importKey(
        "raw",
        keyData,
        { name: "HMAC", hash: {name: "SHA-256"} },
        false,
        ["sign"]
      );
    }).then(cryptoKey => {
      return crypto.subtle.sign(
        "HMAC",
        cryptoKey,
        messageData
      );
    }).then(buffer => {
      const hashArray = Array.from(new Uint8Array(buffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    });
  }
};

function getCurrentTime(config) {
  const timezone = config?.TIMEZONE || 'UTC';
  const currentTime = getCurrentTimeInTimezone(timezone);
  const formatter = new Intl.DateTimeFormat('zh-CN', {
    timeZone: timezone,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
  return {
    date: currentTime,
    localString: formatter.format(currentTime),
    isoString: currentTime.toISOString()
  };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // 濠电姷鏁搁崕鎴犵礊閳ь剚銇勯弴鍡楀閸欏繘鏌ｉ幇顒備粵閻庢凹鍓熼弻娑㈠箛闂堟稑绠诲┑陇灏欓…鍫モ€旈崘顔嘉ч柛銉ｅ妽濮ｅ牆鈹?
    if (url.pathname === '/debug') {
      try {
        const config = await getConfig(env);
        const debugInfo = {
          timestamp: new Date().toISOString(), // 婵犵數鍋犻幓顏嗙礊閳ь剚绻涙径瀣鐎殿噮鍋婅棢缂侇偅銈ラ梻鍌欑閹碱偊宕锔藉亯闁绘挸瀹☉銏犻敜婵°倐鍋撶紒?
          pathname: url.pathname,
          kvBinding: !!env.SUBSCRIPTIONS_KV,
          configExists: !!config,
          adminUsername: config.ADMIN_USERNAME,
          hasJwtSecret: !!config.JWT_SECRET,
          jwtSecretLength: config.JWT_SECRET ? config.JWT_SECRET.length : 0
        };

        return new Response(`
<!DOCTYPE html>
<html>
<head>
  <title>闂備浇宕垫慨鎾敄閸涙潙鐤柟鎯板Г閸庡﹥銇勯弽銊с€掗柍鐟扮Ч閺屽秹鍩℃担鍛婃缂?/title>
  <style>
    body { font-family: monospace; padding: 20px; background: #f5f5f5; }
    .info { background: white; padding: 15px; margin: 10px 0; border-radius: 5px; }
    .success { color: green; }
    .error { color: red; }
  </style>
</head>
<body>
  <h1>缂傚倸鍊风欢锟犲垂闂堟稓鏆﹂柣銏ゆ涧閸ㄦ繈鏌ц箛姘兼綈閻庢凹鍓熼弻娑㈠箛闂堟稑绠诲┑陇灏欓…鍫ｅ絹闂佹悶鍎荤徊鑺ユ櫠閹绘崡?/h1>
  <div class="info">
    <h3>闂傚倷鑳剁涵鍫曞疾濠靛纾块柕鍫濇嫅閼板潡鏌ｅΔ鈧悧蹇涘煘瀹ュ鐓冮柍杞扮閺嗘洜绱?/h3>
    <p>闂傚倷绀侀幖顐﹀疮椤愶附鍋夐柣鎾冲? ${debugInfo.timestamp}</p>
    <p>闂備浇宕垫慨宕囨媰閿曞倸鍨傞柟娈垮枟椤? ${debugInfo.pathname}</p>
    <p class="${debugInfo.kvBinding ? 'success' : 'error'}">KV缂傚倸鍊搁崐鐑芥倿閿曞倸鍨傞柣銏犳啞閸? ${debugInfo.kvBinding ? '闂? : '闂?}</p>
  </div>

  <div class="info">
    <h3>闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕閳╁喚鐒介柍鐟扮Ч閺屽秹鍩℃担鍛婃缂?/h3>
    <p class="${debugInfo.configExists ? 'success' : 'error'}">闂傚倸鍊烽悞锕€顭垮Ο鑲╃煋闁割偅娲橀崑顏堟煕閳╁啰鎲块柛瀣尭閳藉鈻嶉褌绨婚柨? ${debugInfo.configExists ? '闂? : '闂?}</p>
    <p>缂傚倸鍊烽懗鑸靛垔鐎靛憡顫曢柡鍥ュ灩缁犳牕鈹戦悩鍙夋悙鐎瑰憡绻冩穱濠囶敍濮橆剚鍊梺鍝勬缁绘﹢寮婚悢鐓庣骇闁瑰瓨绻冧簺闂? ${debugInfo.adminUsername}</p>
    <p class="${debugInfo.hasJwtSecret ? 'success' : 'error'}">JWT闂備浇顕ч柊锝咁焽瑜嶈灋婵犻潧顑呯粻? ${debugInfo.hasJwtSecret ? '闂? : '闂?} (闂傚倸鍊搁崐鐢稿磻閹剧粯鐓曟い顓熷灥閺嬫稒銇? ${debugInfo.jwtSecretLength})</p>
  </div>

  <div class="info">
    <h3>闂備浇宕甸崰鎰版偡鏉堚晛绶ゅù鐘差儏缁愭鏌涘☉娆愮稇婵☆偅锕㈤幃宄扳枎韫囨搩浼岄梺琛″亾?/h3>
    <p>1. 缂傚倷鑳堕搹搴ㄥ矗鎼淬劌绐楅柡鍥╁У瀹曞弶绻涢崱娆戠懄闂傚倷绀侀幉锛勭矙閺嶎灛娑㈠礋椤栨氨鐣洪梺鍝勬川婵兘鎯屽顓犵鐎瑰壊鍠曠花濂告煥濞戞艾鏋旈柍褜鍓欏﹢閬嶁€﹂崼婵愬殨闁割偅娲﹂弫鍡樼節婵犲倹鍣洪柛蹇旂矋閵囧嫰寮崹顔规寖闂佽鐏氶崝鎴﹀箖濡ゅ啯鍠嗛柛鏇ㄥ幘閸欐繈鏌?SUBSCRIPTIONS_KV</p>
    <p>2. 闂備浇顕х换鎰崲閹寸姵宕查柛鈩冪⊕閸庡﹥銇勯弽銊х煁濠殿垰銈搁弻娑滎槼妞ゃ劌妫濋弫?<a href="/">/</a> 闂備礁鎼ˇ顐﹀疾濠婂懐鐭欓柡宥庡幑閳ь兛绶氶獮瀣晜閽樺澹冮梺鑽ゅТ濞测晝浜稿▎鎴犵煋?/p>
    <p>3. 婵犵數濮烽。浠嬪焵椤掆偓閸熷潡鍩€椤掆偓缂嶅﹪骞冨Ο璇茬窞閻庯綆鍓﹀ù鍕倵楠炲灝鍔氭俊顐ｇ懅缁骞掑Δ浣叉嫽闂佺琚崐鏇炩枍瀹ュ棎浜滈柨婵嗗閻瑩鏌℃担鍝バ㈤柣锝嗙箞瀹曟﹢骞嗚椤斿绻濈喊妯活潑闁稿鍋撻梺绋款儐閹瑰洭寮婚垾宕囨殕濠电姴鍠氶埀顒佸Аoudflare Workers闂傚倷绀侀幖顐﹀疮閵娾晛纾块弶鍫氭櫆瀹?/p>
  </div>
</body>
</html>`, {
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        });
      } catch (error) {
        return new Response(`闂備浇宕垫慨鎾敄閸涙潙鐤柟鎯板Г閸庡﹥銇勯弽銊р棨濞存粍绮撻弻锝夊閻樺啿鏆堝┑鈩冦仠閸旀垵顫忓ú顏勭閹艰揪绲鹃崳顖氼渻? ${error.message}`, {
          status: 500,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    }

    if (url.pathname.startsWith('/api')) {
      return api.handleRequest(request, env, ctx);
    } else if (url.pathname.startsWith('/admin')) {
      return admin.handleRequest(request, env, ctx);
    } else {
      return handleRequest(request, env, ctx);
    }
  },

  async scheduled(event, env, ctx) {
    const config = await getConfig(env);
    const timezone = config?.TIMEZONE || 'UTC';
    const currentTime = getCurrentTimeInTimezone(timezone);
    console.log('[Workers] 闂備浇顕у锕傦綖婢跺苯鏋堢€广儱鎷嬪〒濠氭煕鐏炲墽銆掓い鈺冨厴閹綊宕堕妸銉хシ濡炪値鍋侀崐婵嬪箖瀹勬壋鏋庢繛鍡樺灩閺嗙娀鎮?UTC:', new Date().toISOString(), timezone + ':', currentTime.toLocaleString('zh-CN', {timeZone: timezone}));
    await checkExpiringSubscriptions(env);
  }
};
