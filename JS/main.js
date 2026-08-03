document.addEventListener('DOMContentLoaded',function(){
  // year
  var y=document.getElementById('year');if(y) y.textContent=new Date().getFullYear();

  // mobile nav toggle
  var toggle=document.querySelector('.nav-toggle');
  var nav=document.querySelector('.site-nav');
  if(toggle&&nav){
    toggle.addEventListener('click',function(){
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      nav.style.display = expanded ? '' : 'block';
    });
    window.addEventListener('resize',function(){if(window.innerWidth>900){nav.style.display='';toggle.setAttribute('aria-expanded','false')}});
  }

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var href=this.getAttribute('href');
      if(href.length>1){
        var el=document.querySelector(href);
        if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth',block:'start'});}
      }
    });
  });

  // Loader: preload images & background then hide loader
  (function(){
    var loader = document.getElementById('loader');
    var progress = document.querySelector('.loader-progress');
    if(!loader || !progress) return;

    // gather images from DOM
    var srcs = Array.from(document.images).map(function(i){return i.src}).filter(Boolean);
    // include computed background-image url for .hero if present
    try{
      var hero = document.querySelector('.hero');
      if(hero){
        var bg = window.getComputedStyle(hero).backgroundImage || '';
        var m = bg.match(/url\(["']?(.*?)["']?\)/);
        if(m && m[1]){
          // push resolved absolute URL
          var url = m[1];
          // ignore gradients and data urls
          if(!url.startsWith('linear-gradient') && !url.startsWith('data:')){
            // If url is relative, new Image will resolve it relative to the page
            srcs.push(url);
          }
        }
      }
    }catch(e){}

    // ensure landing image also included (relative path)
    srcs.push('Asset/Landing-Page/M-Landing.png');

    // make unique
    srcs = srcs.filter(function(v,i,arr){return v && arr.indexOf(v)===i});
    var loaded = 0, total = srcs.length;
    function tick(){
      loaded++;
      var pct = Math.round((loaded/total)*100);
      progress.style.width = pct + '%';
      loader.setAttribute('aria-hidden', 'false');
      loader.querySelector('.loader-sub').textContent = 'Loading ' + pct + '%';
      if(loaded>=total){
        // small delay to show complete
        setTimeout(function(){
          loader.classList.add('loader-hidden');
          loader.setAttribute('aria-hidden','true');
          setTimeout(function(){ if(loader && loader.parentNode) loader.parentNode.removeChild(loader); },500);
        },350);
      }
    }

    srcs.forEach(function(s){
      var img = new Image();
      img.onload = img.onerror = tick;
      // if same-origin missing protocol, this will work; allow both
      img.src = s;
    });
  })();
});
