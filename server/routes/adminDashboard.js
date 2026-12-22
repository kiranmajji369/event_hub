const express=require('express');
const {pool}=require('../config/db');
const {authRequired,requireRole}=require('../middleware/auth');
const router=express.Router();
router.use('/admin',authRequired,requireRole('admin'));

router.get('/admin/dashboard',async(req,res,next)=>{try{
  const [[profile]]=await pool.query('SELECT id,email,first_name,last_name,status,created_at FROM users WHERE id=?',[req.user.sub]);
  const [[users]]=await pool.query("SELECT COUNT(*) total FROM users WHERE status='active'");
  const [[organizers]]=await pool.query("SELECT COUNT(*) total FROM organizers WHERE status='approved'");
  const [[published]]=await pool.query("SELECT COUNT(*) total FROM events WHERE status='published'");
  const [[pendingEvents]]=await pool.query("SELECT COUNT(*) total FROM events WHERE status='pending'");
  const [[bookings]]=await pool.query("SELECT COUNT(*) total FROM bookings WHERE status IN ('confirmed','pending')");
  const [[tickets]]=await pool.query("SELECT COALESCE(SUM(bi.quantity),0) total FROM booking_items bi JOIN bookings b ON b.id=bi.booking_id WHERE b.status='confirmed'");
  const [[revenue]]=await pool.query("SELECT COALESCE(SUM(total_amount),0) total FROM bookings WHERE status='confirmed'");
  const [[pendingOrganizers]]=await pool.query("SELECT COUNT(*) total FROM organizers WHERE status='pending'");
  const [[refunds]]=await pool.query("SELECT COUNT(*) total FROM bookings WHERE status='refunded'");
  const [recentEvents]=await pool.query("SELECT e.id,e.title,e.status,e.start_at,e.price,o.name organizer_name,COALESCE(SUM(CASE WHEN b.status='confirmed' THEN bi.quantity ELSE 0 END),0) tickets_sold,COALESCE(SUM(CASE WHEN b.status='confirmed' THEN b.total_amount ELSE 0 END),0) revenue FROM events e LEFT JOIN organizers o ON o.id=e.organizer_id LEFT JOIN bookings b ON b.event_id=e.id LEFT JOIN booking_items bi ON bi.booking_id=b.id GROUP BY e.id ORDER BY e.created_at DESC LIMIT 8");
  const [topEvents]=await pool.query("SELECT e.id,e.title,e.status,e.start_at,o.name organizer_name,COALESCE(SUM(CASE WHEN b.status='confirmed' THEN bi.quantity ELSE 0 END),0) tickets_sold,COALESCE(SUM(CASE WHEN b.status='confirmed' THEN b.total_amount ELSE 0 END),0) revenue FROM events e LEFT JOIN organizers o ON o.id=e.organizer_id LEFT JOIN bookings b ON b.event_id=e.id LEFT JOIN booking_items bi ON bi.booking_id=b.id GROUP BY e.id ORDER BY revenue DESC LIMIT 5");
  const [usersList]=await pool.query("SELECT u.id,u.email,u.first_name,u.last_name,u.status,u.created_at,GROUP_CONCAT(r.name) roles FROM users u LEFT JOIN user_roles ur ON ur.user_id=u.id LEFT JOIN roles r ON r.id=ur.role_id GROUP BY u.id ORDER BY u.created_at DESC LIMIT 100");
  const [organizerList]=await pool.query("SELECT o.id,o.name,o.status,o.user_id,u.email,u.first_name,u.last_name,u.created_at,COUNT(e.id) event_count FROM organizers o JOIN users u ON u.id=o.user_id LEFT JOIN events e ON e.organizer_id=o.id GROUP BY o.id ORDER BY o.id DESC LIMIT 100");
  res.json({success:true,data:{profile,statistics:{users:users.total,organizers:organizers.total,publishedEvents:published.total,pendingApprovals:Number(pendingEvents.total)+Number(pendingOrganizers.total),ticketsSold:tickets.total,bookings:bookings.total,revenue:revenue.total,pendingRefunds:refunds.total},pendingActions:{events:Number(pendingEvents.total),organizers:Number(pendingOrganizers.total),refunds:Number(refunds.total)},recentEvents,topEvents,users:usersList,organizers:organizerList}});
}catch(e){next(e)}});

router.get('/admin/dashboard/charts',async(req,res,next)=>{try{
  const [daily]=await pool.query("SELECT DATE(created_at) day,COALESCE(SUM(CASE WHEN status='confirmed' THEN total_amount ELSE 0 END),0) revenue,COUNT(CASE WHEN status='confirmed' THEN 1 END) bookings FROM bookings WHERE created_at>=DATE_SUB(CURDATE(),INTERVAL 30 DAY) GROUP BY DATE(created_at) ORDER BY day");
  const [categories]=await pool.query("SELECT c.name,COUNT(e.id) total FROM categories c LEFT JOIN events e ON e.category_id=c.id GROUP BY c.id ORDER BY total DESC");
  res.json({success:true,data:{daily,categories}});
}catch(e){next(e)}});

router.get('/admin/notifications',async(req,res,next)=>{try{const [rows]=await pool.query('SELECT id,title,message,is_read,created_at FROM notifications WHERE user_id=? ORDER BY created_at DESC LIMIT 20',[req.user.sub]);res.json({success:true,data:rows})}catch(e){next(e)}});
router.get('/admin/payments',async(req,res,next)=>{try{const [rows]=await pool.query("SELECT b.id,b.booking_code,b.total_amount,b.status,b.created_at,u.email,e.title FROM bookings b JOIN users u ON u.id=b.user_id JOIN events e ON e.id=b.event_id ORDER BY b.created_at DESC LIMIT 500");res.json({success:true,data:rows})}catch(e){next(e)}});
router.get('/admin/users',async(req,res,next)=>{try{const [rows]=await pool.query("SELECT u.id,u.email,u.first_name,u.last_name,u.status,u.created_at,GROUP_CONCAT(r.name) roles FROM users u LEFT JOIN user_roles ur ON ur.user_id=u.id LEFT JOIN roles r ON r.id=ur.role_id GROUP BY u.id ORDER BY u.created_at DESC");res.json({success:true,data:rows})}catch(e){next(e)}});
router.patch('/admin/users/:id/status',async(req,res,next)=>{try{const status=req.body.status==='blocked'?'blocked':'active';await pool.query('UPDATE users SET status=? WHERE id=?',[status,req.params.id]);res.json({success:true,status})}catch(e){next(e)}});
router.patch('/admin/users/:id/roles',async(req,res,next)=>{try{const allowed=['customer','organizer','staff'];const roles=[...new Set((Array.isArray(req.body.roles)?req.body.roles:[]).filter(x=>allowed.includes(x)))];if(!roles.length)return res.status(400).json({success:false,message:'At least one valid role is required'});const [[user]]=await pool.query('SELECT id FROM users WHERE id=?',[req.params.id]);if(!user)return res.status(404).json({success:false,message:'User not found'});await pool.query('DELETE ur FROM user_roles ur JOIN roles r ON r.id=ur.role_id WHERE ur.user_id=? AND r.name IN (?,?,?)',[user.id,...allowed]);await pool.query('INSERT INTO user_roles(user_id,role_id) SELECT ?,id FROM roles WHERE name IN (?)',[user.id,roles]);if(roles.includes('organizer'))await pool.query("INSERT INTO organizers(user_id,name,status) VALUES(?,?,'approved') ON DUPLICATE KEY UPDATE status='approved'",[user.id,'Event Hub Organizer']);res.json({success:true,roles})}catch(e){next(e)}});
module.exports=router;
