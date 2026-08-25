const sections = [{"id": "s1", "title": "Sección 1 · Configurar el entorno de la solución", "weight": "~23%", "topics": [["1.1 Proyectos y cuentas", ["Jerarquía Organization → Folder → Project → Resource", "Organization Policies e IAM", "Cloud Identity: usuarios y grupos", "Habilitar APIs y revisar cuotas", "Cloud Asset Inventory", "Disponibilidad regional/global", "Gemini Cloud Assist para analizar recursos"]], ["1.2 Facturación", ["Billing accounts", "Vincular proyectos", "Budgets y alertas", "Billing export a BigQuery"]]]}, {"id": "s2", "title": "Sección 2 · Planificar e implementar una solución", "weight": "~30%", "topics": [["2.1 Cómputo", ["Compute Engine vs GKE vs Cloud Run vs Cloud Run functions", "Persistent Disk / Hyperdisk", "MIG + instance template + autoscaling", "OS Login y VM Manager", "Spot VMs", "kubectl", "GKE Autopilot, regional y private clusters", "Eventos con Pub/Sub / Eventarc"]], ["2.2 Datos y almacenamiento", ["Cloud SQL, BigQuery, Firestore, Spanner, Bigtable, AlloyDB", "Dataflow, Pub/Sub, Managed Kafka, Memorystore", "Cloud Storage, Filestore, NetApp Volumes", "Standard/Nearline/Coldline/Archive", "Storage Transfer Service", "Redundancia multi-región"]], ["2.3 Redes", ["VPC custom mode y Shared VPC", "Cloud NGFW, ingress/egress, tags y service accounts", "Cloud VPN, VPC Peering e Interconnect", "Load Balancing", "Premium vs Standard Network Service Tier"]], ["2.4 Infraestructura como código", ["Terraform", "Config Connector", "Helm", "Fabric FAST", "Versionado, state y updates"]]]}, {"id": "s3", "title": "Sección 3 · Garantizar la operación exitosa", "weight": "~27%", "topics": [["3.1 Cómputo", ["SSH y acceso remoto", "Snapshots e imágenes", "Inventario de GKE", "Artifact Registry", "Node pools", "HPA/VPA", "Versiones, traffic splitting y autoscaling en Cloud Run"]], ["3.2 Datos", ["Seguridad de objetos", "Lifecycle policies", "Backups y restore", "Jobs de Dataflow/BigQuery", "Database Center", "Estimación de costos"]], ["3.3 Redes", ["Agregar/expandir subnets", "IPs estáticas", "Rutas personalizadas", "Cloud DNS", "Cloud NAT"]], ["3.4 Observabilidad", ["Cloud Monitoring alerts y custom metrics", "Cloud Logging, buckets y Log Router", "Cloud Trace y Profiler", "Personalized Service Health", "Ops Agent", "Managed Service for Prometheus", "Audit Logs", "Active Assist y Gemini Cloud Assist"]]]}, {"id": "s4", "title": "Sección 4 · Configurar acceso y seguridad", "weight": "~20%", "topics": [["4.1 IAM", ["Políticas IAM", "Herencia", "Roles básicos, predefinidos y personalizados", "Principio de mínimo privilegio"]], ["4.2 Service Accounts", ["Creación y asignación", "Impersonation", "Credenciales de corta duración", "Uso desde GKE", "Evitar claves JSON de larga duración"]]]}];
const questionBank = [{"d": "Redes", "q": "¿Qué tipo de recurso es una VPC en Google Cloud?", "o": ["Zonal", "Regional", "Global", "Multi-regional únicamente"], "a": 2, "e": "La red VPC es un recurso global; sus subnets son regionales."}, {"d": "Redes", "q": "¿Qué tipo de recurso es una subnet en Google Cloud?", "o": ["Global", "Regional", "Zonal", "Organizacional"], "a": 1, "e": "Las subnets pertenecen a una VPC global, pero cada subnet se crea en una región."}, {"d": "Redes", "q": "Necesitas conectividad privada entre dos VPC independientes sin exponer tráfico a internet. ¿Qué opción es la más directa?", "o": ["Cloud NAT", "VPC Network Peering", "Cloud CDN", "Cloud Armor"], "a": 1, "e": "VPC Network Peering conecta VPCs de forma privada usando la red de Google."}, {"d": "Redes", "q": "Un equipo central administra la red y varios proyectos de servicio deben desplegar recursos en subnets comunes. ¿Qué usas?", "o": ["Shared VPC", "Cloud NAT", "VPC Peering por cada subnet", "Cloud DNS"], "a": 0, "e": "Shared VPC centraliza la administración de red en un host project y la comparte con service projects."}, {"d": "Redes", "q": "¿Qué diseño de Cloud VPN ofrece el SLA más alto cuando se configura con redundancia adecuada?", "o": ["Classic VPN con un túnel", "HA VPN", "Cloud NAT", "VPC Peering"], "a": 1, "e": "HA VPN está diseñado para alta disponibilidad; la configuración redundante puede alcanzar 99.99%."}, {"d": "Redes", "q": "No tienes presencia física en una instalación de colocation de Google, pero necesitas conectividad dedicada mediante un proveedor. ¿Qué eliges?", "o": ["Dedicated Interconnect", "Partner Interconnect", "Cloud NAT", "Private Service Connect"], "a": 1, "e": "Partner Interconnect permite conectividad a través de un proveedor compatible."}, {"d": "Redes", "q": "¿Qué servicio permite a VMs sin IP externa iniciar conexiones hacia internet?", "o": ["Cloud Router", "Cloud NAT", "Cloud DNS", "Cloud Armor"], "a": 1, "e": "Cloud NAT proporciona NAT administrado para salida sin asignar IP externa a cada VM."}, {"d": "Datos", "q": "¿Qué clase de Cloud Storage suele ser adecuada para datos a los que se accede menos de una vez al año?", "o": ["Standard", "Nearline", "Coldline", "Archive"], "a": 3, "e": "Archive está orientado a archivado a largo plazo y acceso muy infrecuente."}, {"d": "Datos", "q": "Necesitas una base relacional distribuida globalmente con transacciones y consistencia fuerte. ¿Qué eliges?", "o": ["Firestore", "Bigtable", "Spanner", "Memorystore"], "a": 2, "e": "Spanner combina modelo relacional, escalabilidad horizontal y consistencia fuerte global."}, {"d": "Datos", "q": "¿Qué base NoSQL es especialmente adecuada para grandes volúmenes de series de tiempo e IoT con baja latencia?", "o": ["Cloud SQL", "Bigtable", "BigQuery", "AlloyDB"], "a": 1, "e": "Bigtable es una base wide-column de baja latencia para cargas masivas como series de tiempo."}, {"d": "IAM", "q": "¿Qué rol básico tiene control administrativo amplio, incluido administrar acceso de otros principales?", "o": ["Viewer", "Browser", "Editor", "Owner"], "a": 3, "e": "Owner incluye permisos administrativos amplios. En producción se recomienda evitar roles básicos cuando sea posible."}, {"d": "IAM", "q": "¿Cuál es la alternativa recomendada a claves JSON de larga duración para cargas externas?", "o": ["Guardar la clave en código", "Workload Identity Federation", "Usar Owner", "Una clave por desarrollador"], "a": 1, "e": "Workload Identity Federation permite credenciales federadas y de corta duración sin claves persistentes."}, {"d": "Redes", "q": "Necesitas HTTP(S) global con routing por host y URL. ¿Qué opción corresponde?", "o": ["External Application Load Balancer", "Internal passthrough Network Load Balancer", "Cloud NAT", "Cloud Router"], "a": 0, "e": "El Application Load Balancer maneja HTTP(S), routing por URL/host y alcance global según el tipo."}, {"d": "Redes", "q": "¿Qué tipo de balanceo 'pass-through' puede preservar la IP origen del cliente hacia el backend?", "o": ["Application Load Balancer", "Proxy Network Load Balancer", "Passthrough Network Load Balancer", "Cloud CDN"], "a": 2, "e": "Los passthrough Network Load Balancers conservan la IP origen porque no terminan la conexión como un proxy."}, {"d": "Cómputo", "q": "¿Qué servicio ejecuta contenedores stateless administrados, puede escalar a cero y cobra por uso?", "o": ["Compute Engine", "Cloud Run", "GKE Standard obligatoriamente", "Bare Metal Solution"], "a": 1, "e": "Cloud Run es serverless para contenedores y puede escalar a cero."}, {"d": "Cómputo", "q": "¿Qué modo de GKE administra la infraestructura de nodos por ti?", "o": ["Standard", "Autopilot", "Legacy", "Private-only"], "a": 1, "e": "GKE Autopilot administra nodos, escalado y gran parte de la configuración de infraestructura."}, {"d": "Cómputo", "q": "¿Qué opción de Compute Engine ofrece descuento importante a cambio de poder ser interrumpida?", "o": ["Sole-tenant node", "Spot VM", "Committed use discount", "Reservation"], "a": 1, "e": "Las Spot VMs pueden ser interrumpidas y son apropiadas para cargas tolerantes a fallos."}, {"d": "Redes", "q": "¿Puedes reducir el rango CIDR primario de una subnet existente?", "o": ["Sí, siempre", "Sí, si no hay VMs", "No; se puede expandir, no reducir", "Solo con Cloud Router"], "a": 2, "e": "El rango IPv4 primario de una subnet se puede expandir, pero no reducir."}, {"d": "Redes", "q": "En reglas de firewall con varias coincidencias, ¿qué atributo decide precedencia?", "o": ["Nombre alfabético", "Prioridad; menor número = mayor prioridad", "Fecha de creación", "Región"], "a": 1, "e": "La prioridad determina el orden; un número menor representa una prioridad mayor."}, {"d": "Observabilidad", "q": "¿Qué producto centraliza logs y permite enrutar/exportar registros mediante Log Router?", "o": ["Cloud Logging", "Cloud Trace", "Cloud Profiler", "Cloud Scheduler"], "a": 0, "e": "Cloud Logging recopila logs; Log Router permite enrutar a sinks como BigQuery, Storage o Pub/Sub."}, {"d": "Datos", "q": "¿Qué producto usarías para analizar con SQL varios terabytes de datos históricos sin administrar servidores?", "o": ["BigQuery", "Cloud SQL", "Memorystore", "Firestore"], "a": 0, "e": "BigQuery es un data warehouse analítico serverless con SQL."}, {"d": "Seguridad", "q": "¿Qué servicio administra claves usadas como CMEK?", "o": ["Secret Manager", "Cloud KMS", "Cloud DNS", "Certificate Authority Service exclusivamente"], "a": 1, "e": "Cloud KMS permite crear y administrar claves que distintos servicios pueden usar como CMEK."}, {"d": "Cómputo", "q": "¿Qué CLI se usa para administrar objetos Kubernetes dentro de un clúster GKE?", "o": ["gsutil", "kubectl", "bq", "terraform únicamente"], "a": 1, "e": "kubectl interactúa con la API de Kubernetes para Pods, Services, Deployments y otros recursos."}, {"d": "Redes", "q": "¿Cuál es la diferencia conceptual entre Premium y Standard Network Service Tier?", "o": ["Premium usa más la red global de Google; Standard usa internet público en mayor parte del trayecto", "Standard siempre es global y Premium regional", "Premium solo sirve para VPN", "No existe diferencia de ruta"], "a": 0, "e": "Premium prioriza la red privada global de Google; Standard usa internet público durante una mayor parte de la ruta."}, {"d": "IAM", "q": "¿Qué mecanismo define restricciones heredables a nivel de organización, folders y proyectos?", "o": ["Organization Policy", "Cloud NAT", "Billing Budget", "Firewall tag"], "a": 0, "e": "Organization Policy aplica restricciones organizacionales que se heredan en la jerarquía."}, {"d": "IAM", "q": "Quieres dar a un operador solo permisos para reiniciar VMs, sin permisos de red ni IAM. ¿Qué enfoque es mejor?", "o": ["Owner", "Editor", "Rol predefinido específico o custom mínimo", "Una service account con Owner"], "a": 2, "e": "Aplica mínimo privilegio con el rol predefinido más específico; si no existe, crea un rol personalizado."}, {"d": "IAM", "q": "Una aplicación en GKE necesita autenticarse contra APIs de Google sin almacenar una clave de service account. ¿Qué patrón debes preferir?", "o": ["Workload Identity Federation for GKE", "Clave JSON en Secret", "Owner para el nodo", "IP allowlist"], "a": 0, "e": "Workload Identity Federation for GKE permite que workloads obtengan identidad de Google sin claves JSON persistentes."}, {"d": "Cómputo", "q": "Tienes 20 VMs idénticas detrás de un servicio, necesitas autoreparación y autoscaling. ¿Qué recurso encaja mejor?", "o": ["Unmanaged instance group", "Managed Instance Group", "Solo snapshot schedule", "Cloud Storage bucket"], "a": 1, "e": "Un MIG usa instance templates, health checks, autoscaling y autohealing."}, {"d": "Cómputo", "q": "Una API stateless basada en contenedor recibe tráfico impredecible y debe minimizar operación. ¿Qué elegirías primero?", "o": ["Cloud Run", "VM manual", "GKE Standard con 6 nodos", "Dedicated Interconnect"], "a": 0, "e": "Cloud Run reduce operación y escala automáticamente; es una buena primera opción para HTTP stateless."}, {"d": "Cómputo", "q": "Necesitas control explícito de node pools, tipos de máquina y configuración de nodos en Kubernetes. ¿Qué modo de GKE eliges?", "o": ["Autopilot", "Standard", "Cloud Run", "Cloud Build"], "a": 1, "e": "GKE Standard te da control de node pools y nodos."}, {"d": "Datos", "q": "Una aplicación tradicional necesita PostgreSQL administrado, alta disponibilidad regional y compatibilidad SQL. ¿Cuál es la opción más simple?", "o": ["Bigtable", "Cloud SQL for PostgreSQL", "BigQuery", "Firestore"], "a": 1, "e": "Cloud SQL ofrece motores relacionales administrados y HA regional sin rediseñar la aplicación como sistema distribuido global."}, {"d": "Datos", "q": "Necesitas PostgreSQL compatible con alto rendimiento para una aplicación empresarial y quieres un servicio administrado. ¿Qué producto también debes evaluar?", "o": ["AlloyDB", "Cloud CDN", "Pub/Sub", "Cloud NAT"], "a": 0, "e": "AlloyDB es una base compatible con PostgreSQL, administrada y orientada a rendimiento y disponibilidad."}, {"d": "Datos", "q": "Quieres desacoplar productores y consumidores de eventos y procesar mensajes de forma asíncrona. ¿Qué producto es natural?", "o": ["Pub/Sub", "Cloud DNS", "Cloud Armor", "Filestore"], "a": 0, "e": "Pub/Sub proporciona mensajería asíncrona y desacoplamiento entre productores y consumidores."}, {"d": "Datos", "q": "Necesitas un sistema de archivos NFS administrado compartido entre VMs. ¿Qué opción corresponde?", "o": ["Filestore", "Persistent Disk zonal conectado simultáneamente en escritura", "BigQuery", "Cloud KMS"], "a": 0, "e": "Filestore proporciona almacenamiento de archivos NFS administrado."}, {"d": "Redes", "q": "Dos VPC emparejadas necesitan tránsito: VPC-A ↔ VPC-B ↔ VPC-C. ¿VPC Peering ofrece transitividad automáticamente?", "o": ["Sí", "No", "Solo en Premium Tier", "Solo con Cloud NAT"], "a": 1, "e": "VPC Network Peering no es transitivo; A no obtiene automáticamente conectividad con C a través de B."}, {"d": "Redes", "q": "Una VM privada debe descargar actualizaciones, pero no quieres que acepte conexiones entrantes desde internet. ¿Qué arquitectura es adecuada?", "o": ["IP externa efímera + firewall abierto", "Cloud NAT sin IP externa", "Cloud CDN", "Cloud Armor solamente"], "a": 1, "e": "Cloud NAT habilita salida iniciada desde la VM sin exponer una IP externa en la instancia."}, {"d": "Redes", "q": "Tienes una conexión híbrida dinámica mediante VPN/Interconnect y necesitas intercambiar rutas BGP. ¿Qué servicio participa?", "o": ["Cloud Router", "Cloud DNS", "Cloud Storage", "Secret Manager"], "a": 0, "e": "Cloud Router proporciona BGP dinámico para HA VPN y Cloud Interconnect."}, {"d": "Observabilidad", "q": "Quieres instalar un agente recomendado para recopilar métricas, logs y telemetría de VMs. ¿Qué usas?", "o": ["Ops Agent", "kubectl", "Cloud NAT", "Cloud CDN"], "a": 0, "e": "Ops Agent es el agente principal para recopilar logs y métricas de Compute Engine."}, {"d": "Observabilidad", "q": "Necesitas alertar cuando una métrica de CPU supera un umbral durante varios minutos. ¿Qué producto?", "o": ["Cloud Monitoring alerting", "Cloud KMS", "Cloud DNS", "Billing export"], "a": 0, "e": "Cloud Monitoring permite políticas de alerta basadas en métricas y condiciones."}, {"d": "Observabilidad", "q": "Quieres enviar logs de auditoría a BigQuery para análisis de largo plazo. ¿Qué componente configuras?", "o": ["Log Router sink", "Cloud NAT gateway", "MIG autoscaler", "Cloud Router BGP"], "a": 0, "e": "Un sink de Log Router enruta logs hacia destinos compatibles como BigQuery."}, {"d": "Observabilidad", "q": "Necesitas investigar latencia end-to-end de solicitudes distribuidas. ¿Qué herramienta es especialmente relevante?", "o": ["Cloud Trace", "Cloud DNS", "Cloud Scheduler", "Cloud KMS"], "a": 0, "e": "Cloud Trace ayuda a analizar latencia y trazas distribuidas."}, {"d": "IaC", "q": "Tu organización quiere infraestructura declarativa, control de cambios y state. ¿Qué herramienta es una opción central?", "o": ["Terraform", "kubectl logs únicamente", "Cloud Shell Editor únicamente", "Cloud DNS"], "a": 0, "e": "Terraform permite IaC declarativa, planes de cambio y gestión de estado."}, {"d": "IaC", "q": "Quieres administrar recursos de Google Cloud usando objetos Kubernetes declarativos. ¿Qué herramienta encaja?", "o": ["Config Connector", "Cloud NAT", "BigQuery BI Engine", "Cloud CDN"], "a": 0, "e": "Config Connector permite gestionar recursos de Google Cloud mediante recursos Kubernetes."}, {"d": "IAM", "q": "Un administrador necesita operar temporalmente como una service account sin descargar su clave. ¿Qué mecanismo es preferible?", "o": ["Service account impersonation", "Crear una clave JSON permanente", "Compartir contraseña", "Asignar Owner a todos"], "a": 0, "e": "La impersonación permite credenciales temporales y auditables, reduciendo el uso de claves persistentes."}, {"d": "Facturación", "q": "Quieres analizar costos diarios por servicio y proyecto con SQL. ¿Qué configuración es especialmente útil?", "o": ["Billing export a BigQuery", "Cloud DNS logging", "Snapshot schedule", "Cloud CDN"], "a": 0, "e": "La exportación de facturación a BigQuery permite consultas detalladas y dashboards de costos."}, {"d": "Facturación", "q": "¿Un presupuesto de Cloud Billing detiene automáticamente los recursos al alcanzar el límite?", "o": ["Sí, siempre", "No; por defecto alerta, no corta el consumo", "Sí, si hay Owner", "Solo en proyectos nuevos"], "a": 1, "e": "Los budgets generan alertas; no detienen automáticamente servicios o gasto por sí mismos."}, {"d": "Cómputo", "q": "Necesitas desplegar una nueva revisión de Cloud Run y enviar solo 10% del tráfico para canary. ¿Qué capacidad usas?", "o": ["Traffic splitting entre revisiones", "Cloud NAT", "Snapshot restore", "VPC Peering"], "a": 0, "e": "Cloud Run permite dividir tráfico entre revisiones para canary, blue/green y rollback."}, {"d": "Redes", "q": "Una subnet se quedó sin IPs disponibles. ¿Cuál es una acción soportada sobre su rango primario?", "o": ["Reducir /20 a /24", "Expandir el rango para agregar IPs", "Mover la subnet a otra región", "Convertirla en global"], "a": 1, "e": "Puedes expandir el rango de una subnet existente para añadir direcciones; no puedes reducirlo."}, {"d": "Datos", "q": "Quieres mover grandes cantidades de datos desde otro proveedor o entorno hacia Cloud Storage de forma administrada. ¿Qué servicio evalúas?", "o": ["Storage Transfer Service", "Cloud Router", "Cloud Armor", "Cloud Trace"], "a": 0, "e": "Storage Transfer Service automatiza transferencias de datos hacia y entre destinos de almacenamiento."}, {"d": "Cómputo", "q": "¿Qué comando obtiene las credenciales de un clúster GKE para configurar kubectl?", "o": ["gcloud container clusters get-credentials", "gcloud storage cp", "bq query", "gcloud dns managed-zones list"], "a": 0, "e": "Ese comando actualiza kubeconfig para conectarse al clúster con kubectl."}];
const glossary = {"VPC": "Red virtual privada global de Google Cloud.", "Subnet": "Rango IP regional dentro de una VPC.", "CIDR": "Notación para expresar rangos IP, por ejemplo 10.0.0.0/24.", "Shared VPC": "Modelo donde un host project comparte subnets con service projects.", "VPC Peering": "Conectividad privada entre VPCs; no es transitiva.", "Cloud VPN": "Conectividad IPsec sobre internet; HA VPN está orientada a alta disponibilidad.", "Cloud Interconnect": "Conectividad dedicada a Google mediante Dedicated o Partner Interconnect.", "Cloud Router": "Intercambio dinámico de rutas mediante BGP para VPN e Interconnect.", "Cloud NAT": "Salida a internet para recursos sin IP externa.", "Cloud DNS": "DNS autoritativo administrado.", "IAM": "Sistema de políticas de identidad y acceso.", "Service Account": "Identidad no humana para workloads y recursos.", "Workload Identity Federation": "Federación para obtener credenciales temporales sin claves persistentes.", "MIG": "Managed Instance Group con templates, autoscaling y autohealing.", "GKE": "Google Kubernetes Engine.", "GKE Autopilot": "Modo de GKE donde Google administra la infraestructura de nodos.", "Cloud Run": "Plataforma serverless para contenedores.", "Spot VM": "VM con gran descuento que puede ser interrumpida.", "BigQuery": "Data warehouse analítico serverless con SQL.", "Bigtable": "Base NoSQL wide-column de baja latencia.", "Spanner": "Base relacional distribuida globalmente con consistencia fuerte.", "Cloud SQL": "Base relacional administrada para MySQL, PostgreSQL y SQL Server.", "AlloyDB": "Base compatible con PostgreSQL orientada a alto rendimiento.", "Firestore": "Base documental NoSQL administrada.", "Pub/Sub": "Mensajería asíncrona y desacoplada.", "Cloud Storage": "Almacenamiento de objetos.", "Filestore": "Sistema de archivos NFS administrado.", "CMEK": "Customer-Managed Encryption Keys.", "Cloud KMS": "Servicio para crear y administrar claves criptográficas.", "Cloud Logging": "Ingesta, consulta y enrutamiento de logs.", "Log Router": "Enrutamiento de logs a destinos mediante sinks.", "Cloud Monitoring": "Métricas, dashboards, SLOs y alertas.", "Ops Agent": "Agente de observabilidad para métricas y logs de VMs.", "Cloud Trace": "Trazas distribuidas y análisis de latencia.", "Terraform": "Infraestructura como código declarativa con state.", "Config Connector": "Gestión de recursos Google Cloud mediante objetos Kubernetes.", "Organization Policy": "Restricciones heredables en la jerarquía de recursos.", "Premium Tier": "Usa la red global de Google durante una mayor parte del trayecto.", "Standard Tier": "Utiliza internet público durante una mayor parte del trayecto para reducir costo."};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function switchView(id){
  $$(".view").forEach(v=>v.classList.toggle("active",v.id===id));
  $$(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===id));
  window.scrollTo({top:0,behavior:"smooth"});
}
$$(".nav-btn").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));

