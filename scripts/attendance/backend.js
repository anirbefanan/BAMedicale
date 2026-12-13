/* Bound to the existing private tracker. No participant data is logged or returned. */
const ATTENDANCE_HEADERS = ['Date Submitted','Time Submitted','Email','Full Name','Follow IG Y/N','Follow YT Y/N','Your Score for the Seminar','Your Feedback for Seminar','Certificate Status','Certificate Sent Date','Sent By','Notes'];
const EVENT_HEADERS = ['Event ID','Event title','Seminar date','Attendance tab name','Attendance tab ID','Attendance page URL','Manual Override','Open At','Close At'];
const SITE_ORIGIN = 'https://bamedicale.com';
const props_ = () => PropertiesService.getScriptProperties();
const safeCell_ = value => /^[\s]*[=+\-@]/.test(String(value)) ? "'" + value : String(value);
const normalizedEmail_ = value => String(value).trim().toLowerCase();
function assert_(ok, message) { if (!ok) throw new Error(message); }
function header_(sheet, headers) {
  if (!sheet.getLastRow()) sheet.getRange(1,1,1,headers.length).setValues([headers]);
  assert_(JSON.stringify(sheet.getRange(1,1,1,headers.length).getValues()[0]) === JSON.stringify(headers), 'Existing headers differ; review without overwriting data.');
}
function protect_(sheet, a1, label) {
  const previous = sheet.getProtections(SpreadsheetApp.ProtectionType.RANGE).find(p => p.getDescription() === label);
  const protection = previous || sheet.getRange(a1).protect().setDescription(label);
  protection.setRange(sheet.getRange(a1));
  protection.addEditor(Session.getEffectiveUser());
  protection.removeEditors(protection.getEditors().filter(u => u.getEmail() !== Session.getEffectiveUser().getEmail()));
  if (protection.canDomainEdit()) protection.setDomainEdit(false);
}
// Tabs for newer seminars carry a 13th Seminar column; the 19 Sep tab keeps 12.
const SEMINAR_HEADERS = ATTENDANCE_HEADERS.concat('Seminar');
function tabHeaders_(sheet) { return sheet.getRange(1,13,1,1).getValues()[0][0] === 'Seminar' ? SEMINAR_HEADERS : ATTENDANCE_HEADERS; }
function formatTab_(sheet) {
  header_(sheet, tabHeaders_(sheet));
  sheet.setFrozenRows(1);
  sheet.getRange(1,1,1,12).setFontWeight('bold').setBackground('#981d36').setFontColor('#ffffff').setWrap(true);
  sheet.setRowHeight(1,52); sheet.setColumnWidths(1,12,160); sheet.setColumnWidth(3,250); sheet.setColumnWidth(4,220); sheet.setColumnWidth(8,350); sheet.setColumnWidth(12,300);
  const filter = sheet.getFilter(); if (!filter) sheet.getRange(1,1,sheet.getMaxRows(),12).createFilter();
  sheet.getRange(2,9,sheet.getMaxRows()-1,1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Pending','Sent','Failed'],true).setAllowInvalid(false).build());
  sheet.getRange(2,10,sheet.getMaxRows()-1,1).setNumberFormat('yyyy-mm-dd hh:mm');
  protect_(sheet,'A:H','Attendance source fields'); protect_(sheet,'I1:L1','Attendance operations headers');
}
/* Only run from the owner's editor. Seed records are generated from content.js. */
function setupAttendance() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  assert_(ss && ss.getName() === 'Seminar Tracker - BA Medicale 2026','Open this script from the existing Seminar Tracker - BA Medicale 2026 spreadsheet.');
  const file = DriveApp.getFileById(ss.getId());
  const owner = file.getOwner().getEmail();
  assert_(owner === Session.getEffectiveUser().getEmail(),'Run setup as the tracker owner.');
  assert_(file.getSharingAccess() === DriveApp.Access.PRIVATE,'Tracker sharing must be Restricted.');
  const oldId = props_().getProperty('TRACKER_ID');
  assert_(!oldId || oldId === ss.getId(),'This backend is already bound to another tracker.');
  const lock = LockService.getScriptLock(); lock.waitLock(5000);
  try {
    ss.setSpreadsheetTimeZone('Asia/Jakarta');
    props_().setProperty('TRACKER_ID',ss.getId());
    props_().setProperty('OWNER',owner);
    const mappedEvents = props_().getProperty('EVENTS_TAB_ID');
    let events = mappedEvents !== null ? ss.getSheetById(Number(mappedEvents)) : ss.getSheetByName('Events');
    assert_(!mappedEvents || events,'Events tab was removed; restore it before continuing.');
    events = events || ss.insertSheet('Events');
    // Migrate the original status column once, preserving mappings and existing closure.
    if(events.getLastRow() && events.getRange(1,7).getValue()==='Attendance status') {
      assert_(JSON.stringify(events.getRange(1,1,1,6).getValues()[0])===JSON.stringify(EVENT_HEADERS.slice(0,6)),'Review existing Events headers.');
      assert_(!events.getRange(1,8).getValue() && !events.getRange(1,9).getValue(),'Schedule columns already occupied; review before migration.');
      events.getRange(2,7,events.getMaxRows()-1,1).clearDataValidations();
      if(events.getLastRow()>1) {
        const values=events.getRange(2,7,events.getLastRow()-1,1).getValues().map(r=>[r[0]==='Open'?'OPEN':'CLOSED']);
        events.getRange(2,7,values.length,1).setValues(values);
      }
      events.getRange(1,1,1,9).setValues([EVENT_HEADERS]);
    }
    header_(events,EVENT_HEADERS);
    props_().setProperty('EVENTS_TAB_ID',String(events.getSheetId()));
    events.setFrozenRows(1); events.setColumnWidths(1,9,190); events.setColumnWidth(2,440); events.setColumnWidth(6,460);
    events.getRange(1,1,1,9).setFontWeight('bold').setBackground('#981d36').setFontColor('#ffffff').setWrap(true);
    events.getRange(2,7,events.getMaxRows()-1,1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['AUTO','OPEN','CLOSED'],true).setAllowInvalid(false).build());
    events.getRange(2,8,events.getMaxRows()-1,2).setNumberFormat('dd mmm yyyy hh:mm');
    const eventFilter=events.getFilter(); if(eventFilter && eventFilter.getRange().getNumColumns()!==9) eventFilter.remove();
    if (!events.getFilter()) events.getRange(1,1,events.getMaxRows(),9).createFilter();
    protect_(events,'A:F','Approved seminar mapping'); protect_(events,'G1:I1','Attendance status header');
    const existing = events.getLastRow()>1 ? events.getRange(2,1,events.getLastRow()-1,9).getValues() : [];
    ATTENDANCE_SEEDS.forEach(event => {
      const matches = existing.filter(r => r[0] === event.id); assert_(matches.length <= 1,'Duplicate Event ID in Events.');
      const stored = props_().getProperty('EVENT_'+event.id);
      let tab;
      if (matches.length) {
        assert_(stored !== null && Number(stored) === Number(matches[0][4]),'Existing event mapping requires owner review.');
        tab = ss.getSheetById(Number(stored)); assert_(tab,'Mapped attendance tab was removed; do not replace it.');
      } else {
        assert_(stored === null,'Event mapping was removed from Events; restore it before setup.');
        let title = event.date.slice(8,10)+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(event.date.slice(5,7))-1]+' '+event.date.slice(0,4);
        // Reuse the user's original empty date tab, never silently overwrite a populated tab.
        const legacy = ss.getSheetByName(event.date.replace(/-/g,'').replace(/^(\d{4})(\d{2})(\d{2})$/,'$3$2$1'));
        const candidate = ss.getSheetByName(title);
        const claimed = existing.some(r => Number(r[4]) === (candidate && candidate.getSheetId()));
        if (candidate && claimed) title += ' - '+event.id.slice(0,35);
        tab = ss.getSheetByName(title);
        assert_(!tab || !existing.some(r => Number(r[4]) === tab.getSheetId()),'Attendance tab belongs to another event.');
        if (!tab && legacy && !legacy.getLastRow()) { tab = legacy; tab.setName(title); }
        tab = tab || ss.insertSheet(title); header_(tab,event.seminar ? SEMINAR_HEADERS : ATTENDANCE_HEADERS);
        props_().setProperty('EVENT_'+event.id,String(tab.getSheetId()));
        const row = [event.id,event.title,event.date,tab.getName(),tab.getSheetId(),SITE_ORIGIN+'/attendance/'+event.id+'.html','AUTO',event.openAt||'',event.closeAt||''];
        events.appendRow(row); existing.push(row);
      }
      formatTab_(tab);
    });
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
}
function event_(id) {
  if (typeof id !== 'string' || !/^[a-z0-9-]{1,100}$/.test(id)) return null;
  const p=props_(), mapped=p.getProperty('EVENT_'+id); if(mapped===null) return null;
  const ss=SpreadsheetApp.openById(p.getProperty('TRACKER_ID'));
  const events=ss.getSheetById(Number(p.getProperty('EVENTS_TAB_ID')));
  if(!events || events.getLastRow()<2) return null;
  const rows=events.getRange(2,1,events.getLastRow()-1,9).getValues().filter(r=>r[0]===id);
  if(rows.length!==1 || Number(rows[0][4])!==Number(mapped)) return null;
  const tab=ss.getSheetById(Number(mapped)); if(!tab) return null;
  const resolved=resolveSchedule_(rows[0][6],rows[0][7],rows[0][8],Date.now());
  return {tab,seminar:rows[0][1]+' ('+(Object.prototype.toString.call(rows[0][2])==='[object Date]'?Utilities.formatDate(rows[0][2],'Asia/Jakarta','yyyy-MM-dd'):rows[0][2])+')',...resolved};
}
// Sheet datetime cells are instants; explicit text is interpreted in WIB, never browser/server local time.
function scheduleTime_(value) {
  if(Object.prototype.toString.call(value)==='[object Date]') return value.getTime();
  if(typeof value!=='string') return NaN;
  const m=value.trim().match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/);
  if(!m) return NaN;
  const iso=m[1]+'-'+m[2]+'-'+m[3]+'T'+m[4]+':'+m[5]+':00+07:00';
  const time=Date.parse(iso);
  return Number.isFinite(time) && new Date(time+7*3600000).toISOString().slice(0,16)===iso.slice(0,16) ? time : NaN;
}
function resolveSchedule_(override,openAt,closeAt,now) {
  if(override==='OPEN') return {open:true,state:'FORCED_OPEN'};
  if(override==='CLOSED') return {open:false,state:'FORCED_CLOSED'};
  const start=scheduleTime_(openAt),end=scheduleTime_(closeAt);
  if(override!=='AUTO' || !Number.isFinite(start) || !Number.isFinite(end) || end<=start || !Number.isFinite(now)) return {open:false,state:'CLOSED_INVALID'};
  if(now<start) return {open:false,state:'CLOSED_BEFORE',opensAt:Utilities.formatDate(new Date(start),'Asia/Jakarta','dd MMM yyyy \'at\' HH:mm')+' WIB'};
  return now<end ? {open:true,state:'OPEN'} : {open:false,state:'CLOSED_AFTER'};
}
function validate_(p) {
  const keys=['event_id','request_id','origin','full_name','email','instagram','youtube','score','feedback','website'];
  if(!p || typeof p!=='object' || Array.isArray(p) || Object.keys(p).some(k=>!keys.includes(k))) return false;
  if(typeof p.event_id!=='string' || !/^[a-z0-9-]{1,100}$/.test(p.event_id)) return false;
  if(typeof p.full_name!=='string' || !p.full_name.trim() || p.full_name.length>120 || /[\x00-\x1f\x7f]/.test(p.full_name)) return false;
  if(typeof p.email!=='string' || p.email.length>254 || /[\x00-\x1f\x7f]/.test(p.email)) return false;
  const email=p.email.trim();
  if(!/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(email) || email.split('@')[0].length>64) return false;
  if(p.instagram!==true || p.youtube!==true || p.website!=='') return false;
  return typeof p.score==='string' && /^[1-5]$/.test(p.score) && typeof p.feedback==='string' && p.feedback.length<=300 && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(p.score+p.feedback);
}
function record_(p) {
  if(!validate_(p)) return 'invalid';
  const lock=LockService.getScriptLock(); if(!lock.tryLock(3000)) return 'retry';
  try {
    const event=event_(p.event_id); if(!event || !event.open) return event ? event.state : 'CLOSED_INVALID';
    const headers=tabHeaders_(event.tab); header_(event.tab,headers);
    const n=event.tab.getLastRow(); if(n>10000) return 'retry';
    const emails=n>1 ? event.tab.getRange(2,3,n-1,1).getValues() : [];
    if(emails.some(r=>normalizedEmail_(r[0])===normalizedEmail_(p.email))) return 'duplicate';
    const minute=String(Math.floor(Date.now()/60000)), rate=JSON.parse(props_().getProperty('RATE')||'{}');
    const count=rate.minute===minute ? rate.count : 0; if(count>=120) return 'retry';
    props_().setProperty('RATE',JSON.stringify({minute,count:count+1}));
    const now=new Date();
    const row=[Utilities.formatDate(now,'Asia/Jakarta','yyyy-MM-dd'),Utilities.formatDate(now,'Asia/Jakarta','HH:mm:ss'),safeCell_(p.email),safeCell_(p.full_name),'Y','Y',safeCell_(p.score),safeCell_(p.feedback),'Pending','','',''];
    if(headers===SEMINAR_HEADERS) row.push(safeCell_(event.seminar));
    if(n===event.tab.getMaxRows()) { event.tab.insertRowsAfter(n,100); formatTab_(event.tab); }
    const target=event.tab.getRange(n+1,1,1,row.length); target.setNumberFormat('@'); target.setValues([row]);
    event.tab.getRange(n+1,10).setNumberFormat('yyyy-mm-dd hh:mm');
    SpreadsheetApp.flush();
    // Acknowledgement follows a readback of persistence, never just dispatch.
    const saved=target.getValues()[0];
    if(normalizedEmail_(saved[2])!==normalizedEmail_(p.email) || saved[8]!=='Pending') return 'retry';
    return 'recorded';
  } finally { lock.releaseLock(); }
}
function correlation_(p) {
  return p && p.origin===SITE_ORIGIN && typeof p.event_id==='string' && /^[a-z0-9-]{1,100}$/.test(p.event_id) && /^[a-f0-9]{32}$/.test(p.request_id||'');
}
function ackKey_(p) { return 'ACK_'+p.event_id+'_'+p.request_id; }
function reply_(p,status,opensAt) {
  if(!correlation_(p) || p.callback!=='baAttendance_'+p.request_id) return ContentService.createTextOutput('Request unavailable.');
  // Read-only JSONP returns only non-sensitive request status, never participant data.
  const message=JSON.stringify({type:'ba-attendance',request_id:p.request_id,event_id:p.event_id,status,...(status==='CLOSED_BEFORE' && opensAt?{opens_at:opensAt}:{})});
  return ContentService.createTextOutput('typeof '+p.callback+'==="function"&&'+p.callback+'('+message+');').setMimeType(ContentService.MimeType.JAVASCRIPT);
}
function doGet(e) {
  const p=e && e.parameter; let status='CLOSED_INVALID',opensAt;
  if(p && /^quiz_/.test(p.action||''))return quizGet_(p);
  if(!correlation_(p)) return reply_(null,status);
  try {
    if(p.action==='ack') status=CacheService.getScriptCache().get(ackKey_(p))||'waiting';
    else if(p.action==='status') { const target=event_(p.event_id); if(target) {status=target.state;opensAt=target.opensAt;} }
    else status='invalid';
    if(status==='CLOSED_BEFORE' && !opensAt) opensAt=event_(p.event_id)?.opensAt;
  } catch(_) { status='retry'; }
  return reply_(p,status,opensAt);
}
function doPost(e) {
  let p; let status='invalid';
  try {
    if(!e || !e.postData || e.postData.length>16000 || Object.keys(e.parameters).some(k=>k!=='payload') || !e.parameters.payload || e.parameters.payload.length!==1) return ContentService.createTextOutput('Request unavailable.');
    p=JSON.parse(e.parameter.payload);
    if(p && /^quiz_/.test(p.action||'')){if(e.postData.length>4096)return ContentService.createTextOutput('Request unavailable.');return quizPost_(p);}
    if(correlation_(p)) status=record_(p);
  } catch(_) {status='retry';}
  if(correlation_(p)) CacheService.getScriptCache().put(ackKey_(p),status,180);
  // This POST response is not treated as success. The browser reads its correlated acknowledgement.
  return ContentService.createTextOutput('Request processed. Return to the attendance page.');
}
