const mongoose = require("mongoose");

const BlacklistTokenSchema = new mongoose.Schema({
    token: {
        type:String,
        required:[true, "Token is required to be added into the blacklist"]
    }
},{timestamps:true})

const tokenBlacklistModel = mongoose.model("blacklistTokens", BlacklistTokenSchema)

module.exports = tokenBlacklistModel