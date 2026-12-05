const drawings = [

    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><defs><radialGradient id=\"bg\"><stop stop-color=\"#ff9c83\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#21192c\"/></radialGradient><linearGradient id=\"g\"><stop stop-color=\"#fff3df\"/><stop offset=\".55\" stop-color=\"#ff9c83\"/><stop offset=\"1\" stop-color=\"#693a69\"/></linearGradient></defs><rect width=\"640\" height=\"480\" fill=\"url(#bg)\"/><circle cx=\"320\" cy=\"190\" r=\"155\" fill=\"none\" stroke=\"#ffffff33\"/><ellipse cx=\"320\" cy=\"390\" rx=\"210\" ry=\"35\" fill=\"#120e1a\" opacity=\".55\"/><g fill=\"url(#g)\"><path d=\"M180 220 Q180 65 320 65 Q460 65 460 220 Z\"/><rect x=\"300\" y=\"215\" width=\"40\" height=\"130\" rx=\"12\"/><ellipse cx=\"320\" cy=\"350\" rx=\"95\" ry=\"23\"/></g><text x=\"30\" y=\"42\" fill=\"white\" font-family=\"Arial\" font-size=\"16\" letter-spacing=\"4\">LUMÉA / 01</text></svg>",
    
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><defs><radialGradient id=\"bg\"><stop stop-color=\"#ffc477\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#21192c\"/></radialGradient><linearGradient id=\"g\"><stop stop-color=\"#fff3df\"/><stop offset=\".55\" stop-color=\"#ffc477\"/><stop offset=\"1\" stop-color=\"#693a69\"/></linearGradient></defs><rect width=\"640\" height=\"480\" fill=\"url(#bg)\"/><circle cx=\"320\" cy=\"190\" r=\"155\" fill=\"none\" stroke=\"#ffffff33\"/><ellipse cx=\"320\" cy=\"390\" rx=\"210\" ry=\"35\" fill=\"#120e1a\" opacity=\".55\"/><g fill=\"url(#g)\"><circle cx=\"320\" cy=\"160\" r=\"95\" fill=\"none\" stroke=\"url(#g)\" stroke-width=\"38\"/><rect x=\"300\" y=\"215\" width=\"40\" height=\"130\" rx=\"12\"/><ellipse cx=\"320\" cy=\"350\" rx=\"95\" ry=\"23\"/></g><text x=\"30\" y=\"42\" fill=\"white\" font-family=\"Arial\" font-size=\"16\" letter-spacing=\"4\">LUMÉA / 02</text></svg>",
    
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><defs><radialGradient id=\"bg\"><stop stop-color=\"#b9a0ff\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#21192c\"/></radialGradient><linearGradient id=\"g\"><stop stop-color=\"#fff3df\"/><stop offset=\".55\" stop-color=\"#b9a0ff\"/><stop offset=\"1\" stop-color=\"#693a69\"/></linearGradient></defs><rect width=\"640\" height=\"480\" fill=\"url(#bg)\"/><circle cx=\"320\" cy=\"190\" r=\"155\" fill=\"none\" stroke=\"#ffffff33\"/><ellipse cx=\"320\" cy=\"390\" rx=\"210\" ry=\"35\" fill=\"#120e1a\" opacity=\".55\"/><g fill=\"url(#g)\"><path d=\"M175 210 Q135 120 235 110 Q280 25 355 100 Q470 65 475 210 Z\"/><rect x=\"300\" y=\"215\" width=\"40\" height=\"130\" rx=\"12\"/><ellipse cx=\"320\" cy=\"350\" rx=\"95\" ry=\"23\"/></g><text x=\"30\" y=\"42\" fill=\"white\" font-family=\"Arial\" font-size=\"16\" letter-spacing=\"4\">LUMÉA / 03</text></svg>",
    
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><defs><radialGradient id=\"bg\"><stop stop-color=\"#ff754f\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#21192c\"/></radialGradient><linearGradient id=\"g\"><stop stop-color=\"#fff3df\"/><stop offset=\".55\" stop-color=\"#ff754f\"/><stop offset=\"1\" stop-color=\"#693a69\"/></linearGradient></defs><rect width=\"640\" height=\"480\" fill=\"url(#bg)\"/><circle cx=\"320\" cy=\"190\" r=\"155\" fill=\"none\" stroke=\"#ffffff33\"/><ellipse cx=\"320\" cy=\"390\" rx=\"210\" ry=\"35\" fill=\"#120e1a\" opacity=\".55\"/><g fill=\"url(#g)\"><circle cx=\"320\" cy=\"160\" r=\"100\"/><rect x=\"300\" y=\"215\" width=\"40\" height=\"130\" rx=\"12\"/><ellipse cx=\"320\" cy=\"350\" rx=\"95\" ry=\"23\"/></g><text x=\"30\" y=\"42\" fill=\"white\" font-family=\"Arial\" font-size=\"16\" letter-spacing=\"4\">LUMÉA / 04</text></svg>",
    
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><defs><radialGradient id=\"bg\"><stop stop-color=\"#7de1ce\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#21192c\"/></radialGradient><linearGradient id=\"g\"><stop stop-color=\"#fff3df\"/><stop offset=\".55\" stop-color=\"#7de1ce\"/><stop offset=\"1\" stop-color=\"#693a69\"/></linearGradient></defs><rect width=\"640\" height=\"480\" fill=\"url(#bg)\"/><circle cx=\"320\" cy=\"190\" r=\"155\" fill=\"none\" stroke=\"#ffffff33\"/><ellipse cx=\"320\" cy=\"390\" rx=\"210\" ry=\"35\" fill=\"#120e1a\" opacity=\".55\"/><g fill=\"url(#g)\"><path d=\"M320 45 L455 220 L185 220 Z\"/><rect x=\"300\" y=\"215\" width=\"40\" height=\"130\" rx=\"12\"/><ellipse cx=\"320\" cy=\"350\" rx=\"95\" ry=\"23\"/></g><text x=\"30\" y=\"42\" fill=\"white\" font-family=\"Arial\" font-size=\"16\" letter-spacing=\"4\">LUMÉA / 05</text></svg>",
    
    "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 480\"><defs><radialGradient id=\"bg\"><stop stop-color=\"#e68ac6\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#21192c\"/></radialGradient><linearGradient id=\"g\"><stop stop-color=\"#fff3df\"/><stop offset=\".55\" stop-color=\"#e68ac6\"/><stop offset=\"1\" stop-color=\"#693a69\"/></linearGradient></defs><rect width=\"640\" height=\"480\" fill=\"url(#bg)\"/><circle cx=\"320\" cy=\"190\" r=\"155\" fill=\"none\" stroke=\"#ffffff33\"/><ellipse cx=\"320\" cy=\"390\" rx=\"210\" ry=\"35\" fill=\"#120e1a\" opacity=\".55\"/><g fill=\"url(#g)\"><path d=\"M200 225 Q110 80 265 75 Q420 70 360 155 Q500 180 430 225 Z\"/><rect x=\"300\" y=\"215\" width=\"40\" height=\"130\" rx=\"12\"/><ellipse cx=\"320\" cy=\"350\" rx=\"95\" ry=\"23\"/></g><text x=\"30\" y=\"42\" fill=\"white\" font-family=\"Arial\" font-size=\"16\" letter-spacing=\"4\">LUMÉA / 06</text></svg>"
    
    ];
    
    const images = drawings.map(svg => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg));
    
    const $ = id => document.getElementById(id);
    
    const products = [
    
     ['Aura','mesa',69,'Coral suave y forma de hongo.'],
    
     ['Halo','ambiente',89,'Un anillo de luz para tu rincón favorito.'],
    
     ['Nube','mesa',59,'Curvas suaves en tono lavanda.'],
    
     ['Sol','ambiente',79,'Un atardecer dentro de tu habitación.'],
    
     ['Prisma','mesa',95,'Geometría y color en equilibrio.'],
    
     ['Onda','ambiente',85,'Una silueta inspirada en el movimiento.']
    
    ];
    
    let cart = [];
    
    const money = n => 'S/ '+n.toFixed(2);
    
    function render(filter='all') {
    
     $('products').innerHTML=products.map((p,i)=>({p,i})).filter(({p})=>filter==='all'||p[1]===filter).map(({p,i})=>`<article class="product reveal"><img src="${images[i]}" alt="Ilustración de lámpara ${p[0]}"><div><small>DISEÑO 0${i+1}</small><h3>${p[0]}</h3><p>${p[3]}</p><b>${money(p[2])}</b><button data-add="${i}">+ Agregar</button></div></article>`).join('');
    
    }
    
    render();
    
    $('filters').onclick=e=>{const b=e.target.closest('[data-filter]');if(!b)return;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));render(b.dataset.filter);};
    
    let timer;
    
    function toast(text){$('toast').textContent=text;
    
    $('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('show'),2500);}
    
    function update(){ $('count').textContent=cart.length;
    
    $('items').innerHTML=cart.map((i,k)=>`<div class="cartline">${products[i][0]} · ${money(products[i][2])}<button data-remove="${k}">Quitar</button></div>`).join('')||'<p>Tu bolsa está vacía.</p>';
    
    $('total').textContent='Total: '+money(cart.reduce((s,i)=>s+products[i][2],0)); }
    
    $('products').onclick=e=>{const b=e.target.closest('[data-add]');if(!b)return;cart.push(+b.dataset.add);update();toast('Lámpara agregada');};
    
    $('bag').onclick=()=>{$('cart').showModal();};
    
    $('close').onclick=()=>$('cart').close();
    
    $('items').onclick=e=>{const b=e.target.closest('[data-remove]');if(b){cart.splice(+b.dataset.remove,1);update();}};
    
    $('checkout').onclick=()=>{if(!cart.length)return toast('Agrega una lámpara primero');cart=[];update();
    
    $('cart').close();toast('Pedido de demostración registrado');};
    
    update();
    
    function lighting(){const n=+$('power').value;
    
    $('room').style.setProperty('--light',$('color').value);
    
    $('room').style.setProperty('--strength',n/100);
    
    $('level').textContent=n+'%';
    
    $('bar').style.width=n+'%';
    
    $('watts').textContent=(8*n/100).toFixed(1)+' W estimados';}
    
    $('power').oninput=lighting;
    
    $('color').oninput=lighting;document.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{$('color').value=b.dataset.color;lighting();});lighting();
    
    $('gallery').innerHTML=products.slice(0,5).map((p,i)=>`<button data-photo="${i}" aria-label="Ampliar ${p[0]}"><img src="${images[i]}" alt="Diseño ${p[0]}"></button>`).join('');
    
    $('gallery').onclick=e=>{const b=e.target.closest('[data-photo]');if(b){$('large').src=images[Number(b.dataset.photo)];
    
    $('photo').showModal();}};
    
    $('closePhoto').onclick=()=>$('photo').close();
    
    $('form').onsubmit=e=>{e.preventDefault();
    
    $('message').textContent='¡Gracias! Consulta simulada correctamente. No se enviaron datos.';e.target.reset();};
    
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target);}}));document.querySelectorAll('main section').forEach(s=>observer.observe(s));
