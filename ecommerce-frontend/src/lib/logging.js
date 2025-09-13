function verboseErrorLog(message, tag = "NO TAG") {
    console.log("====================================");
    console.error("NODE_ENV:", process.env.NODE_ENV, "\nTAG:", tag, "\nERROR:", message);
    console.log("====================================");
}

function verboseLog(message, tag = "NO TAG") {
    console.log("====================================");
    console.log("NODE_ENV:", process.env.NODE_ENV, "\nTAG:", tag, "\nMESSAGE:", message);
    console.log("====================================");
}


module.exports = {
    verboseErrorLog,
    verboseLog
};