function renderStudy(){
  const root=$("#studySections");
  root.innerHTML=sections.map((s,i)=>`
    <section class="study-section" data-id="${s.id}">
      <div class="study-title">
        <h2>${s.title}</h2><span class="weight">${s.weight}</span>
      </div>
      <div class="study-content">
        <div class="topic-grid">
          ${s.topics.map(t=>`<article class="topic"><h3>${t[0]}</h3><ul>${t[1].map(x=>`<li>${x}</li>`).join("")}</ul></article>`).join("")}
        </div>
        <label class="study-check"><input type="checkbox" class="done-check" data-id="${s.id}"> Marcar sección como estudiada</label>
      </div>
    </section>`).join("");
  $$(".study-title").forEach(h=>h.addEventListener("click",()=>h.parentElement.classList.toggle("open")));
  const saved=JSON.parse(localStorage.getItem("aceStudy")||"{}");
  $$(".done-check").forEach(c=>{c.checked=!!saved[c.dataset.id]; c.addEventListener("change",saveStudy)});
  updateStudy();
}
function saveStudy(){
  const state={}; $$(".done-check").forEach(c=>state[c.dataset.id]=c.checked);
  localStorage.setItem("aceStudy",JSON.stringify(state)); updateStudy();
}
function updateStudy(){
  const checks=$$(".done-check"), done=checks.filter(c=>c.checked).length;
  const pct=Math.round(done/checks.length*100)||0;
  $("#studyPercent").textContent=pct+"%"; $("#studyBar").style.width=pct+"%";
}

