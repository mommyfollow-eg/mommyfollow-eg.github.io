/* Mommy Follow: friendly Arabic messages for server-side rejections. */
(function(){
var M=[
[/receipts_child_fk|violates foreign key[^]*receipts/i,'مينفعش تمسح الطفل ده لأن عليه إيصالات مسجلة. علشان تنهي قيده سجّل انسحابه (تاريخ الانسحاب) بدل المسح، وبكده بيفضل سجل الإيصالات محفوظ.'],
[/payroll_staff_fk|violates foreign key[^]*payroll/i,'مينفعش تمسح الموظف ده لأن عليه مرتبات مسجلة. سجّل إنهاء شغله بدل المسح.'],
[/receipts cannot be deleted/i,'الإيصالات مبتتمسحش. لو الإيصال غلط، ألغِه (void) بدل المسح.'],
[/receipts_rules/i,'بيانات الإيصال مش مظبوطة: المبلغ لازم يكون أكبر من صفر وأقل من مليون، والشهر بصيغة ٢٠٢٦-١٢، والتاريخ مش في المستقبل.'],
[/children_rules/i,'بيانات الطفل مش مظبوطة: الاسم من حرف لـ١٠٠ حرف، السن من ٠ لـ١٨، تاريخ الانسحاب مش قبل الالتحاق، والفصل لازم يكون من الفصول الموجودة.'],
[/payroll_rules|staff_pay_rules/i,'بيانات المرتب مش مظبوطة: مفيش أرقام بالسالب، والخصم مش أكبر من الأساسي والمكافأة، ولازم تاريخ لو الحالة "اتدفع".'],
[/staff_rules/i,'بيانات الموظف مش مظبوطة: الاسم من حرف لـ١٠٠ حرف، والفصل لازم يكون من الفصول الموجودة.'],
[/guardians_rules/i,'بيانات ولي الأمر مش مظبوطة: الاسم من حرف لـ١٠٠ حرف، والتليفون مش أطول من ٣٠ رقم.'],
[/messages_rules/i,'الرسالة فاضية أو طويلة. الحد الأقصى ٢٠٠٠ حرف.'],
[/notices_rules/i,'الإعلان فاضي أو طويل. الحد الأقصى ٥٠٠٠ حرف.'],
[/attendance_rules/i,'بيانات الحضور مش مظبوطة (الحالة لازم تكون: حاضر أو انصرف أو غايب أو لسه).'],
[/fee_plans_rules/i,'بيانات المصاريف مش مظبوطة: المبلغ لازم يكون من صفر لمليون والشهر بصيغة ٢٠٢٦-١٢.'],
[/buses_rules|routes_rules|route_stops_rules|child_bus_rules/i,'بيانات الباص أو خط السير مش مظبوطة. راجع الاسم والأرقام وحاول تاني.'],
[/nurseries_rules/i,'اسم الحضانة لازم يكون من حرف لـ١٠٠ حرف.'],
[/linked record/i,'السجل المرتبط مش موجود أو تابع لحضانة تانية.'],
[/date out of range/i,'التاريخ خارج المدى المسموح (مش في المستقبل ومش قبل ٢٠٢٤).'],
[/cannot log exit before entry/i,'مينفعش تسجّل خروج قبل ما يتسجّل دخول.'],
[/no entry recorded/i,'الطفل مالوش دخول متسجّل النهارده.'],
[/value too long|violates check constraint/i,'القيمة اللي دخلتها مش مقبولة (طويلة جدًا أو خارج الحدود). راجع الخانات وحاول تاني.'],
[/row-level security|permission denied/i,'ملكش صلاحية للعملية دي.']
];
var of=window.fetch;
window.fetch=function(){
var a=arguments,u=String(a[0]&&a[0].url||a[0]);
return of.apply(this,a).then(function(r){
if(r.ok||u.indexOf('/rest/v1/')<0)return r;
return r.clone().text().then(function(t){
for(var i=0;i<M.length;i++)if(M[i][0].test(t))return new Response(M[i][1],{status:r.status,statusText:r.statusText,headers:{'Content-Type':'text/plain; charset=utf-8'}});
return r;
}).catch(function(){return r});
});
};
})();
