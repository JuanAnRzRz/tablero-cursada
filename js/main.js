let materias = [];

function seleccionarFiltro(boton) {
  const botones = document.querySelectorAll('#filter button');
  botones.forEach(element => element.classList.remove('active'));
  boton.classList.add('active');
}
function aparecer(){
  const aside= document.querySelector('aside');
  const flecha=document.getElementById('flecha');
  setTimeout(() => {
    flecha.classList.toggle('fa-chevron-down')
    flecha.classList.toggle('fa-chevron-up')
  }, 300);
  
  aside.classList.toggle('desaparece')
}
fetch('js/materias.json')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    materias = data.materias;
    renderizarTablero(materias);
  })
  .catch((err) => {
    console.error('Error cargando materias.json:', err);
  });



function renderizarTablero(materias) {
    let main=document.getElementById('materias');
    let header=document.getElementById('header');
    let aside=document.getElementById('prEntregas');
    let en_curso=materias.filter(element=> element.estado ==="en_curso").length;
    let entregasP=materias.filter(element=>element.proxima_entrega!=null).length;
    let completas=materias.filter(element=> element.calificacion!=null).length
    header.innerHTML=`
      <div>Total Materias: ${materias.length}</div>
      <div>En Curso: ${en_curso}</div>
      <div>Entregas Pendientes: ${entregasP}</div>
      <div>Completadas: ${completas}</div>
    `;
    main.innerText="";
    materias.forEach(element => {
        let div=document.createElement('div');
        div.className='materia';
        let estado;
        switch (element.estado) {
            case "en_curso":
                estado="En Curso";
                break;
            case "pendiente":
                estado="Pendiente";
                break;    
            case "entregado": 
                estado="Entregado";
                break;
            default:
                break;
        }
        const entrega= element.proxima_entrega;

        div.innerHTML=`
        <div class="est">
          <h3>${element.nombre}</h3> 
          <h6 class="estado ${element.estado}">${estado}</h6>
        </div>
        
        ${entrega ? `
          <div class="est">
            <div>
              <h5>${entrega.titulo}</h5>
              <h5 class="timeline-date">${entrega.fecha}</h5>
            </div>
            <h6 class="estado ${element.prioridad}">${element.prioridad.toUpperCase()}</h6>
          </div>
          ` : ''}
        
        ${element.progreso < 100
          ? `
            <div class="est prog">
              <div>
                <h4>Progreso</h4>
                <h4>${element.progreso}%</h4>
              </div>
              <progress value="${element.progreso}" max="100"></progress>
            </div>
          `
          :''
        }
        
        ${element.enlaces ? `
            <div class="enlaces">
              ${element.enlaces.eva 
                ? `<a href="${element.enlaces.eva}"><i class="fa-solid fa-link"></i> Acceso a eva</a>`
                : ''
              }
              ${element.enlaces.repo 
                ? `<a href="${element.enlaces.repo}">Repositorio</a>`
                : ''
              }
            </div>
          `
          : ''

        }
        
        `;
        
        main.appendChild(div);
    });

    materias.filter(element=>element.proxima_entrega!=null).forEach(element =>{
        let divAside=document.createElement('div')
        divAside.innerHTML=`
            <h4>${element.nombre}</h4>
            <h4 style="color:var(--text-muted); font-size:15px">${element.proxima_entrega.fecha}</h4>
        `;
        divAside.style=`
          margin-bottom:10px;
          border-bottom:2px solid var(--border-card); 
          width:100%
        `
        aside.appendChild(divAside)
    }
    )

    requestAnimationFrame(() => {
        aside.style.setProperty('--entregas-height', `${aside.scrollHeight}px`);
    });
}