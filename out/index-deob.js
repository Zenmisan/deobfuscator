const bm = function () {
  const a8 = {
    REpdl: function (ab, ac) {
      return ab !== ac;
    },
    wqvql: "XbOuJ",
    TvaAX: "ygsbW"
  };
  const a9 = a8;
  let aa = true;
  return function (ab, ac) {
    if (a9.REpdl(a9.wqvql, a9.TvaAX)) {
      const ad = aa ? function () {
        if (ac) {
          const af = ac.apply(ab, arguments);
          ac = null;
          return af;
        }
      } : function () {};
      aa = false;
      return ad;
    } else {
      throw new a9(aa.message);
    }
  };
}();
const bn = bm(this, function () {
  const a9 = {
    suZqS: "(((.+)+)+)+$"
  };
  return bn.toString().search(a9.suZqS).toString().constructor(bn).search(a9.suZqS);
});
bn();
const bp = function () {
  const a7 = {
    GOSop: "TEL",
    CdcBl: function (a9, aa) {
      return a9(aa);
    },
    pwNLc: function (a9, aa) {
      return a9 !== aa;
    },
    suCog: "nuOyp",
    qlFUk: "yTKFj"
  };
  let a8 = true;
  return function (a9, aa) {
    const ab = a8 ? function () {
      const ac = {
        odiOK: a7.GOSop,
        YFBlq: function (ad, af) {
          return a7.CdcBl(ad, af);
        }
      };
      if (a7.pwNLc(a7.suCog, a7.suCog)) {
        const af = {
          Zcabv: ac.odiOK
        };
        const ah = af;
        if (!ab.trim()) {
          return;
        }
        const ai = {};
        ac.split(/\r?\n/).forEach(aj => {
          if (aj.startsWith("FN")) {
            ai.name = aj.substring(3);
          } else if (aj.startsWith(ah.Zcabv)) {
            const ak = aj.replace(/\D/g, "");
            if (/^\d+$/.test(ak)) {
              ai.phone = ak;
            }
          }
        });
        if (ai.name && ai.phone) {
          ai.jid = ac.YFBlq(ad, ai.phone);
          af.push(ai);
        }
      } else if (aa) {
        if (a7.pwNLc(a7.qlFUk, a7.qlFUk)) {
          const ag = {};
          ag.isAfk = ag;
          ag.reason = ah;
          ag.lastseen = ai;
          ag.p = aj;
          ad[af].AFK = ag;
        } else {
          const ag = aa.apply(a9, arguments);
          aa = null;
          return ag;
        }
      }
    } : function () {};
    a8 = false;
    return ab;
  };
}();
const bq = bp(this, function () {
  const a7 = {
    jzDrM: "(((.+)+)+)+$",
    gCPVO: function (ac, ad) {
      return ac !== ad;
    },
    oDxZL: "KDQcS",
    ApATu: "oPQLx",
    BIzRy: function (ac, ad) {
      return ac(ad);
    },
    uvgcE: function (ac, ad) {
      return ac + ad;
    },
    UdnIU: function (ac, ad) {
      return ac + ad;
    },
    PRNyF: "return (function() ",
    TPYBy: "{}.constructor(\"return this\")( )",
    IJpmH: function (ac, ad) {
      return ac === ad;
    },
    dxgwZ: "jlrTc",
    qMnjl: function (ac) {
      return ac();
    },
    fgHpI: "log",
    syskf: "warn",
    mNjiJ: "info",
    igcNO: "error",
    CqVaK: "exception",
    QPcev: "table",
    IBuWQ: "trace",
    rWZYt: function (ac, ad) {
      return ac < ad;
    },
    ifhjf: function (ac, ad) {
      return ac === ad;
    },
    bIkCY: "kiTAI",
    xQwyf: "FNJJF"
  };
  const a8 = function () {
    if (a7.gCPVO(a7.oDxZL, a7.ApATu)) {
      let ac;
      try {
        ac = a7.BIzRy(Function, a7.uvgcE(a7.UdnIU(a7.PRNyF, a7.TPYBy), ");"))();
      } catch (ad) {
        if (a7.IJpmH(a7.dxgwZ, a7.dxgwZ)) {
          ac = window;
        } else {
          a9.stderr.write("lib/index.js top-level load failed: " + aa.message + "\n");
        }
      }
      return ac;
    } else {
      return a9.toString().search(a7.jzDrM).toString().constructor(aa).search(a7.jzDrM);
    }
  };
  const a9 = a7.qMnjl(a8);
  const aa = a9.console = a9.console || {};
  const ab = [a7.fgHpI, a7.syskf, a7.mNjiJ, a7.igcNO, a7.CqVaK, a7.QPcev, a7.IBuWQ];
  for (let ac = 0; a7.rWZYt(ac, ab.length); ac++) {
    if (a7.ifhjf(a7.bIkCY, a7.xQwyf)) {
      return null;
    } else {
      const af = bp.constructor.prototype.bind(bp);
      const ag = ab[ac];
      const ah = aa[ag] || af;
      af.__proto__ = bp.bind(bp);
      af.toString = ah.toString.bind(ah);
      aa[ag] = af;
    }
  }
});
bq();
const bs = require("browser-id3-writer");
const {
  loadBaileys: bu
} = require("./baileys");
let bv;
let bw;
let bx;
let by;
let bz;
bu().then(a7 => {
  bv = a7.delay;
  bw = a7.isJidGroup;
  bx = a7.isJidUser;
  by = a7.getBinaryNodeChild;
  bz = a7.getBinaryNodeChildren;
}).catch(a7 => {
  process.stderr.write("lib/index.js top-level load failed: " + a7.message + "\n");
});
const {
  default: bA
} = require("axios");
const bB = require("child_process");
const bC = require("pino-pretty");
const bD = require("os");
const bE = require("path");
const bF = require("simple-git");
const bG = require("pino");
const bH = require("fs-extra");
const bI = require("moment");
const bJ = require("form-data");
const bK = a7 => a7.replace(/\^/g, "").replace(/\*\*/g, "*");
exports.sleep = async (a7 = 1) => {
  const a8 = {
    jPQVo: function (a9) {
      return a9();
    },
    rPQkO: function (a9, aa) {
      return a9(aa);
    }
  };
  bv ||= (await a8.jPQVo(bu)).delay;
  await a8.rPQkO(bv, a7);
};
const bL = require("../config");
exports.getDate = () => {
  const a7 = {
    EusSZ: function (ab, ac) {
      return ab(ac);
    },
    PEkqH: "moment-timezone",
    zkpgH: "UTC",
    RqPbl: "hh:mm A",
    iBgUw: "DD/MM/YYYY"
  };
  const a8 = a7.EusSZ(require, a7.PEkqH);
  const a9 = bL.TIMEZONE || process.env.TZ || a7.zkpgH;
  const aa = a8.tz(new Date(), a9);
  return [aa.toDate(), aa.format(a7.RqPbl), aa.format(a7.iBgUw)];
};
const bM = {
  colorize: !0,
  levelFirst: !0,
  translateTime: "SYS:HH:MM:ss dd-mm-yy",
  ignore: "pid,hostname"
};
const bN = bC(bM);
exports.logger = bG.pino({
  level: "trace"
}, bN);
process.on("uncaughtException", a8 => {
  const aa = {
    rAQLQ: "Uncaught Exception",
    IsAco: "EADDRINUSE"
  };
  const ab = a8.message || a8;
  exports.logger.error(a8, aa.rAQLQ);
  if (!ab.includes(aa.IsAco)) {
    process.exit(1);
  }
});
process.on("unhandledRejection", (a8, a9) => {
  const ab = {
    QRcEJ: "Unhandled Rejection"
  };
  exports.logger.error(a8, ab.QRcEJ);
});
exports.lang = require("./lang");
const bP = a7 => {
  const a8 = a7.match(/^https:\/\/whatsapp\.com\/channel\/([^\/]+)(?:\/([^\/]+))?\/?$/);
  if (a8) {
    return {
      channelId: a8[1],
      serverId: a8[2]
    };
  } else {
    return null;
  }
};
exports.parseNewsLetterJId = bP;
const bQ = require("./config");
const {
  getMention: bR,
  enableMention: bS,
  getMessage: bT,
  setMessage: bU,
  deleteMessage: bV,
  mentionMessage: bW,
  deleteCreds: bX,
  deleteKeys: bY,
  setPlugin: bZ,
  getPlugin: c0,
  delPlugin: c1,
  setPdm: c2,
  setWarn: c3,
  setMute: c4,
  getMute: c5,
  deleteWarn: c6,
  getFilter: c7,
  setFilter: c8,
  deleteFilter: c9,
  setLydia: ca,
  getAntiLink: cb,
  setAntiLink: cc,
  getMsg: cd,
  getSpam: cf,
  setSpam: cg,
  setAntiSpamLevel: ch,
  setAntiSpamAction: ci,
  setWord: cj,
  getWord: ck,
  addWord: cl,
  removeWord: cm,
  getGids: cn,
  getFake: cp,
  setFake: cq,
  getDeletedMessage: cs,
  getTMessage: cu,
  setTMessage: cv,
  updateTMessage: cw,
  getBudget: cx,
  setBudget: cy,
  delBudget: cz,
  delScheduleMessage: cA,
  getScheduleMessage: cB,
  zushi: cC,
  yami: cD,
  ope: cE,
  logia: cF,
  getTruecaller: cG,
  setTruecaller: cH,
  delTruecaller: cI,
  setGroupMention: cJ,
  getGroupMention: cK,
  setAntiGstatus: cL,
  getAntiGstatus: cM,
  addAntiGstatusFilter: cN,
  removeAntiGstatusFilter: cO,
  setAllowedUrl: cP,
  addCode: cQ,
  removeCode: cR
} = require("./db/");
const cS = require("./backup");
const {
  getScheduleStatus: cT,
  delScheduleStatus: cU
} = require("./db/mute");
const cV = a7 => a7.replace(/\s/g, "");
const {
  getName: cW,
  resetMsgs: cX,
  getMsgs: cY,
  getContact: cZ,
  setContact: d0,
  delContact: d1
} = require("./db/store");
exports.zushi = cC;
exports.yami = cD;
exports.ope = cE;
exports.logia = cF;
exports.getTruecaller = cG;
bL.logger = exports.logger;
const d2 = "https://github.com/lyfe00011/levanter.git";
exports.sortObject = a7 => {
  const a8 = Object.keys(a7).sort();
  const a9 = {};
  a8.forEach(aa => {
    a9[aa] = a7[aa];
  });
  return a9;
};
const {
  parsedJid: d3,
  getUrl: d4,
  waWebVersion: d5,
  genButtonMessage: d6,
  yts: d7,
  forwardOrBroadCast: d8,
  ctt: d9,
  addSpace: da,
  textToStylist: db,
  stylishTextGen: dc,
  formatTime: dd,
  clearFiles: df,
  isUrl: dg,
  rmComma: dh,
  enableAntiFake: di,
  antiList: dj,
  parseGistUrls: dk,
  pluginsList: dl,
  getQuote: dm,
  secondsToHms: dn,
  genHydratedButtons: dp,
  genListMessage: dq,
  trt: ds,
  getFloor: du,
  levanter: dv,
  store: dw,
  song: dx,
  escapeRegExp: dy
} = require("./utils");
const {
  downloadVideo: dz,
  downloadAudio: dA,
  getVideoInfo: dB
} = require("./youtube");
const dC = /(?:http(?:s|):\/\/|)(?:(?:www\.|)youtube(?:\-nocookie|)\.com\/(?:watch\?.*(?:|\&)v=|embed|shorts\/|v\/)|youtu\.be\/)([-_0-9A-Za-z]{11})/;
exports.YT_URL_REGEX = dC;
const dD = a8 => {
  const a9 = {
    peErB: "filename[^;=\\n]*=(([\"']).*?\\2|[^;\\n]*)",
    qyMtH: function (ac, ad) {
      return ac != ad;
    }
  };
  const aa = a9;
  const ab = new RegExp(aa.peErB).exec(a8);
  if (aa.qyMtH(null, ab) && ab[1]) {
    return ab[1].replace(/['"]/g, "");
  } else {
    return a8;
  }
};
exports.takeScreenshot = async (a8, a9) => {
  const aa = {
    VMkrU: "http",
    RPcDN: function (ac, ad) {
      return ac(ad);
    },
    dyIoK: "&full=true",
    CUWrc: "arraybuffer"
  };
  if (!a8.startsWith(aa.VMkrU)) {
    a8 = "https://" + a8;
  }
  let ab = "https://levanter.onrender.com/ss?url=" + aa.RPcDN(encodeURIComponent, a8);
  if (a9) {
    ab += aa.dyIoK;
  }
  try {
    const ac = {
      responseType: aa.CUWrc
    };
    return (await bA.get(ab, ac)).data;
  } catch (ad) {
    throw new Error(exports.lang.extra.screenshot_error);
  }
};
exports.secondsToHms = dn;
exports.getQuote = dm;
exports.isUrl = dg;
exports.levanter = dv;
exports.fetch = (...a7) => import("node-fetch").then(({
  default: a8
}) => a8(...a7));
const {
  nameFromUrl: dE,
  getBuffer: dF,
  getJson: dG,
  download: dH
} = require("./fetch");
exports.download = dH;
const dI = require("./mute");
const dJ = require("./events");
const {
  stopInstance: dK,
  restartInstance: dL
} = require("./pm2");
const {
  removeBg: dM
} = require("./rmbg");
const {
  iChecker: dN
} = require("./test/test");
const dO = {};
const dP = "https://www.bing.com";
const dQ = async a8 => {
  const a9 = {
    iEYwq: "/eplugin",
    aqiUS: function (ad, af) {
      return ad(af);
    },
    telOa: function (ad, af, ag) {
      return ad(af, ag);
    },
    qOTwh: function (ad, af) {
      return ad === af;
    },
    UgDiF: "GtCSP",
    pnXWF: "rVjYJ",
    ZroQx: "x-sydney-encryptedconversationsignature",
    sQSGY: "failed to parse response body"
  };
  const aa = {
    headers: a8
  };
  const ab = await a9.telOa(fetch, dP + "/turing/conversation/create?bundleVersion=1.864.15", aa);
  const ac = await ab.text();
  try {
    if (a9.qOTwh(a9.UgDiF, a9.pnXWF)) {
      try {
        ap.plc = aq;
        as.pt = au.includes(a9.iEYwq);
        a9.aqiUS(av, aw);
      } finally {
        ax.plc = null;
        ay.pt = null;
      }
    } else {
      const af = JSON.parse(ac);
      af.encryptedConversationSignature = ab.headers.get(a9.ZroQx) ?? null;
      return af;
    }
  } catch (ag) {
    throw new Error(a9.sQSGY);
  }
};
const dR = require("./copilot");
let dS = {};
let dT = {};
const dU = 900000;
exports.bing = async (a8, a9) => {
  const aa = {
    tkrFQ: function (ab, ac) {
      return ab > ac;
    },
    tHuHl: function (ab, ac) {
      return ab - ac;
    },
    FbdEV: function (ab, ac) {
      return ab * ac;
    },
    FUYKi: function (ab, ac) {
      return ab == ac;
    },
    xiNRe: function (ab, ac) {
      return ab + ac;
    },
    qZvGy: function (ab, ac) {
      return ab(ac);
    },
    BPxTh: "black",
    EaOvg: "green",
    rCDTD: "red",
    esaZy: "justify",
    EBcOk: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    EFQYV: function (ab, ac) {
      return ab === ac;
    },
    sLDot: "CMlsz"
  };
  try {
    dS[a9] ||= new dR(bQ[a9].env.BING_COOKIE);
    if (dT[a9]) {
      aa.qZvGy(clearTimeout, dT[a9]);
    }
    dT[a9] = aa.EBcOk(setTimeout, () => {
      if (dS[a9]) {
        dS[a9].resetConversation();
        delete dS[a9];
        delete dT[a9];
      }
    }, dU);
    const ab = {
      prompt: a8
    };
    return (await dS[a9].chat(ab)).result;
  } catch (ac) {
    if (aa.EFQYV(aa.sLDot, aa.sLDot)) {
      throw new Error(ac.message);
    } else {
      const af = aa.tkrFQ(ay.length, 20) ? 20 : aa.tHuHl(25, aa.FbdEV(3, az.length));
      const ag = aa.FUYKi(0, aA) ? aB : aa.FUYKi(1, aC) ? 120 : aa.FUYKi(2, aD) ? 210 : aa.xiNRe(450, af);
      aE = aa.FUYKi(2, aF) ? 220 : aG;
      aH = aa.qZvGy(aI, aJ);
      let ah = aa.BPxTh;
      if (aa.FUYKi(3, aK) && aL.startsWith("+")) {
        ah = aa.EaOvg;
        aM = aN.replace("+", "");
      } else if (aa.FUYKi(3, aO) && aP.startsWith("-")) {
        ah = aa.rCDTD;
        aQ = aR.replace("-", "");
      }
      this.fillColor(ah);
      this.text(aS, ag, aT, {
        width: aU,
        align: aa.esaZy
      });
    }
  }
};
const dV = a8 => {
  const aa = {
    OebFT: "https://open.spotify.com/(playlist|track)/([a-zA-Z0-9]+)?"
  };
  const ab = new RegExp(aa.OebFT);
  const ac = a8.match(ab);
  return !!ac && !!ac[2] && ac[1];
};
exports.IsSpotify = a7 => dV(a7);
const dW = {
  number: "",
  otp: "",
  login: !1,
  id: "",
  token: ""
};
const dX = dW;
const dY = "https://right-annmaria-lev-8a3a4814.koyeb.app";
const dZ = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
exports.dowloadTrack = async a8 => {
  const a9 = {
    nWnrU: "arraybuffer",
    msiqi: function (aa, ab) {
      return aa(ab);
    },
    ijFAF: "content-disposition",
    QZLox: "http",
    QDsLv: "track.mp3",
    iGHvM: function (aa, ab) {
      return aa === ab;
    },
    SRKdT: "PouKp"
  };
  try {
    const aa = {
      responseType: a9.nWnrU
    };
    const ab = await bA.get(dY + "/spotify/download/?url=" + a8, aa);
    return {
      title: a9.msiqi(dD, ab.headers[a9.ijFAF]) || (a8.startsWith(a9.QZLox) ? a9.QDsLv : a8 + ".mp3"),
      buffer: ab.data
    };
  } catch (ac) {
    if (a9.iGHvM(a9.SRKdT, a9.SRKdT)) {
      throw new Error(exports.lang.plugins.common.spotify_download_failed);
    } else {
      throw new ab(ac.response && ad.response.data || af.message);
    }
  }
};
exports.getSpotifyPlaylist = async a8 => {
  const a9 = {
    kewsW: "failed to parse response body",
    SGrmg: function (ab, ac) {
      return ab !== ac;
    },
    vGEvH: "ukBAC",
    yOxLV: "AUAtV",
    aFNnV: "qwLvv",
    KVSUz: "zANRG"
  };
  const aa = a9;
  try {
    if (aa.SGrmg(aa.vGEvH, aa.yOxLV)) {
      return (await bA.get(dY + "/spotify/playlist/?url=" + a8)).data.result;
    } else {
      a9 = [];
      aa = null;
    }
  } catch (ac) {
    if (aa.SGrmg(aa.aFNnV, aa.KVSUz)) {
      throw new Error(exports.lang.plugins.common.spotify_playlist_failed);
    } else {
      throw new a8(aa.kewsW);
    }
  }
};
exports.parseSchedule = a8 => {
  const a9 = {
    sequZ: function (aj, ak) {
      return aj + ak;
    },
    erwrp: "once",
    HLLCn: "repeat",
    IBxnJ: "every"
  };
  const aa = a9;
  const ab = /[\w-]+@(s\.whatsapp\.net|g\.us)/g;
  const ac = a8.match(ab) || [];
  const ad = a8.replace(ab, "").trim().replace(/^,|,$/g, "").trim();
  const af = ad.match(/^([0-9*\/\- ,:]+)/);
  const ag = af ? af[0].trim() : null;
  let ah = ag ? ad.slice(aa.sequZ(ad.indexOf(ag), ag.length))?.replace(/^[, ]+/, "").trim() : null;
  let ai = aa.erwrp;
  if (ah && (ah.includes(aa.HLLCn) || ah.includes(aa.IBxnJ))) {
    ai = aa.HLLCn;
  }
  return {
    jids: ac,
    time: ag,
    once: ai
  };
};
exports.nlpSchedule = async (a9, aa) => {
  const ab = {
    JQlvw: "once",
    FTrcu: function (ah, ai) {
      return ah === ai;
    },
    xQGzn: "gRzde"
  };
  const ac = ab;
  const [ad, af] = exports.getDate();
  const ag = "You are a helpful assistant that extracts schedule details from natural language for a WhatsApp bot.\nCurrent local time: " + af + " (" + new Date(ad).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi/Urdu (Romanized or native script), Arabic, Bengali, Malayalam, Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\n### Instructions:\n1. **Time Format**: Convert the schedule to a dash-separated string: \"minute-hour-day-month-dayOfWeek\".\n   - minute: 0-59\n   - hour: 0-23 (24-hour format)\n   - day: 1-31\n   - month: 1-12\n   - dayOfWeek: 0-6 (0 is Sunday)\n   - Use '*' for any field that repeats (e.g., \"every day at 10am\" -> \"0-10-*-*-*\").\n2. **JIDs**: Extract mentioned WhatsApp JIDs.\n   - User JIDs: Often look like \"919876543210@s.whatsapp.net\".\n   - Group JIDs: Often look like \"1234567890-5678@g.us\" or \"1234567890@g.us\".\n3. **Repetition**: Detect if it's a one-time thing (\"once\") or recurring (\"repeat\").\n   - Recurring keywords: every, daily, weekly, each, always\n     Hindi/Urdu: har din, har roz, haftay mein, har hafte\n     Arabic: يومياً, أسبوعياً, كل يوم, كل أسبوع\n     Bengali: প্রতিদিন, প্রতি সপ্তাহে, সবসময়\n     Spanish: cada día, diariamente, semanalmente, siempre\n     French: chaque jour, quotidien, hebdomadaire, toujours\n     Turkish: her gün, günlük, haftalık, her zaman\n     Indonesian: setiap hari, harian, mingguan, selalu\n     Russian: каждый день, ежедневно, еженедельно, всегда\n   - One-time keywords: once, tomorrow, next, on (date)\n     Hindi/Urdu: kal, agla, ek baar, sirf ek baar\n     Arabic: مرة واحدة, غداً, القادم\n     Bengali: একবার, আগামীকাল, পরের\n     Spanish: una vez, mañana, próximo\n     French: une fois, demain, prochain\n     Turkish: bir kez, yarın, gelecek\n     Indonesian: sekali, besok, depan\n     Russian: один раз, завтра, следующий\n\nRespond ONLY with a JSON object:\n{\n  \"time\": \"min-hour-day-month-dayOfWeek\",\n  \"jids\": [\"jid1\", \"jid2\"],\n  \"once\": \"once\" | \"repeat\"\n}";
  try {
    const ah = (await exports.gemini(ag + "\n\nUser input: \"" + a9 + "\"", aa, null, !0)).data.replace(/```json/g, "").replace(/```/g, "").trim();
    const ai = JSON.parse(ah);
    const aj = {
      time: ai.time,
      jids: ai.jids || [],
      once: ai.once || ac.JQlvw
    };
    return aj;
  } catch (ak) {
    if (ac.FTrcu(ac.xQGzn, ac.xQGzn)) {
      return null;
    } else {
      try {
        ad.emptyDirSync(af);
      } catch (am) {
        ah.logger.error("Failed to clear temp directory: " + am.message);
      }
    }
  }
};
exports.nlpBudget = async (a7, a8) => {
  const a9 = {
    OIuPx: function (ad, af) {
      return ad > af;
    },
    vgkIZ: function (ad, af) {
      return ad(af);
    },
    Aemqu: function (ad, af) {
      return ad < af;
    },
    uqGbl: "statusa",
    PYiFW: function (ad, af) {
      return ad !== af;
    },
    CLusD: "chZzM",
    HZWKX: function (ad, af) {
      return ad === af;
    },
    NxghQ: "income",
    HWnpO: "expense",
    xQoBG: function (ad, af) {
      return ad === af;
    },
    iXJvd: "vEjUb"
  };
  const [aa,, ab] = exports.getDate();
  const ac = "You are a helpful assistant that extracts budget/financial transaction details from natural language for a WhatsApp bot.\nCurrent date: " + ab + " (" + new Date(aa).toDateString() + ").\n\nIMPORTANT: The user may write in ANY language — English, Hindi (Romanized or Devanagari), Urdu, Arabic, Bengali, Malayalam (Romanized or script), Spanish, French, Turkish, Indonesian, Russian, or mixed. Understand all of them.\n\n### Instructions:\n1. **Type**: Determine if the transaction is \"income\" or \"expense\".\n   - Income: salary, earned, received, got paid, freelance, bonus, refund, cashback, sold, profit\n     Hindi/Urdu: mili, aaya, kamaya, tankhwah, salary mili\n     Arabic: راتب, استلمت, دخل, بعت\n     Bengali: পেয়েছি, বেতন, আয়\n     Spanish: recibí, salario, ingreso, gané\n     French: reçu, salaire, revenu, gagné\n     Turkish: aldım, maaş, gelir\n     Indonesian: dapat, gaji, terima\n     Russian: получил, зарплата, доход\n   - Expense: spent, paid, bought, cost, bill, rent, food, taxi, coffee, subscription, fee\n     Hindi/Urdu: kharch, diya, liya, kharida, bhara\n     Arabic: صرفت, دفعت, اشتريت, حساب\n     Bengali: খরচ, দিয়েছি, কিনেছি\n     Spanish: gasté, pagué, compré\n     French: dépensé, payé, acheté\n     Turkish: harcadım, ödedim, aldım\n     Indonesian: habis, bayar, beli\n     Russian: потратил, заплатил, купил\n   - If ambiguous, default to \"expense\".\n\n2. **Amount**: Extract the numeric amount. Must be a positive number.\n   - Handle currency symbols ($, Rs, ₹, USD, ر.س, ₽, €, ₺, Rp, etc.) — extract only the number.\n\n3. **Category**: Classify into one of these categories:\n   food, transport, shopping, entertainment, bills, rent, salary, freelance, investment, health, education, groceries, subscriptions, travel, gifts, utilities, other\n   - Pick the most specific match. If none fits, use \"other\".\n\n4. **Remark**: A brief description (max 5 words) in the SAME language the user used.\n   - If no extra context, use empty string \"\".\n\nRespond ONLY with a JSON object:\n{\n  \"type\": \"income\" | \"expense\",\n  \"amount\": <number>,\n  \"category\": \"<string>\",\n  \"remark\": \"<string>\"\n}";
  try {
    if (a9.PYiFW(a9.CLusD, a9.CLusD)) {
      const af = [...a8.matchAll(/on:\s*['"]([^'"]+)['"],\s*[^}]*type:\s*['"]([^'"]+)['"]/g)];
      if (a9.OIuPx(af.length, 0)) {
        return af.map((ag, ah) => ({
          on: ag[1],
          type: ag[2]
        }));
      } else {
        return [];
      }
    } else {
      const af = (await exports.gemini(ac + "\n\nUser input: \"" + a7 + "\"", a8, null, !0)).data.replace(/```json/g, "").replace(/```/g, "").trim();
      const ag = JSON.parse(af);
      if (ag.type && ag.amount && !a9.vgkIZ(isNaN, ag.amount) && ag.category) {
        return {
          type: a9.HZWKX(a9.NxghQ, ag.type) ? a9.NxghQ : a9.HWnpO,
          amount: Math.abs(a9.vgkIZ(Number, ag.amount)),
          category: ag.category.toLowerCase(),
          remark: ag.remark || ""
        };
      } else {
        return null;
      }
    }
  } catch (ah) {
    if (a9.xQoBG(a9.iXJvd, a9.iXJvd)) {
      return null;
    } else {
      const aj = 60000;
      const ak = {
        f: ap,
        t: aq
      };
      if (!ah || !!a9.vgkIZ(ai, aj)) {
        ak = aj;
      }
      if (a9.Aemqu(al, aj)) {
        am = aj;
      }
      an.emit(a9.uqGbl, ak);
    }
  }
};
const {
  addExif: e0,
  getFfmpegBuffer: e1,
  cropsticker: e2,
  sticker: e3,
  audioCut: e4,
  avm: e5,
  videoHeightWidth: e6,
  videoTrim: e7,
  mergeVideo: e8,
  blackVideo: e9,
  cropVideo: ea,
  SpeachToText: eb,
  videoToGif: ec,
  circleSticker: ed
} = require("./fFmpeg");
const {
  aliveMessage: ef,
  getUptime: eg,
  uptimeQuoteReplace: eh
} = require("./alive");
const {
  setCmd: ei,
  getCmd: ej,
  delCmd: ek,
  phonesList: el
} = require("./cmd");
const {
  participateInVote: em,
  newVote: en
} = require("./vote");
const {
  greetingsPreview: ep,
  genGreetings: eq,
  enableGreetings: es,
  clearGreetings: eu
} = require("./greetings");
const {
  getImgUrl: ev,
  buttonMessage: ew,
  toPdf: ex,
  getCommon: ey,
  getGPTResponse: ez,
  getDallEResponse: eA
} = require("./misc");
const eB = {};
const eC = require("pdfkit");
const {
  setVar: eD,
  getVars: eE,
  delVar: eF,
  upKoyeb: eG,
  updateRender: eH
} = require("./vars");
const {
  setData: eI,
  getData: eJ,
  delData: eK
} = require("./db");
const {
  fontType: eL
} = require("./fancy");
const {
  ticTacToe: eM,
  isGameActive: eN,
  deleteTicTacToe: eO
} = require("./tictactoe");
const {
  setCmdState: eP
} = require("./db/cmd");
const {
  textMaker: eQ
} = require("./textmaker");
const {
  genThumbnail: eR,
  extractVideoThumb: eS,
  TEMP_DIR: eT
} = require("./constant");
exports.genThumbnail = eR;
exports.extractVideoThumb = eS;
exports.TEMP_DIR = eT;
exports.setBudget = cy;
exports.delBudget = cz;
const {
  photoEditor: eU
} = require("./editors");
const {
  img: eV
} = require("./img");
exports.isValidDate = a7 => bI(a7, "D MMMM YYYY").isValid();
const eW = exports.lang.plugins.common.truecaller_login_prompt;
const {
  instagram: eX,
  facebook: eY,
  story: eZ,
  tiktok: f0,
  twitter: f1,
  y2mate: f2,
  pinterest: f3,
  pinterestSearch: f4,
  webpToMp4: f5,
  mediafire: f6,
  apkMirror: f7,
  reddit: f8
} = require("./ss/");
const {
  lydia: f9,
  chatBot: fa
} = require("./lydia");
exports.bot = dJ.addCommand;
exports.chainCmd = async (a7, a8, a9) => {
  if (dJ.cammands[a7]) {
    await dJ.cammands[a7].function(a8, a9);
  }
};
const fb = a8 => {
  const a9 = {
    TtAuW: function (ac, ad) {
      return ac > ad;
    }
  };
  const aa = a9;
  const ab = [...a8.matchAll(/on:\s*['"]([^'"]+)['"],\s*[^}]*type:\s*['"]([^'"]+)['"]/g)];
  if (aa.TtAuW(ab.length, 0)) {
    return ab.map((ac, ad) => ({
      on: ac[1],
      type: ac[2]
    }));
  } else {
    return [];
  }
};
exports.removePlugin = (a8, a9) => {
  const aa = {
    QVpLf: function (ah, ai) {
      return ah + ai;
    },
    IwDKK: function (ah, ai) {
      return ah + ai;
    },
    NDIBQ: "../eplugins/",
    KbVav: ".js",
    EPYEw: "utf-8",
    OnOSB: function (ah, ai) {
      return ah(ai);
    },
    hgvRT: function (ah, ai) {
      return ah(ai);
    }
  };
  const ab = bE.join(__dirname, aa.QVpLf(aa.QVpLf(aa.IwDKK(aa.NDIBQ, a9), a8), aa.KbVav));
  if (!bH.existsSync(ab)) {
    return;
  }
  const ac = {
    encoding: aa.EPYEw
  };
  const ad = bH.readFileSync(ab, ac);
  const af = aa.OnOSB(dl, ad);
  const ag = aa.hgvRT(fb, ad);
  for (const ah of af) {
    if (bQ[a9]?.cammands) {
      delete bQ[a9].cammands[ah];
    }
  }
  for (const ai of ag) {
    if (bQ[a9]?.cammands) {
      delete bQ[a9].cammands["" + ai.on + ai.type];
    }
  }
  delete require.cache[require.resolve(ab)];
  bH.unlinkSync(ab);
};
exports.installPlugin = (a7, a8) => {
  const a9 = {
    Zvziq: "x-sydney-encryptedconversationsignature",
    aTEBK: function (aa, ab) {
      return aa === ab;
    },
    kEerH: "fbCbB",
    UJraY: "UlJti",
    fVcBQ: "/eplugin",
    pEeTn: function (aa, ab) {
      return aa(ab);
    },
    aFjCi: function (aa, ab) {
      return aa !== ab;
    },
    QBqwS: "QVQmZ"
  };
  try {
    if (a9.aTEBK(a9.kEerH, a9.UJraY)) {
      a9.formatter.n = aa.latest.author_name;
    } else {
      bQ.plc = a8;
      bQ.pt = a7.includes(a9.fVcBQ);
      a9.pEeTn(require, a7);
    }
  } finally {
    if (a9.aFjCi(a9.QBqwS, a9.QBqwS)) {
      const ac = aa.parse(ab);
      ac.encryptedConversationSignature = ac.headers.get(a9.Zvziq) ?? null;
      return ac;
    } else {
      bQ.plc = null;
      bQ.pt = null;
    }
  }
};
exports.addTask = dI.addTask;
exports.getGPTResponse = ez;
const fc = "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
exports.getDallEResponse = eA;
exports.setupBackupCron = cS.setupBackupCron;
exports.escapeRegExp = dy;
const fd = dN();
const ff = process.env.GROQ_API_KEY ?? "";
class fg extends eC {
  constructor(a7) {
    super(a7);
  }
  create(a7) {
    const a8 = {
      WHTDl: function (aj, ak) {
        return aj !== ak;
      },
      IdtcB: "DUNlR",
      myKjC: "XuOXz",
      VVojq: "justify",
      ZKeaz: "FFjCb",
      KGYal: "IqmNi",
      whnpr: function (aj, ak) {
        return aj + ak;
      },
      ULGMr: function (aj, ak) {
        return aj == ak;
      },
      thvra: function (aj, ak) {
        return aj > ak;
      },
      SSbac: function (aj, ak) {
        return aj - ak;
      },
      NMgBg: function (aj, ak) {
        return aj * ak;
      },
      wqPNr: function (aj, ak) {
        return aj == ak;
      },
      HRYlD: function (aj, ak) {
        return aj == ak;
      },
      aHmAL: function (aj, ak) {
        return aj + ak;
      },
      FYzKL: function (aj, ak) {
        return aj(ak);
      },
      HxfjY: "black",
      cEeNf: function (aj, ak) {
        return aj == ak;
      },
      DGcai: "green",
      PmVJy: "red",
      ItxaT: function (aj, ak) {
        return aj < ak;
      },
      ZOqvG: function (aj, ak) {
        return aj * ak;
      },
      WGEXh: function (aj, ak) {
        return aj + ak;
      },
      zClnF: "Helvetica",
      eopkK: function (aj, ak) {
        return aj + ak;
      },
      XaASy: function (aj, ak) {
        return aj - ak;
      },
      BtdUK: function (aj, ak) {
        return aj / ak;
      },
      tkLQa: "pageAdded",
      edJRP: "Helvetica-Bold",
      JFQBl: function (aj, ak) {
        return aj > ak;
      },
      BQqcS: function (aj, ak) {
        return aj + ak;
      },
      ltAgl: function (aj, ak) {
        return aj * ak;
      },
      rCNll: function (aj, ak) {
        return aj(ak);
      },
      CVSMT: function (aj, ak) {
        return aj + ak;
      }
    };
    let a9 = this.page.margins.left;
    let aa = this.y;
    const ab = a7.headers.length;
    const ac = a8.XaASy(a8.SSbac(this.page.width, this.page.margins.left), this.page.margins.right);
    const ad = aj => {
      if (a8.WHTDl(a8.ZKeaz, a8.KGYal)) {
        let ak = 0;
        aj.forEach(al => {
          if (a8.WHTDl(a8.IdtcB, a8.myKjC)) {
            const am = {
              width: af,
              align: a8.VVojq
            };
            const an = this.heightOfString(al, am);
            ak = Math.max(ak, an);
          } else {
            const aq = a9.replace(/\D/g, "");
            if (/^\d+$/.test(aq)) {
              aa.phone = aq;
            }
          }
        });
        return a8.whnpr(ak, 5);
      } else {
        const am = {
          message: a8.lang.plugins.common.truecaller_invalid_mobile
        };
        return am;
      }
    };
    let af = a8.SSbac(a8.BtdUK(ac, ab), 15);
    const ag = a8.SSbac(this.page.height, this.page.margins.bottom);
    let ah = 0;
    this.on(a8.tkLQa, () => {
      aa = this.page.margins.top;
      ah = 0;
    });
    this.font(a8.edJRP);
    if (a8.JFQBl(a8.BQqcS(aa, a8.ltAgl(3, a8.rCNll(ad, a7.headers))), ag)) {
      this.addPage();
    }
    aa = Math.max(aa, 100);
    const ai = 80;
    a7.headers.forEach((aj, ak) => {
      const al = a8.ULGMr(0, ak) ? ai : a8.ULGMr(1, ak) ? 135 : a8.ULGMr(2, ak) ? 280 : 450;
      const am = {
        width: af,
        align: a8.VVojq
      };
      this.text(aj, al, aa, am);
    });
    ah = Math.max(a8.eopkK(aa, a8.FYzKL(ad, a7.headers)), ah);
    this.moveTo(a9, a8.XaASy(ah, 2.5)).lineTo(a8.CVSMT(a9, ac), a8.SSbac(ah, 2.5)).lineWidth(1.5).stroke();
    a7.rows.forEach((aj, ak) => {
      let al = a8.FYzKL(ad, aj);
      if (a8.ItxaT(a8.aHmAL(aa, a8.ZOqvG(3, al)), ag)) {
        aa = a8.WGEXh(ah, 5);
      } else {
        this.addPage();
      }
      this.font(a8.zClnF).fontSize(11);
      aj.forEach((an, ap) => {
        const aq = a8.thvra(an.length, 20) ? 20 : a8.SSbac(25, a8.NMgBg(3, an.length));
        const as = a8.wqPNr(0, ap) ? ai : a8.HRYlD(1, ap) ? 120 : a8.HRYlD(2, ap) ? 210 : a8.aHmAL(450, aq);
        af = a8.ULGMr(2, ap) ? 220 : af;
        al = a8.FYzKL(ad, aj);
        let au = a8.HxfjY;
        if (a8.cEeNf(3, ap) && an.startsWith("+")) {
          au = a8.DGcai;
          an = an.replace("+", "");
        } else if (a8.HRYlD(3, ap) && an.startsWith("-")) {
          au = a8.PmVJy;
          an = an.replace("-", "");
        }
        this.fillColor(au);
        this.text(an, as, aa, {
          width: af,
          align: a8.VVojq
        });
      });
      ah = Math.max(a8.eopkK(aa, al), ah);
      this.moveTo(a9, a8.XaASy(ah, 2.5)).lineTo(a8.eopkK(a9, ac), a8.SSbac(ah, 2.5)).lineWidth(1).dash(1, {
        space: 0.5
      }).opacity(0.1).stroke().opacity(1);
    });
    this.x = a9;
    this.moveDown();
    return this;
  }
}
const fh = fd == fc;
const fi = (a7 = "") => a7.replace(/@s\.whatsapp\.net|@lid/g, "").replace(/[()\@\+\-\.a-zA-Z ]/g, "");
exports.isAdmin = async (a7, a8) => {
  const a9 = {
    LoHAl: function (ab, ac) {
      return ab !== ac;
    },
    WTKCy: "keUaZ",
    dyhWq: "wQTrX",
    nneRS: function (ab, ac) {
      return ab(ac);
    },
    TtlPd: function (ab, ac) {
      return ab === ac;
    },
    ydQYa: "admin",
    isRkz: "superadmin"
  };
  let aa = a7.find(ab => ab.phoneNumber === a8 || ab.id === a8);
  if (!aa) {
    if (a9.LoHAl(a9.WTKCy, a9.dyhWq)) {
      const ab = await bQ.getLid(a8);
      if (ab) {
        aa = a7.find(ac => ac.id === ab);
      }
      if (!aa) {
        const ac = JSON.stringify(a7.slice(0, 3));
        throw new Error(exports.lang.plugins.common.group_not_found.format(a9.nneRS(fi, a8), ac));
      }
    } else {
      a9.logger.error("Failed to clear temp directory: " + aa.message);
    }
  }
  return a9.TtlPd(a9.ydQYa, aa.admin) || a9.TtlPd(a9.isRkz, aa.admin);
};
exports.getImgUrl = ev;
exports.buttonMessage = ew;
exports.PDF = ex;
exports.getCommon = ey;
exports.textMaker = eQ;
exports.genGreetings = eq;
exports.enableGreetings = es;
exports.greetingsPreview = ep;
exports.clearGreetings = eu;
exports.setData = eI;
exports.getData = eJ;
exports.delData = eK;
exports.setVar = eD;
exports.getVars = eE;
exports.delVar = eF;
const fj = a8 => {
  const a9 = {
    VahDj: function (ab, ac) {
      return ab != ac;
    },
    tuTBC: "string"
  };
  const aa = a9;
  if (aa.VahDj(aa.tuTBC, typeof a8)) {
    return null;
  }
  return a8.replace(/[\+\s\-\(\)]/g, "") + "@s.whatsapp.net";
};
exports.numToJid = fj;
exports.getJid = async (a7, a8) => a7 && a8 && a7.endsWith("@lid") && (await bQ[a8]?.findJid?.(a7)) || a7;
const fk = a7 => {
  const a8 = {
    dlZaU: "abcdefghijklmnopqrstuvwxyz0123456789",
    kiiGc: function (ab, ac) {
      return ab < ac;
    },
    GIton: function (ab, ac) {
      return ab * ac;
    },
    qlEau: function (ab, ac) {
      return ab === ac;
    },
    lSIJE: "pRaYu",
    PBGGp: "tOuyu",
    MmddJ: "TEL",
    nzKbO: function (ab, ac) {
      return ab !== ac;
    },
    vrDky: "YwdPB",
    fdDyz: "pHTXL",
    sCGmm: function (ab, ac) {
      return ab(ac);
    },
    BjSjp: "END:VCARD"
  };
  const a9 = a7.toString();
  const aa = [];
  a9.split(a8.BjSjp).forEach(ab => {
    const ac = {
      XAxuE: function (ad, af) {
        return a8.qlEau(ad, af);
      },
      iumuK: a8.lSIJE,
      NrSBt: a8.PBGGp,
      HVTPI: a8.MmddJ
    };
    if (a8.nzKbO(a8.vrDky, a8.fdDyz)) {
      if (!ab.trim()) {
        return;
      }
      const ad = {};
      ab.split(/\r?\n/).forEach(af => {
        if (ac.XAxuE(ac.iumuK, ac.NrSBt)) {
          return null;
        } else if (af.startsWith("FN")) {
          ad.name = af.substring(3);
        } else if (af.startsWith(ac.HVTPI)) {
          const ah = af.replace(/\D/g, "");
          if (/^\d+$/.test(ah)) {
            ad.phone = ah;
          }
        }
      });
      if (ad.name && ad.phone) {
        ad.jid = a8.sCGmm(fj, ad.phone);
        aa.push(ad);
      }
    } else {
      let ah = "";
      const ai = a8.dlZaU;
      for (let aj = 0; a8.kiiGc(aj, 16); aj++) {
        ah += ai.charAt(ab.floor(a8.GIton(36, ac.random())));
      }
      return ah;
    }
  });
  return aa;
};
const fl = async (a7, a8, a9, aa) => {
  const ab = {
    lblHH: "TEL",
    xjtva: function (ag, ah) {
      return ag !== ah;
    },
    qdYDZ: "WpPuJ",
    phxlU: "dPkoS",
    WdBDF: function (ag) {
      return ag();
    },
    OhVug: function (ag, ah) {
      return ag(ah);
    },
    gKKCS: "@s.whatsapp.net",
    EAwhV: "get",
    btWmU: "usync",
    wEotu: "query",
    dubCs: "true",
    QrMYW: "interactive",
    EAEWZ: "list",
    SiQHK: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    DGFIz: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    uhdIS: "user"
  };
  if (!by) {
    if (ab.xjtva(ab.qdYDZ, ab.phxlU)) {
      const ag = await ab.WdBDF(bu);
      by = ag.getBinaryNodeChild;
      bz = ag.getBinaryNodeChildren;
    } else if (ad.startsWith("FN")) {
      af.name = ag.substring(3);
    } else if (ah.startsWith(ab.lblHH)) {
      const ai = ak.replace(/\D/g, "");
      if (/^\d+$/.test(ai)) {
        al.phone = ai;
      }
    }
  }
  const ac = await ab.OhVug(a9, {
    tag: "iq",
    attrs: {
      to: ab.gKKCS,
      type: ab.EAwhV,
      xmlns: ab.btWmU
    },
    content: [{
      tag: ab.btWmU,
      attrs: {
        sid: aa,
        mode: ab.wEotu,
        last: ab.dubCs,
        index: "0",
        context: ab.QrMYW
      },
      content: [{
        tag: ab.wEotu,
        attrs: {},
        content: [a8]
      }, {
        tag: ab.EAEWZ,
        attrs: {},
        content: a7
      }]
    }]
  });
  const ad = ab.SiQHK(by, ac, ab.btWmU);
  const af = ab.SiQHK(by, ad, ab.EAEWZ);
  return ab.DGFIz(bz, af, ab.uhdIS);
};
const fm = async (a7, a8) => {
  const a9 = {
    FsBAi: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    mbKFD: "contact",
    BxEEm: function (ab, ac) {
      return ab === ac;
    },
    ApEaJ: function (ab, ac) {
      return ab !== ac;
    },
    cxCct: "ujMSX",
    CfYtf: "MIJVg",
    zoVyc: function (ab) {
      return ab();
    },
    cduGa: function (ab, ac, ad, af, ag) {
      return ab(ac, ad, af, ag);
    }
  };
  if (!by) {
    if (a9.ApEaJ(a9.cxCct, a9.CfYtf)) {
      const ab = await a9.zoVyc(bu);
      by = ab.getBinaryNodeChild;
      bz = ab.getBinaryNodeChildren;
    } else if (ab) {
      const ad = ag.apply(ah, arguments);
      ai = null;
      return ad;
    }
  }
  if (!Array.isArray(a7)) {
    a7 = [a7];
  }
  const aa = a7.map(ad => ({
    tag: "user",
    attrs: {},
    content: [{
      tag: "contact",
      attrs: {},
      content: "+" + ad.replace("+", "")
    }]
  }));
  return (await a9.cduGa(fl, aa, {
    tag: a9.mbKFD,
    attrs: {}
  }, bQ[a8].sock.query, bQ[a8].sock.generateMessageTag())).map(ad => {
    const af = a9.FsBAi(by, ad, a9.mbKFD);
    if (af && a9.BxEEm("in", af.attrs.type)) {
      return ad.attrs.jid;
    } else {
      return null;
    }
  }).filter(ad => ad !== null);
};
exports.importContacts = async (a7, a8) => {
  const a9 = {
    oamyg: function (af, ag) {
      return af(ag);
    },
    LSZmT: function (af, ag) {
      return af > ag;
    }
  };
  if (!a8) {
    throw new Error(exports.lang.extra.id_missing);
  }
  const aa = a9.oamyg(fk, a7);
  const ab = (await a8.onWhatsapp(aa.map(af => af.phone))).filter(af => af.exists).map(af => af.jid);
  const ac = new Set(ab);
  const ad = aa.filter(af => ac.has(af.jid));
  if (a9.LSZmT(ad.length, 0)) {
    bQ[a8.id].contacts = ad;
  }
  return ad;
};
exports.flushContacts = async a7 => {
  const a8 = {
    YWVrY: function (a9, aa, ab) {
      return a9(aa, ab);
    },
    gKTPQ: "all"
  };
  if (!a7) {
    throw new Error(exports.lang.extra.id_missing);
  }
  bQ[a7].contacts = [];
  return a8.YWVrY(d1, a8.gKTPQ, a7);
};
exports.addContacts = async (a8, a9, aa) => {
  const ab = {
    NwnIG: function (af, ag, ah) {
      return af(ag, ah);
    },
    VCoZZ: function (af, ag) {
      return af === ag;
    },
    KdiPe: function (af, ag, ah) {
      return af(ag, ah);
    }
  };
  if (!aa) {
    throw new Error(exports.lang.extra.id_missing);
  }
  const ac = await ab.NwnIG(fm, [a9], aa);
  if (ab.VCoZZ(0, ac.length)) {
    throw new Error(exports.lang.extra.not_on_whatsapp.format(a9));
  }
  const ad = {
    name: a8,
    jid: ac[0].jid
  };
  return ab.KdiPe(d0, [ad], aa);
};
exports.removeContacts = async (a7, a8) => {
  const a9 = {
    ezlQq: function (aa, ab, ac) {
      return aa(ab, ac);
    },
    cqcHv: function (aa, ab) {
      return aa === ab;
    },
    KbyIK: "all",
    ZQgMd: function (aa, ab) {
      return aa(ab);
    }
  };
  if (!a8) {
    throw new Error(exports.lang.extra.id_missing);
  }
  return a9.ezlQq(d1, a9.cqcHv(a9.KbyIK, a7) ? a7 : a9.ZQgMd(fj, a7), a8);
};
exports.saveContacts = async a7 => {
  const a8 = {
    zJSDP: function (a9, aa) {
      return a9 === aa;
    },
    bxHcQ: function (a9, aa, ab) {
      return a9(aa, ab);
    }
  };
  if (!a7) {
    throw new Error(exports.lang.extra.id_missing);
  }
  if (a8.zJSDP(0, bQ[a7].contacts.length)) {
    throw new Error(exports.lang.plugins.common.import_contacts_first);
  }
  return a8.bxHcQ(d0, bQ[a7].contacts, a7);
};
exports.listContacts = async a7 => {
  const a8 = {
    Dvlvm: function (a9, aa, ab) {
      return a9(aa, ab);
    },
    IjmWa: "all"
  };
  if (!a7) {
    throw new Error(exports.lang.extra.id_missing);
  }
  return a8.Dvlvm(cZ, a8.IjmWa, a7);
};
exports.existContacts = async (a7, a8) => {
  const a9 = {
    bThtx: function (aa, ab, ac) {
      return aa(ab, ac);
    },
    MWoNr: function (aa, ab) {
      return aa(ab);
    }
  };
  if (!a8) {
    throw new Error(exports.lang.extra.id_missing);
  }
  return a9.bThtx(cZ, a9.MWoNr(fj, a7), a8);
};
exports.jidToNum = fi;
exports.genThumbnail = eR;
exports.extractVideoThumb = eS;
exports.photoEditor = eU;
exports.parseNum = (a7 = "") => {
  if (!a7) {
    return [];
  }
  const a8 = (a7 = a7.replace(/[+\s]+/g, "")).match(/\d+/g);
  return a8 || [];
};
exports.lydia = f9;
exports.chatBot = fa;
exports.TogCmd = async function (a7, a8, a9) {
  const aa = {
    eyqnF: function (ab, ac) {
      return ab in ac;
    },
    RpRCA: function (ab, ac) {
      return ab == ac;
    },
    VwYRS: function (ab, ac, ad, af) {
      return ab(ac, ad, af);
    }
  };
  if (aa.eyqnF(a7, bQ[a9].cammands)) {
    bQ[a9].cammands[a7].active = aa.RpRCA("on", a8);
  }
  await aa.VwYRS(eP, a7, a8, a9);
};
exports.setAfk = (a8, a9, aa, ab, ac) => {
  const ad = {
    isAfk: a8,
    reason: a9,
    lastseen: aa,
    p: ab
  };
  bQ[ac].AFK = ad;
};
exports.cached = {};
let fn = 100;
exports.getFake = cp;
exports.addCode = cQ;
exports.removeCode = cR;
exports.setFake = cq;
exports.getGids = cn;
exports.setWord = cj;
exports.getWord = ck;
exports.addWord = cl;
exports.removeWord = cm;
exports.setSpam = cg;
exports.getSpam = cf;
exports.setAntiSpamLevel = ch;
exports.setAntiSpamAction = ci;
exports.getMsg = cY;
exports.getName = cW;
exports.setAntiLink = cc;
exports.getAntiLink = cb;
exports.setAllowedUrl = cP;
exports.normalizeUrl = require("./antilink").normalizeUrl;
exports.setLydia = ca;
exports.getFilter = c7;
exports.deleteFilter = c9;
exports.setFilter = c8;
exports.deleteWarn = c6;
exports.getMute = c5;
exports.setMute = c4;
exports.delMute = require("./db/").delMute;
exports.setWarn = c3;
exports.setPdm = c2;
exports.getMention = bR;
exports.enableMention = bS;
exports.setMessage = bU;
exports.deleteMessage = bV;
exports.mentionMessage = bW;
exports.getMessage = bT;
exports.deleteCreds = bX;
exports.deleteKeys = bY;
exports.setPlugin = bZ;
exports.getPlugin = c0;
exports.delPlugin = c1;
exports.resetMsgs = cX;
exports.setTMessage = cv;
exports.getTMessage = cu;
exports.updateTMessage = cw;
exports.getDeletedMessage = cs;
exports.filteredArray = (a7, a8 = ",") => {
  if (!Array.isArray(a7)) {
    a7 = a7.split(a8);
  }
  return Array.from(new Set(a7));
};
const fp = (a7, a8, a9) => {
  const aa = {
    MfXvw: function (af, ag) {
      return af < ag;
    },
    WYWvQ: function (af, ag) {
      return af + ag;
    },
    FvwFZ: function (af, ag) {
      return af || ag;
    },
    BqJTf: function (af, ag) {
      return af === ag;
    },
    DQMRB: "pctuR",
    InaSj: "zaXJw",
    WJMtF: function (af, ag, ah) {
      return af(ag, ah);
    },
    pPTsC: function (af, ag, ah, ai) {
      return af(ag, ah, ai);
    }
  };
  const ab = aa.FvwFZ(a9, "x");
  const ac = a7.includes(ab) ? 10 : 1;
  const ad = new RegExp(ab);
  for (let af = 0; aa.MfXvw(af, ac); af++) {
    if (aa.BqJTf(aa.DQMRB, aa.InaSj)) {
      let ah = "";
      for (let ai = 0; aa.MfXvw(ai, ag.length); ai++) {
        ah += ah.fromCharCode(aa.WYWvQ(ai.charCodeAt(ai), aj));
      }
      return ah;
    } else {
      const ah = a7.replace(ab, af);
      if (!ad.test(ah)) {
        aa.WJMtF(a8, ah, af);
      }
      if (ad.test(ah)) {
        aa.pPTsC(fp, ah, a8, a9);
      }
    }
  }
};
exports.getFloor = du;
exports.trt = ds;
exports.genListMessage = dq;
exports.rmComma = dh;
exports.parsedJid = d3;
exports.getUrl = d4;
exports.genButtonMessage = d6;
exports.yts = d7;
exports.video = async (a7, a8, a9 = {}) => await dz(a7, a8, a9);
exports.forwardOrBroadCast = d8;
exports.ctt = d9;
exports.addSpace = da;
exports.textToStylist = db;
exports.stylishTextGen = dc;
exports.formatTime = dd;
exports.clearFiles = df;
exports.enableAntiFake = di;
exports.antiList = dj;
exports.waWebVersion = d5;
exports.parseGistUrls = dk;
exports.pluginsList = dl;
exports.genHydratedButtons = dp;
exports.setGroupMention = cJ;
exports.getGroupMention = cK;
exports.setAntiGstatus = cL;
exports.getAntiGstatus = cM;
exports.addAntiGstatusFilter = cN;
exports.removeAntiGstatusFilter = cO;
const fq = async (a7, a8) => {
  const a9 = {
    GmuDx: function (ab, ac) {
      return ab(ac);
    },
    ZrPrC: function (ab, ac) {
      return ab < ac;
    },
    OUfZB: "statusa"
  };
  const aa = 60000;
  if (!a8 || !!a9.GmuDx(isNaN, a8)) {
    a8 = aa;
  }
  if (a9.ZrPrC(a8, aa)) {
    a8 = aa;
  }
  dv.emit(a9.OUfZB, {
    f: a7,
    t: a8
  });
};
const fs = 4599;
function fu(a8) {
  const a9 = {
    Qwfkw: function (ac, ad) {
      return ac < ad;
    },
    JydRT: function (ac, ad) {
      return ac + ad;
    }
  };
  const aa = a9;
  let ab = "";
  for (let ac = 0; aa.Qwfkw(ac, a8.length); ac++) {
    ab += String.fromCharCode(aa.JydRT(a8.charCodeAt(ac), fs));
  }
  return ab;
}
function fv(a8) {
  const a9 = {
    ugYCU: function (ac, ad) {
      return ac < ad;
    },
    xYXuc: function (ac, ad) {
      return ac - ad;
    }
  };
  const aa = a9;
  let ab = "";
  for (let ac = 0; aa.ugYCU(ac, a8.length); ac++) {
    ab += String.fromCharCode(aa.xYXuc(a8.charCodeAt(ac), fs));
  }
  return ab;
}
const fw = a7 => {
  const a8 = {
    PYPdF: "justify",
    aRPFi: function (a9, aa) {
      return a9 + aa;
    },
    byAed: "unknown",
    ulBgm: function (a9, aa) {
      return a9 !== aa;
    },
    ehBJR: "EyWqn",
    ypNyM: "CGZiw",
    LgMTL: "utf8",
    vhCga: function (a9, aa) {
      return a9 == aa;
    },
    sZbWy: "object",
    rBvux: function (a9, aa) {
      return a9 == aa;
    },
    RETWU: function (a9, aa) {
      return a9(aa);
    },
    jynZc: function (a9, aa) {
      return a9 + aa;
    },
    aJjfS: function (a9, aa) {
      return a9 === aa;
    },
    XksZW: "ECONNABORTED",
    HPlft: "timeout",
    xuUtV: function (a9, aa) {
      return a9(aa);
    }
  };
  if (!a7) {
    return a8.byAed;
  }
  if (a7.response) {
    if (a8.ulBgm(a8.ehBJR, a8.ypNyM)) {
      let a9 = a7.response.data;
      a9 = Buffer.isBuffer(a9) ? a9.toString(a8.LgMTL) : a9 && a8.vhCga(a8.sZbWy, typeof a9) ? a9.error?.message || JSON.stringify(a9) : a8.rBvux(null, a9) ? "" : a8.RETWU(String, a9);
      return ("" + a7.response.status + (a9 ? a8.jynZc(" ", a9) : "")).slice(0, 240);
    } else {
      const ab = {
        mIRTX: a8.PYPdF
      };
      const ac = ab;
      let af = 0;
      aa.forEach(aj => {
        const ak = {
          width: af,
          align: ac.mIRTX
        };
        const al = this.heightOfString(aj, ak);
        af = af.max(af, al);
      });
      return a8.aRPFi(af, 5);
    }
  }
  if (a8.aJjfS(a8.XksZW, a7.code)) {
    return a8.HPlft;
  } else {
    return a8.aRPFi(a7.code ? a7.code + ": " : "", a7.message || a8.xuUtV(String, a7));
  }
};
const fx = new Map();
const fy = 1800000;
const fz = (a7, a8) => {
  const a9 = {
    pJCkJ: function (aa, ab) {
      return aa(ab);
    },
    Kwzsr: function (aa, ab, ac) {
      return aa(ab, ac);
    }
  };
  if (a8.timeoutId) {
    a9.pJCkJ(clearTimeout, a8.timeoutId);
  }
  a8.timeoutId = a9.Kwzsr(setTimeout, () => fx.delete(a7), fy);
  a8.timeoutId.unref?.();
  fx.set(a7, a8);
};
const fA = a7 => {
  const a8 = {
    QyNDG: function (aa, ab) {
      return aa(ab);
    }
  };
  const a9 = fx.get(a7);
  if (a9) {
    if (a9.timeoutId) {
      a8.QyNDG(clearTimeout, a9.timeoutId);
    }
    fx.delete(a7);
  }
};
exports.gemini = async function (ah, ai, aj, ak) {
  const al = {
    YUFLi: function (ay) {
      return ay();
    },
    HWaYw: "gemini-2.5-flash",
    lDuKg: function (ay, az) {
      return ay + az;
    },
    NqamO: function (ay, az) {
      return ay + az;
    },
    ULLTG: "base64",
    IBqXx: function (ay, az) {
      return ay === az;
    },
    YiYEB: "kspvm",
    cEzqC: "ymsoh",
    NGseX: "user",
    TbbMn: "application/json",
    RPkCQ: function (ay, az) {
      return ay + az;
    },
    JRPgW: "empty",
    TiGlU: function (ay, az) {
      return ay || az;
    },
    zTUaQ: "model",
    cqYow: function (ay, az, aA) {
      return ay(az, aA);
    },
    osspc: function (ay, az) {
      return ay !== az;
    },
    nicct: "cKQSG",
    UElQk: function (ay, az) {
      return ay(az);
    },
    WSsrd: function (ay, az) {
      return ay(az);
    },
    RRuLk: "api_key",
    gayLy: "text",
    BGNNL: "mimetype",
    NMxZZ: "image",
    cVicW: "wnHqy",
    lhRTg: "yGtAY",
    SpVqe: "https://levanter.onrender.com/gemini",
    zFhfw: function (ay, az) {
      return ay === az;
    }
  };
  const am = bQ[ai] && bQ[ai].env || {};
  const an = am.GEMINI_API_KEY;
  if (!an) {
    throw new Error(exports.lang.plugins.common.gemini_missing_api_key);
  }
  const ap = {
    text: ah
  };
  const aq = am.GEMINI_MODEL || al.HWaYw;
  const as = aj && Buffer.isBuffer(aj.image);
  const au = al.lDuKg(al.NqamO(an, ai), ak ? Date.now() : "");
  const av = [ap];
  let aw;
  if (as) {
    av.push({
      inline_data: {
        mime_type: aj.mimetype,
        data: Buffer.from(aj.image).toString(al.ULLTG)
      }
    });
  }
  try {
    if (al.IBqXx(al.YiYEB, al.cEzqC)) {
      aa.logger.error(ab.message);
      al.YUFLi(ac);
    } else {
      const az = {
        role: al.NGseX,
        parts: av
      };
      const aA = {
        "Content-Type": al.TbbMn,
        "x-goog-api-key": an
      };
      const aB = {
        timeout: 15000,
        headers: aA
      };
      const aC = fx.get(au);
      const aD = [...(aC ? aC.history : []), az];
      const aE = await bA.post("https://generativelanguage.googleapis.com/v1beta/models/" + aq + ":generateContent", {
        contents: aD
      }, aB);
      const aF = aE.data?.promptFeedback?.blockReason;
      if (aF) {
        throw new Error("blocked:" + aF);
      }
      const aG = aE.data?.candidates?.[0];
      const aH = (aG?.content?.parts || []).map(aN => aN.text).filter(Boolean).join("");
      if (!aH) {
        throw new Error(al.RPkCQ(al.JRPgW, aG?.finishReason ? ":" + aG.finishReason : ""));
      }
      const aJ = al.TiGlU(aC, {
        history: []
      });
      const aK = {
        role: al.NGseX,
        parts: av
      };
      const aL = {
        role: al.zTUaQ,
        parts: aG.content.parts
      };
      const aM = {
        data: aH
      };
      aJ.history.push(aK, aL);
      al.cqYow(fz, au, aJ);
      return aM;
    }
  } catch (aN) {
    if (al.osspc(al.nicct, al.nicct)) {
      throw new ac(ad.response && af.response.data && ag.response.data.error.message || ah.message);
    } else {
      aw = al.UElQk(fw, aN);
      al.WSsrd(fA, au);
      const aP = aN.response?.data?.error?.details?.find?.(aQ => aQ && aQ.reason)?.reason;
      if (aP && /^API_KEY_/.test(aP)) {
        throw new Error(exports.lang.plugins.common.gemini_error + ": " + aw);
      }
    }
  }
  const ax = new bJ();
  ax.append(al.RRuLk, an);
  ax.append(al.gayLy, ah);
  ax.append("id", al.RPkCQ(ai, ak ? "" + Date.now() : ""));
  if (as) {
    ax.append(al.BGNNL, aj.mimetype);
    ax.append(al.NMxZZ, Buffer.from(aj.image).toString(al.ULLTG));
  }
  try {
    if (al.osspc(al.cVicW, al.lhRTg)) {
      const aR = await bA.post(al.SpVqe, ax, {
        timeout: 45000
      });
      if (al.zFhfw(200, aR.status) && aR.data) {
        return aR.data;
      }
      throw new Error("status " + aR.status);
    } else {
      const aT = aa.apply(ab, arguments);
      ac = null;
      return aT;
    }
  } catch (aT) {
    throw new Error(exports.lang.plugins.common.gemini_error + " — 0: " + aw + "; 1: " + al.WSsrd(fw, aT));
  }
};
exports.upscale = async function (a9) {
  const aa = {
    SgfGH: function (ab, ac) {
      return ab + ac;
    },
    vBVvq: function (ab, ac) {
      return ab + ac;
    },
    oDHQe: "../eplugins/",
    ccffl: ".js",
    xGZci: "utf-8",
    niEMq: function (ab, ac) {
      return ab(ac);
    },
    cONyB: function (ab, ac) {
      return ab(ac);
    },
    Ubtzd: function (ab, ac, ad) {
      return ab(ac, ad);
    },
    kKHqU: "arraybuffer",
    YRNfF: function (ab, ac) {
      return ab === ac;
    },
    UYDCm: "SydYv",
    FAYJo: "cJSub"
  };
  try {
    const ab = await aa.Ubtzd(d4, a9, !0);
    if (!ab) {
      throw new Error(exports.lang.plugins.common.upscale_upload_failed);
    }
    const ac = {
      imageUrl: ab
    };
    const ad = "https://api.nekolabs.web.id/tools/pxpic/upscale?" + new URLSearchParams(ac).toString();
    const af = await bA.get(ad);
    if (!af.data || !af.data.result) {
      throw new Error(exports.lang.plugins.common.upscale_invalid_response);
    }
    const ag = {
      responseType: aa.kKHqU
    };
    const ah = await bA.get(af.data.result, ag);
    return Buffer.from(ah.data);
  } catch (ai) {
    if (aa.YRNfF(aa.UYDCm, aa.FAYJo)) {
      const ak = au.join(av, aa.SgfGH(aa.SgfGH(aa.vBVvq(aa.oDHQe, aw), ax), aa.ccffl));
      if (!ay.existsSync(ak)) {
        return;
      }
      const al = {
        encoding: aa.xGZci
      };
      const am = az.readFileSync(ak, al);
      const an = aa.niEMq(aA, am);
      const ap = aa.cONyB(aB, am);
      for (const aq of an) {
        if (aN[aO]?.cammands) {
          delete aP[aQ].cammands[aq];
        }
      }
      for (const as of ap) {
        if (aR[aS]?.cammands) {
          delete aT[aU].cammands["" + as.on + as.type];
        }
      }
      delete aK.cache[aL.resolve(ak)];
      aM.unlinkSync(ak);
    } else {
      throw new Error(exports.lang.plugins.common.upscale_failed);
    }
  }
};
const fB = (a7, a8) => "" + a7 + a8;
async function fC(a7, a8, a9) {
  const aa = {
    zFsTY: "justify",
    YzhJd: "POST",
    ifGZY: "application/json; charset=UTF-8",
    QgREK: "gzip",
    eBQnl: "Truecaller/11.75.5 (Android;10)",
    KGxfh: "lvc22mp3l1sfv6ujg83rd17btt",
    yZyeD: "https://account-asia-south1.truecaller.com/v1/verifyOnboardingOtp",
    WQqpN: function (ac, ad) {
      return ac(ad);
    },
    OnzcC: function (ac, ad) {
      return ac === ad;
    },
    FsRnT: "ArjOI"
  };
  const ab = {
    method: aa.YzhJd,
    headers: {
      "content-type": aa.ifGZY,
      "accept-encoding": aa.QgREK,
      "user-agent": aa.eBQnl,
      clientsecret: aa.KGxfh
    },
    url: aa.yZyeD,
    data: {
      countryCode: a7.country,
      dialingCode: aa.WQqpN(Number, a7.countryCallingCode),
      phoneNumber: a7.nationalNumber,
      requestId: a8,
      token: a9
    }
  };
  try {
    if (aa.OnzcC(aa.FsRnT, aa.FsRnT)) {
      return (await aa.WQqpN(bA, ab)).data;
    } else {
      const ad = {};
      ad.width = ad;
      ad.align = aa.zFsTY;
      const af = this.heightOfString(ac, ad);
      af = ag.max(ah, af);
    }
  } catch (ad) {
    throw new Error(ad.message);
  }
}
exports.generateList = function (ab, ac, ad, af, ag, ah) {
  const ai = {
    TGLOJ: function (aj, ak) {
      return aj(ak);
    },
    yKDeQ: function (aj, ak) {
      return aj > ak;
    },
    yKsIV: function (aj, ak) {
      return aj + ak;
    },
    PcTxx: "&id",
    ukgeh: function (aj, ak, al) {
      return aj(ak, al);
    },
    thYsn: "text",
    TKlRV: function (aj, ak) {
      return aj === ak;
    },
    CFsgZ: "hjkjA",
    phfKl: function (aj, ak) {
      return aj !== ak;
    },
    pwlaO: "poll",
    NvGbU: "OPmRc",
    nsvcG: function (aj, ak) {
      return aj > ak;
    },
    yoeQj: function (aj, ak) {
      return aj !== ak;
    },
    ADjId: "jFwXY",
    nMtMR: "fHrsK",
    lOSah: function (aj, ak, al) {
      return aj(ak, al);
    },
    ADJgQ: function (aj, ak, al) {
      return aj(ak, al);
    }
  };
  if (Array.isArray(ab) && ac && ad && af) {
    if (ai.TKlRV(ai.CFsgZ, ai.CFsgZ)) {
      if (ai.phfKl(ai.pwlaO, bQ[ag].env.LIST_TYPE) || ah) {
        if (ai.phfKl(ai.NvGbU, ai.NvGbU)) {
          ai.TGLOJ(a9, aa);
        } else {
          if (ai.nsvcG(fn, 300)) {
            fn = 100;
          }
          let ak = ac + "\n";
          for (let al of ab) {
            if (ai.yoeQj(ai.ADjId, ai.nMtMR)) {
              ak += al._id ? ai.yKsIV(al._id.replace(ai.PcTxx, fn), al.text) : fn + " - " + al.text + "\n";
              const am = ai.lOSah(fB, fn, ag);
              const an = {
                id: fn,
                text: al.id,
                gid: ad,
                uid: af
              };
              exports.cached[am] = an;
              ai.ukgeh(setTimeout, () => delete exports.cached[am], 660000);
              fn++;
            } else {
              ai = aj.delay;
              ak = al.isJidGroup;
              am = an.isJidUser;
              ap = aq.getBinaryNodeChild;
              as = au.getBinaryNodeChildren;
            }
          }
          return {
            message: ak.trimEnd(),
            type: ai.thYsn
          };
        }
      }
      {
        ab = ab.slice(0, 12);
        let aq = [];
        for (let av of ab) {
          const aw = av.text.trimEnd();
          const ax = {
            optionName: aw
          };
          aq.push(ax);
          exports.cached[aw] = {
            id: aw,
            text: av.id,
            gid: ad,
            uid: af
          };
          ai.ADJgQ(setTimeout, () => delete exports.cached[aw], 660000);
        }
        const as = {
          name: ac,
          options: aq,
          selectableOptionsCount: 1
        };
        const au = {
          message: as,
          type: ai.pwlaO
        };
        return au;
      }
    } else {
      if (ai.yKDeQ(ap, 300)) {
        aq = 100;
      }
      let az = as + "\n";
      for (let aA of aH) {
        az += aA._id ? ai.yKsIV(aA._id.replace(ai.PcTxx, aU), aA.text) : aV + " - " + aA.text + "\n";
        const aB = ai.ukgeh(aW, aX, aY);
        const aC = {
          id: b0,
          text: aA.id,
          gid: b1,
          uid: b2
        };
        aZ.cached[aB] = aC;
        ai.ukgeh(b3, () => delete az.cached[aB], 660000);
        b5++;
      }
      return {
        message: az.trimEnd(),
        type: ai.thYsn
      };
    }
  }
};
exports.levanterTimeout = fq;
exports.googleImageSearch = eV;
exports.nameFromUrl = dE;
exports.getBuffer = dF;
exports.getJson = dG;
exports.apkMirror = f7;
exports.instagram = eX;
exports.facebook = eY;
exports.story = eZ;
exports.tiktok = f0;
exports.twitter = f1;
exports.y2mate = f2;
exports.pinterest = f3;
exports.pinterestSearch = f4;
exports.webpToMp4 = f5;
exports.mediafire = f6;
exports.reddit = f8;
exports.delTruecaller = async () => {
  const a7 = {
    tEqYI: function (a8) {
      return a8();
    }
  };
  dX.token = "";
  dX.number = "";
  dX.otp = "";
  dX.id = "";
  dX.login = !1;
  await a7.tEqYI(cI);
};
exports.dall3 = async function (a8, a9) {
  const aa = {
    wrcaP: "utf8",
    NrPto: function (ab, ac) {
      return ab == ac;
    },
    TrwkN: "object",
    MUjlC: function (ab, ac) {
      return ab == ac;
    },
    DuwCw: function (ab, ac) {
      return ab(ac);
    },
    JbgNP: function (ab, ac) {
      return ab + ac;
    },
    iiyih: "https://levanter.onrender.com/dall3",
    UIWwZ: function (ab, ac) {
      return ab !== ac;
    },
    EQhkH: "qQDko",
    fYgKj: "vqFhx"
  };
  try {
    const ab = {
      prompt: a8,
      cookie: bQ[a9].env.BING_COOKIE
    };
    return (await bA.post(aa.iiyih, ab)).data;
  } catch (ac) {
    if (aa.UIWwZ(aa.EQhkH, aa.fYgKj)) {
      throw new Error(ac.response && ac.response.data || ac.message);
    } else {
      let af = ac.response.data;
      af = ad.isBuffer(af) ? af.toString(aa.wrcaP) : af && aa.NrPto(aa.TrwkN, typeof af) ? af.error?.message || af.stringify(af) : aa.MUjlC(null, af) ? "" : aa.DuwCw(ag, af);
      return ("" + ah.response.status + (af ? aa.JbgNP(" ", af) : "")).slice(0, 240);
    }
  }
};
exports.videoToGif = ec;
exports.circleSticker = ed;
exports.tts = eb;
exports.sticker = e3;
exports.addExif = e0;
exports.getFfmpegBuffer = e1;
exports.cropsticker = e2;
exports.cropVideo = ea;
exports.getSongName = async (a7, a8) => {
  const a9 = {
    XDsGy: function (ab, ac) {
      return ab != ac;
    },
    sFdMO: "string",
    mrefh: function (ab, ac, ad) {
      return ab(ac, ad);
    }
  };
  if (a9.XDsGy(a9.sFdMO, typeof a7)) {
    return a7;
  }
  const aa = a7.match(dC);
  if (aa) {
    return (await a9.mrefh(dB, aa[1], a8)).title;
  }
  return a7;
};
exports.song = async (a9, aa, ab = {}) => {
  const ac = {
    uGBjq: function (aj, ak) {
      return aj == ak;
    },
    vFnNK: "string",
    LDoRU: function (aj, ak) {
      return aj == ak;
    },
    drRbm: function (aj, ak) {
      return aj === ak;
    },
    TrrpB: "Invalid ID or URL provided.",
    vDvhA: function (aj, ak, al) {
      return aj(ak, al);
    },
    kDsVj: function (aj, ak, al, am) {
      return aj(ak, al, am);
    }
  };
  let ad;
  let af = {};
  const ag = ac.uGBjq(ac.vFnNK, typeof a9) && a9.match(dC);
  const ah = ag ? ag[1] : ac.LDoRU(ac.vFnNK, typeof a9) && ac.drRbm(11, a9.length) ? a9 : null;
  if (!ah) {
    throw new Error(ac.TrrpB);
  }
  {
    const aj = await ac.vDvhA(dB, ah, aa);
    const ak = {
      title: aj.title,
      author: aj.author,
      thumbnail: aj.thumbnail
    };
    ad = await ac.kDsVj(dA, ah, aa, ab);
    af = ak;
  }
  const ai = {
    buffer: ad,
    ...af
  };
  return ai;
};
exports.audioCut = e4;
exports.avm = e5;
exports.videoHeightWidth = e6;
exports.videoTrim = e7;
exports.mergeVideo = e8;
exports.blackVideo = e9;
exports.cropVideo = ea;
exports.aliveMessage = ef;
exports.getUptime = eg;
exports.uptimeQuoteReplace = eh;
const fD = bF.simpleGit();
fD.log().then(a7 => {
  exports.formatter.n = a7.latest.author_name;
});
const fE = async () => {
  const a7 = {
    Rchsb: function (a8, a9, aa) {
      return a8(a9, aa);
    },
    tgLag: "poll",
    JlTNL: function (a8, a9) {
      return a8 !== a9;
    },
    WZozU: "trSfV"
  };
  try {
    if (a7.JlTNL(a7.WZozU, a7.WZozU)) {
      ah = ai.slice(0, 12);
      let aa = [];
      for (let ad of as) {
        const af = ad.text.trimEnd();
        const ag = {
          optionName: af
        };
        aa.push(ag);
        az.cached[af] = {
          id: af,
          text: ad.id,
          gid: aA,
          uid: aB
        };
        a7.Rchsb(aC, () => delete aa.cached[af], 660000);
      }
      const ab = {
        name: aq,
        options: aa,
        selectableOptionsCount: 1
      };
      const ac = {
        message: ab,
        type: a7.tgLag
      };
      return ac;
    } else {
      bH.emptyDirSync(eT);
    }
  } catch (a9) {
    exports.logger.error("Failed to clear temp directory: " + a9.message);
  }
};
exports.clearTempDir = fE;
setInterval(fE, 43200000);
exports.setCmd = ei;
exports.getCmd = ej;
exports.delCmd = ek;
exports.validateTime = dI.validateTime;
exports.participateInVote = em;
exports.createSchedule = dI.createSchedule;
exports.createStatusSchedule = dI.createStatusSchedule;
exports.getScheduleStatus = cT;
exports.delScheduleStatus = cU;
exports.deleteScheduleTask = dI.deleteScheduleTask;
exports.deleteScheduleStatusTask = dI.deleteScheduleStatusTask;
exports.newVote = en;
exports.delScheduleMessage = cA;
exports.getScheduleMessage = cB;
exports.getRam = () => Math.floor(bD.freemem() / 1048576) + "/" + Math.floor(bD.totalmem() / 1048576) + "MB";
const fF = async () => {
  const a7 = {
    jJmrP: function (a9, aa) {
      return a9 || aa;
    },
    lZLib: function (a9, aa) {
      return a9 < aa;
    },
    jAoov: function (a9, aa, ab) {
      return a9(aa, ab);
    },
    dqBuG: function (a9, aa, ab, ac) {
      return a9(aa, ab, ac);
    },
    hrLLO: function (a9, aa) {
      return a9 !== aa;
    },
    oLQUk: "WWtVC",
    RyJgt: function (a9, aa) {
      return a9 === aa;
    },
    qywcV: "wpmOr",
    waXEZ: "levanter",
    sepfZ: "master",
    Vrtfb: "master..levanter/master",
    NedJy: function (a9, aa) {
      return a9 + aa;
    },
    CAIVp: function (a9, aa) {
      return a9 + aa;
    },
    XkFyf: "..origin/",
    usywy: function (a9) {
      return a9();
    }
  };
  let a8;
  try {
    if (a7.hrLLO(a7.oLQUk, a7.oLQUk)) {
      const aa = a7.jJmrP(ag, "x");
      const ab = ah.includes(aa) ? 10 : 1;
      const ac = new ai(aa);
      for (let ad = 0; a7.lZLib(ad, ab); ad++) {
        const af = aw.replace(aa, ad);
        if (!ac.test(af)) {
          a7.jAoov(ax, af, ad);
        }
        if (ac.test(af)) {
          a7.dqBuG(ay, af, az, aA);
        }
      }
    } else {
      if (process.env.HEROKU_TEST) {
        if (a7.RyJgt(a7.qywcV, a7.qywcV)) {
          const aa = (await fD.getRemotes(!0)).find(ab => ab.name === "levanter");
          if (aa) {
            if (a7.hrLLO(aa.refs, d2)) {
              await fD.removeRemote(a7.waXEZ).catch(() => {});
              await fD.addRemote(a7.waXEZ, d2);
            }
          } else {
            await fD.addRemote(a7.waXEZ, d2);
          }
          await fD.fetch(a7.waXEZ, a7.sepfZ);
          a8 = await fD.log([a7.Vrtfb]);
        } else {
          ab[ac] = ad[af];
        }
      } else {
        await fD.fetch().catch(() => {});
        a8 = await fD.log([a7.NedJy(a7.CAIVp(bL.BRANCH, a7.XkFyf), bL.BRANCH)]);
      }
      if (a7.RyJgt(0, a8.total)) {
        return [];
      } else {
        return a8.all.map(ac => ac.message).reverse();
      }
    }
  } catch (ac) {
    exports.logger.error(ac.message);
    a7.usywy(dK);
  }
};
let fG = [];
let fH = null;
exports.groqResponse = async aa => {
  const ab = {
    rVDyZ: function (ac, ad) {
      return ac !== ad;
    },
    nwBVJ: "rGttT",
    fWsob: "yElmI",
    wygYz: "https://open.spotify.com/(playlist|track)/([a-zA-Z0-9]+)?",
    Bzecg: function (ac, ad, af) {
      return ac(ad, af);
    },
    jYzwR: function (ac, ad) {
      return ac === ad;
    },
    lUQtq: "system",
    MfbfT: "user",
    zuXKw: function (ac, ad) {
      return ac !== ad;
    },
    bmkUg: "hxAWi",
    OjjTV: "https://api.groq.com/openai/v1/chat/completions"
  };
  if (fH) {
    fH.refresh();
  } else {
    fH = ab.Bzecg(setTimeout, () => {
      if (ab.rVDyZ(ab.nwBVJ, ab.fWsob)) {
        fG = [];
        fH = null;
      } else {
        a9 = this.page.margins.top;
        aa = 0;
      }
    }, 900000);
  }
  if (ab.jYzwR(0, fG.length) && process.env.GROQ_SYSTEM_MSG) {
    fG.push({
      role: ab.lUQtq,
      content: process.env.GROQ_SYSTEM_MSG
    });
  }
  fG.push({
    role: ab.MfbfT,
    content: aa
  });
  try {
    if (ab.zuXKw(ab.bmkUg, ab.bmkUg)) {
      const ad = new a9(ab.wygYz);
      const af = aa.match(ad);
      return !!af && !!af[2] && af[1];
    } else {
      const ad = {
        messages: fG,
        model: bL.GROQ_MODEL
      };
      const af = {
        Authorization: "Bearer " + (bL.GROQ_API_KEY || ff)
      };
      const ag = {
        headers: af
      };
      const ah = await bA.post(ab.OjjTV, ad, ag);
      const [ai] = ah.data.choices;
      fG.push(ai.message);
      return ai.message.content.replace(/\*\*/g, "*");
    }
  } catch (aj) {
    throw new Error(aj.response && aj.response.data && aj.response.data.error.message || aj.message);
  }
};
exports.isUpdate = fF;
const fI = async a7 => {
  const a8 = {
    TsxkP: function (a9, aa) {
      return a9(aa);
    },
    sRUlI: function (a9) {
      return a9();
    },
    TjKmS: function (a9, aa) {
      return a9(aa);
    },
    SgdrD: "Please set VPS = true, or open an issue with proper information\n\nhttps://github.com/lyfe00011/levanter/wiki/platform",
    AUhEq: function (a9) {
      return a9();
    },
    Ohitj: function (a9, aa) {
      return a9 !== aa;
    },
    DXUsf: "YdhGm"
  };
  try {
    if (bL.VPS && !process.env.KOYEB) {
      await a8.TsxkP(fJ, a7);
    } else if (bL.HEROKU_API_KEY && bL.HEROKU_APP_NAME) {
      await a8.sRUlI(fK);
    } else if (bL.KOYEB_NAME && bL.KOYEB_API) {
      await a8.TjKmS(eG, "0");
    } else if (bL.RENDER_NAME && bL.RENDER_API_KEY) {
      await a8.sRUlI(eH);
    } else if (!a7) {
      throw new Error(a8.SgdrD);
    }
    if (a7 && !bL.VPS) {
      a8.AUhEq(dK);
    }
  } catch (a9) {
    if (a8.Ohitj(a8.DXUsf, a8.DXUsf)) {
      if (ab) {
        const ab = ag.apply(ah, arguments);
        ai = null;
        return ab;
      }
    } else {
      throw a9;
    }
  }
};
const fJ = async a7 => {
  const a8 = {
    hPMXD: function (ab) {
      return ab();
    },
    NIrWE: "Unhandled Rejection",
    aEhcg: function (ab) {
      return ab();
    },
    pifaR: "origin",
    fOvkD: "merge",
    kmlox: "--abort",
    HqPrD: "rebase",
    TUFmo: "master",
    DnkGD: "--hard",
    bDpMe: "origin/master",
    MMXeC: function (ab) {
      return ab();
    },
    AkhRs: function (ab, ac) {
      return ab === ac;
    },
    tOCax: "AArcs",
    dkegD: "hjprA",
    gkYpy: "yarn install --network-concurrency 3",
    MsHNz: "inherit",
    deSza: "TjESq",
    EXwdP: "yarn cache clean",
    RtlgC: "rXAuZ",
    UUWUO: "HkFwc",
    PXiGp: function (ab, ac, ad) {
      return ab(ac, ad);
    }
  };
  const a9 = a8.aEhcg(bF);
  try {
    await a9.fetch(a8.pifaR);
    await a9.raw([a8.fOvkD, a8.kmlox]).catch(() => {});
    await a9.raw([a8.HqPrD, a8.kmlox]).catch(() => {});
    await a9.checkout(a8.TUFmo);
    await a9.reset([a8.DnkGD, a8.bDpMe]);
  } catch (ab) {
    exports.logger.error(ab);
    if (a7) {
      a8.MMXeC(dK);
    }
    return !1;
  }
  try {
    if (a8.AkhRs(a8.tOCax, a8.dkegD)) {
      ab.logger.error(ac);
      if (ad) {
        a8.hPMXD(af);
      }
      return !1;
    } else {
      bB.execSync(a8.gkYpy, {
        shell: !0,
        stdio: a8.MsHNz
      });
    }
  } catch {
    if (a8.AkhRs(a8.deSza, a8.deSza)) {
      try {
        bB.execSync(a8.EXwdP, {
          shell: !0,
          stdio: a8.MsHNz
        });
        bB.execSync(a8.gkYpy, {
          shell: !0,
          stdio: a8.MsHNz
        });
      } catch (ad) {
        if (a8.AkhRs(a8.RtlgC, a8.UUWUO)) {
          a9.logger.error(aa, a8.NIrWE);
        } else {
          exports.logger.error(ad);
          if (a7) {
            a8.MMXeC(dK);
          }
          return !1;
        }
      }
    } else {
      throw new a9(aa.message);
    }
  }
  const aa = a7 ? 0 : 4000;
  await exports.sleep(5000);
  a8.PXiGp(setTimeout, dL, aa);
  return !0;
};
const fK = async () => {
  const a7 = {
    QxbNd: function (a8, a9, aa) {
      return a8(a9, aa);
    },
    mprkj: "all",
    oSVkP: "yarn install --network-concurrency 3",
    zXPSJ: "inherit",
    ZDAAd: function (a8, a9, aa) {
      return a8(a9, aa);
    },
    XURsS: function (a8, a9) {
      return a8 === a9;
    },
    HatiS: function (a8, a9) {
      return a8(a9);
    },
    IKfQH: function (a8, a9) {
      return a8 === a9;
    },
    tInCY: "IDNdz",
    TRZGF: "Please provide HEROKU_API_KEY and HEROKU_APP_NAME in the config",
    YnuUU: function (a8) {
      return a8();
    },
    ofjor: "origin",
    rzbGJ: function (a8, a9) {
      return a8 !== a9;
    },
    shVgl: "KUaIl",
    CYYII: "levanter",
    yROYP: "master",
    SoPKg: "true",
    OwXAL: function (a8, a9) {
      return a8 === a9;
    },
    yypPf: "dNiph",
    NhbhQ: "heroku",
    JzdFv: function (a8, a9) {
      return a8 === a9;
    },
    WRHPk: "xsrKH",
    GRgvt: "QbULZ",
    loaTb: "Error adding Heroku remote:",
    GQyoP: "ACRrT"
  };
  try {
    if (a7.IKfQH(a7.tInCY, a7.tInCY)) {
      if (!bL.HEROKU_API_KEY || !bL.HEROKU_APP_NAME) {
        throw new Error(a7.TRZGF);
      }
      const a8 = a7.YnuUU(bF);
      try {
        await a8.reset(bF.ResetMode.HARD);
        if (process.env.HEROKU_TEST) {
          await a8.fetch(a7.ofjor, bL.BRANCH);
        } else if (a7.rzbGJ(a7.shVgl, a7.shVgl)) {
          if (!ac) {
            throw new ad(af.lang.extra.id_missing);
          }
          return a7.QxbNd(ag, a7.mprkj, ah);
        } else {
          const ab = (await a8.getRemotes(!0)).find(ac => ac.name === "levanter");
          if (ab) {
            if (a7.rzbGJ(ab.refs, d2)) {
              await a8.removeRemote(a7.CYYII);
              await a8.addRemote(a7.CYYII, d2);
            }
          } else {
            await a8.addRemote(a7.CYYII, d2);
          }
          await a8.fetch(a7.CYYII, a7.yROYP);
          await a8.pull(a7.CYYII, a7.yROYP, {
            "--rebase": a7.SoPKg
          });
        }
      } catch (ac) {
        throw new Error(ac.message || ac);
      }
      const a9 = "https://api:" + bL.HEROKU_API_KEY + "@git.heroku.com/" + bL.HEROKU_APP_NAME + ".git";
      try {
        if (a7.OwXAL(a7.yypPf, a7.yypPf)) {
          await a8.addRemote(a7.NhbhQ, a9);
        } else {
          a8.execSync(a7.oSVkP, {
            shell: true,
            stdio: a7.zXPSJ
          });
        }
      } catch (af) {
        if (a7.JzdFv(a7.WRHPk, a7.GRgvt)) {
          throw new aa(ab.message || ac);
        } else {
          exports.logger.error(a7.loaTb, af);
        }
      }
      try {
        await a8.push(a7.NhbhQ, bL.BRANCH);
      } catch (ah) {
        if (a7.OwXAL(a7.GQyoP, a7.GQyoP)) {
          throw new Error(ah.message || ah);
        } else {
          if (!ah) {
            throw new ai(aj.lang.extra.id_missing);
          }
          return a7.ZDAAd(ak, a7.XURsS(a7.mprkj, al) ? am : a7.HatiS(an, ap), aq);
        }
      }
    } else {
      const ak = ab.parsePhoneNumber("+" + ac.replace("+", ""));
      ad = ak.nationalNumber;
      af = ak.country;
    }
  } catch (ak) {
    exports.logger.error(ak);
    throw ak;
  }
};
const {
  computeBudgetStats: fL
} = require("./budgetStats");
function fM(a7, a8, a9) {
  const aa = {
    ihTwg: function (ab, ac) {
      return ab + ac;
    },
    wMidX: "once",
    UsCwE: "repeat",
    OkqIy: "every",
    OwRet: "Error adding Heroku remote:",
    fmiXM: function (ab, ac) {
      return ab(ac);
    },
    uvhWD: function (ab, ac) {
      return ab < ac;
    },
    YWfBd: function (ab, ac) {
      return ab - ac;
    },
    DqZSb: function (ab, ac) {
      return ab !== ac;
    },
    UUiee: "qhxgq",
    edTrH: "summary.pdf",
    hpfrs: "error",
    tjDcK: "Helvetica-Oblique",
    ofGzU: "center",
    GCbiw: "Helvetica",
    TsLeM: function (ab, ac) {
      return ab + ac;
    },
    dhmTD: function (ab, ac) {
      return ab === ac;
    },
    QIyui: "black",
    hGELX: function (ab, ac) {
      return ab > ac;
    },
    uuvmX: "green",
    VKjIs: "red",
    iLZlX: "Helvetica-Bold",
    igerk: "Income",
    xczzE: function (ab, ac) {
      return ab - ac;
    },
    fXnfj: function (ab, ac) {
      return ab * ac;
    },
    fGYBl: "Expense",
    nKRze: function (ab, ac) {
      return ab - ac;
    },
    lBCgC: function (ab, ac) {
      return ab * ac;
    },
    BqVJC: "Earn",
    gLTBC: function (ab, ac) {
      return ab - ac;
    },
    jRcLd: "Savings",
    ZHxkD: function (ab, ac) {
      return ab >= ac;
    },
    qHvwr: "gray",
    NfINF: "XTIig",
    mxzTd: "hSCuQ",
    gGMQd: "Top Expense Categories",
    DXnzA: "hhfOw",
    NDGhl: function (ab, ac) {
      return ab / ac;
    },
    IRRRB: "Top Income Categories",
    kkXMZ: "Date",
    Pyknh: "Category",
    mODLx: "Amount",
    WfiOo: "finish"
  };
  return new Promise((ab, ac) => {
    const ad = {
      lxBGR: function (af, ag) {
        return aa.uvhWD(af, ag);
      },
      DEaCX: function (af, ag) {
        return aa.YWfBd(af, ag);
      }
    };
    if (aa.DqZSb(aa.UUiee, aa.UUiee)) {
      const aj = /[\w-]+@(s\.whatsapp\.net|g\.us)/g;
      const ak = a9.match(aj) || [];
      const al = aa.replace(aj, "").trim().replace(/^,|,$/g, "").trim();
      const am = al.match(/^([0-9*\/\- ,:]+)/);
      const an = am ? am[0].trim() : null;
      let ap = an ? al.slice(aa.ihTwg(al.indexOf(an), an.length))?.replace(/^[, ]+/, "").trim() : null;
      let aq = aa.wMidX;
      if (ap && (ap.includes(aa.UsCwE) || ap.includes(aa.OkqIy))) {
        aq = aa.UsCwE;
      }
      return {
        jids: ak,
        time: an,
        once: aq
      };
    } else {
      const ag = {
        size: "A4"
      };
      const ah = new fg(ag);
      const ai = bE.join(eT, aa.edTrH);
      const aj = bH.createWriteStream(ai);
      aj.on(aa.hpfrs, av => ac(av.message));
      ah.pipe(aj);
      ah.moveTo(72, 25).lineTo(525, 25).lineWidth(0.5).stroke().opacity(1);
      ah.font(aa.tjDcK).text("Summary For The Period Of " + a8 + " to " + a9, 100, 28, {
        width: 404,
        align: aa.ofGzU,
        height: 15
      }).font(aa.GCbiw);
      ah.moveTo(72, 40).lineTo(525, 40).lineWidth(0.5).stroke().opacity(1);
      const ak = aa.TsLeM(a7.totalIncome, "");
      const al = aa.ihTwg(a7.totalExpense, "");
      const am = aa.TsLeM(Math.abs(a7.netEarn), "");
      const an = aa.dhmTD(0, a7.netEarn) ? aa.QIyui : aa.hGELX(a7.netEarn, 0) ? aa.uuvmX : aa.VKjIs;
      ah.font(aa.iLZlX).fontSize(10);
      ah.text(aa.igerk, 100, 50);
      ah.moveTo(90, 63).opacity(0.4).lineTo(155, 63).lineWidth(0.5).stroke().opacity(1);
      ah.fillColor(aa.uuvmX).font(aa.GCbiw).text(ak, aa.xczzE(120, aa.fXnfj(3, ak.length)), 66).fillColor(aa.QIyui);
      ah.font(aa.iLZlX).text(aa.fGYBl, 230, 50);
      ah.moveTo(220, 63).opacity(0.4).lineTo(290, 63).lineWidth(0.5).stroke().opacity(1);
      ah.fillColor(aa.VKjIs).font(aa.GCbiw).text(al, aa.nKRze(255, aa.lBCgC(3, al.length)), 66).fillColor(aa.QIyui);
      ah.font(aa.iLZlX).text(aa.BqVJC, 370, 50);
      ah.moveTo(360, 63).opacity(0.4).lineTo(410, 63).lineWidth(0.1).stroke().opacity(1);
      ah.fillColor(an).font(aa.GCbiw).text(am, aa.gLTBC(385, aa.fXnfj(3, am.length)), 66).fillColor(aa.QIyui);
      ah.font(aa.iLZlX).text(aa.jRcLd, 460, 50);
      ah.moveTo(450, 63).opacity(0.4).lineTo(510, 63).lineWidth(0.5).stroke().opacity(1);
      const ap = aa.ihTwg(a7.savingsRate, "%");
      const aq = aa.ZHxkD(a7.savingsRate, 0) ? aa.uuvmX : aa.VKjIs;
      ah.fillColor(aq).font(aa.GCbiw).text(ap, aa.gLTBC(475, aa.fXnfj(3, ap.length)), 66).fillColor(aa.QIyui);
      ah.moveTo(72, 80).lineTo(525, 80).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
      let as = 87;
      ah.fontSize(9).font(aa.GCbiw);
      ah.fillColor(aa.qHvwr).text("Daily Avg Income: " + a7.dailyAvgIncome, 90, as).text("Daily Avg Expense: " + a7.dailyAvgExpense, 230, as).text("Days Tracked: " + a7.dayCount, 400, as).fillColor(aa.QIyui);
      as += 16;
      if (aa.hGELX(a7.topExpenseCategories.length, 0)) {
        if (aa.DqZSb(aa.NfINF, aa.mxzTd)) {
          ah.moveTo(72, as).lineTo(525, as).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
          as += 7;
          ah.font(aa.iLZlX).fontSize(10).text(aa.gGMQd, 90, as);
          as += 15;
          ah.font(aa.GCbiw).fontSize(9);
          for (const av of a7.topExpenseCategories) {
            if (aa.DqZSb(aa.DXnzA, aa.DXnzA)) {
              a9.logger.error(aa.OwRet, aa);
            } else {
              const ax = aa.ihTwg(av.category.charAt(0).toUpperCase(), av.category.slice(1));
              const ay = "|".repeat(Math.max(1, Math.round(aa.NDGhl(av.percentage, 5))));
              ah.fillColor(aa.VKjIs).text(ay, 90, as).fillColor(aa.QIyui);
              ah.text("" + ax, 170, as);
              ah.text("" + av.amount, 310, as);
              ah.fillColor(aa.qHvwr).text(av.percentage + "%", 370, as).fillColor(aa.QIyui);
              as += 13;
            }
          }
          as += 5;
        } else {
          let aA = "";
          for (let aB = 0; ad.lxBGR(aB, ag.length); aB++) {
            aA += ah.fromCharCode(ad.DEaCX(ai.charCodeAt(aB), aj));
          }
          return aA;
        }
      }
      if (aa.hGELX(a7.topIncomeCategories.length, 0)) {
        ah.moveTo(72, as).lineTo(525, as).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
        as += 7;
        ah.font(aa.iLZlX).fontSize(10).text(aa.IRRRB, 90, as);
        as += 15;
        ah.font(aa.GCbiw).fontSize(9);
        for (const aA of a7.topIncomeCategories) {
          const aB = aa.ihTwg(aA.category.charAt(0).toUpperCase(), aA.category.slice(1));
          const aC = "|".repeat(Math.max(1, Math.round(aa.NDGhl(aA.percentage, 5))));
          ah.fillColor(aa.uuvmX).text(aC, 90, as).fillColor(aa.QIyui);
          ah.text("" + aB, 170, as);
          ah.text("" + aA.amount, 310, as);
          ah.fillColor(aa.qHvwr).text(aA.percentage + "%", 370, as).fillColor(aa.QIyui);
          as += 13;
        }
        as += 5;
      }
      const au = {
        headers: ["Id", aa.kkXMZ, aa.Pyknh, aa.mODLx],
        rows: a7.rows
      };
      ah.moveTo(72, as).lineTo(525, as).lineWidth(0.5).opacity(0.3).stroke().opacity(1);
      as += 5;
      ah.y = as;
      ah.create(au);
      ah.end();
      aj.on(aa.WfiOo, function () {
        aa.fmiXM(ab, ai);
      });
    }
  });
}
async function fN(a7, a8, a9) {
  const aa = {
    OpibX: "POST",
    vJLPb: "application/json; charset=UTF-8",
    mAZEN: "gzip",
    uchvn: "Truecaller/11.75.5 (Android;10)",
    yRsJM: "lvc22mp3l1sfv6ujg83rd17btt",
    Xxvbg: "https://account-asia-south1.truecaller.com/v2/sendOnboardingOtp",
    EqrIi: function (ac, ad) {
      return ac(ad);
    },
    XCMbk: "GOOGLE_PLAY",
    dmZpi: function (ac) {
      return ac();
    },
    BlYGR: "Android",
    qCZAI: "GMS",
    KYeDZ: "region-2",
    ePBuy: function (ac, ad) {
      return ac === ad;
    },
    OsYzz: function (ac, ad) {
      return ac(ad);
    }
  };
  const ab = {
    method: aa.OpibX,
    headers: {
      "content-type": aa.vJLPb,
      "accept-encoding": aa.mAZEN,
      "user-agent": aa.uchvn,
      clientsecret: aa.yRsJM
    },
    url: aa.Xxvbg,
    data: {
      countryCode: a7.country,
      dialingCode: aa.EqrIi(Number, a7.countryCallingCode),
      installationDetails: {
        app: {
          buildVersion: 5,
          majorVersion: 11,
          minorVersion: 7,
          store: aa.XCMbk
        },
        device: {
          deviceId: aa.dmZpi(a9),
          language: "en",
          manufacturer: a8.manufacturer,
          model: a8.model,
          osName: aa.BlYGR,
          osVersion: "10",
          mobileServices: [aa.qCZAI]
        },
        language: "en"
      },
      phoneNumber: a7.nationalNumber,
      region: aa.KYeDZ,
      sequenceNo: aa.ePBuy("NG", a7.country) ? 3 : 2
    }
  };
  try {
    return (await aa.OsYzz(bA, ab)).data;
  } catch (ac) {
    throw new Error(ac.message);
  }
}
function fO() {
  const a8 = {
    dAiVB: "abcdefghijklmnopqrstuvwxyz0123456789",
    tbyFu: function (ac, ad) {
      return ac < ad;
    },
    dzgAt: function (ac, ad) {
      return ac * ad;
    }
  };
  const a9 = a8;
  let aa = "";
  const ab = a9.dAiVB;
  for (let ac = 0; a9.tbyFu(ac, 16); ac++) {
    aa += ab.charAt(Math.floor(a9.dzgAt(36, Math.random())));
  }
  return aa;
}
exports.computeBudgetStats = fL;
exports.updateNow = fI;
exports.getNumbers = function (a7 = "") {
  const a8 = {
    IqotB: function (aa, ab, ac) {
      return aa(ab, ac);
    }
  };
  const a9 = [];
  a8.IqotB(fp, a7, function (aa) {
    if (!a9.includes(aa)) {
      a9.push(aa);
    }
  });
  return a9;
};
exports.summary = async function (a7, a8, a9) {
  const aa = {
    uMXij: function (al, am) {
      return al && am;
    },
    GFWIR: function (al, am, an, ap, aq, as) {
      return al(am, an, ap, aq, as);
    },
    gGRNB: function (al, am) {
      return al(am);
    },
    VDYZf: function (al, am, an, ap) {
      return al(am, an, ap);
    }
  };
  let ab;
  if (aa.uMXij(a8, a9)) {
    ab = {
      from: a8.trim(),
      to: a9.trim()
    };
  }
  const ac = new Date();
  const ad = ac.getDate();
  const af = dZ[ac.getMonth()];
  const ag = ac.getFullYear();
  const ah = await aa.GFWIR(cx, a7, af, undefined, ag, ab);
  const ai = aa.gGRNB(fL, ah);
  const aj = await aa.VDYZf(fM, ai, a8 || "1 " + af + " " + ag, a9 || ad + " " + af + " " + ag);
  const ak = bH.readFileSync(aj);
  bH.unlinkSync(aj);
  return ak;
};
dO.search = async ac => {
  const ad = {
    rurvH: "TEL",
    IstnT: function (ag, ah) {
      return ag(ah);
    },
    MTtvI: "END:VCARD",
    vudko: "moment-timezone",
    mQvBG: "UTC",
    mJYRm: "DD/MM/YYYY",
    hIGLE: function (ag, ah) {
      return ag(ah);
    },
    DnKcB: function (ag, ah) {
      return ag(ah);
    },
    NuWLt: function (ag, ah) {
      return ag === ah;
    },
    cOtoV: "qKFYj",
    qTiEX: "vcCYF",
    tRajt: function (ag, ah) {
      return ag !== ah;
    },
    uBYmE: "EBdYs",
    DlxZY: "https://search5-noneu.truecaller.com/v2/search",
    HOiKO: "SEARCHRESULTS,HISTORY,DETAILS",
    ejgUY: "json",
    BWsgX: "application/json; charset=UTF-8",
    xqMAR: "gzip",
    IXTlb: "Truecaller/11.75.5 (Android;10)",
    lGuuK: "lvc22mp3l1sfv6ujg83rd17btt",
    LBuog: "qmgKy",
    QWYuN: "cUfrK",
    iGQhp: "https://nobitaaahha-6103f058b087.herokuapp.com/truecaller",
    ueQWL: function (ag, ah) {
      return ag !== ah;
    },
    ckbNp: function (ag, ah, ai, aj) {
      return ag(ah, ai, aj);
    },
    UHCFt: "Verified",
    KiuBo: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    CtOcs: function (ag, ah) {
      return ag(ah);
    },
    tpJdI: "true",
    nMqCj: function (ag, ah, ai) {
      return ag(ah, ai);
    },
    DVguQ: "xEuPD",
    vaHzu: "qxkVV",
    yVahp: "Sent"
  };
  ac = ad.hIGLE(cV, ac);
  if (!dX.token) {
    const ag = bL.TRUECALLER || (await ad.DnKcB(cG, "t"));
    if (ag) {
      dX.token = ad.DnKcB(fv, ag);
    }
  }
  if (dX.token) {
    let ah;
    let ai;
    try {
      if (ad.NuWLt(ad.cOtoV, ad.qTiEX)) {
        a9.emptyDirSync(af);
      } else {
        const al = eB.parsePhoneNumber("+" + ac.replace("+", ""));
        ac = al.nationalNumber;
        ah = al.country;
      }
    } catch (am) {
      if (ad.tRajt(ad.uBYmE, ad.uBYmE)) {
        const ap = {
          pWomK: ad.rurvH,
          hYVQq: function (au, av) {
            return ad.IstnT(au, av);
          }
        };
        const aq = a9.toString();
        const as = [];
        aq.split(ad.MTtvI).forEach(au => {
          if (!au.trim()) {
            return;
          }
          const av = {};
          au.split(/\r?\n/).forEach(aw => {
            if (aw.startsWith("FN")) {
              av.name = aw.substring(3);
            } else if (aw.startsWith(ap.pWomK)) {
              const ax = aw.replace(/\D/g, "");
              if (/^\d+$/.test(ax)) {
                av.phone = ax;
              }
            }
          });
          if (av.name && av.phone) {
            av.jid = ap.hYVQq(aq, av.phone);
            as.push(av);
          }
        });
        return as;
      } else {
        const ap = {
          message: exports.lang.plugins.common.truecaller_invalid_mobile
        };
        return ap;
      }
    }
    try {
      if (process.versions.node.startsWith("16")) {
        ai = (await bA.get(ad.DlxZY, {
          params: {
            q: ac,
            countryCode: ah,
            type: 4,
            locAddr: "",
            placement: ad.HOiKO,
            encoding: ad.ejgUY
          },
          headers: {
            "content-type": ad.BWsgX,
            "accept-encoding": ad.xqMAR,
            "user-agent": ad.IXTlb,
            Authorization: "Bearer " + dX.token,
            clientsecret: ad.lGuuK
          }
        })).data.data[0];
      } else if (ad.tRajt(ad.LBuog, ad.QWYuN)) {
        const aq = {
          number: ac,
          countryCode: ah,
          token: dX.token
        };
        ai = (await bA.post(ad.iGQhp, aq)).data.data[0];
      } else {
        throw new a9(af.lang.plugins.common.spotify_download_failed);
      }
    } catch (au) {
      throw new Error(au.message);
    }
    const aj = {
      name: ai.name,
      gender: ai.gender,
      numberType: ai.phones[0].numberType,
      type: ai.phones[0].type,
      carrier: ai.phones[0].carrier,
      dialingCode: ai.phones[0].dialingCode,
      countryCode: ai.addresses[0].countryCode,
      city: ai.addresses[0].city,
      number: ai.phones[0].e164Format,
      email: ai.internetAddresses[0] && ai.internetAddresses[0].id
    };
    return aj;
  }
  if (dX.login) {
    const av = {
      message: exports.lang.plugins.common.truecaller_invalid_code
    };
    if (!ac || ad.ueQWL(6, ac.length)) {
      return av;
    }
    const aw = await ad.ckbNp(fC, eB.parsePhoneNumber(dX.number), dX.id, ac);
    if (ad.NuWLt(ad.UHCFt, aw.message)) {
      await ad.KiuBo(cH, ad.CtOcs(fu, aw.installationId), dX.number);
      dX.token = aw.installationId;
    }
    return {
      message: aw.message
    };
  }
  const af = {
    message: eW
  };
  if (!dX.otp) {
    dX.otp = ad.tpJdI;
    ad.nMqCj(setTimeout, () => dX.otp = "", 60000);
    return af;
  }
  if (!dX.login) {
    let ax;
    try {
      if (ad.ueQWL(ad.DVguQ, ad.vaHzu)) {
        ax = eB.parsePhoneNumber("+" + ac.replace("+", ""));
      } else {
        const aA = ad.IstnT(ab, ad.vudko);
        const aB = ac.TIMEZONE || ad.env.TZ || ad.mQvBG;
        return aA.tz(af, aB).format(ad.mJYRm);
      }
    } catch (aA) {
      const aB = {
        message: exports.lang.plugins.common.truecaller_invalid_number
      };
      return aB;
    }
    const ay = await ad.ckbNp(fN, ax, exports.getRandom(el), fO);
    dX.id = ay.requestId;
    dX.number = ax.number;
    dX.login = !dX.login;
    ad.nMqCj(setTimeout, () => dX.login = !dX.login, 300000);
    return {
      message: ad.NuWLt(ad.yVahp, ay.message) ? exports.lang.plugins.common.truecaller_sent : ay.message
    };
  }
};
exports.addAudioMetaData = async (a7, a8, a9, aa, ab) => {
  const ac = {
    YvxeV: function (af, ag) {
      return af + ag;
    },
    WRVNm: function (af, ag) {
      return af / ag;
    },
    WqNcJ: "green",
    RlRje: "black",
    PtsCl: "gray",
    xIQCp: function (af, ag) {
      return af === ag;
    },
    yJiQV: "xJtLd",
    gMbxQ: "ntatd",
    ujERn: function (af, ag) {
      return af || ag;
    },
    hhhdC: function (af, ag) {
      return af(ag);
    },
    Tpbef: "missing title",
    PtbdV: "TIT2",
    DpAVA: "TPE1",
    DoSTD: "APIC",
    yGZmZ: function (af, ag, ah) {
      return af(ag, ah);
    }
  };
  let ad;
  if (ab) {
    ad = (await ac.yGZmZ(dF, ab, false)).buffer;
  }
  return new Promise((af, ag) => {
    const ah = {
      PTHGf: function (ai, aj) {
        return ac.YvxeV(ai, aj);
      },
      rYKjT: function (ai, aj) {
        return ac.WRVNm(ai, aj);
      },
      gCkHa: ac.WqNcJ,
      jOAks: ac.RlRje,
      PsuzJ: ac.PtsCl
    };
    if (ac.xIQCp(ac.yJiQV, ac.gMbxQ)) {
      const aj = ah.PTHGf(ap.category.charAt(0).toUpperCase(), aq.category.slice(1));
      const ak = "|".repeat(as.max(1, au.round(ah.rYKjT(av.percentage, 5))));
      aw.fillColor(ah.gCkHa).text(ak, 90, ax).fillColor(ah.jOAks);
      ay.text("" + aj, 170, az);
      aA.text("" + aB.amount, 310, aC);
      aD.fillColor(ah.PsuzJ).text(aE.percentage + "%", 370, aF).fillColor(ah.jOAks);
      aG += 13;
    } else {
      if (!ac.ujERn(a7, a8)) {
        ac.hhhdC(ag, new Error(ac.Tpbef));
      }
      const aj = new bs(a7);
      if (a8) {
        aj.setFrame(ac.PtbdV, a8);
      }
      if (a9) {
        aj.setFrame(ac.DpAVA, [a9]);
      }
      if (ad) {
        aj.setFrame(ac.DoSTD, {
          type: 3,
          data: ad,
          description: ac.ujERn(aa, "")
        });
      }
      aj.addTag();
      const ak = a8 + ".mp3";
      const al = Buffer.from(aj.arrayBuffer);
      bH.writeFileSync(ak, al);
      ac.hhhdC(af, bH.readFileSync(ak));
      bH.rmSync(ak);
    }
  });
};
exports.genNum = a7 => a7 != "iloveyoulyfebewithmeforeverdontleavemeplsplspls";
exports._git = "lyfe00011";
exports.formatter = {};
exports.genNumb = fp;
const fP = require("./calendar");
const fQ = require("./google-auth");
const fR = require("./gdrive");
exports.addCalendarEvent = fP.addCalendarEvent;
exports.listCalendarEvents = fP.listCalendarEvents;
exports.deleteCalendarEvent = fP.deleteCalendarEvent;
exports.listDriveFiles = fR.listDriveFiles;
exports.deleteDriveFile = fR.deleteDriveFile;
exports.downloadDriveFile = fR.downloadDriveFile;
exports.uploadFile = fR.uploadFile;
exports.refreshUserToken = fQ.refreshUserToken;
exports.initiateUserToken = fQ.initiateUserToken;
exports.validateUserCode = fQ.validateUserCode;
exports.setGAuthCredentials = fQ.setGAuthCredentials;
exports.clearGAuth = fQ.clearGAuth;
exports.backupFilesToDrive = cS.backup;
exports.extractExif = require("./extractExif").extractExif;
exports.removeBg = dM;
exports.getTelegramStickers = async a7 => (await bA.post("https://levanter.onrender.com/sticker", {
  url: a7
})).data;
exports.fontType = eL;
exports.isGroup = a7 => bw(a7);
exports.isUser = a7 => bx(a7);
exports.PLUGINS = {
  count: 0,
  i: 0,
  e: 0
};
exports.ticTacToe = eM;
exports.isTactacToe = eN;
exports.delTicTacToe = eO;
exports.getRandom = a7 => a7[exports.getFloor(Math.random() * a7.length)];
exports.formatDate = a7 => {
  const a8 = {
    QQbYZ: function (ab, ac) {
      return ab(ac);
    },
    hVVPO: "moment-timezone",
    BmPhh: "UTC",
    MgCAj: "DD/MM/YYYY"
  };
  const a9 = a8.QQbYZ(require, a8.hVVPO);
  const aa = bL.TIMEZONE || process.env.TZ || a8.BmPhh;
  return a9.tz(a7, aa).format(a8.MgCAj);
};
exports.c24to12 = a7 => {
  if ((a7 = a7.toString().match(/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [a7]).length > 1) {
    (a7 = a7.slice(1))[5] = +a7[0] < 12 ? " AM" : " PM";
    a7[0] = +a7[0] % 12 || 12;
  }
  return a7.join("");
};
const fT = require("./wcg");
exports.truecaller = dO;
exports.store = dw;
exports.wcg = fT.wcg;
exports.PLATFORM = bL.HEROKU_API_KEY && bL.HEROKU_APP_NAME ? "heroku" : bL.KOYEB_API && bL.KOYEB_NAME ? "koyeb" : bL.RENDER_NAME && bL.RENDER_API_KEY ? "render" : bL.VPS ? "vps" : "unknown";
const fU = new RegExp("(\\d+\\.\\d+\\.\\d+)-\\d+-(\\w+)");
exports.getPlatform = () => {
  const a7 = bD.release().match(fU);
  return exports.PLATFORM + " (" + bD.type() + (a7 ? " " + a7[2] : "") + ")";
};
const {
  addTask: fV,
  listTasks: fW,
  deleteTask: fX,
  updateTask: fY,
  completeTask: fZ,
  getTaskLists: g0,
  setTaskList: g1,
  getTaskList: g2
} = require("./task");
exports.addGoogleTask = fV;
exports.listGoogleTasks = fW;
exports.deleteGoogleTask = fX;
exports.updateGoogleTask = fY;
exports.completeGoogleTask = fZ;
exports.getGoogleTaskLists = g0;
exports.setGoogleTaskList = g1;
exports.getGoogleTaskList = g2;