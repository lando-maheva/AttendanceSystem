// import jwt from "jsonwebtoken";


// export function authenticationToken(req,res,next){
//   const authHeader = req.headers["authorization"];
//   const token = authHeader && authHeader.split(" ")[1];
//   if(!token) return res.status(401).json({error:"No token provided"});

//   jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err,user)=>{
//     if(err) return res.status(403).json({error:"Token expired or invalid"});
//     req.user = user;        
//     next();
//   });
// }
// /*only admin*/
// export function requireAdmin(req,res,next){
//   if(!req.user.admin_id)
//     return res.status(403).json({error:"Admin access only"});
//   next();
// }

// /*only employee*/
// export function requireEmployee(req,res,next){
//   if(!req.user.employee_id)
//     return res.status(403).json({error:"Employee access only"});
//   next();
// }

import jwt from "jsonwebtoken";

export function authenticationToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}
