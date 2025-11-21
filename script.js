const data = [
  {id:1,cat:'bikes',title:'Royal Enfield',img:'https://picsum.photos/seed/bike1/600/400'},
  {id:2,cat:'bikes',title:'Sports Bike',img:'https://picsum.photos/seed/bike2/600/400'},
  {id:3,cat:'fitness',title:'Calisthenics',img:'https://picsum.photos/seed/fitness1/600/400'},
  {id:4,cat:'fitness',title:'Workout',img:'https://picsum.photos/seed/fitness2/600/400'},
  {id:5,cat:'nature',title:'Mountain',img:'https://picsum.photos/seed/nature1/600/400'},
  {id:6,cat:'nature',title:'River',img:'https://picsum.photos/seed/nature2/600/400'}
];

const gallery = document.getElementById('gallery');
const buttons = document.querySelectorAll('.categories button');
const title = document.getElementById('site-title');

function render(items){
  gallery.innerHTML = items.map(i=>`
    <article class="card">
      <img src="${i.img}" alt="${i.title}" />
      <h3>${i.title}</h3>
      <p style="color:#666;font-size:13px">${i.cat}</p>
    </article>
  `).join('');
}

function filter(cat){
  if(cat==='all') render(data);
  else render(data.filter(d=>d.cat===cat));
}

buttons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    buttons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.getAttribute('data-cat');
    filter(cat);
  });
});

// initial render
render(data);
