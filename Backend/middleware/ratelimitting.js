const ratelimit=require("express-rate-limit");
const limiter = ratelimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    validate: {
        forwardedHeader: false
    }
});

module.exports=limiter;