let quiz=[],current=0,answers=[],feedbackShown=[],startedAt=null,timerId=null;
function shuffled(a){return [...a].sort(()=>Math.random()-.5)}
function startQuiz(){
  const n=Math.min(Number($("#questionCount").value),questionBank.length);
  quiz=shuffled(questionBank).slice(0,n); answers=Array(n).fill(null); feedbackShown=Array(n).fill(false); current=0;
  $("#quizIntro").classList.add("hidden"); $("#results").classList.add("hidden"); $("#quizPanel").classList.remove("hidden");
  startedAt=Date.now(); clearInterval(timerId); timerId=setInterval(updateTimer,1000); updateTimer(); renderQuestion();
}
function updateTimer(){
  if(!startedAt)return; const sec=Math.floor((Date.now()-startedAt)/1000), m=String(Math.floor(sec/60)).padStart(2,"0"), s=String(sec%60).padStart(2,"0");
  $("#timer").textContent=`${m}:${s}`;
}
function renderQuestion(){
  const q=quiz[current];
  const selected=answers[current];
  const locked=feedbackShown[current];

  $("#questionCounter").textContent=`Pregunta ${current+1} de ${quiz.length}`;
  $("#quizBar").style.width=`${((current+1)/quiz.length)*100}%`;
  $("#questionDomain").textContent=q.d;
  $("#questionType").textContent=q.q.length>110?"Escenario":"Concepto";
  $("#questionText").textContent=q.q;

  $("#options").innerHTML=q.o.map((o,i)=>{
    let cls="option";
    if(selected===i) cls+=" selected";

    if(locked){
      if(i===q.a) cls+=" option-correct";
      if(i===selected && selected!==q.a) cls+=" option-wrong";
    }

    const disabled=locked ? "disabled" : "";
    const checked=selected===i ? "checked" : "";

    return `<label class="${cls}">
      <input type="radio" name="answer" value="${i}" ${checked} ${disabled}>
      <span class="option-text">${o}</span>
      ${locked && i===q.a ? '<span class="correct-label">✓ Correcta</span>' : ''}
      ${locked && i===selected && selected!==q.a ? '<span class="wrong-label">✕ Tu respuesta</span>' : ''}
    </label>`;
  }).join("");

  if(!locked){
    $$("#options input").forEach(r=>r.addEventListener("change",()=>{
      const answer=Number(r.value);
      answers[current]=answer;

      // Mostrar feedback inmediato tanto en acierto como en error.
      feedbackShown[current]=true;
      renderQuestion();
    }));
  }

  const oldFeedback=$("#instantFeedback");
  if(oldFeedback) oldFeedback.remove();

  if(locked){
    const correct=selected===q.a;
    const panel=document.createElement("div");
    panel.id="instantFeedback";
    panel.className=`instant-feedback ${correct?"feedback-correct":"feedback-wrong"}`;

    const title=correct
      ? "✓ Respuesta correcta"
      : "✕ Respuesta incorrecta";

    const intro=correct
      ? `Elegiste <strong>${q.o[q.a]}</strong>.`
      : `Elegiste <strong>${q.o[selected]}</strong>, pero la respuesta correcta es <strong>${q.o[q.a]}</strong>.`;

    panel.innerHTML=`
      <div class="feedback-title">${title}</div>
      <p>${intro}</p>
      <div class="feedback-explanation">
        <strong>¿Por qué?</strong>
        <p>${q.e}</p>
      </div>
      ${!correct ? `
        <div class="feedback-tip">
          <strong>Cómo razonarlo en el examen:</strong>
          <p>Identifica primero el requisito principal del escenario y elimina las opciones que agregan complejidad, no cumplen el alcance o resuelven otro problema distinto.</p>
        </div>` : ""}
      <button type="button" id="continueAfterFeedback" class="primary">
        ${current===quiz.length-1 ? "Ver resultados" : "Continuar"}
      </button>
    `;
    $(".question-card").appendChild(panel);

    $("#continueAfterFeedback").addEventListener("click",()=>{
      if(current===quiz.length-1){
        finishQuiz();
      }else{
        current++;
        renderQuestion();
        window.scrollTo({top:0,behavior:"smooth"});
      }
    });
  }

  $("#prevQuestion").disabled=current===0;
  $("#prevQuestion").classList.toggle("hidden", locked);
  $("#nextQuestion").classList.add("hidden");
  $("#finishQuiz").classList.add("hidden");
}
$("#prevQuestion").addEventListener("click",()=>{if(current>0){current--;renderQuestion()}});
$("#nextQuestion").addEventListener("click",()=>{});
$("#finishQuiz").addEventListener("click",()=>{});
$("#startQuiz").addEventListener("click",startQuiz);

