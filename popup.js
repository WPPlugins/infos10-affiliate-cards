(function(){
          var dataEl=root, root=document.getElementById('i10-auto-popup'); if(!dataEl||!root)return;
          var items=[];try{items=JSON.parse(dataEl.textContent||'[]')}catch(e){return}
          var width=window.innerWidth, device=width<=767?'mobile':(width<=1024?'tablet':'desktop');
          items=items.filter(function(x){return x.devices.indexOf(device)!==-1}); if(!items.length)return;
          var content=root.querySelector('.i10-popup-content'), close=root.querySelector('.i10-popup-close'), index=0, timer=null;
          function allowed(item){try{var key='i10_popup_'+item.id, now=Date.now(); if(item.frequency==='every')return true; if(item.frequency==='session')return !sessionStorage.getItem(key); var stamp=parseInt(localStorage.getItem(key)||'0',10);return !stamp||now-stamp>=86400000}catch(e){return true}}
          function mark(item){try{var key='i10_popup_'+item.id;if(item.frequency==='session')sessionStorage.setItem(key,'1');else if(item.frequency==='24h')localStorage.setItem(key,String(Date.now()))}catch(e){}}
          function next(){while(index<items.length&&!allowed(items[index]))index++;if(index>=items.length)return;var item=items[index];timer=window.setTimeout(function(){content.innerHTML=item.html;root.className='i10-pos-'+item.position;root.style.display='flex';document.body.style.overflow='hidden';mark(item)},Math.max(0,item.delay)*1000)}
          function dismiss(){if(timer)window.clearTimeout(timer);root.style.display='none';document.body.style.overflow='';index++;window.setTimeout(next,1200)}
          close.addEventListener('click',dismiss);root.addEventListener('click',function(e){if(e.target===root)dismiss()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.style.display==='flex')dismiss()});next();
        })();
