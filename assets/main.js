
document.addEventListener('DOMContentLoaded',function(){
 var b=document.querySelector('.menu-btn'),n=document.querySelector('nav.main');
 if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);});}
 var y=document.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear();
 var f=document.getElementById('contact-form');
 if(f){f.addEventListener('submit',function(e){e.preventDefault();
  var d=new FormData(f);
  var subject='Free demo request — '+(d.get('business')||'Local business');
  var body=['Name: '+(d.get('name')||''),'Business: '+(d.get('business')||''),'Business type: '+(d.get('type')||''),'City / country: '+(d.get('city')||''),'Current website or Facebook page: '+(d.get('website')||''),'Service interested in: '+(d.get('service')||''),'','Message:',''+(d.get('message')||'')].join('\n');
  window.location.href='mailto:'+f.dataset.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  var s=document.getElementById('form-status');if(s)s.textContent='Your email app should open with the message ready to send. If it does not, email us directly at '+f.dataset.email+'.';
 });}
});