function finishQuiz(){
  clearInterval(timerId);
  const PASS_SCORE = 80;
  const correct=quiz.reduce((n,q,i)=>n+(answers[i]===q.a),0), pct=Math.round(correct/quiz.length*100);
  const domain={};
  quiz.forEach((q,i)=>{domain[q.d]??={c:0,t:0}; domain[q.d].t++; if(answers[i]===q.a)domain[q.d].c++;});
  const unanswered=answers.filter(x=>x===null).length;

  const domainRows = Object.entries(domain).map(([d,v])=>{
    const score=Math.round(v.c/v.t*100);
    let level="Necesita refuerzo", cls="domain-red", icon="🔴";
    if(score>=85){ level="Fuerte", cls="domain-green", icon="🟢"; }
    else if(score>=70){ level="En progreso", cls="domain-yellow", icon="🟡"; }
    return {d,score,level,cls,icon,c:v.c,t:v.t};
  });

  const weakDomains = domainRows.filter(x=>x.score<70);
  const mediumDomains = domainRows.filter(x=>x.score>=70 && x.score<85);

  let readiness="Necesita refuerzo";
  let readinessClass="readiness-red";
  let readinessText="Todavía hay áreas importantes que reforzar antes de presentar el examen.";
  if(pct>=90 && weakDomains.length===0){
    readiness="Listo para presentar";
    readinessClass="readiness-green";
    readinessText="Tu resultado es consistente con un nivel fuerte de preparación. Mantén la práctica con escenarios y laboratorios.";
  } else if(pct>=80 && weakDomains.length===0){
    readiness="Casi listo";
    readinessClass="readiness-yellow";
    readinessText="Ya alcanzaste el umbral interno de aprobación. Refuerza los dominios amarillos para llegar con mayor margen.";
  } else if(pct>=80 && weakDomains.length>0){
    readiness="Aprobado, pero con riesgo";
    readinessClass="readiness-yellow";
    readinessText="Superaste el 80%, pero tienes al menos un dominio débil. Conviene reforzarlo antes del examen real.";
  }

  $("#quizPanel").classList.add("hidden"); $("#results").classList.remove("hidden");
  $("#results").innerHTML=`
    <div class="score-hero">
      <div class="result-badge ${pct>=PASS_SCORE?"passed-badge":"failed-badge"}">${pct>=PASS_SCORE?"APROBADO":"NO APROBADO"}</div>
      <div class="score-number ${pct>=PASS_SCORE?"score-pass":"score-fail"}">${pct}%</div>
      <h2>Umbral interno: ${PASS_SCORE}%</h2>
      <p>${correct} correctas de ${quiz.length} · ${unanswered} sin responder · Tiempo: ${$("#timer").textContent}</p>
      <p class="exam-note">Google Cloud no publica un porcentaje oficial de aprobación; este 80% es una meta de práctica.</p>
    </div>

    <div class="readiness-card ${readinessClass}">
      <div class="readiness-title">Nivel de preparación: <strong>${readiness}</strong></div>
      <p>${readinessText}</p>
    </div>

    <h3>Semáforo por dominio</h3>
    <div class="domain-scores">
      ${domainRows.map(x=>`
        <div class="${x.cls}">
          <span class="domain-light">${x.icon}</span>
          <b>${x.d}</b>
          <strong>${x.score}%</strong>
          <small>${x.c}/${x.t} correctas · ${x.level}</small>
        </div>`).join("")}
    </div>

    <div class="legend">
      <span>🟢 85–100%: fuerte</span>
      <span>🟡 70–84%: en progreso</span>
      <span>🔴 0–69%: reforzar</span>
    </div>

    ${weakDomains.length ? `<div class="focus-box"><b>Prioridad de estudio:</b> ${weakDomains.map(x=>x.d).join(", ")}.</div>` :
      mediumDomains.length ? `<div class="focus-box"><b>Siguiente objetivo:</b> llevar a 85% o más ${mediumDomains.map(x=>x.d).join(", ")}.</div>` :
      `<div class="focus-box success-focus"><b>Excelente equilibrio:</b> no tienes dominios por debajo de 85% en este intento.</div>`}

    <h3>Revisión de respuestas</h3>
    ${quiz.map((q,i)=>`<div class="review-item">
      <h4>${i+1}. ${q.q}</h4>
      <div class="${answers[i]===q.a?"correct":"wrong"}"><b>Tu respuesta:</b> ${answers[i]===null?"Sin responder":q.o[answers[i]]}</div>
      <div class="correct"><b>Correcta:</b> ${q.o[q.a]}</div>
      <div class="explanation">${q.e}</div>
    </div>`).join("")}
    <button class="primary" id="retryQuiz">Nuevo intento</button>`;
  $("#retryQuiz").addEventListener("click",()=>{$("#results").classList.add("hidden");$("#quizIntro").classList.remove("hidden");});
  window.scrollTo({top:0,behavior:"smooth"});
}

function renderGlossary(filter=""){
  const f=filter.trim().toLowerCase();
  $("#glossaryGrid").innerHTML=Object.entries(glossary)
    .filter(([k,v])=>!f||k.toLowerCase().includes(f)||v.toLowerCase().includes(f))
    .map(([k,v])=>`<article class="glossary-item"><h3>${k}</h3><p>${v}</p></article>`).join("");
}
$("#glossarySearch").addEventListener("input",e=>renderGlossary(e.target.value));

renderStudy(); renderGlossary();
