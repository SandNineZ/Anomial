// Recovered factory; IDs 84724. Original names not inferred.
// Bundle: out/_next/static/chunks/2m_f4lexa8oso.js
e => {
  "use strict";

  let t = e => class extends Error {
    constructor(t) {
      super(t), this.name = e;
    }
  };
  class r extends t("CouldNotDetermineFileTypeError") {}
  class n extends t("UnsupportedFileTypeError") {}
  class i extends t("UnexpectedFileContentError") {
    constructor(e, t) {
      super(t), this.fileType = e;
    }
    toString() {
      return `${this.name} (FileType: ${this.fileType}): ${this.message}`;
    }
  }
  class s extends t("FieldDecodingError") {}
  class o extends t("InternalParserError") {}
  e.s(["CouldNotDetermineFileTypeError", 0, r, "FieldDecodingError", 0, s, "InternalParserError", 0, o, "UnsupportedFileTypeError", 0, n, "makeParseError", 0, t, "makeUnexpectedFileContentError", 0, e => class extends i {
    constructor(t) {
      super(e, t);
    }
  }]);
}
