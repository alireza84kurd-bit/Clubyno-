const $=id=>document.getElementById(id);$('loginOpen').onclick=()=>$('loginPanel').hidden=false;
$('sendCode').onclick=()=>{$('otpArea').hidden=false;$('msg').textContent='این رابط نمایشی است؛ برای ارسال واقعی OTP باید Supabase Auth و ارائه‌دهنده پیامک تنظیم شوند.'};
$('verifyCode').onclick=()=>{$('msg').textContent='تأیید واقعی تا زمان اتصال سرویس Auth فعال نیست.'};