(function(){
 var root=document.getElementById('i10-auto-popup'); if(!root)return;
 var items=[]; try{items=JSON.parse(root.getAttribute('data-popup-items')||'[]')}catch(e){return}
 var frequency=root.getAttribute('data-global-frequency')||'24h';
 var width=window.innerWidth, device=width<=767?'mobile':(width<=1024?'tablet':'desktop');
 items=items.filter(function(x){return x.devices.indexOf(device)!==-1}); if(!items.length)return;
 var content=root.querySelector('.i10-popup-content'), close=root.querySelector('.i10-popup-close'), timer=null;
 var scope='i10_popup_global', now=Date.now(), bodyClasses=document.body?document.body.className:'', pageMatch=bodyClasses.match(/(?:postid|page-id)-(\d+)/), pageKey=scope+'_post_'+(pageMatch?pageMatch[1]:'page');
 function allowed(){try{
   if(frequency==='every')return true;
   if(frequency==='session')return !sessionStorage.getItem(scope+'_session');
   if(frequency==='per_post')return !localStorage.getItem(pageKey);
   if(frequency==='once')return !localStorage.getItem(scope+'_once');
   var stamp=parseInt(localStorage.getItem(scope+'_stamp')||'0',10), gap=frequency==='3d'?259200000:86400000;
   return !stamp||now-stamp>=gap;
 }catch(e){return true}}
 function mark(){try{
   if(frequency==='session')sessionStorage.setItem(scope+'_session','1');
   else if(frequency==='per_post')localStorage.setItem(pageKey,'1');
   else if(frequency==='once')localStorage.setItem(scope+'_once','1');
   else if(frequency!=='every')localStorage.setItem(scope+'_stamp',String(Date.now()));
 }catch(e){}}
 function rotationIndex(){try{return parseInt(localStorage.getItem(scope+'_rotation')||'0',10)%items.length}catch(e){return 0}}
 function markRotation(i){try{localStorage.setItem(scope+'_rotation',String((i+1)%items.length))}catch(e){}}
 function next(){if(!allowed())return; var start=rotationIndex(), item=null, idx=-1;
   for(var n=0;n<items.length;n++){var candidate=(start+n)%items.length; if(items[candidate]){item=items[candidate];idx=candidate;break}}
   if(!item)return;
   timer=window.setTimeout(function(){content.innerHTML=item.html;root.className='i10-pos-'+item.position;root.style.display='flex';document.body.style.overflow='hidden';mark();markRotation(idx)},Math.max(0,item.delay)*1000);
 }
 function dismiss(){if(timer)window.clearTimeout(timer);root.style.display='none';document.body.style.overflow=''}
 close.addEventListener('click',dismiss);root.addEventListener('click',function(e){if(e.target===root)dismiss()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.style.display==='flex')dismiss()});next();
})();
