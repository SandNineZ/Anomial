// Recovered factory; IDs 29244. Original names not inferred.
// Bundle: out/_next/static/chunks/3l1xywni4axa_.js
e => {
  "use strict";

  var t = e.i(67396),
    a = e.i(93432),
    i = e.i(8964),
    r = e.i(73848),
    s = e.i(20738),
    n = e.i(80713);
  let l = (0, a.default)("music-metadata:parser:ID3");
  class o extends n.BasicParser {
    constructor() {
      super(...arguments), this.id3parser = new r.ID3v2Parser();
    }
    static async startsWithID3v2Header(e) {
      return "ID3" === (await e.peekToken(i.ID3v2Header)).fileIdentifier;
    }
    async parse() {
      try {
        await this.parseID3v2();
      } catch (e) {
        if (e instanceof t.EndOfStreamError) l("End-of-stream");else throw e;
      }
    }
    finalize() {}
    async parseID3v2() {
      if (await this.tryReadId3v2Headers(), l("End of ID3v2 header, go to MPEG-parser: pos=%s", this.tokenizer.position), await this.postId3v2Parse(), this.options.skipPostHeaders && this.metadata.hasAny()) this.finalize();else {
        let e = new s.ID3v1Parser(this.metadata, this.tokenizer, this.options);
        await e.parse(), this.finalize();
      }
    }
    async tryReadId3v2Headers() {
      if ("ID3" === (await this.tokenizer.peekToken(i.ID3v2Header)).fileIdentifier) return l("Found ID3v2 header, pos=%s", this.tokenizer.position), await this.id3parser.parse(this.metadata, this.tokenizer, this.options), this.tryReadId3v2Headers();
    }
  }
  e.s(["AbstractID3Parser", 0, o]);
}
