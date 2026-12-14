"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReactionEnum = exports.PrivacyEnum = void 0;
var PrivacyEnum;
(function (PrivacyEnum) {
    PrivacyEnum[PrivacyEnum["PUBLIC"] = 0] = "PUBLIC";
    PrivacyEnum[PrivacyEnum["PRIVATE"] = 1] = "PRIVATE";
    PrivacyEnum[PrivacyEnum["FRIENDS"] = 2] = "FRIENDS";
})(PrivacyEnum || (exports.PrivacyEnum = PrivacyEnum = {}));
var ReactionEnum;
(function (ReactionEnum) {
    ReactionEnum[ReactionEnum["LIKE"] = 0] = "LIKE";
    ReactionEnum[ReactionEnum["HAHA"] = 1] = "HAHA";
    ReactionEnum[ReactionEnum["SAD"] = 2] = "SAD";
    ReactionEnum[ReactionEnum["CARE"] = 3] = "CARE";
})(ReactionEnum || (exports.ReactionEnum = ReactionEnum = {}));
