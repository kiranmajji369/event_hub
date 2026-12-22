const jwt=require('jsonwebtoken');const crypto=require('crypto');
const secret=()=>{if(!process.env.JWT_SECRET||process.env.JWT_SECRET==='change-me-in-development')return 'event-hub-development-secret-change-before-production';return process.env.JWT_SECRET};
function signAccess(user){return jwt.sign({sub:user.id,email:user.email,roles:user.roles||[]},secret(),{expiresIn:'15m'})}
function hashToken(token){return crypto.createHash('sha256').update(token).digest('hex')}
function createRefresh(){return crypto.randomBytes(48).toString('hex')}
function authRequired(req,res,next){const h=req.headers.authorization||'';const token=h.startsWith('Bearer ')?h.slice(7):null;if(!token)return res.status(401).json({success:false,message:'Authentication required'});try{req.user=jwt.verify(token,secret());next()}catch(e){return res.status(401).json({success:false,message:'Session expired'})}}
function requireRole(...roles){return (req,res,next)=>{if(!req.user||!req.user.roles?.some(r=>roles.includes(r)))return res.status(403).json({success:false,message:'Insufficient permissions'});next()}}
module.exports={signAccess,hashToken,createRefresh,authRequired,requireRole};
