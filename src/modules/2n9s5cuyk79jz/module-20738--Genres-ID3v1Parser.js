// Recovered factory; IDs 20738. Original names not inferred.
// Bundle: out/_next/static/chunks/2n9s5cuyk79jz.js
e => {
  "use strict";

  var t = e.i(93432),
    a = e.i(81995),
    o = e.i(57233),
    i = e.i(80713),
    n = e.i(18001),
    r = e.i(34454);
  let s = (0, t.default)("music-metadata:parser:ID3v1"),
    l = ["Blues", "Classic Rock", "Country", "Dance", "Disco", "Funk", "Grunge", "Hip-Hop", "Jazz", "Metal", "New Age", "Oldies", "Other", "Pop", "R&B", "Rap", "Reggae", "Rock", "Techno", "Industrial", "Alternative", "Ska", "Death Metal", "Pranks", "Soundtrack", "Euro-Techno", "Ambient", "Trip-Hop", "Vocal", "Jazz+Funk", "Fusion", "Trance", "Classical", "Instrumental", "Acid", "House", "Game", "Sound Clip", "Gospel", "Noise", "Alt. Rock", "Bass", "Soul", "Punk", "Space", "Meditative", "Instrumental Pop", "Instrumental Rock", "Ethnic", "Gothic", "Darkwave", "Techno-Industrial", "Electronic", "Pop-Folk", "Eurodance", "Dream", "Southern Rock", "Comedy", "Cult", "Gangsta Rap", "Top 40", "Christian Rap", "Pop/Funk", "Jungle", "Native American", "Cabaret", "New Wave", "Psychedelic", "Rave", "Showtunes", "Trailer", "Lo-Fi", "Tribal", "Acid Punk", "Acid Jazz", "Polka", "Retro", "Musical", "Rock & Roll", "Hard Rock", "Folk", "Folk/Rock", "National Folk", "Swing", "Fast-Fusion", "Bebob", "Latin", "Revival", "Celtic", "Bluegrass", "Avantgarde", "Gothic Rock", "Progressive Rock", "Psychedelic Rock", "Symphonic Rock", "Slow Rock", "Big Band", "Chorus", "Easy Listening", "Acoustic", "Humour", "Speech", "Chanson", "Opera", "Chamber Music", "Sonata", "Symphony", "Booty Bass", "Primus", "Porn Groove", "Satire", "Slow Jam", "Club", "Tango", "Samba", "Folklore", "Ballad", "Power Ballad", "Rhythmic Soul", "Freestyle", "Duet", "Punk Rock", "Drum Solo", "A Cappella", "Euro-House", "Dance Hall", "Goa", "Drum & Bass", "Club-House", "Hardcore", "Terror", "Indie", "BritPop", "Negerpunk", "Polsk Punk", "Beat", "Christian Gangsta Rap", "Heavy Metal", "Black Metal", "Crossover", "Contemporary Christian", "Christian Rock", "Merengue", "Salsa", "Thrash Metal", "Anime", "JPop", "Synthpop", "Abstract", "Art Rock", "Baroque", "Bhangra", "Big Beat", "Breakbeat", "Chillout", "Downtempo", "Dub", "EBM", "Eclectic", "Electro", "Electroclash", "Emo", "Experimental", "Garage", "Global", "IDM", "Illbient", "Industro-Goth", "Jam Band", "Krautrock", "Leftfield", "Lounge", "Math Rock", "New Romantic", "Nu-Breakz", "Post-Punk", "Post-Rock", "Psytrance", "Shoegaze", "Space Rock", "Trop Rock", "World Music", "Neoclassical", "Audiobook", "Audio Theatre", "Neue Deutsche Welle", "Podcast", "Indie Rock", "G-Funk", "Dubstep", "Garage Rock", "Psybient"],
    c = {
      len: 128,
      get: (e, t) => {
        let o = new u(3).get(e, t);
        return "TAG" === o ? {
          header: o,
          title: new u(30).get(e, t + 3),
          artist: new u(30).get(e, t + 33),
          album: new u(30).get(e, t + 63),
          year: new u(4).get(e, t + 93),
          comment: new u(28).get(e, t + 97),
          zeroByte: a.UINT8.get(e, t + 127),
          track: a.UINT8.get(e, t + 126),
          genre: a.UINT8.get(e, t + 127)
        } : null;
      }
    };
  class u {
    constructor(e) {
      this.len = e, this.stringType = new a.StringType(e, "latin1");
    }
    get(e, t) {
      let a = this.stringType.get(e, t);
      return (a = (a = o.trimRightNull(a)).trim()).length > 0 ? a : void 0;
    }
  }
  class h extends i.BasicParser {
    constructor(e, t, a) {
      super(e, t, a), this.apeHeader = a.apeHeader;
    }
    static getGenre(e) {
      if (e < l.length) return l[e];
    }
    async parse() {
      if (!this.tokenizer.fileInfo.size) return void s("Skip checking for ID3v1 because the file-size is unknown");
      if (this.apeHeader && this.tokenizer.supportsRandomAccess()) {
        this.tokenizer.setPosition(this.apeHeader.offset);
        let e = new n.APEv2Parser(this.metadata, this.tokenizer, this.options);
        await e.parseTags(this.apeHeader.footer);
      }
      let e = this.tokenizer.fileInfo.size - c.len;
      if (this.tokenizer.position > e) return void s("Already consumed the last 128 bytes");
      let t = await this.tokenizer.readToken(c, e);
      if (t) {
        for (let e of (s("ID3v1 header found at: pos=%s", this.tokenizer.fileInfo.size - c.len), ["title", "artist", "album", "comment", "track", "year"])) t[e] && "" !== t[e] && (await this.addTag(e, t[e]));
        let e = h.getGenre(t.genre);
        e && (await this.addTag("genre", e));
      } else s("ID3v1 header not found at: pos=%s", this.tokenizer.fileInfo.size - c.len);
    }
    async addTag(e, t) {
      await this.metadata.addTag("ID3v1", e, t);
    }
  }
  async function g(e) {
    if (e.fileInfo.size >= 128) {
      let t = new Uint8Array(3),
        a = e.position;
      return await e.readBuffer(t, {
        position: e.fileInfo.size - 128
      }), e.setPosition(a), "TAG" === (0, r.textDecode)(t, "latin1");
    }
    return !1;
  }
  e.s(["Genres", 0, l, "ID3v1Parser", 0, h, "hasID3v1Header", 0, g]);
}
