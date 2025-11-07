var bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');

function generateAccessToken(payload) {
    return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {expiresIn: '30m'});
}

const authenticateUser = ((req, res, next) => {
    try {      
        const authHeader = req.headers["authorization"];
        const authToken = authHeader && authHeader.split(' ')[1]
        if (authToken === null) {
            return res.status(401).send("No Authorization Token");
        }

        jwt.verify(authToken, process.env.ACCESS_TOKEN_SECRET, (err, response) => {
            if (err) return res.sendStatus(401).send(err);
            req.user = response;
            next();
        });
    }
    catch (error) {
        res.sendStatus(500);
    }
});

module.exports = { generateAccessToken, authenticateUser }