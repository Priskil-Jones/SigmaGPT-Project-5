import jwt from "jsonwebtoken";

const ensureAuthenticated = (req, res, next)=> {
    const authHeader = req.headers["authorization"];

    if (!authHeader) {
        return res.status(403).json({message: "Unauthorized, JWT token is required."});
    }

    try {
        const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;   //Contains {email, _id} from jwt.sign
        next();
    } catch(err) {
        return res.status(403).json({message: "Unauthorized, JWT token wrong or expired"});
    }
};

export default ensureAuthenticated;