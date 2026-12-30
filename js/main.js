let materias = [];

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
              <hr style="--progreso: ${element.progreso}%">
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
        
        `
        main.appendChild(div);
    });
}