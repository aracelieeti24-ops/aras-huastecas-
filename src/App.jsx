import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import { auth, googleProvider, db } from './firebase';
import { 
  signInWithPopup, 
  onAuthStateChanged,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from 'firebase/auth';
import {
  doc,
  setDoc,
  deleteDoc,
  serverTimestamp,
  collection,
  getDocs,
  query,
  orderBy
} from 'firebase/firestore';

// IMPORTACIONES DE TUS ARCHIVOS LOCALES
import logoCaja from './assets/logo.png';
import logoBlanco from './assets/logo-blanco.png';
import tuniImg from './assets/tuni.png';
import tuniPointing from './assets/tuni-pointing.png';
import mapaImg from './assets/mapa.png';
import asambleaImg from './assets/asamblea.png';
import alcancia1Img from './assets/alcancia1.png';
import alcancia2Img from './assets/alcancia2.png';
import parejaImg from './assets/pareja.png';
import calculadoraImg from './assets/calculadora.png';
import organigramaImg from './assets/organigrama.png';
import jornadaImg from './assets/jornada.png';
import faltasImg from './assets/faltas.png';
import descansoImg from './assets/descanso.png';
import festivosImg from './assets/festivos.png';
import tuniRelLaboralImg from './assets/tuni-relacion-laboral.png';
import sueldoImg from './assets/sueldo.png';
import vacacionesImg from './assets/vacaciones.png';
import primaVacacionalImg from './assets/prima-vacacional.png';
import aguinaldoImg from './assets/aguinaldo.png';
import primaDominicalImg from './assets/prima-dominical.png';
import prestamoNominaImg from './assets/prestamo-nomina.png';
import seguroVidaImg from './assets/seguro-vida.png';
import fondoAhorroImg from './assets/fondo-ahorro.png';
import tuniEvaluacionImg from './assets/tuni-evaluacion.png';

// IMÁGENES DEL MÓDULO 2 - 3. NORMATIVAS
import respetoPersonasImg from './assets/respeto-personas.png';
import rechazarDineroImg from './assets/rechazar-dinero.png';
import parejaTabletImg from './assets/pareja-tablet.png';
import firmaContratoImg from './assets/firma-contrato.png';
import topSecretImg from './assets/top-secret.png';

// IMÁGENES DEL MÓDULO 2 - 3.6 MANEJO DE INFORMACIÓN
import oficinaConfidencialImg from './assets/oficina-confidencial.png';
import documentosLaptopImg from './assets/documentos-laptop.png';
import fotocopiadoraImg from './assets/fotocopiadora.png';
import hombrePuertaImg from './assets/hombre-puerta.png';
import laptopGraficasImg from './assets/laptop-graficas.png';

// IMÁGENES DEL MÓDULO 2 - 3.9 POLÍTICA DE INTEGRIDAD (parte inferior)
import riesgoDominosImg from './assets/riesgo-dominos.png';
import analisisGraficasImg from './assets/analisis-graficas.png';
import manoAltoImg from './assets/mano-alto.png';
import consultaJefeImg from './assets/consulta-jefe.png';

// IMÁGENES DEL MÓDULO 2 - 3.7 ÉTICA EN EL CUMPLIMIENTO DE RESPONSABILIDADES
import baseLegalImg from './assets/base-legal.png';
import probidadTrabajoImg from './assets/probidad-trabajo.png';

// IMÁGENES DEL MÓDULO 2 - 3.8 USO DE LOS ACTIVOS Y SERVICIOS DE LA COOPERATIVA
import autorizacionContratoImg from './assets/autorizacion-contrato.png';
import celularRedesImg from './assets/celular-redes.png';
import bodegaCajasImg from './assets/bodega-cajas.png';
import subastaImg from './assets/subasta.png';
import laptopCafeImg from './assets/laptop-cafe.png';
import donacionBienesImg from './assets/donacion-bienes.png';

import integridad1Img from './assets/integridad1.png';
import integridad2Img from './assets/integridad2.png';
import transparencia1Img from './assets/transparencia1.png';
import rechazo1Img from './assets/rechazo1.png';
import rechazo2Img from './assets/rechazo2.png';
import socios1Img from './assets/socios1.png';
import socios2Img from './assets/socios2.png';
import instituciones1Img from './assets/instituciones1.png';
import proveedores1Img from './assets/proveedores1.png';
import autoridades1Img from './assets/autoridades1.png';

import ambienteAutoridadImg from './assets/ambiente-autoridad.png';
import ambienteComunicacion1Img from './assets/ambiente-comunicacion1.png';
import ambienteAcosoImg from './assets/ambiente-acoso.png';
import ambienteHostigamientoImg from './assets/ambiente-hostigamiento.png';

import promocionEventoImg from './assets/promocion-evento.png';
import promocionAudienciaImg from './assets/promocion-audiencia.png';
import promocionSaludoImg from './assets/promocion-saludo.png';
import promocionCamaraImg from './assets/promocion-camara.png';

import rescisionContratoImg from './assets/rescision-contrato.png';
import rescisionViolacionesImg from './assets/rescision-violaciones.png';
import rescisionLftImg from './assets/rescision-lft.png';
import rescisionDecisionImg from './assets/rescision-decision.png';
import rescisionNoprevistasImg from './assets/rescision-noprevistas.png';

import prohibidoFamiliaImg from './assets/prohibido-familia-mascotas.png';
import prohibidoDocumentosImg from './assets/prohibido-documentos.png';
import jornadaRegistroImg from './assets/jornada-registro-asistencia.png';
import jornadaPuntualidadImg from './assets/jornada-puntualidad.png';
import jornadaNocturnoImg from './assets/jornada-trabajo-nocturno.png';
import jornadaSalidasImg from './assets/jornada-salidas.png';
import prohibidoDiscriminacionImg from './assets/prohibido-discriminacion.png';

// IMÁGENES DEL MÓDULO 3 - 2.5 DÍAS DE DESCANSO / 2.6 DERECHOS Y PRESTACIONES
import vacacionesFamiliaImg from './assets/vacaciones-familia.png';
import aguinaldoChequeImg from './assets/aguinaldo-cheque.png';
import prestamoEmpleadoImg from './assets/prestamo-empleado.png';
import cumpleanosImg from './assets/cumpleanos.png';
import permisosGoceSueldoImg from './assets/permisos-goce-sueldo.png';

// IMÁGENES DEL MÓDULO 3 - 2.7 PREVISIÓN SOCIAL
import fondoAhorroPrevisionImg from './assets/fondo-ahorro-prevision.png';
import subsidioIncapacidadImg from './assets/subsidio-incapacidad.png';
import despensaImg from './assets/despensa.png';
import gastosMedicosImg from './assets/gastos-medicos.png';
import ayudaFallecimientoImg from './assets/ayuda-fallecimiento.png';
import ayudaTransporteImg from './assets/ayuda-transporte.png';
import seguroVidaPrevisionImg from './assets/seguro-vida-prevision.png';
import ayudaLentesImg from './assets/ayuda-lentes.png';

// IMÁGENES DEL MÓDULO 3 - 2.8 SANCIONES
import errorCapturaImg from './assets/error-captura.png';
import salaJuntasImg from './assets/sala-juntas.png';
import selloSancionImg from './assets/sello-sancion.png';
import contratoRotoImg from './assets/contrato-roto.png';

// IMÁGENES DEL MÓDULO 4 - NOM-035-STPS-2018
import factoresRiesgoEstresImg from './assets/factores-riesgo-estres.png';
import riesgoAnalisisEquipoImg from './assets/riesgo-analisis-equipo.png';
import riesgoAtencionPsicologicaImg from './assets/riesgo-atencion-psicologica.png';
import riesgoQuejasDenunciasImg from './assets/riesgo-quejas-denuncias.png';

import riesgoPrevencionImg from './assets/riesgo-prevencion.png';
import riesgoViolenciaImg from './assets/riesgo-violencia.png';
import riesgoEvaluacionFactorImg from './assets/riesgo-evaluacion-factor.png';
import riesgoInformarImg from './assets/riesgo-informar.png';
import riesgoTraumaticoImg from './assets/riesgo-traumatico.png';
import riesgoEventosImg from './assets/riesgo-eventos.png';
import riesgoExamenesImg from './assets/riesgo-examenes.png';

// Campo prellenado correcto que obtuviste de Google Forms
const FORM_ENTRY_CODIGO = "entry.686279570";

// URL base del Formulario del Módulo 1
const GOOGLE_FORM_MODULO1_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfUgqve09I891cNhvyggmneRqsuc70clVjLsZMTQh0lgxhUgQ/viewform";
const FORM_ENTRY_CODIGO_MODULO2 = "entry.1326305564";
const GOOGLE_FORM_MODULO2_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdeaqKqOOsG6PmCz-lLvCi0MKyNbxo0SQFKrKB9g95lUWdF6A/viewform";
// 👉 MÓDULO 3: pega aquí el link del formulario y su entry code cuando los tengas
const FORM_ENTRY_CODIGO_MODULO3 = "entry.127679305";
const GOOGLE_FORM_MODULO3_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdO7ugf3BnU9D9wZY-oE6KxRaIPgtdsa3DQ6hqmeNz0op8AKQ/viewform";
// 👉 MÓDULO 4: pega aquí el link del formulario y su entry code cuando los tengas
const FORM_ENTRY_CODIGO_MODULO4 = "entry.1930185332"; // 👉 reemplaza por el entry code real cuando tengas el formulario
const GOOGLE_FORM_MODULO4_URL = "https://docs.google.com/forms/d/e/1FAIpQLSd3Tu9NzbjQIRLDgf0w8sdC10s_5LP3O9qWJ9o0cLjUmr2mZg/viewform";
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxGnaqZp6rwrjOHIilWydDsv3PHjND8DYo5ym8qCVvapgK-2UWqvdjPWEibIJGKcWpp/exec";
const PASS_THRESHOLD = 13;

// 👉 Correo del ÚNICO administrador autorizado a entrar al panel de administrador
const ADMIN_EMAIL = 'rocio.barrios@cajahuastecas.org';

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginRole, setLoginRole] = useState('usuario'); // 'usuario' | 'admin'
  const [view, setView] = useState('welcome');
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizSelected, setQuizSelected] = useState(null);
  const [quizFinished, setQuizFinished] = useState(false);

  
  // ESTADOS MAPA DE AVENTURA
  const [mapaParada, setMapaParada] = useState(0); // parada actual (0-7)
  const [mapaResultados, setMapaResultados] = useState([]); // true/false por parada
  const [mapaPopup, setMapaPopup] = useState(false);
  const [mapaSelected, setMapaSelected] = useState(null);
  const [mapaFinished, setMapaFinished] = useState(false);

  // ESTADO TARJETAS RELACIÓN LABORAL (volteables al hacer click)
  const [relLaboralFlipped, setRelLaboralFlipped] = useState([false, false, false, false]);
  const toggleRelLaboralCard = (idx) => {
    setRelLaboralFlipped(prev => prev.map((v, i) => (i === idx ? !v : v)));
  };

  // ESTADO PANTALLA DE INTRODUCCIÓN A LA EVALUACIÓN
  const [instruccionesAbiertas, setInstruccionesAbiertas] = useState(false);
  const [modulo1Aprobado, setModulo1Aprobado] = useState(false);
  const [modulo2Aprobado, setModulo2Aprobado] = useState(false);
  const [modulo3Aprobado, setModulo3Aprobado] = useState(false);
  const [modulo4Aprobado, setModulo4Aprobado] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuReturnView, setMenuReturnView] = useState('modules');
  const [anexosTuniTip, setAnexosTuniTip] = useState(false);
  const [directorioSolicitado, setDirectorioSolicitado] = useState(false);
  const [reglamentoRevelado, setReglamentoRevelado] = useState(false);
  const [obligacionSeleccionada, setObligacionSeleccionada] = useState(1);
  const [obligacionesTipAbierto, setObligacionesTipAbierto] = useState(false);
  const [previsionAbierta, setPrevisionAbierta] = useState(null);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [verificando, setVerificando] = useState(false);
  const [resultadoReal, setResultadoReal] = useState(null); // { found, score } | { found:false, error:true } | null
  const [sessionCode] = useState(() => {
  const existing = localStorage.getItem('sessionCode');
  if (existing) return existing;
  const newCode = 'ses-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  localStorage.setItem('sessionCode', newCode);
  return newCode;
});

  

  
// 👉 PEGA AQUÍ la URL de tu Apps Script desplegado (termina en /exec)
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby2hsSxbGJKm-PIMCCNzF-zLVIiKSC3G1W1hhYvTh0G5uotwNeNrgtmDzSvL9sMrlu3/exec";

// Módulo 1
const GOOGLE_FORM_URL_PREFILLED =
  GOOGLE_FORM_MODULO1_URL + "?embedded=true" +
  "&" + FORM_ENTRY_CODIGO + "=" + encodeURIComponent(sessionCode);

// Módulo 2 (Le agregamos _URL_ al nombre para que coincida con el error)
const GOOGLE_FORM_MODULO2_URL_PREFILLED = 
  `${GOOGLE_FORM_MODULO2_URL}?embedded=true&${FORM_ENTRY_CODIGO_MODULO2}=${encodeURIComponent(sessionCode)}`;

// Módulo 3 (el link todavía no está disponible; queda listo el "cableado" para cuando se agregue)
const GOOGLE_FORM_MODULO3_URL_PREFILLED = GOOGLE_FORM_MODULO3_URL
  ? `${GOOGLE_FORM_MODULO3_URL}?embedded=true&${FORM_ENTRY_CODIGO_MODULO3}=${encodeURIComponent(sessionCode)}`
  : '';

// Módulo 4 (el link todavía no está disponible; queda listo el "cableado" para cuando se agregue)
const GOOGLE_FORM_MODULO4_URL_PREFILLED = GOOGLE_FORM_MODULO4_URL
  ? `${GOOGLE_FORM_MODULO4_URL}?embedded=true&${FORM_ENTRY_CODIGO_MODULO4}=${encodeURIComponent(sessionCode)}`
  : '';

const verificarResultado = async (modulo = 'modulo1') => {
  setVerificando(true);
  setResultadoReal(null);

  const nombreModulo = modulo === 'modulo2' ? 'Módulo 2' : modulo === 'modulo3' ? 'Módulo 3' : modulo === 'modulo4' ? 'Módulo 4' : 'Módulo 1';

  const aprobarModulo = (score) => {
    if (score < PASS_THRESHOLD) return; // no aprobar si no alcanzó el mínimo
    if (modulo === 'modulo2') {
      setModulo2Aprobado(true);
    } else if (modulo === 'modulo3') {
      setModulo3Aprobado(true);
    } else if (modulo === 'modulo4') {
      setModulo4Aprobado(true);
    } else {
      setModulo1Aprobado(true);
    }
    guardarProgreso(nombreModulo, score, 15);
  };

  try {
    const url = `${APPS_SCRIPT_URL}?code=${encodeURIComponent(sessionCode)}&modulo=${modulo}`;
    const res = await fetch(url);
    const data = await res.json();

    console.log('Respuesta del Apps Script:', data);

    if (data && data.found) {
      setResultadoReal(data);
      aprobarModulo(typeof data.score === 'number' ? data.score : parseInt(data.score, 10) || 0);
    } else {
      setResultadoReal({ found: false, error: false, mensaje: data?.mensaje });
    }
  } catch (err) {
    console.error('Error verificando resultado:', err);
    setResultadoReal({ found: false, error: true });
  } finally {
    setVerificando(false);
  }
};
  
  // ESTADO TARJETAS DERECHOS Y PRESTACIONES (volteables al hacer click)
  const [derechosFlipped, setDerechosFlipped] = useState([false, false, false, false, false, false]);
  const toggleDerechosCard = (idx) => {
    setDerechosFlipped(prev => prev.map((v, i) => (i === idx ? !v : v)));
  };

  // ESTADO TARJETAS PREVISIÓN SOCIAL (volteables al hacer click)
  const [previsionFlipped, setPrevisionFlipped] = useState([false, false]);
  const togglePrevisionCard = (idx) => {
    setPrevisionFlipped(prev => prev.map((v, i) => (i === idx ? !v : v)));
  };

  // ESTADO ACORDEÓN DEFINICIONES (MÓDULO 2)
  const [definicionAbierta, setDefinicionAbierta] = useState(null);
  const toggleDefinicion = (idx) => {
    setDefinicionAbierta(prev => (prev === idx ? null : idx));
  };

  // ESTADO TARJETAS VOLTEABLES 3.7 (Base legal / Haz tu trabajo con probidad)
  const [etica37Flipped, setEtica37Flipped] = useState([false, false]);
  const toggleEtica37Card = (idx) => {
    setEtica37Flipped(prev => prev.map((v, i) => (i === idx ? !v : v)));
  };

  // ESTADO TARJETAS VOLTEABLES 3.8 (Lo que no puedes hacer con los activos)
  const [activos38Flipped, setActivos38Flipped] = useState([false, false, false, false, false, false]);
  const toggleActivos38Card = (idx) => {
    setActivos38Flipped(prev => prev.map((v, i) => (i === idx ? !v : v)));
  };

  // ESTADO RUEDA INTERACTIVA 3.9 POLÍTICA DE INTEGRIDAD
  const [integridadSeleccionado, setIntegridadSeleccionado] = useState(null); // null | 'centro' | 0-7

  // ESTADO TARJETAS VOLTEABLES 3.9 (Identificación de riesgos / ¿Qué pasa si no se cumple?)
  const [integridadFlipped, setIntegridadFlipped] = useState([false, false]);
  const toggleIntegridadCard = (idx) => {
    setIntegridadFlipped(prev => prev.map((v, i) => (i === idx ? !v : v)));
  };

  // ESTADO GLOBO DE TUNI EN 3.9 (empieza con "...!!" y al dar click muestra el tip completo)
  const [tuniTipAbierto, setTuniTipAbierto] = useState(false);

  // ESTADO 3.10 RELACIONES (click para mostrar información)
const [relacionSeleccionada, setRelacionSeleccionada] = useState(0);

// ESTADO TARJETAS VOLTEABLES 3.11 AMBIENTE LABORAL
const [ambienteFlipped, setAmbienteFlipped] = useState([false, false, false]);
const toggleAmbienteCard = (idx) => {
  setAmbienteFlipped(prev => prev.map((v, i) => (i === idx ? !v : v)));
};
const [riesgoStep, setRiesgoStep] = useState(0);
const [riesgoTuniTip, setRiesgoTuniTip] = useState(false);
  // --- PANEL DE ADMINISTRADOR ---
  const isAdmin = !!user && user.email === ADMIN_EMAIL;

  const [adminData, setAdminData] = useState([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState(null);

  // Exporta la tabla de progreso a un archivo Excel (.xlsx)
  const exportarExcel = () => {
    const filas = adminData.map((d) => ({
      Correo: d.email || '',
      Módulo: d.modulo || '',
      Resultado: `${d.score ?? ''}/${d.total ?? ''}`,
      Estado: d.aprobado ? 'Aprobado' : 'Pendiente',
      Fecha: d.fecha?.toDate ? d.fecha.toDate().toLocaleString('es-MX') : ''
    }));

    const hoja = XLSX.utils.json_to_sheet(filas);
    hoja['!cols'] = [
      { wch: 32 }, // Correo
      { wch: 20 }, // Módulo
      { wch: 12 }, // Resultado
      { wch: 12 }, // Estado
      { wch: 22 }  // Fecha
    ];

    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, 'Progreso');

    const fechaArchivo = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(libro, `progreso-onboarding-${fechaArchivo}.xlsx`);
  };

  const cargarProgresoAdmin = async () => {
    setAdminLoading(true);
    setAdminError(null);
    try {
      const q = query(collection(db, 'progreso'), orderBy('fecha', 'desc'));
      const snap = await getDocs(q);
      setAdminData(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) {
      console.error(e);
      setAdminError('No se pudo cargar el progreso. Revisa las reglas de Firestore.');
    }
    setAdminLoading(false);
  };

  const eliminarProgresoAdmin = async (id, correo) => {
    const confirmar = window.confirm(`¿Seguro que quieres eliminar el registro de ${correo}? Esta acción no se puede deshacer.`);
    if (!confirmar) return;
    try {
      await deleteDoc(doc(db, 'progreso', id));
      setAdminData(prev => prev.filter(d => d.id !== id));
    } catch (e) {
      console.error(e);
      alert('No se pudo eliminar el registro. Revisa las reglas de Firestore.');
    }
  };

  useEffect(() => {
    if (isAdmin) {
      cargarProgresoAdmin();
    }
  }, [isAdmin]);

  // Guarda / actualiza el resultado del empleado en Firestore para que el admin lo vea
  const guardarProgreso = async (moduloNombre, score, total) => {
    if (!user) return;
    try {
      await setDoc(
        doc(db, 'progreso', user.uid),
        {
          email: user.email,
          sessionCode,
          modulo: moduloNombre,
          score,
          total,
          aprobado: true,
          fecha: serverTimestamp()
        },
        { merge: true }
      );
    } catch (e) {
      console.error('Error guardando progreso:', e);
    }
  };

  // ESTADOS PARA EL MOVIMIENTO DE TUNIM (Arrastrar con el mouse)
  const [tunimPos, setTunimPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // Manejadores para mover a Tunim
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - tunimPos.x, y: e.clientY - tunimPos.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setTunimPos({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragStart]);

  const handleAuth = async (e) => {
    e.preventDefault();

    if (loginRole === 'admin') {
      if (email.trim().toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        alert('Este correo no tiene permisos de administrador.');
        return;
      }
      try {
        await signInWithEmailAndPassword(auth, email, password);
      } catch (error) {
        alert('Correo o contraseña de administrador incorrectos.');
      }
      return;
    }


    // Flujo normal para empleados
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        try {
          await signInWithEmailAndPassword(auth, email, password);
        } catch (err) { alert("Contraseña incorrecta."); }
      } else { alert(error.message); }
    }
  };

  // --- 1. PANTALLA DE INICIO DE SESIÓN (selector Empleado / Administrador) ---
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-[40px] shadow-2xl w-full max-w-md text-center border border-gray-100">
          <img src={logoCaja} alt="Logo" className="h-16 mx-auto mb-6" />
          <h2 className="text-[#142850] text-2xl font-black mb-6">Iniciar Sesión</h2>

          {/* Selector de rol */}
          <div className="flex justify-center gap-4 mb-5">
            <button
              type="button"
              onClick={() => setLoginRole('usuario')}
              className={`flex flex-col items-center gap-2 px-6 py-3 rounded-2xl border-2 transition-colors ${
                loginRole === 'usuario' ? 'border-[#142850] bg-[#eff6ff]' : 'border-gray-200 bg-gray-50'
              }`}
            >
              <span className="text-2xl">🧑‍💼</span>
              <span className="text-[10px] font-bold text-[#142850] uppercase">Empleado</span>
            </button>
            <button
              type="button"
              onClick={() => setLoginRole('admin')}
              className={`flex flex-col items-center gap-2 px-6 py-3 rounded-2xl border-2 transition-colors ${
                loginRole === 'admin' ? 'border-[#e2231a] bg-red-50' : 'border-gray-200 bg-gray-50'
              }`}
            >
              <span className="text-2xl">🛠️</span>
              <span className="text-[10px] font-bold text-[#142850] uppercase">Administrador</span>
            </button>
          </div>

          {/* Aviso según el rol elegido */}
          <div className="bg-gray-100 rounded-xl px-4 py-3 mb-6">
            <p className="text-[#142850] font-black text-xs uppercase">
              {loginRole === 'admin' ? 'Cuenta de Administrador' : 'Cuenta de Empleado'}
            </p>
            <p className="text-gray-500 text-[11px] mt-0.5">
              {loginRole === 'admin'
                ? 'Ingresa tus credenciales de administrador'
                : 'Ingresa tus datos para comenzar tu capacitación'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            {loginRole === 'usuario' && (
              <button type="button" onClick={() => signInWithPopup(auth, googleProvider)} className="w-full border-2 border-black py-3 rounded-2xl flex items-center justify-center gap-3 font-bold text-gray-600 text-sm">
                <img src="https://www.google.com/favicon.ico" className="w-4" alt="G" />
                Ingresar con Google
              </button>
            )}
            <div className="text-left">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Correo electrónico</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@domain.com" className="w-full p-4 bg-[#eff6ff] rounded-2xl outline-none mt-1 text-sm" />
            </div>
            <div className="text-left relative">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Contraseña</label>
              <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full p-4 bg-[#eff6ff] rounded-2xl outline-none mt-1 text-sm" />
              <button type="button" onClick={() => sendPasswordResetEmail(auth, email)} className="text-[10px] text-blue-600 font-bold uppercase mt-2 w-full text-right hover:underline">¿OLVIDASTE TU CONTRASEÑA?</button>
            </div>
            <button
              type="submit"
              className={`w-full text-white py-4 rounded-2xl font-bold uppercase text-xs tracking-widest shadow-lg ${
                loginRole === 'admin' ? 'bg-[#e2231a]' : 'bg-[#142850]'
              }`}
            >
              {loginRole === 'admin' ? 'Entrar como Administrador' : 'Iniciar Sesión'}
            </button>
          </form>

          {loginRole === 'usuario' && (
            <p className="text-gray-400 text-[11px] font-semibold mt-4">
              ¿No tienes cuenta? Solo inicia sesión, tu cuenta se crea automáticamente.
            </p>
          )}
        </div>
      </div>
    );
  }

  // --- PANTALLA EXCLUSIVA DEL ADMINISTRADOR ---
  // Si el usuario es el admin, esto es lo ÚNICO que ve: nunca pasa por bienvenida/módulos.
  if (isAdmin) {
    return (
      <div className="min-h-screen bg-[#14325c] p-6 flex flex-col relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

        {/* Header */}
        <div className="flex justify-between items-center z-10 mb-6">
          <img src={logoCaja} alt="Caja Huastecas" className="h-12 object-contain" />
          <button onClick={() => signOut(auth)} className="text-white text-xs font-bold uppercase underline hover:text-blue-200">
            Cerrar sesión
          </button>
        </div>

        <div className="flex justify-between items-center mb-4 z-10">
          <div className="bg-[#e2231a] text-white px-6 py-2 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
            Panel de administrador
          </div>
          <div className="flex gap-2">
            <button
              onClick={exportarExcel}
              disabled={adminData.length === 0}
              className="bg-green-600 border border-green-500 text-white text-xs font-bold uppercase px-4 py-2 rounded-xl hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              📊 Exportar a Excel
            </button>
            <button
              onClick={cargarProgresoAdmin}
              disabled={adminLoading}
              className="bg-white/10 border border-white/20 text-white text-xs font-bold uppercase px-4 py-2 rounded-xl hover:bg-white/20 transition-colors disabled:opacity-50"
            >
              {adminLoading ? 'Actualizando…' : '🔄 Actualizar'}
            </button>
          </div>
        </div>

        {adminError && (
          <div className="bg-red-500/20 border border-red-400 text-red-200 text-xs font-bold p-3 rounded-xl mb-4 z-10">
            {adminError}
          </div>
        )}

        {/* Resumen rápido */}
        <div className="grid grid-cols-3 gap-3 mb-5 z-10 max-w-2xl">
          <div className="bg-white/10 border border-white/20 rounded-xl p-4 text-center">
            <p className="text-white font-black text-2xl">{adminData.length}</p>
            <p className="text-white/60 text-[10px] uppercase font-bold">Empleados con avance</p>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-xl p-4 text-center">
            <p className="text-green-400 font-black text-2xl">{adminData.filter(d => d.aprobado).length}</p>
            <p className="text-white/60 text-[10px] uppercase font-bold">Aprobados</p>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-xl p-4 text-center">
            <p className="text-amber-400 font-black text-2xl">
              {adminData.length ? Math.round(adminData.reduce((acc, d) => acc + (d.score || 0), 0) / adminData.length * 10) / 10 : 0}
            </p>
            <p className="text-white/60 text-[10px] uppercase font-bold">Promedio de aciertos</p>
          </div>
        </div>

        {/* Tabla de progreso */}
        <div className="z-10 flex-1 overflow-auto bg-white/95 rounded-2xl shadow-xl">
          <table className="w-full text-left text-[11px]">
            <thead className="bg-[#142850] text-white sticky top-0">
              <tr>
                <th className="px-4 py-3 font-black uppercase tracking-wide">Correo</th>
                <th className="px-4 py-3 font-black uppercase tracking-wide">Módulo</th>
                <th className="px-4 py-3 font-black uppercase tracking-wide">Resultado</th>
                <th className="px-4 py-3 font-black uppercase tracking-wide">Estado</th>
                <th className="px-4 py-3 font-black uppercase tracking-wide">Fecha</th>
                <th className="px-4 py-3 font-black uppercase tracking-wide">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {adminData.length === 0 && !adminLoading && (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-[#142850]/60 font-semibold">
                    Todavía no hay resultados registrados.
                  </td>
                </tr>
              )}
              {adminData.map((d) => (
                <tr key={d.id} className="border-t border-gray-200">
                  <td className="px-4 py-3 text-[#142850] font-semibold">{d.email}</td>
                  <td className="px-4 py-3 text-[#142850]">{d.modulo}</td>
                  <td className="px-4 py-3 text-[#142850] font-bold">{d.score}/{d.total}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase ${d.aprobado ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {d.aprobado ? 'Aprobado' : 'Pendiente'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#142850]/70">
                    {d.fecha?.toDate ? d.fecha.toDate().toLocaleString('es-MX') : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => eliminarProgresoAdmin(d.id, d.email)}
                      className="bg-red-100 hover:bg-red-200 text-red-700 text-[10px] font-black uppercase px-3 py-1.5 rounded-full transition-colors"
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // --- MENÚ DESPLEGABLE GLOBAL (ícono ☰) ---
  const renderMenuOverlay = () => (
    <div
      className="fixed inset-0 z-[100] flex justify-end items-start p-4"
      onClick={() => setMenuOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-b from-[#e2231a] to-[#f4a6a3] rounded-3xl shadow-2xl w-56 p-5 relative mt-14"
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-3 right-4 text-[#7a1410] text-xl font-black hover:scale-110 transition-transform"
        >
          ✕
        </button>
        <div className="bg-[#f6b8b5] text-[#7a1410] text-center font-black text-xs uppercase tracking-widest rounded-full py-2 px-4 mb-5 shadow-inner mx-auto w-fit">
          MENÚ
        </div>
        <nav className="flex flex-col gap-4 text-center pb-1">
          <button onClick={() => { setMenuOpen(false); setView('welcome'); }} className="text-white font-bold text-sm hover:underline">
            Bienvenida
          </button>
          <button onClick={() => { setMenuOpen(false); setView('modules'); }} className="text-white font-bold text-sm hover:underline">
            Modulos
          </button>
          <button onClick={() => { setMenuOpen(false); setView('contacto'); }} className="text-white font-bold text-sm hover:underline">
            Contacto
          </button>
          <button onClick={() => { setMenuOpen(false); setView('directorio'); }} className="text-white font-bold text-sm hover:underline">
            Directorio
          </button>
          <button onClick={() => { setMenuOpen(false); setView('anexos'); }} className="text-white font-bold text-sm hover:underline">
            Anexos
          </button>
        </nav>
      </div>
    </div>
  );

  // --- 2. PANTALLA DE BIENVENIDA (con imagen real de Tuni) ---
  if (view === 'welcome') {
    return (
      <div className="min-h-screen bg-[#c5d9ed] flex items-center justify-center p-4">
        <div className="bg-[#004481] w-full max-w-4xl rounded-[40px] shadow-2xl p-12 text-center relative text-white border-4 border-white/10">
          <h1 className="text-4xl font-black mb-8 tracking-wider uppercase">¡BIENVENIDA!</h1>
          
          {/* Imagen de la mascota Tuni */}
          <div className="flex justify-center mb-6">
            <img
              src={tuniImg}
              alt="Tuni"
              className="h-44 w-44 object-contain drop-shadow-xl"
            />
          </div>
          
          <p className="text-blue-100 italic text-xl mb-10 tracking-wide">"Hola, soy Tuni... vamos a conocer tu cooperativa."</p>
          <button onClick={() => setView('letter')} className="bg-[#e2231a] text-white px-16 py-4 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl hover:bg-[#b31b14] transition-colors">
            COMENZAR
          </button>
          
          <button onClick={() => signOut(auth)} className="absolute top-8 right-10 text-blue-200 text-xs font-bold uppercase hover:text-white">Salir</button>
        </div>
      </div>
    );
  }

  // --- 3. PANTALLA CARTA (Texto Real Completo e Imagen Centrada) ---
  if (view === 'letter') {
    return (
      <div className="min-h-screen bg-[#1a3c5a] flex flex-col items-center p-4 py-8 overflow-y-auto">
        {/* LOGO ARRIBA A LA IZQUIERDA */}
        <div className="w-full max-w-3xl flex justify-start mb-6">
          <img src={logoCaja} alt="Logo Caja Huastecas" className="h-16 object-contain" />
        </div>

        {/* Tarjeta de la Carta */}
        <div className="bg-[#5c92c1] w-full max-w-3xl rounded-[35px] shadow-2xl overflow-hidden p-8 md:p-12 border-4 border-white/30 text-white flex flex-col items-center">
          <div className="bg-[#1a3c5a] w-full p-3 rounded-2xl mb-8 text-center border border-white/10">
            <h2 className="text-2xl font-black tracking-widest uppercase">¡BIENVENID@!</h2>
          </div>
          
          {/* Texto Oficial de la Institución */}
          <div className="space-y-5 text-sm leading-relaxed text-justify mb-8 px-2 font-medium tracking-wide">
            <p>
              Caja Huastecas, se complace en brindarte la más cordial bienvenida, sabedores que aportando tus conocimientos y experiencia colaborarás, a partir de este momento, en la obtención de los objetivos de La Cooperativa, que están orientados a continuar brindando servicios a sus socios y usuarias con la mayor calidad y eficiencia, en toda la región en donde Caja Huastecas tiene presencia.
            </p>
            <p>
              A partir de hoy, como parte de la familia de Caja Huastecas, requerimos de toda tu creatividad, motivación, voluntad y esfuerzo, para continuar siendo una Caja segura y confiable que brinda los servicios de ahorro y préstamo.
            </p>
            <p>
              Seguros de que la relación laboral que hoy comienza será productiva y enriquecedora, contigo lograremos ser mejores; así, tu éxito personal y profesional contribuirá al desarrollo y engrandecimiento de Caja Huastecas.
            </p>
            <p className="bg-[#1a3c5a]/40 p-4 rounded-xl border border-white/10 font-bold italic text-center">
              Por lo anterior, se te solicita leer con atención y por completo el presente curso que constituye la primera capacitación para tu trabajo dentro de Caja Popular Las Huastecas, S.C. de A.P. de R.L. de C.V.
            </p>
          </div>

          <button onClick={() => setView('modules')} className="bg-[#e2231a] text-white px-20 py-4 rounded-2xl font-black uppercase text-sm shadow-2xl hover:bg-[#b31b14] hover:scale-105 transition-all">
            Comenzar Recorrido
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA MODULO 1 - BIENVENIDA (Índice de contenidos) ---
  if (view === 'modulo1') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-3 items-center z-10 mb-6">
          <img src={logoCaja} alt="Caja Huastecas" className="h-14" />
          <div></div>
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none justify-self-end">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título del módulo */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#e2231a] text-white px-8 py-2.5 rounded-md font-black text-sm tracking-wide shadow-md uppercase">
            MODULO 1 BIENVENIDA
          </div>
        </div>

        {/* Tarjeta de contenidos */}
        <div className="flex-1 flex flex-col items-center justify-start gap-6 z-10">
          <div className="bg-[#f7c9cd] rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-white/20">
            <div className="bg-[#f0a3a6] text-center py-2.5 font-black text-[#142850] text-sm uppercase tracking-wide">
              CONTENIDOS:
            </div>
            <div className="p-6 grid grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-[#142850] font-semibold leading-relaxed">
              <div>
                <p className="font-bold">1. MISION</p>
                <p className="font-bold">2. VISION</p>
                <p className="font-bold">3. VALORES</p>
                <p className="font-bold">4. ¿Quienes somos?</p>
                <p className="font-bold">5. Catalogo de servicio</p>
                <p className="ml-3">5.1. Productos de captacion</p>
                <p className="ml-3">5.2. Produtos de colocacion</p>
                <p className="ml-3">(prestamos)</p>
                <p className="ml-3">5.3. Beneficios</p>
                <p className="ml-3">5.4. Otras beneficios</p>
              </div>
              <div>
                <p className="font-bold">6. Organigrama</p>
                <p className="font-bold">7. De la relacion laboral</p>
                <p className="ml-3">7.1. Generales</p>
                <p className="ml-3">7.1. Derechos y prestaciones</p>
                <p className="ml-3">7.1. Previsión Social</p>
                <p className="ml-3">7.1. Obligaciones</p>
                <p className="ml-3">7.1. Sanciones</p>
                <p className="font-bold">8. Contacto</p>
                <p className="font-bold">9. Anexos</p>
              </div>
            </div>
          </div>

          <button onClick={() => setView('generalidades')} className="bg-[#e2231a] text-white px-16 py-3 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl hover:bg-[#b31b14] transition-colors">
            Comenzar
          </button>
        </div>

        {/* Tuni señalando, esquina inferior derecha */}
        <img
          src={tuniPointing}
          alt="Tuni"
          className="absolute bottom-4 right-4 h-40 md:h-52 object-contain z-10 drop-shadow-xl"
        />

        {/* Decoración de fondo (líneas onduladas) */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-30 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
          <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
          <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
        </svg>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-6">
          <button onClick={() => setView('letter')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('modules')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA GENERALIDADES (Misión, Visión, Valores) ---
  if (view === 'generalidades') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#dce8f5] via-[#9bbdd9] to-[#2f5e8c] p-6 flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="flex justify-end z-10 mb-2">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#142850] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-8 z-10">
          <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
            GENERALIDADES
          </div>
        </div>

        {/* Contenido */}
        <div className="flex-1 flex flex-col items-center gap-5 z-10 max-w-2xl mx-auto w-full">
          {/* Misión */}
          <div className="bg-[#dbe9f7]/90 rounded-xl shadow-lg w-full overflow-hidden border border-white/40">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-sm uppercase tracking-wide">
              1. MISIÓN
            </div>
            <p className="p-4 text-[#142850] text-xs font-semibold text-center leading-relaxed">
              Somos una Cooperativa inclusiva que ofrece servicios financieros seguros y de calidad, fomentando el uso de la tecnología para el beneficio de sus socios.
            </p>
          </div>

          {/* Visión */}
          <div className="bg-[#dbe9f7]/90 rounded-xl shadow-lg w-full overflow-hidden border border-white/40">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-sm uppercase tracking-wide">
              2. VISIÓN
            </div>
            <p className="p-4 text-[#142850] text-xs font-semibold text-center leading-relaxed">
              Ser para el 2025 una Cooperativa en constante incremento de su prestigio y confiabilidad, atendiendo las necesidades en servicios financieros de calidad para elevar el bienestar de los socios y sus familias.
            </p>
          </div>

          {/* Valores */}
          <div className="bg-[#dbe9f7]/90 rounded-xl shadow-lg w-full overflow-hidden border border-white/40">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-sm uppercase tracking-wide">
              3. VALORES
            </div>
            <div className="p-4 grid grid-cols-2 gap-x-8 gap-y-1 text-[#142850] text-xs font-semibold">
              <ul className="list-disc list-inside space-y-1">
                <li>Honestidad</li>
                <li>Responsabilidad</li>
                <li>Lealtad</li>
              </ul>
              <ul className="list-disc list-inside space-y-1">
                <li>Trabajo en equipo</li>
                <li>Creatividad</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tuni brincando, esquina inferior izquierda */}
        <img
          src={tuniPointing}
          alt="Tuni"
          className="absolute bottom-16 left-4 h-40 md:h-56 object-contain z-10 drop-shadow-xl animate-bounce"
        />

        {/* Logo blanco centrado abajo */}
        <div className="flex justify-center mt-6 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-12 object-contain" />
        </div>

        {/* Decoración de fondo (líneas onduladas) */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-40 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
          <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="#142850" opacity="0.25" />
          <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="#142850" opacity="0.15" />
        </svg>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('modulo1')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('quienes')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA ¿QUIÉNES SOMOS? ---
  if (view === 'quienes') {
    return (
      <div className="min-h-screen bg-[#14325c] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo con malla de puntos finos */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

        {/* Header */}
        <div className="flex justify-between items-center z-10 mb-4">
          <img src={logoCaja} alt="Caja Huastecas" className="h-12 object-contain" />
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-6 z-10">
          <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase border border-white/20">
            4. ¿QUIÉNES SOMOS?
          </div>
        </div>
{/* Tuni apareciendo y desapareciendo, esquina inferior derecha */}
<img
  src={tuniPointing}
  alt="Tuni"
  className="absolute bottom-16 right-4 h-40 md:h-56 object-contain z-10 drop-shadow-xl tuni-aparecer"
/>
        {/* Contenido principal: dos columnas */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 z-10 max-w-5xl mx-auto w-full">
          
          {/* Columna izquierda: texto + foto */}
          <div className="flex flex-col gap-4">
            <div className="bg-[#5c92c1]/60 rounded-xl p-5 shadow-md text-white text-xs leading-relaxed font-medium text-justify border border-white/20">
              <p>
                Caja Huastecas nació en 1981 como un pequeño grupo de ahorro comunitario y pronto se consolidó como Caja Popular "La Guadalupana". Con el tiempo, cambió de nombre y se expandió hasta convertirse en Caja Popular Los Huastecas, abriendo sucursales en distintas regiones. Durante sus primeros años, el crecimiento fue impulsado por los propios socios, y más adelante se planificó estratégicamente por el Consejo y la Gerencia. En 1995 se transformó en Sociedad Cooperativa de Consumo, Ahorro y Préstamo, y en 2010, con autorización de la CNBV, adquirió su figura actual como Sociedad Cooperativa de Ahorro y Préstamo. Hoy, Caja Huastecas es una institución sólida, regulada y con presencia regional, comprometida con brindar servicios financieros seguros y confiables.
              </p>
            </div>
            <img src={asambleaImg} alt="Asamblea" className="rounded-xl shadow-lg w-full object-cover max-h-44 border border-white/20" />
          </div>

          {/* Columna derecha: EN LA ACTUALIDAD + mapa */}
          <div className="flex flex-col gap-4">
            <div className="bg-[#5c92c1]/60 rounded-xl overflow-hidden shadow-md border border-white/20">
              <div className="text-center py-2 font-black text-white text-xs uppercase tracking-widest border-b border-white/20">
                EN LA ACTUALIDAD...
              </div>
              <p className="p-4 text-white text-xs leading-relaxed font-medium text-justify">
                Contamos con la confianza de 124,691 socios y 28,953 ahorradores menores, gracias a quienes hemos logrado posicionarnos como una empresa firme y consolidada en 6 estados de la República Mexicana: Querétaro, San Luis Potosí, Hidalgo, Tamaulipas, Veracruz y Guanajuato.
              </p>
            </div>
            <img src={mapaImg} alt="Mapa de presencia" className="rounded-xl shadow-lg w-full object-contain bg-white/10 p-2 border border-white/20" />
          </div>
        </div>

        {/* Logo blanco centrado abajo */}
        <div className="flex justify-center mt-6 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        {/* Decoración de fondo (líneas onduladas) */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
          <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
          <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
        </svg>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('generalidades')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('catalogo')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA CATÁLOGO DE SERVICIOS ---
  if (view === 'catalogo') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#a8d4f0] via-[#5ba3d9] to-[#1a6aaa] p-6 flex flex-col relative overflow-hidden">
           {/* Tuni asomándose por la derecha, acostado */}
<img
  src={tuniImg}
  alt="Tuni"
  className="absolute top-1/2 right-0 object-contain z-20 drop-shadow-xl tuni-asomarse"
style={{ height: '420px' }}
/>
        {/* Header */}
        <div className="flex justify-end z-10 mb-2">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#142850] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-4 z-10">
          <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase border border-white/20">
            5. CATÁLOGO DE SERVICIOS
          </div>
        </div>

        {/* Introducción */}
        <div className="z-10 max-w-4xl mx-auto w-full mb-4">
          <div className="bg-white/40 rounded-xl p-4 text-[#142850] text-[11px] leading-relaxed text-justify border border-white/40">
            Caja Huastecas, en el ámbito de su operación, pone a disposición de sus socios y usuarios en general los siguientes productos de captación y de colocación, así como los beneficios de ser socio de La Cooperativa y otros servicios que se ofrecen.
          </div>
        </div>

        {/* Dos columnas: Captación y Colocación */}
        <div className="z-10 max-w-4xl mx-auto w-full grid grid-cols-2 gap-4 mb-4">
          
          {/* 5.1 Productos de Captación */}
          <div className="bg-white/40 rounded-xl overflow-hidden border border-white/40 shadow-md">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-[11px] uppercase tracking-wide">
              5.1 PRODUCTOS DE CAPTACIÓN
            </div>
            <div className="p-3 text-[#142850] text-[10px] leading-relaxed">
              <p className="mb-3 text-justify">Son los diferentes productos que ofrece la Cooperativa para ser usadas por los socios como cuentas de ahorro o depósitos a plazo fijo, y se detallan en las Normas y Políticas de Captación (NCPCPCH-07-06-02). A continuación los productos de captación vigentes en La Cooperativa.</p>
              
              <div className="flex gap-2 mb-2">
                <img src={alcancia1Img} alt="Ahorros" className="w-16 h-14 object-cover rounded-lg flex-shrink-0" />
                <div>
                  <p className="font-black text-[#142850]">Ahorros</p>
                  <p>1. Ahorro en reciprocidad</p>
                  <p>2. Ahorro Huasteca</p>
                </div>
              </div>

              <div className="flex gap-2 mb-2">
                <img src={alcancia2Img} alt="Depósitos" className="w-16 h-14 object-cover rounded-lg flex-shrink-0" />
                <div>
                  <p className="font-black text-[#142850]">Depósitos a la vista</p>
                  <p>1. Depósito Ordinario</p>
                  <p>2. Depósito Productivo</p>
                  <p>3. Cuenta Corriente</p>
                  <p>4. Depósito de Menores</p>
                </div>
              </div>

              <div className="flex gap-2">
                <img src={parejaImg} alt="Plazo Fijo" className="w-16 h-14 object-cover rounded-lg flex-shrink-0" />
                <div>
                  <p className="font-black text-[#142850]">Depósitos a Plazo Fijo</p>
                  <p>1. Depósito a Plazo Fijo</p>
                  <p>2. Depósito a Plazo Fijo para Menores (INVERJUNIOR)</p>
                  <p>3. Tanda de Ahorro Huastecas</p>
                </div>
              </div>
            </div>
          </div>

          {/* 5.2 Productos de Colocación */}
          <div className="bg-white/40 rounded-xl overflow-hidden border border-white/40 shadow-md">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-[11px] uppercase tracking-wide">
              5.2 PRODUCTOS DE COLOCACIÓN (PRÉSTAMOS)
            </div>
            <div className="p-3 text-[#142850] text-[10px] leading-relaxed">
              <p className="mb-3 text-justify">Son los diferentes productos que ofrece la Cooperativa a sus socios; la colocación de préstamos estará regulada por las Normas y Políticas de Crédito (NPCRCPH-07-09-01). A continuación algunos de los productos de colocación vigentes en La Cooperativa.</p>
              
              <img src={calculadoraImg} alt="Préstamos" className="w-full h-24 object-cover rounded-lg mb-3" />

              <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                <div>
                  <p>1. Crédito Normal</p>
                  <p>2. Crédito Domiciliado</p>
                  <p>3. Crédito Agrohuastecas</p>
                  <p>4. Línea de Crédito</p>
                  <p>5. Crédito de Nómina</p>
                  <p>6. Préstamo Semilla Huasteca</p>
                </div>
                <div>
                  <p>7. Crédito Hipotecario</p>
                  <p>8. Crédito para Auto</p>
                  <p>9. Préstamo para Vivienda Hipotecario</p>
                  <p>10. Préstamo Garantizado</p>
                  <p>11. Crédito Construye</p>
                  <p>12. Línea de crédito Agronegocios</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5.3 Beneficios */}
        <div className="z-10 max-w-4xl mx-auto w-full mb-3">
          <div className="bg-white/40 rounded-xl overflow-hidden border border-white/40 shadow-md">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-[11px] uppercase tracking-wide">
              5.3 BENEFICIOS
            </div>
            <div className="p-3 text-[#142850] text-[10px] text-center">
              <p className="mb-1">Se entregan a los socios de acuerdo a la normatividad aplicable para cada beneficio. A continuación:</p>
              <div className="flex justify-center gap-12 font-bold">
                <span>1. Seguro de vida</span>
                <span>2. Apoyo de gastos funerarios</span>
                <span>3. Microseguros</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5.4 Otros Servicios */}
        <div className="z-10 max-w-4xl mx-auto w-full mb-3">
          <div className="bg-white/40 rounded-xl overflow-hidden border border-white/40 shadow-md">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-[11px] uppercase tracking-wide">
              5.4 OTROS SERVICIOS
            </div>
            <div className="p-3 text-[#142850] text-[10px] leading-relaxed text-justify">
              <p className="mb-1">1. Recepción de envíos de remesas de E.U. y Canadá, que consta del pago de envío de remesas de dinero provenientes de EUA o Canadá, entre otras, por medio de las empresas Uniteller, Moneygram y Order Express.</p>
              <p>2. Caja Móvil es nuestra App donde pueden consultar saldos y movimientos, realizar transferencias interbancarias, traspaso entre cuentas propias y de terceros y el pago de créditos.</p>
            </div>
          </div>
        </div>

        {/* Logo centrado abajo */}
        <div className="flex justify-center mt-2 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        {/* Decoración de fondo */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-40 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
          <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="#1a6aaa" opacity="0.4" />
          <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="#142850" opacity="0.3" />
        </svg>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('quienes')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('quiz')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA INTRODUCCIÓN A LA EVALUACIÓN (MÓDULO 1) ---
  if (view === 'evaluacionintro') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#e2231a] via-[#e2585a] to-[#fbdada] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-48 h-48 opacity-30 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Líneas onduladas decorativas, esquina inferior izquierda */}
        <svg className="absolute bottom-0 left-0 w-1/2 h-40 opacity-40 pointer-events-none" viewBox="0 0 400 150" preserveAspectRatio="none">
          <path d="M0,60 C80,20 160,100 240,50 C300,20 350,70 400,50" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
          <path d="M0,90 C80,50 160,130 240,80 C300,50 350,100 400,80" stroke="white" strokeWidth="1.5" fill="none" opacity="0.4" />
          <path d="M0,120 C80,80 160,150 240,110 C300,80 350,130 400,110" stroke="white" strokeWidth="1.5" fill="none" opacity="0.3" />
        </svg>

        {/* Header */}
        <div className="flex justify-between items-center z-10 mb-6">
          <div></div>
          <img src={logoCaja} alt="Caja Huastecas" className="h-10 object-contain bg-white/80 rounded-lg px-2 py-1" />
        </div>

        {/* Título */}
        <div className="flex justify-center mb-4 z-10">
          <div className="bg-[#7a1410] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
            EVALUACIÓN · MODULO 1
          </div>
        </div>

        {/* Contenido principal */}
        <div className="flex-1 relative z-10 max-w-4xl mx-auto w-full">

          {/* Instrucciones (acordeón) */}
          <button
            onClick={() => setInstruccionesAbiertas(v => !v)}
            className="w-full bg-white/40 hover:bg-white/50 transition-colors rounded-xl px-5 py-3 flex items-center gap-3 mb-2 shadow-md border border-white/50"
          >
            <span className={`text-[#7a1410] text-lg transition-transform ${instruccionesAbiertas ? 'rotate-180' : ''}`}>🔻</span>
            <span className="text-[#7a1410] font-black text-sm tracking-wide">INSTRUCCIONES</span>
          </button>

          {instruccionesAbiertas && (
            <div className="bg-white/60 rounded-xl p-4 mb-4 text-[#7a1410] text-xs leading-relaxed text-justify shadow-md border border-white/50">
              Lee cuidadosamente cada una de las preguntas y selecciona la respuesta que consideres correcta. Esta es la <strong>evaluación final</strong> del Módulo 1 e incluye todo lo visto a lo largo del recorrido: la carta de bienvenida, generalidades (misión, visión y valores), quiénes somos, el catálogo de servicios, el organigrama, la relación laboral, derechos y prestaciones y previsión social. El formulario consta de 15 preguntas y necesitas <strong>al menos 13 aciertos</strong> para aprobar. Presiona el botón LINK para abrir el formulario aquí mismo; al terminar, presiona "Verificar mi resultado" para continuar.
            </div>
          )}

          {/* Botón LINK a la evaluación (abre el formulario en modal, sin salir de la app) */}
          <button
            onClick={() => setFormModalOpen(true)}
            className="w-full bg-[#e2231a] hover:bg-[#b31b14] transition-colors text-white rounded-xl px-6 py-4 flex items-center gap-3 mb-8 shadow-lg border-2 border-white/40 text-left"
          >
            <span className="font-black text-xs tracking-widest flex-shrink-0">LINK:</span>
            <span className="font-bold text-sm">Evaluación módulo 1 - Manual de bienvenida</span>
          </button>

          {/* Resultado */}
          <div className="max-w-sm">
            <div className="bg-white/40 rounded-xl px-5 py-3 flex items-center justify-between shadow-md border border-white/50">
              <span className="text-[#7a1410] font-black text-xs tracking-widest">RESULTADO:</span>
              <span
                className="text-white font-black text-sm px-6 py-1.5 rounded-lg shadow-inner"
                style={{ background: resultadoReal?.found ? (resultadoReal.score >= PASS_THRESHOLD ? '#22c55e' : '#e2231a') : '#e2231a' }}
              >
                {resultadoReal?.found ? `${resultadoReal.score}/15` : '0'}
              </span>
            </div>
          </div>

          {/* Tuni grande con burbuja de diálogo, esquina inferior derecha */}
          <div className="flex justify-end items-start gap-1 mt-6">
            <div className="bg-white text-[#142850] text-[11px] font-semibold leading-relaxed rounded-2xl rounded-br-none shadow-xl p-4 max-w-[220px] border border-blue-50">
              ¡Hey! Llegamos muy rápido al final de este módulo, la hiciste genial y Caja Huastecas necesita saberlo también. Lee las instrucciones de cómo realizar la evaluación final y demuéstrales lo que has aprendido.
            </div>
            <img
              src={tuniEvaluacionImg}
              alt="Tuni"
              className="h-40 md:h-52 object-contain drop-shadow-2xl flex-shrink-0"
            />
          </div>
        </div>

        {/* Flecha de navegación (regresar) */}
        <div className="flex justify-start items-center z-10 mt-4">
          <button onClick={() => setView('contactoanexos')} className="text-[#7a1410] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
        </div>

        {/* MODAL del formulario, sin salir de la app */}
        {formModalOpen && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: '90vh' }}>
              {/* Encabezado del modal */}
              <div className="bg-[#7a1410] text-white px-5 py-3 flex items-center justify-between flex-shrink-0">
                <span className="font-black text-xs uppercase tracking-widest">Evaluación módulo 1</span>
                <button onClick={() => setFormModalOpen(false)} className="text-white text-xl leading-none hover:text-red-200">✕</button>
              </div>

              {/* Formulario incrustado (con tu código de sesión prellenado) */}
              <div className="flex-1 overflow-y-auto">
                <iframe
                  src={GOOGLE_FORM_URL_PREFILLED}
                  title="Evaluación módulo 1"
                  width="100%"
                  height="500"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                >
                  Cargando…
                </iframe>
              </div>

              {/* Verificación real del resultado */}
              <div className="p-4 border-t border-gray-200 flex-shrink-0 bg-gray-50">
                <button
  onClick={() => verificarResultado('modulo1')}
  disabled={verificando}
                  className="w-full mb-3 py-3 rounded-2xl font-black uppercase tracking-widest text-sm shadow-md bg-[#142850] text-white hover:bg-[#0d1c38] transition-colors disabled:opacity-60"
                >
                  {verificando ? 'Verificando…' : 'Ya respondí, verificar mi resultado'}
                </button>

                {resultadoReal && !resultadoReal.found && (
                  <p className="text-center text-xs font-bold text-[#7a1410] mb-3">
                    {resultadoReal.error
                      ? 'No pudimos conectar con la verificación. Intenta de nuevo.'
                      : 'Aún no encontramos tu respuesta. ¿Ya enviaste el formulario? Espera unos segundos e inténtalo otra vez.'}
                  </p>
                )}

                {resultadoReal?.found && (
                  <p className={`text-center text-sm font-black mb-3 ${resultadoReal.score >= PASS_THRESHOLD ? 'text-green-600' : 'text-[#7a1410]'}`}>
                    {resultadoReal.score >= PASS_THRESHOLD
                      ? `✅ ¡Aprobado! Obtuviste ${resultadoReal.score}/15.`
                      : `⚠️ Obtuviste ${resultadoReal.score}/15. Necesitas al menos ${PASS_THRESHOLD}. Puedes reenviar otra respuesta en el formulario y volver a verificar.`}
                  </p>
                )}

                <button
                  disabled={!(resultadoReal?.found && resultadoReal.score >= PASS_THRESHOLD)}
                  onClick={() => {
                    guardarProgreso('Bienvenida', resultadoReal.score, 15);
                    setModulo1Aprobado(true);
                    setFormModalOpen(false);
                    setView('moduloCompletado');
                  }}
                  className={`w-full py-3 rounded-2xl font-black uppercase tracking-widest text-sm shadow-lg transition-colors ${
                    resultadoReal?.found && resultadoReal.score >= PASS_THRESHOLD
                      ? 'bg-[#e2231a] text-white hover:bg-[#b31b14] cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Continuar →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- NUEVA: PANTALLA MÓDULO 1 COMPLETADO EXITOSAMENTE ---
  if (view === 'moduloCompletado') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#e2231a] via-[#e2585a] to-[#fbdada] flex flex-col relative overflow-hidden p-6">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-48 h-48 opacity-30 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>
        {/* Fondo decorativo de puntos, esquina inferior derecha */}
        <div className="absolute bottom-0 right-0 w-48 h-48 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Confeti decorativo */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {['🎉','🎊','✨','🎈','⭐'].map((emoji, i) => (
            <span
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${10 + i * 18}%`,
                top: `${15 + (i % 3) * 20}%`,
                fontSize: '1.8rem',
                animationDelay: `${i * 0.3}s`,
                animationDuration: '2.2s'
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* Header */}
        <div className="flex justify-between items-center z-10 mb-6">
          <div></div>
          <img src={logoCaja} alt="Caja Huastecas" className="h-10 object-contain bg-white/80 rounded-lg px-2 py-1" />
        </div>

        {/* Título */}
        <div className="flex justify-center mb-10 z-10">
          <div className="bg-[#7a1410] text-white px-8 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center">
            MODULO 1 COMPLETADO EXITOSAMENTE
          </div>
        </div>

        {/* Contenido: burbuja + Tuni */}
        <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-6 z-10 max-w-3xl mx-auto w-full">
          <div className="bg-white/90 text-[#7a1410] text-sm font-semibold leading-relaxed rounded-[40px] shadow-xl p-8 max-w-xs text-center border border-white/50">
            ¡Haz finalizado el primer módulo! Es un placer saber que estamos brindándote lo necesario en cada instancia, presiona el botón de "continuar" para seguir esta aventura juntas.
          </div>
          <img
            src={tuniImg}
            alt="Tuni"
            className="h-64 md:h-80 object-contain drop-shadow-2xl"
          />
        </div>

        {/* Botón continuar */}
        <div className="flex justify-center z-10 mb-6">
          <button
            onClick={() => setView('modules')}
            className="bg-[#e2231a] hover:bg-[#b31b14] transition-colors text-white px-14 py-3.5 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl"
          >
            Continuar recorrido
          </button>
        </div>

        {/* Líneas onduladas decorativas */}
        <svg className="absolute bottom-0 left-0 w-full h-24 opacity-40 pointer-events-none" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <path d="M0,50 C300,10 600,90 900,40 C1050,10 1150,60 1200,40" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
          <path d="M0,70 C300,30 600,110 900,60 C1050,30 1150,80 1200,60" stroke="white" strokeWidth="1.5" fill="none" opacity="0.35" />
        </svg>
      </div>
    );
  }

  // --- NUEVA: PANTALLA ORGANIGRAMA ---
  if (view === 'organigrama') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#a9cbe8] via-[#5f93c4] to-[#1a3c5a] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-40 h-40 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Header */}
        <div className="flex justify-end z-10 mb-2">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-8 z-10">
          <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
            6. ORGANIGRAMA
          </div>
        </div>

        {/* Tarjeta con la imagen del organigrama */}
        <div className="flex-1 flex items-center justify-center z-10">
          <div className="bg-white/95 rounded-2xl shadow-2xl p-4 max-w-3xl w-full border border-white/30 overflow-auto max-h-[65vh]">
            <img
              src={organigramaImg}
              alt="Organigrama Caja Huastecas"
              className="w-full h-auto object-contain rounded-lg"
            />
          </div>
        </div>

        {/* Logo blanco centrado abajo */}
        <div className="flex justify-center mt-6 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        {/* Decoración de fondo (líneas onduladas) */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-30 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
          <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
          <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
        </svg>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('quiz')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('relacionlaboral')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA 7. DE LA RELACIÓN LABORAL (7.1 GENERALES) ---
  const relLaboralItems = [
    {
      titulo: '1. Jornada de trabajo',
      icono: '🕐',
      color: '#1a6aaa',
      imagen: jornadaImg,
      texto: 'La jornada quincenal de trabajo de los socios colaboradores y empleados será de 96 horas, distribuidas en sus días laborales y en horario continuo de acuerdo a las características del servicio que se preste en cada sucursal. Cuando la jornada de trabajo sea por tiempo continuo, el socio colaborador tendrá derecho a un descanso de media hora dentro de su jornada laboral, para consumo de alimentos dentro o fuera de la fuente de trabajo, con apego al art. 63 de la LFT; siempre y cuando no se ponga en riesgo la operación de la Institución y se realice en forma ordenada.'
    },
    {
      titulo: '2. Faltas',
      icono: '❓',
      color: '#e2231a',
      imagen: faltasImg,
      texto: '1. El Socio Colaborador o empleado que falte injustificadamente a sus labores, no tendrá derecho a recibir la retribución correspondiente al tiempo por puntualidad, ni a la parte proporcional que corresponda a sus demás prestaciones, además de ser falta automática.\n\n2. Adicionalmente, cuando los socios colaboradores acumulen 5 retardos en la quincena, automáticamente se harán acreedores a una falta y lo que derive de esta.'
    },
    {
      titulo: '3. Días de descanso obligatorios',
      icono: '☕',
      color: '#10b981',
      imagen: descansoImg,
      texto: 'Son los enumerados en el Artículo 74 de la Ley Federal del Trabajo.'
    },
    {
      titulo: '4. Días festivos no laborables',
      icono: '🎄',
      color: '#8b5cf6',
      imagen: festivosImg,
      texto: 'Son los días adicionales a los señalados en la Ley Federal del Trabajo, los mencionados en el numeral 8.4.3 del Reglamento Interno de Trabajo (NPRICHF-06-00-04).'
    }
  ];

  if (view === 'relacionlaboral') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#a8d4f0] via-[#5ba3d9] to-[#1a6aaa] p-6 flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="flex justify-end z-10 mb-2">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#142850] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-4 z-10">
          <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase border border-white/20">
            7. DE LA RELACIÓN LABORAL
          </div>
        </div>

        {/* Tuni asomándose con mensaje de ayuda sobre los iconos */}
        <div className="z-10 max-w-4xl mx-auto w-full flex justify-end items-start gap-1 mb-1">
          <div className="bg-white text-[#142850] text-[10px] font-bold leading-relaxed rounded-2xl shadow-xl p-3 max-w-[130px] text-center border border-blue-50 mt-4">
            Cuando encuentres este tipo de iconos
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1a6aaa] text-white text-[10px] mx-1 align-middle">👆</span>
            presiónalos para encontrar la información completa.
          </div>
          <img
            src={tuniRelLaboralImg}
            alt="Tuni"
            className="h-20 md:h-24 object-contain drop-shadow-xl flex-shrink-0"
          />
        </div>

        {/* Introducción */}
        <div className="z-10 max-w-4xl mx-auto w-full mb-4 relative">
          <div className="bg-white/40 rounded-xl p-4 text-[#142850] text-[11px] leading-relaxed text-justify border border-white/40">
            La Cooperativa no deberá ejercer actos discriminatorios a empleados o socios colaboradores por su condición física, raza, religión y/o sexo. Todos los trabajadores que prestan sus servicios personales subordinados para Caja Huastecas, llámese Socio Colaborador o Empleado, conforman un equipo de trabajo y desde el inicio de la relación laboral, cuentan con una serie de derechos y obligaciones. A continuación se dan a conocer algunos aspectos que deben ser tomados en cuenta durante el tiempo en que prestes tus servicios para la Cooperativa, misma información que se complementará con lo dispuesto en el Reglamento Interno de Trabajo (NPRICHF-06-00-04) vigente.
          </div>
        </div>

        {/* Subtítulo 7.1 GENERALES */}
        <div className="flex justify-center mb-4 z-10">
          <div className="bg-[#5c92c1] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase">
            7.1 GENERALES
          </div>
        </div>

        {/* Grid de tarjetas volteables */}
        <div className="z-10 max-w-4xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {relLaboralItems.map((item, idx) => {
            const flipped = relLaboralFlipped[idx];
            return (
              <div
                key={idx}
                onClick={() => toggleRelLaboralCard(idx)}
                className="cursor-pointer select-none"
                style={{ perspective: '1200px', height: '220px' }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    transition: 'transform 0.6s',
                    transformStyle: 'preserve-3d',
                    transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* Frente de la tarjeta */}
                  <div
                    className="rounded-xl shadow-lg overflow-hidden border border-white/40"
                    style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}
                  >
                    <div className="flex items-center gap-2 px-3 py-2 bg-white/70">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white text-sm shadow-md flex-shrink-0"
                        style={{ background: item.color }}
                      >
                        {item.icono}
                      </div>
                      <p className="text-[#142850] font-black text-[11px] uppercase tracking-wide">{item.titulo}</p>
                    </div>
                    <div className="relative h-[170px]">
                      <img
                        src={item.imagen}
                        alt={item.titulo}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end justify-center pb-2">
                        <span className="text-white text-[10px] font-bold uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full animate-pulse">
                          Toca para ver más
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Reverso de la tarjeta (texto) */}
                  <div
                    className="rounded-xl shadow-lg overflow-hidden border border-white/40 bg-[#0d2340]"
                    style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white text-sm shadow-md flex-shrink-0"
                        style={{ background: item.color }}
                      >
                        {item.icono}
                      </div>
                      <p className="text-white font-black text-[11px] uppercase tracking-wide">{item.titulo}</p>
                    </div>
                    <div className="h-[170px] overflow-y-auto p-3">
                      <p className="text-white/90 text-[10px] leading-relaxed text-justify whitespace-pre-line">
                        {item.texto}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Logo centrado abajo */}
        <div className="flex justify-center mt-2 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        {/* Decoración de fondo */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-40 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
          <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="#1a6aaa" opacity="0.4" />
          <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="#142850" opacity="0.3" />
        </svg>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('organigrama')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('derechosyprestaciones')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA 7.2 DERECHOS Y PRESTACIONES ---
  const derechosItems = [
    { titulo: '1. Sueldo', icono: '💵', color: '#1a6aaa', imagen: sueldoImg, texto: 'El día de pago será los días 15 y último de cada mes o en el caso que no se labore el día de pago, se pagará el día hábil anterior. Dicho pago se realizará mediante depósito productivo de cada socio colaborador, desde la cual este podrá realizar retiros en cualquier momento y hasta por el total del saldo de dicha cuenta. En el caso de los empleados, podrá pagárseles en efectivo en la sucursal que tengan asignada como centro de adscripción; o bien, durante periodos vacacionales, el socio colaborador podrá solicitar al encargado de nóminas, que el importe de su nómina le sea transferido a una cuenta bancaria siendo el socio colaborador el titular, presentando los datos correspondientes.' },
    { titulo: '2. Vacaciones', icono: '🏖️', color: '#10b981', imagen: vacacionesImg, texto: 'Los socios colaboradores que tengan más de un año de servicio, disfrutarán de un periodo anual de vacaciones pagadas cuando días laborados, de conformidad con el numeral 8.3.2 del Reglamento Interno de Trabajo (NPRCPCH-06-00-04).' },
    { titulo: '3. Prima vacacional', icono: '🐷', color: '#ec4899', imagen: primaVacacionalImg, texto: 'La Cooperativa pagará a sus socios colaboradores y empleados al cumplir el año de antigüedad una prima vacacional del 50% (cincuenta por ciento) sobre el salario, pagado al número total de días en la nómina correspondiente.' },
    { titulo: '4. Aguinaldo', icono: '💰', color: '#f59e0b', imagen: aguinaldoImg, texto: 'Los socios colaboradores y empleados tendrán derecho a percibir por concepto de aguinaldo anual el equivalente a 45 días de sueldo base, mismo que deberá pagarse en los plazos señalados en el Art. 87 de la Ley Federal del Trabajo.' },
    { titulo: '5. Prima dominical', icono: '📊', color: '#8b5cf6', imagen: primaDominicalImg, texto: 'La Cooperativa pagará a sus socios colaboradores una prima dominical del 25% (veinticinco por ciento) sobre su salario base de los días laborados en domingo, siempre y cuando el socio colaborador tenga una jornada mayor o igual a 4 horas continuas de trabajo.' },
    { titulo: '6. Préstamo de nómina', icono: '🤝', color: '#e2231a', imagen: prestamoNominaImg, texto: 'Todo Socio Colaborador tendrá derecho a un préstamo de Nómina, sin intereses, hasta por un monto igual al 30% sobre las bases siguientes: sueldo, permiso por puntualidad, despensa, aportación al fondo de ahorro y aguinaldo, sin que en cada caso exceda la cantidad de $60,000.00 aplicando los términos establecidos para Recursos Humanos (NPRCPCH-06-01-01). Dicho préstamo se autorizará cuando el socio colaborador tenga antigüedad y el pago se realizará mediante descuento vía nómina a un plazo de hasta 24 meses para pagar; el pago se realizará en la quincena siguiente a la que se autorice el préstamo.' }
  ];

  if (view === 'derechosyprestaciones') {
    return (
      <div className="min-h-screen bg-[#14325c] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo con malla de puntos finos */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

        {/* Header */}
        <div className="flex justify-end z-10 mb-4">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-6 z-10">
          <div className="bg-[#5c92c1] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase">
            7.2 DERECHOS Y PRESTACIONES
          </div>
        </div>

        {/* Grid de tarjetas volteables */}
        <div className="z-10 max-w-4xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {derechosItems.map((item, idx) => {
            const flipped = derechosFlipped[idx];
            return (
              <div
                key={idx}
                onClick={() => toggleDerechosCard(idx)}
                className="cursor-pointer select-none"
                style={{ perspective: '1200px', height: '160px' }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    transition: 'transform 0.6s',
                    transformStyle: 'preserve-3d',
                    transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* Frente de la tarjeta */}
                  <div
                    className="rounded-xl shadow-lg overflow-hidden border border-white/20"
                    style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}
                  >
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-[#1a6aaa]">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs shadow-md flex-shrink-0"
                        style={{ background: item.color }}
                      >
                        {item.icono}
                      </div>
                      <p className="text-white font-black text-[10px] uppercase tracking-wide">{item.titulo}</p>
                    </div>
                    <div className="relative h-[125px]">
                      <img
                        src={item.imagen}
                        alt={item.titulo}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end justify-center pb-1.5">
                        <span className="text-white text-[9px] font-bold uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full animate-pulse">
                          Toca para ver más
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Reverso de la tarjeta (texto) */}
                  <div
                    className="rounded-xl shadow-lg overflow-hidden border border-white/20 bg-[#0d2340]"
                    style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <div className="flex items-center gap-2 px-3 py-1.5 border-b border-white/10">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs shadow-md flex-shrink-0"
                        style={{ background: item.color }}
                      >
                        {item.icono}
                      </div>
                      <p className="text-white font-black text-[10px] uppercase tracking-wide">{item.titulo}</p>
                    </div>
                    <div className="h-[125px] overflow-y-auto p-3">
                      <p className="text-white/90 text-[10px] leading-relaxed text-justify whitespace-pre-line">
                        {item.texto}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Logo centrado abajo */}
        <div className="flex justify-center mt-2 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        {/* Decoración de fondo (líneas onduladas) */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
          <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
          <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
        </svg>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('relacionlaboral')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('previsionsocial')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA 7.3 PREVISIÓN SOCIAL (+ 7.4 OBLIGACIONES + 7.5 SANCIONES) ---
  const previsionItems = [
    {
      titulo: '1. Seguro de vida',
      icono: '🛡️',
      color: '#1a6aaa',
      imagen: seguroVidaImg,
      texto: 'Todo Socio Colaborador tendrá derecho a disfrutar de un Seguro de Vida por la suma asegurada que sea autorizada por el Consejo de Administración de la Institución, durante el tiempo que preste sus servicios en la misma; dicho beneficio será otorgado siempre y cuando el Socio Colaborador haya designado para tal efecto o, en su caso, a la persona que la autoridad competente designe.'
    },
    {
      titulo: '2. Fondo de ahorro',
      icono: '🐷',
      color: '#ec4899',
      imagen: fondoAhorroImg,
      texto: 'La Cooperativa podrá otorgar una cantidad quincenal a cada socio colaborador a partir del momento en que se le otorgue su contrato de trabajo por tiempo indeterminado, como aportación al fondo de ahorro como parte del paquete de Previsión Social. Por su parte cada socio colaborador participará con la misma cantidad, que le será retenida cada quincena. Dicho monto se menciona en el Reglamento del Fondo de Ahorro (NPRCFPH-06-00-06) y actualmente las retenciones y aportaciones parten de $680.00 pesos quincenales.'
    }
  ];

  if (view === 'previsionsocial') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#a9cbe8] via-[#5f93c4] to-[#1a3c5a] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-40 h-40 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Header */}
        <div className="flex justify-end z-10 mb-2">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-4 z-10">
          <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
            7.3 PREVISIÓN SOCIAL
          </div>
        </div>

        {/* Tarjetas volteables: Seguro de vida / Fondo de ahorro */}
        <div className="z-10 max-w-4xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {previsionItems.map((item, idx) => {
            const flipped = previsionFlipped[idx];
            return (
              <div
                key={idx}
                onClick={() => togglePrevisionCard(idx)}
                className="cursor-pointer select-none"
                style={{ perspective: '1200px', height: '190px' }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    transition: 'transform 0.6s',
                    transformStyle: 'preserve-3d',
                    transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* Frente */}
                  <div
                    className="rounded-xl shadow-lg overflow-hidden border border-white/40"
                    style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}
                  >
                    <div className="flex items-center gap-2 px-3 py-2 bg-white/70">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white text-sm shadow-md flex-shrink-0"
                        style={{ background: item.color }}
                      >
                        {item.icono}
                      </div>
                      <p className="text-[#142850] font-black text-[11px] uppercase tracking-wide">{item.titulo}</p>
                    </div>
                    <div className="relative h-[145px]">
                      <img src={item.imagen} alt={item.titulo} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end justify-center pb-2">
                        <span className="text-white text-[10px] font-bold uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full animate-pulse">
                          Toca para ver más
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Reverso */}
                  <div
                    className="rounded-xl shadow-lg overflow-hidden border border-white/40 bg-[#0d2340]"
                    style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white text-sm shadow-md flex-shrink-0"
                        style={{ background: item.color }}
                      >
                        {item.icono}
                      </div>
                      <p className="text-white font-black text-[11px] uppercase tracking-wide">{item.titulo}</p>
                    </div>
                    <div className="h-[145px] overflow-y-auto p-3">
                      <p className="text-white/90 text-[10px] leading-relaxed text-justify whitespace-pre-line">
                        {item.texto}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 7.4 OBLIGACIONES */}
        <div className="z-10 max-w-4xl mx-auto w-full mb-4">
          <div className="bg-[#5c92c1]/70 rounded-xl overflow-hidden border border-white/30 shadow-lg">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-xs uppercase tracking-widest">
              7.4 OBLIGACIONES
            </div>
            <div className="p-4 flex gap-4 items-center">
              <ol className="text-white text-[10px] leading-relaxed space-y-1.5 list-decimal list-inside flex-1">
                <li>Conocer y observar debidamente los Reglamentos, Instructivos, Políticas y Manuales de Caja Popular Las Huastecas, S.C. de A.P. de R.L. de C.V. aplicables a su ámbito de operación.</li>
                <li>Asistir a las reuniones, cursos, seminarios y cualquier otro evento de capacitación, de adiestramiento y desarrollo de funciones, incluso fuera del horario de trabajo.</li>
                <li>En caso de renuncia, deberá hacerla por escrito y con 15 días de anticipación a la fecha en que se hayan laborado, para que la Institución pueda realizar los trámites administrativos necesarios.</li>
                <li>Desempeñar las funciones asignadas con eficiencia, calidad y ética laboral, bajo la supervisión del superior inmediato y conforme a las políticas establecidas por la Institución.</li>
                <li>No divulgar información confidencial de la Institución, ni de los socios, ni de los documentos que obren en los archivos de la misma, salvo autorización general, personal o especial.</li>
              </ol>
              <div className="text-4xl flex-shrink-0 hidden sm:block">📋</div>
            </div>
          </div>
        </div>

        {/* 7.5 SANCIONES */}
        <div className="z-10 max-w-4xl mx-auto w-full mb-4">
          <div className="bg-[#5c92c1]/70 rounded-xl overflow-hidden border border-white/30 shadow-lg">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-xs uppercase tracking-widest">
              7.5 SANCIONES
            </div>
            <div className="p-4 flex gap-4 items-center">
              <div className="flex-1">
                <p className="text-white text-[10px] font-bold mb-1.5">Se considerarán como medidas disciplinarias las siguientes:</p>
                <ol className="text-white text-[10px] leading-relaxed space-y-1.5 list-decimal list-inside">
                  <li>Amonestación escrita.</li>
                  <li>Suspensión temporal a sus labores de 1 a 3 días, sin goce de sueldo.</li>
                  <li>Suspensión temporal a sus labores de 4 a 8 días, sin goce de sueldo.</li>
                  <li>Rescisión de contrato.</li>
                  <li>Las que determine el Consejo de Administración de acuerdo a los Estatutos de la Cooperativa y el Reglamento Interno de Trabajo (NPRICPH-06-00-04).</li>
                </ol>
              </div>
              <div className="text-4xl flex-shrink-0 hidden sm:block">✋</div>
            </div>
          </div>
        </div>

        {/* Logo blanco centrado abajo */}
        <div className="flex justify-center mt-2 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        {/* Decoración de fondo (líneas onduladas) */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-30 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
          <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
          <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
        </svg>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('derechosyprestaciones')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('contactoanexos')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA 8. CONTACTO (texto) + 9. ANEXOS — parte del recorrido del Módulo 1 ---
  if (view === 'contactoanexos') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#a9cbe8] via-[#5f93c4] to-[#1a3c5a] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-40 h-40 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Header */}
        <div className="flex justify-end z-10 mb-2">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        <div className="flex-1 flex flex-col z-10 max-w-4xl mx-auto w-full gap-4">
          {/* 8. CONTACTO */}
          <div className="bg-[#5c92c1]/70 rounded-xl overflow-hidden border border-white/30 shadow-lg">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-xs uppercase tracking-widest">
              8. CONTACTO
            </div>
            <div className="p-4">
              <ol className="text-white text-[11px] leading-relaxed space-y-2 list-decimal list-inside text-justify">
                <li>Caja Huastecas, es un equipo de trabajo que a pesar de las distancias y mediante una comunicación constante, se identifica como una institución sólida y confiable. A partir de hoy, <strong>eres pieza elemental</strong> en la organización de esta tu nueva Familia Huastecas.</li>
                <li>Para cualquier información el departamento de Recursos Humanos se encuentra a tu disposición en las instalaciones del Corporativo Caja Huastecas en la línea telefónica <strong>(442) 3486695</strong>, Extensión 13, o bien podrás contactarnos por mensajero interno o por celular corporativo en donde con gusto podremos apoyarte en cualquier situación que se te presente.</li>
              </ol>
            </div>
          </div>

          {/* 9. ANEXOS */}
          <div className="bg-[#5c92c1]/70 rounded-xl overflow-hidden border border-white/30 shadow-lg">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-xs uppercase tracking-widest">
              9. ANEXOS
            </div>
            <div className="p-4">
              <p className="text-white text-[11px] leading-relaxed text-justify">
                Ahora no olvides visitar desde el menú la sección "Directorio", es vital que se realice la solicitud de este mismo a tu sucursal.
              </p>
            </div>
          </div>
        </div>

        {/* Logo blanco centrado abajo */}
        <div className="flex justify-center mt-4 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        {/* Decoración de fondo (líneas onduladas) */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-30 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
          <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
          <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
        </svg>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('previsionsocial')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('evaluacionintro')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA 8. CONTACTO (tabla de directorio de jefes de área) — accesible solo desde el MENÚ ---
  if (view === 'contacto') {
    const contactos = [
      { nombre: 'RAMIREZ CABRERA, VIKI', depto: 'Contraloria', puesto: 'Jefe de Contraloria', correo: 'viki.ramirez@cajahuastecas.org' },
      { nombre: 'CASTILLO RAMIREZ, INOCENCIA', depto: 'Crédito y Cobranza', puesto: 'Jefe de Crédito y Cobranza', correo: 'inocencia.castillo@cajahuastecas.org' },
      { nombre: 'GUZMAN CASTAÑEDA, FERNANDO', depto: 'Desarrollo', puesto: 'Jefe de Desarrollo de Software', correo: 'fernando.guzman@cajahuastecas.org' },
      { nombre: 'VEGA GARCIA, RIGOBERTO', depto: 'Recursos Materiales', puesto: 'Jefe de Recursos Materiales', correo: 'rigoberto.vega@cajahuastecas.org' },
      { nombre: 'VEGA ANAYA, ROCIO ALICIA', depto: 'Control Interno', puesto: 'Jefe de Control Interno', correo: 'alicia.vega@cajahuastecas.org' },
      { nombre: 'ESPINOZA REYES, LIDIA', depto: 'Captación', puesto: 'Jefe de Captación', correo: 'lidia.espinoza@cajahuastecas.org' },
      { nombre: 'CASTILLO MONTES, MARCO ANTONIO', depto: 'Auditoria Interna', puesto: 'Jefe de Auditoria Interna', correo: 'marco.castillo@cajahuastecas.org' },
      { nombre: 'ORTIZ HERNANDEZ, SALVADOR', depto: 'Educación', puesto: 'Jefe de Educación', correo: 'salvador.ortiz@cajahuastecas.org' },
      { nombre: 'PAZ RODRIGUEZ, ABIGAIL LILIANA', depto: 'Cobranza Legal', puesto: 'Jefe de Cobranza Legal', correo: 'abigail.paz@cajahuastecas.org' },
      { nombre: 'CASTILLO CHAVEZ, ERICK RUBEN', depto: 'Tecnología de la Información', puesto: 'Jefe de Tecnologías de la Información', correo: 'ruben.castillo@cajahuastecas.org' },
      { nombre: 'GARCIA REYES, YEARIM SUSANA', depto: 'Contabilidad', puesto: 'Jefe de Contabilidad', correo: 'susana.garcia@cajahuastecas.org' },
      { nombre: 'FLORES BARRON, JESUS', depto: 'Administración de Riesgos', puesto: 'Jefe de Administración de Riesgos', correo: 'jesus.flores@cajahuastecas.org' },
      { nombre: 'SIERRA NIETO, FABIAN ESAU', depto: 'Comité de Crédito', puesto: 'Presidente del Comité de Crédito', correo: 'esau.sierra@cajahuastecas.org' },
      { nombre: 'TOLEDO LOZADA, RUBEN', depto: 'Diseño y Publicidad', puesto: 'Jefe de Diseño y Publicidad', correo: 'ruben.toledo@cajahuastecas.org' },
      { nombre: 'BARRIOS PALLARES, ROCIO GUADALUPE', depto: 'Recursos Humanos', puesto: 'Jefe de Recursos Humanos', correo: 'rocio.barrios@cajahuastecas.org' },
    ];

    return (
      <div className="min-h-screen bg-gradient-to-b from-[#f6b8b5] via-[#e2585a] to-[#f6b8b5] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-40 h-40 opacity-20 pointer-events-none bg-[radial-gradient(#7a1410_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Header */}
        <div className="flex justify-between items-center z-10 mb-4">
          <button onClick={() => setView(menuReturnView)} className="text-[#7a1410] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <img src={logoCaja} alt="CHO Onboarding" className="h-10 object-contain" />
        </div>

        <div className="flex justify-end -mt-14 mb-4 z-10">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#7a1410] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-5 z-10">
          <div className="bg-[#e2231a] text-white px-14 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
            CONTACTO
          </div>
        </div>

        <p className="text-center text-[#7a1410] font-bold text-[11px] mb-4 z-10 max-w-3xl mx-auto">
          Cualquier duda puedes contactarte con RRHH, o el jefe de tu área asignada por correo electronico:
        </p>

        {/* Tabla de contactos */}
        <div className="bg-[#f0a3a6]/70 rounded-2xl shadow-lg border border-white/40 p-4 z-10 max-w-6xl mx-auto w-full overflow-x-auto">
          <table className="w-full text-[11px] text-[#4a1517]">
            <thead>
              <tr className="border-b-2 border-[#7a1410]/30">
                <th className="text-center font-black py-2 px-2 uppercase">Nombres</th>
                <th className="text-center font-black py-2 px-2 uppercase">Departamentos</th>
                <th className="text-center font-black py-2 px-2 uppercase">Puesto</th>
                <th className="text-center font-black py-2 px-2 uppercase">Correo Huastecas</th>
              </tr>
            </thead>
            <tbody>
              {contactos.map((c, i) => (
                <tr key={i} className="border-b border-[#7a1410]/10 align-top">
                  <td className="py-1 px-2">• {c.nombre}</td>
                  <td className="py-1 px-2">• {c.depto}</td>
                  <td className="py-1 px-2">• {c.puesto}</td>
                  <td className="py-1 px-2">• {c.correo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Decoración de fondo (líneas onduladas) */}
        <svg className="absolute bottom-0 left-0 w-full h-24 opacity-30 pointer-events-none" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <path d="M0,50 C300,10 600,90 900,40 C1050,10 1150,60 1200,40" stroke="#7a1410" strokeWidth="1.5" fill="none" opacity="0.4" />
          <path d="M0,70 C300,30 600,110 900,60 C1050,30 1150,80 1200,60" stroke="#7a1410" strokeWidth="1.5" fill="none" opacity="0.25" />
        </svg>
        <div className="absolute bottom-0 left-0 w-40 h-24 opacity-20 pointer-events-none bg-[radial-gradient(#7a1410_1.5px,transparent_1.5px)] [background-size:12px_12px]"></div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA DIRECTORIO ---
  if (view === 'directorio') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#f6b8b5] via-[#e2585a] to-[#f6b8b5] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-40 h-40 opacity-20 pointer-events-none bg-[radial-gradient(#7a1410_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Header */}
        <div className="flex justify-between items-center z-10 mb-4">
          <button onClick={() => setView(menuReturnView)} className="text-[#7a1410] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <img src={logoCaja} alt="CHO Onboarding" className="h-10 object-contain" />
        </div>

        <div className="flex justify-end -mt-14 mb-4 z-10">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#7a1410] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-6 z-10">
          <div className="bg-[#e2231a] text-white px-14 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
            DIRECTORIO
          </div>
        </div>

        {/* Contenido */}
        <div className="flex-1 z-10 max-w-3xl mx-auto w-full text-[#4a1517]">
          <p className="text-[12px] leading-relaxed text-justify mb-3">
            Al inicio de la inducción, se le entregara una carta con los datos, que incluya nombre, ubicación y teléfono celular corporativo de los integrantes de los siguientes puestos:
          </p>
          <ol className="text-[12px] leading-relaxed space-y-1 list-decimal list-inside mb-4">
            <li>Jefe de Recursos Humanos</li>
            <li>Encargado de administración de personal</li>
            <li>Encargado de nóminas</li>
            <li>Encargado de seguros y fianzas</li>
            <li>Encargado de Reclutamiento y Selección</li>
            <li>Encargado de Comunicación Interna</li>
          </ol>
          <p className="text-[12px] leading-relaxed text-justify">
            Adicional a ello se proporcionarán los datos de contacto del Jefe inmediato y Jefe de departamento del empleado de nuevo ingreso, en el que se detallará el nombre de cada funcionario, su Departamento, Puesto a su cargo y su Sucursal de su Adscripción, con la finalidad de identificarlos rápidamente.
          </p>

          {/* Botón recordatorio */}
          <div className="flex flex-col items-center mt-8">
            <button
              onClick={() => setDirectorioSolicitado(true)}
              className={`px-8 py-3 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl transition-colors ${
                directorioSolicitado ? 'bg-green-600 text-white' : 'bg-[#e2231a] hover:bg-[#b31b14] text-white'
              }`}
            >
              {directorioSolicitado ? '✅ ¡Listo, no lo olvides!' : '¡¡No olvides solicitarlo!!'}
            </button>
            {directorioSolicitado && (
              <p className="text-[11px] font-bold text-[#7a1410] mt-3 text-center">
                Recuerda pedirlo directamente con RRHH de tu sucursal.
              </p>
            )}
          </div>
        </div>

        {/* Decoración de fondo */}
        <svg className="absolute bottom-0 right-0 w-1/2 h-32 opacity-30 pointer-events-none" viewBox="0 0 400 150" preserveAspectRatio="none">
          <path d="M400,60 C320,20 240,100 160,50 C100,20 50,70 0,50" stroke="#7a1410" strokeWidth="1.5" fill="none" opacity="0.4" />
          <path d="M400,90 C320,50 240,130 160,80 C100,50 50,100 0,80" stroke="#7a1410" strokeWidth="1.5" fill="none" opacity="0.25" />
        </svg>
        <div className="absolute bottom-0 right-0 w-40 h-24 opacity-20 pointer-events-none bg-[radial-gradient(#7a1410_1.5px,transparent_1.5px)] [background-size:12px_12px]"></div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA ANEXOS ---
  if (view === 'anexos') {
    const anexosDocs = [
      { nombre: 'Docs de Huastecas', url: null },
      { nombre: 'Ley Federal del Trabajo', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf' },
      { nombre: 'Ley General de Responsabilidades Administrativas', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LGRA.pdf' },
      { nombre: 'Código Penal Federal', url: 'https://www.diputados.gob.mx/LeyesBiblio//pdf/CPF.pdf' },
      { nombre: 'Ley Federal de Protección a la Propiedad Industrial', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPPI.pdf' },
      { nombre: 'Ley para Regular las Actividades de las Sociedades Cooperativas de Ahorro y Préstamo', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LRASCAP.pdf' },
      { nombre: 'NOM-035-STPS-2018', url: 'https://dof.gob.mx/normasOficiales/7415/stps2a11_C/stps2a11_C.html' },
    ];

    return (
      <div className="min-h-screen bg-gradient-to-b from-[#f6b8b5] via-[#e2585a] to-[#f6b8b5] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-40 h-40 opacity-20 pointer-events-none bg-[radial-gradient(#7a1410_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Header */}
        <div className="flex justify-between items-center z-10 mb-4">
          <button onClick={() => setView(menuReturnView)} className="text-[#7a1410] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <img src={logoCaja} alt="CHO Onboarding" className="h-10 object-contain" />
        </div>

        <div className="flex justify-end -mt-14 mb-4 z-10">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#7a1410] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-4 z-10">
          <div className="bg-[#e2231a] text-white px-14 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
            ANEXOS
          </div>
        </div>

        <p className="text-[#4a1517] text-[11px] leading-relaxed mb-6 z-10 max-w-2xl">
          Durante los modulos encontraras citas referentes a diferentes textos, por lo que si existen dudas mayores se recomienda hecharles un vistazo
        </p>

        {/* Contenido: lista de documentos + Tuni */}
        <div className="flex-1 flex flex-col lg:flex-row items-start gap-6 z-10 max-w-5xl mx-auto w-full">
          <div className="flex-1 space-y-4">
            {anexosDocs.map((doc, i) => (
              <div key={i} className="flex items-center gap-3">
                <button
                  onClick={() => alert(`"${doc.nombre}": documento de referencia. Da click en el texto para visitarlo.`)}
                  className="text-2xl text-[#e2231a] hover:scale-110 transition-transform flex-shrink-0"
                  title="Ver de qué trata"
                >
                  📁
                </button>
                <button
                  onClick={() => {
                    if (doc.url) {
                      window.open(doc.url, '_blank', 'noopener,noreferrer');
                    } else {
                      alert('Este documento estará disponible pronto.');
                    }
                  }}
                  className="text-[#4a1517] text-[12px] font-semibold text-left hover:underline"
                >
                  {doc.nombre}
                </button>
              </div>
            ))}
          </div>

          {/* Tuni con burbuja */}
          <div className="flex flex-col items-center lg:items-end flex-shrink-0 w-full lg:w-56">
            <button
              onClick={() => setAnexosTuniTip(v => !v)}
              className="bg-white text-[#142850] font-bold leading-relaxed rounded-2xl rounded-tr-none shadow-xl text-left border border-blue-50 transition-all mb-2"
              style={anexosTuniTip ? { padding: '10px 14px', maxWidth: '220px', fontSize: '11px' } : { padding: '6px 14px', fontSize: '16px' }}
            >
              {anexosTuniTip
                ? 'Para visitar cualquier fuente primero da click en el ícono para saber de qué se trata el documento o enlace, y luego click al texto para visitar el documento/página.'
                : '...!!'}
            </button>
            <img src={tuniImg} alt="Tuni" className="h-28 w-28 object-contain drop-shadow-lg" />
          </div>
        </div>

        {/* Decoración de fondo */}
        <svg className="absolute bottom-0 left-0 w-full h-24 opacity-30 pointer-events-none" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <path d="M0,50 C300,10 600,90 900,40 C1050,10 1150,60 1200,40" stroke="#7a1410" strokeWidth="1.5" fill="none" opacity="0.4" />
          <path d="M0,70 C300,30 600,110 900,60 C1050,30 1150,80 1200,60" stroke="#7a1410" strokeWidth="1.5" fill="none" opacity="0.25" />
        </svg>
        <div className="absolute bottom-0 left-0 w-40 h-24 opacity-20 pointer-events-none bg-[radial-gradient(#7a1410_1.5px,transparent_1.5px)] [background-size:12px_12px]"></div>
      </div>
    );
  }
  const preguntas = [
    {
      pregunta: "¿En qué año nació Caja Huastecas?",
      opciones: ["1975", "1981", "1990", "1995"],
      correcta: 1,
      emoji: "📅"
    },
    {
      pregunta: "¿Cómo se llamaba originalmente Caja Huastecas?",
      opciones: ["Caja Popular Huasteca", "Caja Popular 'La Guadalupana'", "Cooperativa Huasteca", "Caja de Ahorro del Norte"],
      correcta: 1,
      emoji: "🏦"
    },
    {
      pregunta: "¿Cuántos socios tiene actualmente Caja Huastecas?",
      opciones: ["50,000", "100,000", "124,691", "200,000"],
      correcta: 2,
      emoji: "👥"
    },
    {
      pregunta: "¿En cuántos estados de la República tiene presencia Caja Huastecas?",
      opciones: ["3", "4", "5", "6"],
      correcta: 3,
      emoji: "🗺️"
    },
    {
      pregunta: "¿Cuál de estos NO es un valor de Caja Huastecas?",
      opciones: ["Honestidad", "Competitividad", "Lealtad", "Trabajo en equipo"],
      correcta: 1,
      emoji: "⭐"
    },
    {
      pregunta: "¿Qué es el producto INVERJUNIOR?",
      opciones: ["Un crédito para jóvenes", "Un depósito a plazo fijo para menores", "Una cuenta de ahorro", "Un seguro de vida"],
      correcta: 1,
      emoji: "💰"
    },
    {
      pregunta: "¿Qué es Caja Móvil?",
      opciones: ["Una sucursal móvil", "Un cajero automático", "La app de Caja Huastecas", "Un servicio de remesas"],
      correcta: 2,
      emoji: "📱"
    },
    {
      pregunta: "¿Cuál es la misión de Caja Huastecas?",
      opciones: [
        "Ser el banco más grande de México",
        "Ofrecer servicios financieros seguros y de calidad fomentando el uso de la tecnología",
        "Competir con los bancos internacionales",
        "Otorgar créditos sin intereses"
      ],
      correcta: 1,
      emoji: "🎯"
    },
    {
      pregunta: "¿Cuántos ahorradores menores tiene Caja Huastecas?",
      opciones: ["10,000", "20,000", "28,953", "35,000"],
      correcta: 2,
      emoji: "👶"
    },
    {
      pregunta: "¿Qué tipo de organización es Caja Huastecas?",
      opciones: ["Banco privado", "Sociedad Cooperativa de Ahorro y Préstamo", "Institución gubernamental", "Asociación civil"],
      correcta: 1,
      emoji: "🤝"
    }
  ];

  if (view === 'quiz') {
    const preguntaActual = preguntas[quizIndex];
    const totalPreguntas = preguntas.length;
    const progresoPct = ((quizIndex) / totalPreguntas) * 100;

    const handleRespuesta = (idx) => {
      if (quizSelected !== null) return;
      setQuizSelected(idx);
      if (idx === preguntaActual.correcta) {
        setQuizScore(s => s + 1);
      }
    };

    const handleSiguiente = () => {
      if (quizIndex + 1 >= totalPreguntas) {
        setQuizFinished(true);
      } else {
        setQuizIndex(i => i + 1);
        setQuizSelected(null);
      }
    };

    const resetQuiz = () => {
      setQuizIndex(0);
      setQuizScore(0);
      setQuizSelected(null);
      setQuizFinished(false);
    };

    // Pantalla de resultados
    if (quizFinished) {
      const pct = Math.round((quizScore / totalPreguntas) * 100);
      const aprobado = quizScore >= 7; // solo afecta el mensaje/ícono, no bloquea el avance
      return (
        <div className="min-h-screen bg-[#14325c] flex flex-col items-center justify-center p-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

          <div className="bg-white/10 border border-white/20 rounded-3xl p-10 max-w-lg w-full text-center z-10 shadow-2xl">
            <div className="text-7xl mb-4">{aprobado ? '🏆' : '💪'}</div>
            <h2 className="text-white font-black text-3xl mb-2 uppercase tracking-wide">
              {aprobado ? '¡Felicidades!' : '¡Buen intento!'}
            </h2>
            <p className="text-blue-200 text-sm mb-6">
              {aprobado ? '¡Completaste la evaluación!' : 'Sigue así, cada intento suma para tu aprendizaje.'}
            </p>

            {/* Círculo de puntaje */}
            <div className={`mx-auto w-36 h-36 rounded-full flex flex-col items-center justify-center mb-6 shadow-xl border-4 ${aprobado ? 'border-green-400 bg-green-500/20' : 'border-amber-400 bg-amber-500/20'}`}>
              <span className="text-white font-black text-4xl">{pct}%</span>
              <span className="text-white/70 text-xs">{quizScore}/{totalPreguntas}</span>
            </div>

            <div className="flex flex-col gap-3">
              <button onClick={() => setView('organigrama')} className="bg-[#e2231a] text-white py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#b31b14] transition-colors shadow-lg">
                Para terminar debes darle siguiente y descubre nuevas aventuras
              </button>
              <button onClick={resetQuiz} className="bg-white/20 text-white py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/30 transition-colors">
                Intentar de nuevo
              </button>
              <button onClick={() => { resetQuiz(); setView('modules'); }} className="text-blue-200 text-xs font-bold underline hover:text-white">
                Volver al inicio
              </button>
            </div>
          </div>

          <img src={tuniImg} alt="Tuni" className="absolute bottom-0 right-4 h-56 object-contain drop-shadow-xl animate-bounce z-10" />
        </div>
      );
    }

    // Pantalla de pregunta
    return (
      <div className="min-h-screen bg-[#14325c] flex flex-col p-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

        {/* Header */}
        <div className="flex justify-between items-center z-10 mb-6">
          <img src={logoCaja} alt="Logo" className="h-12 object-contain" />
          <div className="text-white font-black text-sm bg-white/10 px-4 py-2 rounded-full border border-white/20">
            {quizIndex + 1} / {totalPreguntas}
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="w-full h-3 bg-white/20 rounded-full mb-8 z-10 overflow-hidden">
          <div
            className="h-full bg-[#e2231a] rounded-full transition-all duration-500"
            style={{ width: `${progresoPct}%` }}
          ></div>
        </div>

        {/* Tarjeta de pregunta */}
        <div className="flex-1 flex flex-col items-center justify-center z-10 max-w-2xl mx-auto w-full">
          
          {/* Emoji + pregunta */}
          <div className="bg-white/10 border border-white/20 rounded-3xl p-8 w-full mb-6 text-center shadow-xl">
            <div className="text-5xl mb-4">{preguntaActual.emoji}</div>
            <h2 className="text-white font-black text-xl leading-relaxed">
              {preguntaActual.pregunta}
            </h2>
          </div>

          {/* Opciones */}
          <div className="grid grid-cols-1 gap-3 w-full">
            {preguntaActual.opciones.map((opcion, idx) => {
              let estilo = "bg-white/10 border border-white/20 text-white hover:bg-white/20";
              if (quizSelected !== null) {
                if (idx === preguntaActual.correcta) {
                  estilo = "bg-green-500/80 border border-green-400 text-white";
                } else if (idx === quizSelected && idx !== preguntaActual.correcta) {
                  estilo = "bg-red-500/80 border border-red-400 text-white";
                } else {
                  estilo = "bg-white/5 border border-white/10 text-white/40";
                }
              }
              return (
                <button
                  key={idx}
                  onClick={() => handleRespuesta(idx)}
                  className={`w-full py-4 px-6 rounded-2xl font-bold text-sm text-left transition-all duration-200 shadow-md ${estilo}`}
                >
                  <span className="font-black mr-3 text-base">{['A', 'B', 'C', 'D'][idx]}.</span>
                  {opcion}
                </button>
              );
            })}
          </div>

          {/* Feedback + botón siguiente */}
          {quizSelected !== null && (
            <div className="mt-6 w-full text-center">
              <p className={`font-black text-lg mb-4 ${quizSelected === preguntaActual.correcta ? 'text-green-400' : 'text-red-400'}`}>
                {quizSelected === preguntaActual.correcta ? '✅ ¡Correcto!' : '❌ ¡Incorrecto!'}
              </p>
              <button
                onClick={handleSiguiente}
                className="bg-[#e2231a] text-white px-12 py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#b31b14] transition-colors shadow-lg"
              >
                {quizIndex + 1 >= totalPreguntas ? 'Ver resultados' : 'Siguiente →'}
              </button>
            </div>
          )}
        </div>

        {/* Tuni en la esquina */}
        <img
          src={tuniPointing}
          alt="Tuni"
          className="absolute bottom-0 right-0 h-44 object-contain drop-shadow-xl z-10 tuni-aparecer"
        />

        {/* Puntaje actual */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-[#e2231a] text-white px-5 py-1.5 rounded-full font-black text-xs shadow-lg z-10">
          ⭐ Puntos: {quizScore}
        </div>
      </div>
    );
  }

  // --- MAPA DE AVENTURA ---
  const paradas = [
    { nombre: "Querétaro", emoji: "🏛️", categoria: "Historia", color: "#e2231a",
      pregunta: "¿En qué año fue fundada Caja Huastecas?",
      opciones: ["1975", "1981", "1990", "2000"], correcta: 1,
      dato: "Caja Huastecas nació en 1981 como grupo de ahorro comunitario." },
    { nombre: "San Luis Potosí", emoji: "🌵", categoria: "Identidad", color: "#f59e0b",
      pregunta: "¿Cómo se llamaba originalmente Caja Huastecas?",
      opciones: ["Caja Norte", "Caja Popular 'La Guadalupana'", "Cooperativa Huasteca", "Caja del Valle"], correcta: 1,
      dato: "Su nombre original fue Caja Popular 'La Guadalupana'." },
    { nombre: "Hidalgo", emoji: "⛰️", categoria: "Identidad", color: "#8b5cf6",
      pregunta: "¿Qué tipo de organización es Caja Huastecas?",
      opciones: ["Banco privado", "ONG", "Sociedad Cooperativa de Ahorro y Préstamo", "Institución de gobierno"], correcta: 2,
      dato: "Es una Sociedad Cooperativa de Ahorro y Préstamo regulada por la CNBV." },
    { nombre: "Tamaulipas", emoji: "🌊", categoria: "Historia", color: "#06b6d4",
      pregunta: "¿Cuántos socios tiene actualmente Caja Huastecas?",
      opciones: ["50,000", "124,691", "200,000", "75,000"], correcta: 1,
      dato: "Cuenta con la confianza de 124,691 socios." },
    { nombre: "Veracruz", emoji: "🌺", categoria: "Productos", color: "#10b981",
      pregunta: "¿Cuál de estos es un producto de captación de Caja Huastecas?",
      opciones: ["Crédito Normal", "Ahorro Huasteca", "Crédito para Auto", "Préstamo Semilla"], correcta: 1,
      dato: "El Ahorro Huasteca es uno de sus productos de captación." },
    { nombre: "Guanajuato", emoji: "🏺", categoria: "Productos", color: "#f97316",
      pregunta: "¿Qué es el INVERJUNIOR?",
      opciones: ["Un crédito juvenil", "Una cuenta corriente", "Un depósito a plazo fijo para menores", "Un seguro"], correcta: 2,
      dato: "INVERJUNIOR es un depósito a plazo fijo diseñado para menores de edad." },
    { nombre: "Sucursal Central", emoji: "🏢", categoria: "Beneficios", color: "#ec4899",
      pregunta: "¿Cuál es uno de los beneficios de ser socio de Caja Huastecas?",
      opciones: ["Viajes gratis", "Seguro de vida", "Descuentos en tiendas", "Televisión por cable"], correcta: 1,
      dato: "Los socios reciben seguro de vida, apoyo de gastos funerarios y microseguros." },
    { nombre: "Oficina General", emoji: "⭐", categoria: "Misión", color: "#fbbf24",
      pregunta: "¿Cuál es la visión de Caja Huastecas para 2025?",
      opciones: [
        "Ser el banco más grande de México",
        "Abrir 100 nuevas sucursales",
        "Ser una Cooperativa en constante incremento de prestigio y confiabilidad",
        "Expandirse a Estados Unidos"
      ], correcta: 2,
      dato: "Su visión es ser una Cooperativa en constante incremento de prestigio para elevar el bienestar de socios y familias." },
  ];

  // Posiciones en el mapa (serpenteante)
  const posiciones = [
    { x: 8, y: 72 },
    { x: 22, y: 50 },
    { x: 38, y: 68 },
    { x: 52, y: 42 },
    { x: 65, y: 60 },
    { x: 78, y: 35 },
    { x: 88, y: 55 },
    { x: 88, y: 20 },
  ];

  if (view === 'mapa') {
    const estrellas = mapaResultados.filter(Boolean).length;

    const handleParadaClick = () => {
      if (mapaFinished) return;
      setMapaPopup(true);
      setMapaSelected(null);
    };

    const handleResponder = (idx) => {
      if (mapaSelected !== null) return;
      setMapaSelected(idx);
    };

    const handleAvanzar = () => {
      const correcta = mapaSelected === paradas[mapaParada].correcta;
      const nuevosResultados = [...mapaResultados, correcta];
      setMapaResultados(nuevosResultados);
      setMapaPopup(false);
      setMapaSelected(null);
      if (mapaParada + 1 >= paradas.length) {
        setMapaFinished(true);
      } else {
        setMapaParada(p => p + 1);
      }
    };

    const resetMapa = () => {
      setMapaParada(0);
      setMapaResultados([]);
      setMapaPopup(false);
      setMapaSelected(null);
      setMapaFinished(false);
    };

    // Pantalla final
    if (mapaFinished) {
      const pct = Math.round((estrellas / paradas.length) * 100);
      return (
        <div className="min-h-screen bg-[#14325c] flex flex-col items-center justify-center p-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
          
          {/* Confeti animado */}
          {pct >= 70 && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="absolute animate-bounce"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    fontSize: '1.5rem'
                  }}>
                  {['🎉','⭐','🌟','🎊','✨'][i % 5]}
                </div>
              ))}
            </div>
          )}

          <div className="bg-white/10 border border-white/20 rounded-3xl p-8 max-w-lg w-full text-center z-10 shadow-2xl">
            <div className="text-6xl mb-3">{pct >= 70 ? '🏆' : '💪'}</div>
            <h2 className="text-white font-black text-2xl mb-1 uppercase">¡Recorrido completado!</h2>
            <p className="text-blue-200 text-sm mb-6">Has visitado todos los estados de Caja Huastecas</p>

            {/* Estrellas */}
            <div className="flex justify-center gap-1 mb-4">
              {paradas.map((_, i) => (
                <span key={i} className="text-2xl">{mapaResultados[i] ? '⭐' : '💫'}</span>
              ))}
            </div>

            <div className={`mx-auto w-28 h-28 rounded-full flex flex-col items-center justify-center mb-6 border-4 ${pct >= 70 ? 'border-yellow-400 bg-yellow-500/20' : 'border-blue-400 bg-blue-500/20'}`}>
              <span className="text-white font-black text-3xl">{estrellas}/{paradas.length}</span>
              <span className="text-white/70 text-xs">estrellas</span>
            </div>

            {/* Resumen paradas */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {paradas.map((p, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="text-lg">{mapaResultados[i] ? '✅' : '⚠️'}</span>
                  <span className="text-white/60 text-[9px] text-center">{p.nombre}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <button onClick={resetMapa} className="bg-[#e2231a] text-white py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#b31b14] transition-colors">
                🗺️ Recorrer de nuevo
              </button>
              <button onClick={() => { resetMapa(); setView('modules'); }} className="bg-white/20 text-white py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/30 transition-colors">
                Volver al inicio
              </button>
            </div>
          </div>

          <img src={tuniImg} alt="Tuni" className="absolute bottom-0 right-4 h-52 object-contain drop-shadow-xl animate-bounce z-10" />
        </div>
      );
    }

    // Mapa principal
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#1a5c2a] flex flex-col p-4 relative overflow-hidden">
        {/* Fondo textura */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:30px_30px]"></div>

        {/* Header */}
        <div className="flex justify-between items-center z-10 mb-2">
          <img src={logoCaja} alt="Logo" className="h-10 object-contain" />
          <div className="text-white font-black text-xs bg-[#e2231a] px-3 py-1.5 rounded-full">
            ⭐ {estrellas} / {paradas.length}
          </div>
        </div>

        {/* Título */}
        <div className="text-center z-10 mb-3">
          <h1 className="text-white font-black text-xl uppercase tracking-widest drop-shadow">🗺️ Mapa de Aventura Huasteca</h1>
          <p className="text-white/60 text-xs">Toca la parada activa para responder</p>
        </div>

        {/* Mapa SVG */}
        <div className="flex-1 relative z-10 mx-auto w-full max-w-3xl" style={{ minHeight: '420px' }}>
          <svg viewBox="0 0 100 90" className="w-full h-full" style={{ minHeight: '380px' }}>
            {/* Ruta punteada entre paradas */}
            {posiciones.map((pos, i) => {
              if (i === posiciones.length - 1) return null;
              const next = posiciones[i + 1];
              return (
                <line key={i}
                  x1={pos.x + 4} y1={pos.y + 4}
                  x2={next.x + 4} y2={next.y + 4}
                  stroke="white" strokeWidth="0.6"
                  strokeDasharray="2,1.5" opacity="0.4"
                />
              );
            })}

            {/* Nodos */}
            {paradas.map((parada, i) => {
              const pos = posiciones[i];
              const completada = i < mapaParada;
              const activa = i === mapaParada && !mapaFinished;
              const bloqueada = i > mapaParada;
              const exitosa = mapaResultados[i];

              return (
                <g key={i} onClick={activa ? handleParadaClick : undefined}
                  style={{ cursor: activa ? 'pointer' : 'default' }}>
                  {/* Pulso animado en parada activa */}
                  {activa && (
                    <circle cx={pos.x + 4} cy={pos.y + 4} r="7"
                      fill={parada.color} opacity="0.3">
                      <animate attributeName="r" values="5;9;5" dur="1.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.4;0;0.4" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                  )}

                  {/* Círculo del nodo */}
                  <circle cx={pos.x + 4} cy={pos.y + 4} r="5"
                    fill={bloqueada ? '#334155' : completada ? (exitosa ? '#22c55e' : '#f59e0b') : parada.color}
                    stroke="white" strokeWidth="0.8" opacity={bloqueada ? 0.5 : 1}
                  />

                  {/* Ícono del estado */}
                  <text x={pos.x + 4} y={pos.y + 5.5} textAnchor="middle"
                    fontSize="4" fill="white">
                    {bloqueada ? '🔒' : completada ? (exitosa ? '✅' : '⚠️') : parada.emoji}
                  </text>

                  {/* Nombre de la parada */}
                  <text x={pos.x + 4} y={pos.y + 12} textAnchor="middle"
                    fontSize="2.2" fill="white" opacity={bloqueada ? 0.4 : 0.9} fontWeight="bold">
                    {parada.nombre}
                  </text>
                </g>
              );
            })}

            {/* Tunim como ficha - posición en parada actual */}
            {!mapaFinished && (
              <g style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}>
                <image
                  href={tuniImg}
                  x={posiciones[mapaParada].x - 2}
                  y={posiciones[mapaParada].y - 10}
                  width="12" height="12"
                >
                  <animateTransform attributeName="transform" type="translate"
                    values="0,0; 0,-2; 0,0" dur="1s" repeatCount="indefinite" />
                </image>
              </g>
            )}
          </svg>
        </div>

        {/* Info parada actual */}
        {!mapaFinished && (
          <div className="z-10 max-w-3xl mx-auto w-full mb-2">
            <div className="bg-white/10 border border-white/20 rounded-2xl px-5 py-3 flex items-center justify-between">
              <div>
                <p className="text-white/60 text-[10px] uppercase tracking-widest">{paradas[mapaParada].categoria}</p>
                <p className="text-white font-black text-sm">{paradas[mapaParada].emoji} {paradas[mapaParada].nombre}</p>
              </div>
              <button onClick={handleParadaClick}
                className="bg-[#e2231a] text-white px-5 py-2 rounded-xl font-black text-xs uppercase shadow-lg hover:bg-[#b31b14] transition-colors animate-pulse">
                ¡Responder!
              </button>
            </div>
          </div>
        )}

        {/* POPUP de pregunta */}
        {mapaPopup && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-[#0d2340] border border-white/20 rounded-3xl p-6 max-w-md w-full shadow-2xl">
              {/* Categoría */}
              <div className="text-center mb-4">
                <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{ background: paradas[mapaParada].color, color: 'white' }}>
                  {paradas[mapaParada].categoria}
                </span>
              </div>

              <div className="text-4xl text-center mb-3">{paradas[mapaParada].emoji}</div>
              <h3 className="text-white font-black text-base text-center leading-relaxed mb-5">
                {paradas[mapaParada].pregunta}
              </h3>

              {/* Opciones */}
              <div className="flex flex-col gap-2 mb-4">
                {paradas[mapaParada].opciones.map((op, idx) => {
                  let estilo = "bg-white/10 border border-white/20 text-white hover:bg-white/20";
                  if (mapaSelected !== null) {
                    if (idx === paradas[mapaParada].correcta) estilo = "bg-green-500/80 border-green-400 text-white";
                    else if (idx === mapaSelected) estilo = "bg-red-500/80 border-red-400 text-white";
                    else estilo = "bg-white/5 border-white/10 text-white/30";
                  }
                  return (
                    <button key={idx} onClick={() => handleResponder(idx)}
                      className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-left border transition-all ${estilo}`}>
                      <span className="font-black mr-2">{['A','B','C','D'][idx]}.</span>{op}
                    </button>
                  );
                })}
              </div>

              {/* Retroalimentación */}
              {mapaSelected !== null && (
                <div>
                  <div className={`rounded-xl p-3 mb-4 text-xs font-semibold leading-relaxed ${mapaSelected === paradas[mapaParada].correcta ? 'bg-green-500/20 text-green-300' : 'bg-amber-500/20 text-amber-300'}`}>
                    {mapaSelected === paradas[mapaParada].correcta ? '✅ ¡Correcto! ' : '⚠️ ¡Casi! '}
                    {paradas[mapaParada].dato}
                  </div>
                  <button onClick={handleAvanzar}
                    className="w-full bg-[#e2231a] text-white py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#b31b14] transition-colors shadow-lg">
                    {mapaParada + 1 >= paradas.length ? '🏁 Ver resultados' : '¡Avanzar! →'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Botón volver */}
        <div className="z-10 text-center mt-1">
          <button onClick={() => setView('modules')} className="text-white/40 text-xs hover:text-white underline">
            ← Volver al menú
          </button>
        </div>
      </div>
    );
  }

  // --- MÓDULO 2: CÓDIGO DE ÉTICA - ÍNDICE ---
if (view === 'codigoetica') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="grid grid-cols-3 items-center z-10 mb-6">
        <img src={logoCaja} alt="Caja Huastecas" className="h-14" />
        <div></div>
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none justify-self-end">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-8">
        <div className="bg-[#e2231a] text-white px-8 py-2.5 rounded-md font-black text-sm tracking-wide shadow-md uppercase">
          MODULO 1 CÓDIGO DE ÉTICA
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-start gap-6 z-10">
        <div className="bg-[#f7c9cd] rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-white/20">
          <div className="bg-[#f0a3a6] text-center py-2.5 font-black text-[#142850] text-sm uppercase tracking-wide">
            CONTENIDOS:
          </div>
          <div className="p-6 grid grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-[#142850] font-semibold leading-relaxed">
            <div>
              <p className="font-bold">1. Objetivo</p>
              <p className="font-bold">2. Definiciones</p>
              <p className="font-bold">3. Normas</p>
              <p className="ml-3">3.1. El respeto de las personas</p>
              <p className="ml-3">3.2. El respeto a la verdad</p>
              <p className="ml-3">3.3. Conflicto de intereses</p>
              <p className="ml-3">3.4. Secreto industrial</p>
              <p className="ml-3">3.5. Información privilegiada</p>
              <p className="ml-3">3.6. Manejo de información</p>
              <p className="ml-3">3.7. Ética en el cumplimiento de responsabilidades</p>
              <p className="ml-3">3.8. Uso de los activos y servicios de la cooperativa</p>
            </div>
            <div>
              <p className="font-bold">3.9. Política de integridad de la cooperativa</p>
              <p className="font-bold">3.10. Relaciones</p>
              <p className="font-bold">3.11. Ambiente laboral</p>
              <p className="font-bold">3.12. Ética en las labores de promoción y publicidad de productos y de educación financiera</p>
              <p className="font-bold">3.13.</p>
              <p className="font-bold">3.14. Sanciones a rescisión de las relaciones laborales</p>
              <p className="font-bold">3.15. Difusión, cumplimiento y administración del presente código</p>
            </div>
          </div>
        </div>

        <button onClick={() => setView('codigoeticaobjetivo')} className="bg-[#e2231a] text-white px-16 py-3 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl hover:bg-[#b31b14] transition-colors">
          Comenzar
        </button>
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-30 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-6">
        <button onClick={() => setView('modules')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
        <button onClick={() => setView('codigoeticaobjetivo')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}

// --- MÓDULO 2: CÓDIGO DE ÉTICA - OBJETIVO ---
if (view === 'codigoeticaobjetivo') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#a8d4f0] via-[#5ba3d9] to-[#1a6aaa] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#142850] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          OBJETIVO
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4 z-10 max-w-3xl mx-auto w-full">
        {/* ¿Por qué existe este código? */}
        <div className="bg-white/40 rounded-xl overflow-hidden border border-white/40 shadow-md">
          <div className="bg-[#142850] text-center py-2 font-black text-white text-xs uppercase tracking-widest">
            ¿Por qué existe este código?
          </div>
          <div className="p-4 text-[#142850] text-[11px] leading-relaxed text-justify space-y-2">
            <p>La imagen y el prestigio de Caja Popular Las Huastecas se construyen con las acciones de cada persona que forma parte de ella. Tú eres parte de esa desde hoy.</p>
            <p>La confianza es el valor más importante de esta cooperativa. Para cultivarla, todos trabajamos con honestidad, cumplimos las leyes que nos aplican y actuamos correctamente en cada situación, guiándonos siempre por la ética.</p>
          </div>
        </div>

        {/* Dos columnas */}
        <div className="grid grid-cols-2 gap-4">
          {/* ¿Qué es el Código de Ética? */}
          <div className="bg-white/40 rounded-xl overflow-hidden border border-white/40 shadow-md">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-[10px] uppercase tracking-widest">
              ¿Qué es el Código de Ética?
            </div>
            <div className="p-3 text-[#142850] text-[10px] leading-relaxed">
              <p className="mb-2">Es la guía de comportamiento de Caja Popular Las Huastecas. Define los valores que todos debemos vivir día a día:</p>
              <ul className="list-disc list-inside space-y-0.5 mb-2">
                <li>Honestidad</li>
                <li>Lealtad</li>
                <li>Integridad</li>
                <li>Responsabilidad</li>
                <li>Confidencialidad</li>
                <li>Compromiso social</li>
              </ul>
              <p>Este código aplica para todos: directivos, socios colaboradores y empleados. También esperamos que quienes tienen algún vínculo con la cooperativa la conozcan y lo respeten.</p>
            </div>
          </div>

          {/* ¿Cómo usarlo? */}
          <div className="bg-white/40 rounded-xl overflow-hidden border border-white/40 shadow-md">
            <div className="bg-[#142850] text-center py-2 font-black text-white text-[10px] uppercase tracking-widest">
              ¿Cómo usarlo?
            </div>
            <div className="p-3 text-[#142850] text-[10px] leading-relaxed">
              <p className="mb-2">El código no puede anticipar todas las situaciones que te encontrarán, y no pretende hacerlo. Lo que sí hace es darte cinco referencias claras para tomar buenas decisiones:</p>
              <ol className="list-decimal list-inside space-y-0.5">
                <li>Respeto a las personas</li>
                <li>Respeto a la verdad</li>
                <li>Respeto al bien común</li>
                <li>Respeto a las leyes y reglamentos</li>
                <li>Respeto a la organización</li>
              </ol>
              <p className="mt-2">Cuando no sepas cómo actuar ante algo, vuelve a estos cinco puntos. Ellas te orientarán.</p>
            </div>
          </div>
        </div>

        {/* Tu compromiso */}
        <div className="bg-[#142850]/80 rounded-xl p-4 border border-white/30 shadow-md">
          <p className="text-white text-center font-black text-xs uppercase tracking-widest mb-2">Tu compromiso</p>
          <p className="text-white/90 text-[11px] leading-relaxed text-center">
            Este código funciona solo si cada persona lo hace suya. No son textos más, es una guía para usar. Como parte del equipo de Las Huastecas, te pedimos que la conozcas, lo apliques y lo compartas con quienes te rodean.
          </p>
        </div>
      </div>

      {/* Logo centrado abajo */}
      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-40 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="#1a6aaa" opacity="0.4" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="#142850" opacity="0.3" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('codigoetica')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
      <button onClick={() => setView('codigoeticadefiniciones')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}
// --- MÓDULO 2: CÓDIGO DE ÉTICA - DEFINICIONES ---
if (view === 'codigoeticadefiniciones') {
  const terminos = [
    { num: 1, titulo: "Activos y servicios de la cooperativa", texto: "Son todos los bienes, suministros y servicios que Las Huastecas pone a tu disposición para que puedas hacer tu trabajo. Úsalos con responsabilidad y solo para los fines de la cooperativa." },
    { num: 2, titulo: "Comisión (CNBV)", texto: "Se refiere a la Comisión Nacional Bancaria y de Valores, el organismo que nos regula." },
    { num: 3, titulo: "Conflicto de intereses", texto: "Ocurre cuando tus intereses personales, o los de tus familiares y amigos, pueden influir en las decisiones que tomas dentro de la cooperativa. Si en algún momento sientes que estás en esa situación, lo más importante es reconocerla y reportarlo." },
    { num: 4, titulo: "Corrupción", texto: "Es usar el poder de tu posición para beneficiarte tú o a alguien más de forma indebida. Incluye situaciones como sobornos, nepotismo, tráfico de influencias, extorsión o mal uso de información privilegiada. Ninguna de estas conductas tiene cabida en Las Huastecas." },
    { num: 5, titulo: "Directivos", texto: "Son las personas que ocupan cargos en los Consejos de Administración y Vigilancia, elegidos por la Asamblea General de Socios." },
    { num: 6, titulo: "Empleados", texto: "Eres empleada si trabajas en la cooperativa a través de un contrato laboral, pero no eres socia de la misma. Si acabas de ingresar, probablemente este es tu caso." },
    { num: 7, titulo: "Entidad pública", texto: "Es cualquier institución del gobierno, ya sea federal, estatal o municipal. Esto incluye poderes del Estado, organismos autónomos, empresas productivas del gobierno y fideicomisos públicos, entre otras." },
    { num: 8, titulo: "Ética", texto: "Viene del griego ethos, que significa carácter o costumbre. En la práctica, es la forma en que actuamos y nos comportamos con los demás." },
    { num: 9, titulo: "Funcionario o servidor público", texto: "Es cualquier persona que trabaja dentro de la estructura del gobierno mexicano. Esto incluye empleados de instituciones públicas, funcionarios electos, dirigentes de partidos políticos, candidatos a cargos públicos y empleados de organismos internacionales como la ONU, el FMI o la OMS, entre otras." },
    { num: 10, titulo: "Información confidencial", texto: "Es la información que no debe salir de la cooperativa, ni compartirse internamente con quienes no la necesitan. Divulgarla sin autorización puede perjudicar a Los Huastecas o dar ventajas indebidas a la competencia." },
    { num: 11, titulo: "Información industrial", texto: "Se refiere a los productos, servicios, procesos y métodos que usa la cooperativa. Es parte de lo que nos hace funcionar y debe protegerse." },
    { num: 12, titulo: "Información privilegiada", texto: "Es aquello a lo que solo tienen acceso ciertas personas por su rol o función. Usarla para obtener un beneficio personal o para terceros está estrictamente prohibido." },
    { num: 13, titulo: "Información pública", texto: "Es la que la cooperativa ha decidido compartir oficialmente con medios de comunicación o entidades externas. Solo es pública si viene de los canales autorizados." },
    { num: 14, titulo: "La Cooperativa", texto: "Cuando leas 'La Cooperativa' en cualquier documento, se refiere a Caja Popular Las Huastecas S.C. de A.P. de R.L. de C.V." },
    { num: 15, titulo: "LGRA", texto: "Son las siglas de la Ley General de Responsabilidades Administrativas." },
    { num: 16, titulo: "Particulares", texto: "Son personas físicas o morales que no pertenecen, no trabajan ni representan a ninguna entidad pública." },
    { num: 17, titulo: "Personal de la cooperativa", texto: "Somos todos: tanto los Socios Colaboradores como los Empleados." },
    { num: 18, titulo: "Relaciones afectivas", texto: "Se consideran relaciones afectivas el noviazgo, el matrimonio, el concubinato o tener hijos en común." },
    { num: 19, titulo: "Secreto industrial", texto: "Es el conocimiento técnico o de procesos que la cooperativa mantiene reservada por su valor competitivo. No debe compartirse con nadie fuera de quien esté autorizado." },
    { num: 20, titulo: "Socios colaboradores", texto: "Son quienes, además de trabajar en la cooperativa mediante un contrato laboral, también son socios de la misma por voluntad propia." },
    { num: 21, titulo: "Secretaría", texto: "Cuando se mencione 'la Secretaría', se refiere a la Secretaría de Hacienda y Crédito Público." },
    { num: 22, titulo: "Riesgo", texto: "Es la posibilidad de que algo amenace el logro de los objetivos de la cooperativa. Identificar riesgos a tiempo es responsabilidad de todos." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#a8d4f0] via-[#5ba3d9] to-[#1a6aaa] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#142850] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-3 z-10">
        <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          DEFINICIONES
        </div>
      </div>

      {/* Tuni con burbuja */}
      <div className="z-10 max-w-3xl mx-auto w-full flex justify-end items-start gap-2 mb-3">
        <div className="bg-white text-[#142850] text-[10px] font-bold leading-relaxed rounded-2xl shadow-xl p-3 max-w-[180px] text-center border border-blue-50">
          Esta sección es más complementaria, como un "Glosario"; presiona los íconos de libro 📖 para saber el significado de cada palabra.
        </div>
        <img src={tuniPointing} alt="Tuni" className="h-20 object-contain drop-shadow-xl flex-shrink-0" />
      </div>

      {/* Introducción */}
      <div className="z-10 max-w-3xl mx-auto w-full mb-3">
        <div className="bg-[#142850] text-white text-center py-1.5 rounded-t-xl font-black text-xs uppercase tracking-widest">
          Palabras que debes conocer
        </div>
        <div className="bg-white/40 rounded-b-xl p-3 text-[#142850] text-[10px] leading-relaxed text-center border border-white/40">
          Antes de entrar de lleno al Código de Ética, es importante que conozcas algunos términos que usamos dentro del módulo. No te los pedimos para memorizar, sino para que cuando los encuentres, sepas exactamente de qué se habla.
        </div>
      </div>

      {/* Lista de términos acordeón — solo texto */}
      <div className="z-10 max-w-3xl mx-auto w-full flex-1 overflow-y-auto pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {terminos.map((t, i) => {
            const abierto = definicionAbierta === i;
            return (
              <div key={i} className="rounded-xl overflow-hidden shadow-md border border-white/30">
                <button
                  onClick={() => toggleDefinicion(i)}
                  className="w-full flex items-center gap-2 px-3 py-2.5 bg-[#142850] hover:bg-[#1a3c5a] transition-colors text-left"
                >
                  <span className="text-base flex-shrink-0">📖</span>
                  <span className="text-white font-bold text-[10px] flex-1">{t.num}. {t.titulo}</span>
                  <span className="text-white/60 text-xs">{abierto ? '▲' : '▼'}</span>
                </button>

                {abierto && (
                  <div className="bg-white/90 p-3 text-[#142850] text-[10px] leading-relaxed text-justify">
                    {t.texto}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-28 opacity-40 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="#1a6aaa" opacity="0.4" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="#142850" opacity="0.3" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('codigoeticaobjetivo')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
        <button onClick={() => setView('normativas1')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}

// --- MÓDULO 2: 3. NORMATIVAS (3.1 Respeto de las personas + 3.2 Respeto de la verdad) ---
if (view === 'normativas1') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          3. Normativas
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4 space-y-5">

        {/* 3.1 EL RESPETO DE LAS PERSONAS */}
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg">
          <div className="bg-[#1a3c5a] inline-block px-4 py-1.5 rounded-md font-black text-white text-xs uppercase tracking-widest mb-4">
            3.1 El respeto de las personas
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-3">
              <p className="text-white/90 text-[11px] leading-relaxed text-justify">
                En Las Huastecas creemos que toda persona merece dignidad y respeto. Eso incluye a los socios, al público en general y a tus propios compañeros de trabajo.
              </p>
              <p className="text-white font-black text-[11px]">¿Qué significa esto en tu trabajo diario?</p>
              <p className="text-white/90 text-[11px] leading-relaxed text-justify">
                Cada vez que atiendas a alguien, ya sea un socio, un visitante o un compañero, debes hacerlo con base en estos criterios:
              </p>
              <ol className="text-white/90 text-[11px] leading-relaxed list-decimal list-inside space-y-1.5">
                <li>No discrimines por raza, sexo, estado civil, edad, estatus social, religión, orientación política o sexual, ni ninguna otra característica personal. Todos merecen el mismo trato.</li>
                <li>Responde de la forma más completa posible según las necesidades reales de cada persona. Escucha, entiende y actúa.</li>
                <li>Cada asunto que alguien te plantea importa. Trata a todos con respeto, cortesía y responsabilidad.</li>
                <li>Respeta siempre la libertad de elección de las personas, siempre que no afecte el interés general.</li>
                <li>Protege la privacidad y la confidencialidad de la información y operaciones de quienes confían en nosotros. El secreto profesional no es opcional, es parte de tu responsabilidad desde el primer día.</li>
                <li>Fomenta la autonomía, la igualdad y la solidaridad en tus relaciones de trabajo.</li>
              </ol>
            </div>
            <div className="space-y-3">
              <img src={respetoPersonasImg} alt="Respeto de las personas" className="w-full h-32 object-cover rounded-xl shadow-md" />
              <div className="bg-[#1a3c5a] rounded-xl p-3">
                <p className="text-white font-black text-[10px] uppercase mb-1">¿Qué pasa si no se cumple?</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Recursos Humanos, en conjunto con la Gerencia General, investigará los hechos. La sanción puede ir desde una amonestación por escrito, un acta administrativa, hasta la suspensión laboral.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3.2 EL RESPETO DE LA VERDAD */}
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg">
          <div className="bg-[#1a3c5a] inline-block px-4 py-1.5 rounded-md font-black text-white text-xs uppercase tracking-widest mb-4">
            3.2 El respeto de la verdad
          </div>

          <p className="text-white/90 text-[11px] leading-relaxed text-justify mb-4">
            La confianza que los socios y el público depositan en Las Huastecas depende de que todos actuemos con honestidad e integridad. Eso empieza desde antes de que inicies formalmente.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="bg-[#1a3c5a] rounded-xl p-3">
              <p className="text-white font-black text-[10px] uppercase mb-1">Al ingresar:</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Deberás presentar una carta de no inhabilitado que incluya tus actividades, fechas y datos relevantes de las instituciones financieras donde hayas trabajado antes.
              </p>
            </div>
            <div className="bg-[#1a3c5a] rounded-xl p-3">
              <p className="text-white font-black text-[10px] uppercase mb-1">En tu día a día:</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Si cometes un error, repórtalo. No lo ocultes. Admitirlo a tiempo permite encontrar soluciones, aprender y mejorar.
              </p>
            </div>
          </div>

          <p className="text-white font-black text-[11px] mb-2">
            Ocultar un error mediante información falsa o simulando que todo está bien tiene consecuencias:
          </p>
          <ol className="text-white/90 text-[11px] leading-relaxed list-decimal list-inside space-y-1 mb-3">
            <li><strong>Primera vez:</strong> amonestación por escrito con evidencia adjunta.</li>
            <li><strong>Reincidencia:</strong> acta administrativa.</li>
            <li><strong>Si la conducta no cambia:</strong> suspensión laboral.</li>
          </ol>
          <p className="text-white/70 text-[10px] italic">
            Esta decisión la toman en conjunto el Jefe de Departamento, el Jefe de Recursos Humanos y el Gerente General.
          </p>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('codigoeticadefiniciones')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
        <button onClick={() => setView('normativas2')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}

// --- MÓDULO 2: 3.3 CONFLICTO DE INTERESES ---
if (view === 'normativas2') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          3.3 Conflicto de intereses
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4">
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg space-y-4">

          <p className="text-white/90 text-[11px] leading-relaxed text-justify">
            Un conflicto de intereses ocurre cuando tus intereses personales, o los de alguien cercano a ti, pueden influir en las decisiones que tomas dentro de la cooperativa. Aquí te explicamos qué debes saber y cómo actuar.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 bg-[#1a3c5a] rounded-xl p-3">
              <p className="text-white font-black text-[10px] uppercase mb-1">Con proveedores, nunca aceptes:</p>
              <ul className="text-white/80 text-[10px] leading-relaxed list-disc list-inside space-y-0.5">
                <li>Dinero en efectivo</li>
                <li>Regalos de cumpleaños o días festivos</li>
                <li>Invitaciones a comidas o entretenimiento</li>
                <li>Descuentos personales que el proveedor no ofrece de forma general a sus clientes</li>
                <li>Préstamos u otros favores</li>
              </ul>
            </div>
            <img src={rechazarDineroImg} alt="Con proveedores, nunca aceptes" className="w-full h-28 md:h-full object-cover rounded-xl shadow-md" />
          </div>

          <div className="bg-[#1a3c5a] rounded-xl p-3">
            <p className="text-white font-black text-[10px] uppercase mb-1">En tu trabajo:</p>
            <ul className="text-white/80 text-[10px] leading-relaxed list-disc list-inside space-y-0.5">
              <li>Si trabajas de tiempo completo, no puedes tener un empleo externo que afecte tu desempeño aquí.</li>
              <li>No puedes tener actividades remuneradas con proveedores o entidades con las que trabaje la cooperativa.</li>
              <li>No uses el nombre, los contactos ni los socios de Las Huastecas para obtener beneficios personales.</li>
              <li>Si debes tomar una decisión que involucra a un familiar o a alguien con quien tengas un vínculo afectivo o económico, avisa a tu jefe inmediato. Él definirá si puedes intervenir o debes excusarte. Recursos Humanos quedará copiada para tu expediente.</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <p className="text-white font-black text-[10px] uppercase mb-1">Relaciones afectivas entre compañeros</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                Las relaciones afectivas entre directivos, socios colaboradores y empleados deben notificarse al departamento de Recursos Humanos. Esto se maneja con total respeto a tu privacidad y derechos.
              </p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-1">
                Dependiendo del caso, el Gerente General o el Consejo de Administración podrá determinar alguna de estas acciones:
              </p>
              <ul className="text-white/80 text-[10px] leading-relaxed list-disc list-inside space-y-0.5">
                <li>Cambio de sucursal o puesto, si alguno de los involucrados lo solicita.</li>
                <li>Rescisión de contrato.</li>
              </ul>
            </div>
            <img src={parejaTabletImg} alt="Relaciones afectivas entre compañeros" className="w-full h-28 md:h-full object-cover rounded-xl shadow-md" />
          </div>

          <div>
            <p className="text-white font-black text-[11px] mb-2">¿Qué hacer si detectas un posible conflicto de intereses?</p>
            <ol className="text-white/90 text-[11px] leading-relaxed list-decimal list-inside space-y-1.5">
              <li><strong>Pausa.</strong> Detén cualquier acción relacionada con el asunto mientras lo resuelves.</li>
              <li><strong>Reporta.</strong> Envía un correo a tu jefe inmediato describiendo con detalle la situación.</li>
              <li>
                <strong>Espera la resolución.</strong> Tu jefe, el Gerente General o el Consejo de Administración, según el caso, evaluarán la situación y decidirán entre:
                <ul className="list-disc list-inside ml-4 mt-1 space-y-0.5">
                  <li>Reasignar el asunto a otra compañera.</li>
                  <li>Que el jefe inmediato o de departamento tome el caso directamente.</li>
                  <li>Mantenerte en el asunto con facultades limitadas y supervisión cercana.</li>
                </ul>
              </li>
            </ol>
          </div>

          <div className="bg-[#1a3c5a] rounded-xl p-3">
            <p className="text-white font-black text-[10px] uppercase mb-1">¿Qué pasa si no se cumple?</p>
            <p className="text-white/80 text-[10px] leading-relaxed text-justify">
              Recursos Humanos y la Gerencia General investigarán los hechos. La sanción puede ir desde una amonestación por escrito, acta administrativa, suspensión laboral, hasta la rescisión del contrato.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('normativas1')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
        <button onClick={() => setView('normativas3')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}

// --- MÓDULO 2: 3.4 SECRETO INDUSTRIAL ---
if (view === 'normativas3') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          3.4 Secreto industrial
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4">
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg space-y-4">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <img src={firmaContratoImg} alt="Secreto industrial" className="w-full h-40 md:h-full object-cover rounded-xl shadow-md" />
            <div className="md:col-span-2 space-y-3">
              <p className="text-white/90 text-[11px] leading-relaxed text-justify">
                Dentro de la cooperativa manejarás información que es parte de cómo funcionamos y que no debe salir de aquí. Esto se llama información industrial, y está protegida porque representa una ventaja competitiva y, si se divulga, puede causarnos daño.
              </p>
              <div>
                <p className="text-white font-black text-[10px] uppercase mb-1">¿Qué entra en esta categoría?</p>
                <ul className="text-white/80 text-[10px] leading-relaxed list-disc list-inside space-y-0.5">
                  <li>Normas, políticas y procedimientos de trabajo</li>
                  <li>Planes y estrategias de comercialización</li>
                  <li>Equipos de proceso y de seguridad</li>
                  <li>Técnicos, métodos, procesos, sistemas y tecnología</li>
                  <li>Resultados de análisis y pruebas</li>
                  <li>Proyecciones y nuevos proyectos</li>
                  <li>Software propiedad de la cooperativa o con licencia de uso</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-1">¿Cómo debes manejarla?</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Con cuidado y discreción en todo momento. No la compartas fuera de la cooperativa ni con personas internas que no necesiten conocerla. El objetivo es protegerla de alteraciones y evitar que otras entidades obtengan ventajas indebidas.
              </p>
            </div>
            <div className="bg-[#1a3c5a] rounded-xl p-3 flex items-center">
              <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                Recuerda que al inicio de tu relación laboral firmaste un contrato de confidencialidad donde aceptaste estas obligaciones.
              </p>
            </div>
          </div>

          <div>
            <p className="text-white font-black text-[11px] mb-1">¿Qué dice la ley al respecto?</p>
            <p className="text-white/80 text-[10px] leading-relaxed mb-1">Tu obligación de guardar esta información está respaldada por:</p>
            <ul className="text-white/80 text-[10px] leading-relaxed list-disc list-inside space-y-0.5">
              <li>Ley Federal del Trabajo: artículo 47, fracción IX (causas de rescisión) y artículo 134, fracción XIII (obligaciones de los trabajadores)</li>
              <li>Ley de la Propiedad Industrial: artículo 82 (secreto industrial) y artículo 85 (obligación de guardar secretos industriales)</li>
              <li>Código Penal Federal: artículos 210 y 211 (revelación de secretos) y artículos 211 bis 1 al 7 (acceso ilícito a sistemas de información)</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('normativas2')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
        <button onClick={() => setView('normativas4')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}

// --- MÓDULO 2: 3.5 INFORMACIÓN PRIVILEGIADA ---
if (view === 'normativas4') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#a8d4f0] via-[#5ba3d9] to-[#1a6aaa] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#142850] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          3.5 Información privilegiada
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4">
        <div className="bg-[#0f2c52]/90 rounded-2xl p-5 border border-white/10 shadow-lg space-y-4">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-3">
              <p className="text-white/90 text-[11px] leading-relaxed text-justify">
                En el trabajo del día a día es posible que llegues a conocer información importante antes de que sea pública, ya sea porque participas en una decisión, estás involucrada en su implementación o simplemente la escuchas o ves por accidente. Esto se llama información privilegiada.
              </p>
              <div>
                <p className="text-white font-black text-[10px] uppercase mb-1">La obligación es clara:</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  No uses esa información para beneficiarte tú ni para favorecer a terceros. No importa cómo llegaste a conocerla.
                </p>
              </div>
            </div>
            <img src={topSecretImg} alt="Información privilegiada" className="w-full h-32 md:h-full object-cover rounded-xl shadow-md" />
          </div>

          <div>
            <p className="text-white font-black text-[10px] uppercase mb-1">¿Cómo protegerla?</p>
            <p className="text-white/80 text-[10px] leading-relaxed text-justify">
              Sigue todas las medidas de protección indicadas en el punto (3.4 Manejo de información: Reglas básicas para proteger información confidencial en tu día a día) a continuación en este módulo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-1">Si haces inversiones dentro de la cooperativa:</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Debes seguir los lineamientos, políticas y procedimientos que establezca la cooperativa para ella. No hay excepciones.
              </p>
            </div>
            <div className="bg-[#1a3c5a] rounded-xl p-3">
              <p className="text-white font-black text-[10px] uppercase mb-1">Por último</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Recuerda que al inicio de tu relación laboral firmaste el Contrato de Confidencialidad (COD: FGCPH-06-23-08), donde quedaron establecidas todas estas obligaciones.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('normativas3')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
        <button onClick={() => setView('normativas5')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}

// --- MÓDULO 2: 3.6 MANEJO DE INFORMACIÓN ---
if (view === 'normativas5') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          3.6 Manejo de información
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4">
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg space-y-5">

          <p className="text-white/90 text-[11px] leading-relaxed text-justify">
            Antes de ver los dispositivos, es importante que conozcas qué tipo de información existe en la cooperativa y cómo debes tratar cada una.
          </p>

          {/* Información confidencial */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              Información confidencial
            </div>
            <p className="text-white/80 text-[10px] leading-relaxed mb-2">
              Es la que no debe salir de la cooperativa ni compartirse con quien no la necesita. Incluye:
            </p>
            <div className="bg-[#1a3c5a] rounded-xl p-3">
              <ol className="text-white/90 text-[10px] leading-relaxed list-decimal list-inside grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                <li>Información industrial: normas, procesos, tecnología y software</li>
                <li>Información financiera: de la cooperativa, sus sucursales y operaciones</li>
                <li>Información de socios: situación socioeconómica, movimientos, créditos, saldos y afiliación</li>
                <li>Desempeño, compensaciones y gastos de directivos</li>
                <li>Datos financieros no publicados, proyecciones y presupuestos</li>
                <li>Políticas de sueldo y tabuladores</li>
                <li>Listas de socios, avales, cadeudores, referencias y proveedores</li>
                <li>Acuerdos y costos con proveedores</li>
                <li>Cualquier documento marcado explícitamente como confidencial por el Consejo de Administración</li>
              </ol>
            </div>
          </div>

          {/* Información pública / intercambio */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
                Información pública
              </div>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Es la que la cooperativa ha decidido compartir oficialmente con medios o entidades externas a través de sus canales autorizados. Por ejemplo: estados financieros periódicos e informes de resultados.
              </p>
            </div>
            <div>
              <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
                Información para intercambio con otras instituciones
              </div>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Son datos estadísticos que se comparten con organismos como la CNBV, FIRA, SHCP, Unidad de Inteligencia Financiera, CONDUSEF y Banco de México, entre otros, mediante convenios especiales.
              </p>
            </div>
          </div>

          {/* Quién puede acceder */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              ¿Quién puede acceder a información confidencial?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <p className="sm:col-span-2 text-white/80 text-[10px] leading-relaxed text-justify">
                Solo quienes la necesiten para hacer su trabajo. Tener acceso no significa que puedas compartirla con otros, aunque sean compañeros de la cooperativa.
              </p>
              <img src={oficinaConfidencialImg} alt="Quién puede acceder a información confidencial" className="w-full h-24 sm:h-full object-cover rounded-xl shadow-md" />
            </div>
          </div>

          {/* PIORPI */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              Sobre los reportes internos (Disposiciones PIORPI)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                  Si tienes acceso a reportes relacionados con los artículos 71 y 72 de la Ley para Regular las Actividades de las Sociedades Cooperativas de Ahorro y Préstamo, estás estrictamente prohibido de:
                </p>
                <ol className="text-white/90 text-[10px] leading-relaxed list-decimal list-inside space-y-0.5">
                  <li>Avisar a socios, usuarios o terceros que existe o se realizó algún reporte</li>
                  <li>Alertar sobre documentación relacionada con las Disposiciones PIORPI</li>
                  <li>Informar sobre la inclusión de alguien en la Lista de Personas Bloqueadas</li>
                  <li>Revelar la obligación de la cooperativa de entregar información a autoridades</li>
                </ol>
              </div>
              <div className="bg-[#1a3c5a] rounded-xl p-3 flex items-center">
                <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                  La única excepción es cuando la Secretaría de Hacienda, a través de la Comisión, u otra autoridad legalmente facultada lo solicite.
                </p>
              </div>
            </div>
          </div>

          {/* Reglas básicas */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              Reglas básicas para proteger información confidencial en tu día a día
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ol className="sm:col-span-2 text-white/90 text-[10px] leading-relaxed list-decimal list-inside space-y-1">
                <li>No dejes documentos confidenciales a la vista si alguien ajeno puede verlos</li>
                <li>No comentes con compañeros que tienes ciertos documentos si no les corresponde saberlo</li>
                <li>Guarda bajo llave los documentos confidenciales cuando te vayas de tu lugar de trabajo</li>
                <li>Bloquea tu equipo con contraseña cuando no estés frente a él</li>
                <li>No saques documentos confidenciales de las instalaciones sin autorización del Gerente General o el Consejo de Administración</li>
                <li>No fotocopies, escanees ni reproduzcas por ningún medio información confidencial sin la autorización correspondiente</li>
                <li>No hables de asuntos confidenciales en lugares públicos: pasillos, elevadores, baños, comedores o transporte</li>
                <li>No compartas asuntos de la cooperativa con personas externas, ni con compañeros que no necesiten conocerlos</li>
                <li>No divulgues información confidencial por ningún medio sin autorización expresa del Gerente General</li>
              </ol>
              <div className="flex flex-col gap-2">
                <img src={documentosLaptopImg} alt="Documentos confidenciales" className="w-full h-24 object-cover rounded-xl shadow-md" />
                <img src={fotocopiadoraImg} alt="No fotocopiar información confidencial" className="w-full h-24 object-cover rounded-xl shadow-md" />
              </div>
            </div>
          </div>

          {/* Si una autoridad te solicita información */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              Si una autoridad te solicita información
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <p className="sm:col-span-2 text-white/80 text-[10px] leading-relaxed text-justify">
                No la entregues directamente. Notifica de inmediato a tu jefe inmediato para que la canalice al área correspondiente, siguiendo los procedimientos internos y el contrato de confidencialidad (COD: FGCPH-06-23-08) que firmaste al ingresar.
              </p>
              <img src={hombrePuertaImg} alt="Si una autoridad te solicita información" className="w-full h-24 sm:h-full object-cover rounded-xl shadow-md" />
            </div>
          </div>

          {/* Tus dispositivos de trabajo */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              Tus dispositivos de trabajo
            </div>
            <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-3">
              Los equipos y dispositivos que la cooperativa pone a tu disposición son herramientas de trabajo. Aquí te decimos cómo cuidarlos:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
              <div className="bg-[#1a3c5a] rounded-xl p-3">
                <p className="text-white font-black text-[10px] uppercase mb-1">Contraseñas</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Guárdalas bien. No las compartas con nadie, ni por accidente. Esto aplica para tu equipo de cómputo, servidores y celular corporativo.
                </p>
              </div>
              <div className="bg-[#1a3c5a] rounded-xl p-3">
                <p className="text-white font-black text-[10px] uppercase mb-1">Al levantarte de tu lugar</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Deja tu computadora bloqueada. Aunque sea un momento, cualquier persona podría tener acceso a información que no le corresponde.
                </p>
              </div>
              <div className="bg-[#1a3c5a] rounded-xl p-3">
                <p className="text-white font-black text-[10px] uppercase mb-1">Información con externos</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Si necesitas compartir información con alguien fuera de la cooperativa, primero consulta las Normas para la Gestión de Activos (COD: NPAGCPH-08-00-01.)
                </p>
              </div>
              <div className="bg-[#1a3c5a] rounded-xl p-3">
                <p className="text-white font-black text-[10px] uppercase mb-1">Celular corporativo</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Si tienes un teléfono de línea corporativa, úsalo exclusivamente para asuntos de trabajo, conforme al Reglamento de uso de telefonía móvil (COD: NPRUPCH-06-00-13.) Evita cualquier uso que vaya contra los valores de la cooperativa o que ponga en riesgo información confidencial.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <img src={laptopGraficasImg} alt="Tus dispositivos de trabajo" className="sm:col-span-1 w-full h-28 object-cover rounded-xl shadow-md" />
              <div className="sm:col-span-2 bg-[#1a3c5a] rounded-xl p-3">
                <p className="text-white font-black text-[10px] uppercase mb-1">¿Qué pasa si no se cumple?</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Las sanciones pueden ir desde una amonestación verbal o escrita, acta administrativa, suspensión laboral, hasta la rescisión del contrato. Si la conducta constituye un delito contemplado en el Código Penal Federal, también procederán las denuncias correspondientes, conforme al numeral 3.14 más adelante en este módulo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('normativas4')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
        <button onClick={() => setView('normativas6')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}

// --- MÓDULO 2: 3.7 ÉTICA EN EL CUMPLIMIENTO DE RESPONSABILIDADES ---
if (view === 'normativas6') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center">
          3.7 Ética en el cumplimiento de responsabilidades
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4">
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg space-y-4">

          <p className="text-white/90 text-[11px] leading-relaxed text-justify">
            Trabajar con ética no se trata solo de no hacer el mal, sino de hacer bien lo que te corresponde, con cuidado, honestidad y responsabilidad. Aquí te explicamos qué esperamos de ti en el día a día.
          </p>

          {/* Base legal / Haz tu trabajo con probidad — tarjetas volteables */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { titulo: 'Base legal', imagen: baseLegalImg, texto: 'El desempeño ético de cada persona en Las Huastecas está respaldado por el Código Penal Federal vigente. También lo están las normas internas de la cooperativa y el contrato de confidencialidad que firmaste al ingresar.' },
              { titulo: 'Haz tu trabajo con probidad', imagen: probidadTrabajoImg, texto: 'Al ejercer tus funciones, debes actuar con honestidad y responsabilidad, tratando con respeto y cortesía a tus compañeros y a los socios de la Cooperativa.' }
            ].map((item, idx) => {
              const flipped = etica37Flipped[idx];
              return (
                <div
                  key={idx}
                  onClick={() => toggleEtica37Card(idx)}
                  className="cursor-pointer select-none"
                  style={{ perspective: '1200px', height: '150px' }}
                >
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: '100%',
                      transition: 'transform 0.6s',
                      transformStyle: 'preserve-3d',
                      transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                    }}
                  >
                    {/* Frente: imagen */}
                    <div
                      className="rounded-xl overflow-hidden shadow-lg border border-white/20"
                      style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}
                    >
                      <div className="relative h-full">
                        <img src={item.imagen} alt={item.titulo} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col items-center justify-end p-2">
                          <p className="text-white font-black text-[10px] uppercase text-center">{item.titulo}</p>
                          <span className="text-white/80 text-[9px] font-bold uppercase tracking-widest bg-black/40 px-2 py-0.5 rounded-full mt-1">
                            Toca para ver más
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Reverso: texto */}
                    <div
                      className="rounded-xl shadow-lg border border-white/20 bg-[#1a3c5a]"
                      style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div className="h-full overflow-y-auto p-3">
                        <p className="text-white font-black text-[10px] uppercase mb-1">{item.titulo}</p>
                        <p className="text-white/90 text-[10px] leading-relaxed text-justify">{item.texto}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Información para intercambio con otras instituciones */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              Información para intercambio con otras instituciones
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <p className="text-white/90 text-[10px] leading-relaxed mb-1">Está prohibido cualquier forma de sabotaje hacia otros, como:</p>
                <ul className="text-white/80 text-[10px] leading-relaxed list-disc list-inside space-y-0.5">
                  <li>Bloquear o interrumpir sus actividades</li>
                  <li>Retener informes o documentos que se necesitan para trabajar</li>
                  <li>Generar información errónea para inducirlos a cometer errores</li>
                </ul>
              </div>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Si se detecta que incurres en estas conductas de forma repetida, la sanción puede ir desde amonestación verbal hasta acta administrativa, según lo determine Recursos Humanos con el visto bueno de la Gerencia General.
              </p>
            </div>
          </div>

          {/* Si detectas una conducta ilícita */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              Si detectas una conducta ilícita
            </div>
            <p className="text-white/90 text-[10px] leading-relaxed text-justify">
              Si observas algo que pueda considerarse un delito según el Código Penal Federal, repórtalo. Tu Jefe Inmediato y Recursos Humanos realizarán una investigación imparcial y presentarán los resultados al Gerente General, quien decidirá si se presenta una denuncia ante las autoridades. Aunque no se confirme un delito penal, si se detecta falta de probidad u honradez, se determinará la sanción correspondiente: amonestación escrita, acta administrativa, suspensión laboral o rescisión de contrato.
            </p>
          </div>

          {/* Áreas de cajas, bóveda y gerencias de atención al socio */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              Áreas de cajas, bóveda y gerencias de atención al socio
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-white/90 text-[10px] leading-relaxed text-justify mb-1">
                  En estas áreas aplican reglas especiales, conforme al numeral 8.14.5 de las Normas y Políticas de Cajas (COD: NPCJCPH-07-06-01):
                </p>
                <ul className="text-white/80 text-[10px] leading-relaxed list-disc list-inside space-y-0.5 mb-2">
                  <li>Queda prohibido usar el teléfono celular personal</li>
                  <li>Queda prohibido tener pertenencias personales en el área</li>
                </ul>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-1">
                  Estas restricciones existen para proteger la información de los socios.
                </p>
                <p className="text-white/60 text-[10px] italic">
                  La decisión la toman el Jefe de Departamento, el Jefe de Recursos Humanos y el Gerente General.
                </p>
              </div>
              <div>
                <p className="text-white font-black text-[10px] uppercase mb-1">Las sanciones por incumplimiento son:</p>
                <table className="w-full text-[10px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0d2340] text-white">
                      <th className="px-2 py-1.5 font-black uppercase">Situación</th>
                      <th className="px-2 py-1.5 font-black uppercase">Sanción</th>
                    </tr>
                  </thead>
                  <tbody className="text-white/90">
                    <tr className="border-b border-white/10"><td className="px-2 py-1.5">Primera vez</td><td className="px-2 py-1.5">Amonestación por correo electrónico con evidencia</td></tr>
                    <tr className="border-b border-white/10"><td className="px-2 py-1.5">Reincidencia</td><td className="px-2 py-1.5">Amonestación escrita</td></tr>
                    <tr><td className="px-2 py-1.5">Sin corrección</td><td className="px-2 py-1.5">Suspensión laboral</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* No abandones tu lugar de trabajo sin justificación */}
          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
              No abandones tu lugar de trabajo sin justificación
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-white/90 text-[10px] leading-relaxed text-justify mb-1">
                  Dependiendo de tu puesto, aplican las siguientes reglas:
                </p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-1">
                  <strong>Gerentes de sucursal:</strong> si necesitas salir durante la jornada, debes avisar al personal de cajas y confirmar que haya alguien presente físicamente en la sucursal. De lo contrario, necesitas autorización del Auxiliar Encargado de Cajas o del Jefe de Captación.
                </p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                  <strong>Auxiliares y cajeros:</strong> no puedes abandonar tu lugar sin una justificación válida, excepto en tu horario de alimentos.
                </p>
                <p className="text-white/60 text-[10px] italic">
                  La decisión la toman el Jefe de Departamento, el Jefe de Recursos Humanos y el Gerente General.
                </p>
              </div>
              <div>
                <p className="text-white font-black text-[10px] uppercase mb-1">Las sanciones por incumplimiento son:</p>
                <table className="w-full text-[10px] text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0d2340] text-white">
                      <th className="px-2 py-1.5 font-black uppercase">Situación</th>
                      <th className="px-2 py-1.5 font-black uppercase">Sanción</th>
                    </tr>
                  </thead>
                  <tbody className="text-white/90">
                    <tr className="border-b border-white/10"><td className="px-2 py-1.5">Primera vez</td><td className="px-2 py-1.5">Amonestación verbal</td></tr>
                    <tr className="border-b border-white/10"><td className="px-2 py-1.5">Primera reincidencia</td><td className="px-2 py-1.5">Amonestación por correo electrónico con evidencia</td></tr>
                    <tr className="border-b border-white/10"><td className="px-2 py-1.5">Segunda reincidencia</td><td className="px-2 py-1.5">Amonestación escrita</td></tr>
                    <tr><td className="px-2 py-1.5">Sin corrección</td><td className="px-2 py-1.5">Suspensión laboral</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('normativas5')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
        <button onClick={() => setView('normativas7')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}

// --- MÓDULO 2: 3.8 USO DE LOS ACTIVOS Y SERVICIOS DE LA COOPERATIVA ---
if (view === 'normativas7') {
  const noHacerActivos = [
    {
      titulo: 'No saques bienes de la cooperativa sin autorización.',
      imagen: autorizacionContratoImg,
      texto: 'Si necesitas llevarte algo asignado a ti, pide permiso a tu jefe inmediato. Si se trata de un bien diferente a una laptop, la situación debe informarse a la Gerencia General. De comprobarse sin autorización, la sanción va desde amonestación escrita y acta administrativa hasta suspensión laboral.'
    },
    {
      titulo: 'No uses activos que no te fueron asignados.',
      imagen: celularRedesImg,
      texto: 'Si necesitas equipo adicional, solicítalo siguiendo el Procedimiento para Control de Recursos Materiales (COD: PCPCHP-06-12).'
    },
    {
      titulo: 'No abuses de los recursos',
      imagen: bodegaCajasImg,
      texto: 'Están prohibidos el uso personal no autorizado de artículos de limpieza u otros suministros de la sucursal, el mal uso de vales de gasolina, la extracción de partes de vehículos como llantas para beneficio propio, solicitar reemplazo de refacciones para quedarse con las originales y usar vehículos de la cooperativa para asuntos personales. Estas conductas pueden derivar en acta administrativa, suspensión laboral o rescisión de contrato si se comprueba que el daño fue intencional.'
    },
    {
      titulo: 'No compres bienes de la cooperativa de forma directa',
      imagen: subastaImg,
      texto: 'Solo puedes adquirirlos a través de las subastas que emite el área de Contabilidad.'
    },
    {
      titulo: 'No uses internet para asuntos personales',
      imagen: laptopCafeImg,
      texto: 'La conexión está disponible exclusivamente para actividades laborales. No la compartas con otros dispositivos ni ingreses a plataformas no autorizadas. El incumplimiento se sanciona conforme al numeral 3.13 de este código.'
    },
    {
      titulo: 'Bienes donados o adquiridos por entidades subsidiadas',
      imagen: donacionBienesImg,
      texto: 'No puedes hacer uso personal de ellos. Si están bajo tu resguardo, debes mantener vigilancia constante sobre su estado y cuidado.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#a8d4f0] via-[#5ba3d9] to-[#1a6aaa] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#142850] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-[#142850] text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center">
          3.8 Uso de los activos y servicios de la cooperativa
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4">
        <div className="bg-[#0f2c52]/90 rounded-2xl p-5 border border-white/10 shadow-lg space-y-5">

          <p className="text-white/90 text-[11px] leading-relaxed text-justify">
            Todo lo que la cooperativa pone a tu disposición para trabajar, desde un vehículo hasta la conexión a internet, representa una inversión de la organización. Usarlos bien es parte de tu responsabilidad como integrante del equipo.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#1a3c5a] rounded-xl p-3">
              <p className="text-white font-black text-[10px] uppercase mb-1">Vehículos</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Si usas un vehículo de la cooperativa, hazlo conforme al Reglamento de Uso de Vehículos (COD: NPRUPCHP-06-00-07). Respeta los límites de velocidad, conduce con responsabilidad y recuerda que en ese momento representas a la cooperativa y sus valores ante la sociedad.
              </p>
            </div>
            <div className="bg-[#1a3c5a] rounded-xl p-3">
              <p className="text-white font-black text-[10px] uppercase mb-1">Cuidado general de los activos</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Trata los bienes que tienes a tu cargo con el mismo cuidado que darías a algo tuyo. Si por negligencia un activo resulta dañado gravemente, Recursos Humanos revisará los hechos y presentará los resultados a la Gerencia General, quien decidirá si debes cubrir el costo de la reparación, total o parcialmente, o si procede una sanción adicional.
              </p>
            </div>
          </div>

          <div>
            <div className="bg-[#1a3c5a] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-3">
              Lo que no puedes hacer con los activos
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {noHacerActivos.map((item, i) => {
                const flipped = activos38Flipped[i];
                return (
                  <div
                    key={i}
                    onClick={() => toggleActivos38Card(i)}
                    className="cursor-pointer select-none"
                    style={{ perspective: '1200px', height: '140px' }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        transition: 'transform 0.6s',
                        transformStyle: 'preserve-3d',
                        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                      }}
                    >
                      {/* Frente: imagen */}
                      <div
                        className="rounded-xl overflow-hidden shadow-lg border border-white/20"
                        style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}
                      >
                        <div className="relative h-full">
                          <img src={item.imagen} alt={item.titulo} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col items-center justify-end p-2 text-center">
                            <p className="text-white font-black text-[10px] uppercase">🛡️ {item.titulo}</p>
                            <span className="text-white/80 text-[9px] font-bold uppercase tracking-widest bg-black/40 px-2 py-0.5 rounded-full mt-1">
                              Toca para ver más
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Reverso: texto */}
                      <div
                        className="rounded-xl shadow-lg border border-white/20 bg-[#1a3c5a]"
                        style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                      >
                        <div className="h-full overflow-y-auto p-3">
                          <p className="text-white font-black text-[10px] uppercase mb-1">🛡️ {item.titulo}</p>
                          <p className="text-white/90 text-[10px] leading-relaxed text-justify">{item.texto}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-[#1a3c5a] rounded-xl p-3">
            <p className="text-white font-black text-[10px] uppercase mb-1">Dormitorios del corporativo</p>
            <p className="text-white/80 text-[10px] leading-relaxed text-justify">
              Su uso está regulado por el Reglamento para el Uso de Dormitorios del Corporativo (COD: NPRUPCHP-06-00-15). Cualquier conducta fuera de lo que establece ese documento se considera una falta a los valores de la cooperativa.
            </p>
          </div>

          <div className="bg-[#1a3c5a] rounded-xl p-3">
            <p className="text-white font-black text-[10px] uppercase mb-1">¿Qué pasa si no se cumple?</p>
            <p className="text-white/80 text-[10px] leading-relaxed text-justify">
              Las sanciones por mal uso de los activos pueden ir desde amonestación verbal o escrita, acta administrativa, suspensión laboral hasta rescisión de contrato. Si la conducta constituye un delito por abuso de confianza u otro tipificado en el Código Penal Federal, también procederán las denuncias correspondientes, conforme al numeral 3.14 de este código.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('normativas6')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
        <button onClick={() => setView('normativas8')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>
      </div>
    </div>
  );
}

// --- MÓDULO 2: 3.9 POLÍTICA DE INTEGRIDAD DE LA COOPERATIVA (rueda interactiva) ---
if (view === 'normativas8') {
  const integridadItems = [
    {
      titulo: 'Tráfico de influencias',
      parrafos: [
        'Está prohibido usar poder económico, político o de representación para influir de forma indebida en servidores públicos, socios, proveedores o cualquier tercero, ofreciendo algo a cambio de obtener una ventaja para ti o para la cooperativa.',
        'También está prohibido presionar a compañeros o socios para que participen en actividades políticas, religiosas o de activismo. Si tienes convicciones personales en este sentido, exprésalas fuera del horario laboral y de forma respetuosa, a título personal.'
      ]
    },
    {
      titulo: 'Registros e información',
      parrafos: [
        'Los libros, registros y cuentas deben reflejar con claridad y exactitud todas las operaciones de la cooperativa. Está prohibido falsear información, alterar registros, ocultar documentos o dificultar investigaciones de autoridades.',
        'Si una autoridad te solicita información o documentación, notifica de inmediato a tu jefe inmediato para que la canalice correctamente.'
      ]
    },
    {
      titulo: 'Donaciones y regalos',
      parrafos: [
        'Si un socio, proveedor o tercero te ofrece una invitación, regalo, hospedaje, alimentos u cualquier tipo de atención, declínalo e informa a tu jefe inmediato. Si algo llega por mensajería, entrégalo a Recursos Materiales para uso de la cooperativa. La cooperativa tampoco acepta donaciones que comprometan su integridad, imagen o que la vinculen a grupos políticos o sociales que puedan condicionar sus servicios.'
      ]
    },
    {
      titulo: 'Uso indebido de recursos públicos',
      parrafos: [
        'Si en algún momento manejas, recibes o administras recursos públicos de cualquier tipo, debes usarlos conforme al objetivo establecido, con total transparencia y rendición de cuentas. Omitir o no comprobar el destino de esos recursos también está prohibido.'
      ]
    },
    {
      titulo: 'Simulación de cumplimiento',
      parrafos: ['Está prohibido aparentar que cumples con los procesos cuando en realidad no lo estás haciendo, especialmente en:'],
      bullets: [
        'Cotejos de documentos que no se realizaron conforme al instructivo (COD: IGCPH-07-01-02).',
        'Visitas domiciliarias, verificaciones de actividad y domicilio, o cobranza judicial donde se detecte que no se acudió realmente al domicilio',
        'Documentar las mismas fotos de una verificación anterior, fotos descargadas de internet o enviadas por el socio, lo cual confirma que el ejecutivo financiero no realizó la visita',
        'Vulnerar el control interno o violar las prohibiciones del numeral 9.15 de las Normas y Políticas de Crédito (COD: NPRCPCH-07-09-01) para beneficiarte a ti mismo o a terceros'
      ]
    },
    {
      titulo: 'Lavado de dinero',
      parrafos: ['El lavado de dinero es un delito federal.', 'Está prohibido:'],
      bullets: [
        'Aceptar sobornos para no reportar sospechas de lavado de dinero o financiamiento al terrorismo',
        'Recibir dinero sin solicitar su origen cuando tienes obligación de hacerlo',
        'Ocultar la identidad de algún participante en transacciones',
        'No exigir los documentos requeridos por el Manual de Cumplimiento (COD: MLDC-PH-07-05)',
        'Documentar información falsa o aceptar documentos apócrifos a sabiendas'
      ]
    },
    {
      titulo: 'Colusión y participación ilícita',
      parrafos: [
        'No puedes participar en acuerdos con competidores para fijar precios, limitar el mercado o causar daño a entidades públicas o a la hacienda pública. Tampoco puedes realizar actos para obstaculizar o retrasar procedimientos administrativos federales, estatales o municipales, ni participar en ellos en nombre de la cooperativa cuando esta esté impedida o inhabilitada para hacerlo.'
      ]
    },
    {
      titulo: 'Corrupción, soborno y extorsión',
      parrafos: [
        'Queda completamente prohibido prometer, ofrecer o entregar cualquier beneficio indebido a servidores públicos, entidades públicas o particulares, ya sea directamente o a través de terceros, para obtener ventajas a favor de la cooperativa o de ti mismo.',
        'Tampoco puedes solicitar que te ofrezcan o entreguen algo de valor para saltarte, evadir o vulnerar lo establecido en el sistema de gestión de la cooperativa.',
        'Los pagos para agilizar trámites gubernamentales también están prohibidos, aunque el servidor público los solicite o aunque se consideren una práctica común.'
      ]
    }
  ];

  const integridadCentro = {
    titulo: 'Contratación de exservidores públicos',
    parrafos: [
      'Recursos Humanos debe asegurarse de no contratar a servidores o funcionarios públicos que posean información privilegiada obtenida en su cargo anterior y que pudiera representar una ventaja indebida para la cooperativa frente a sus competidores.'
    ]
  };

  const radio = 128;
  const anguloInicial = -67.5;
  const posiciones = integridadItems.map((_, i) => {
    const angDeg = anguloInicial + i * 45;
    const angRad = (angDeg * Math.PI) / 180;
    return {
      x: radio * Math.sin(angRad),
      y: -radio * Math.cos(angRad)
    };
  });

  const seleccionActual =
    integridadSeleccionado === 'centro'
      ? integridadCentro
      : integridadSeleccionado !== null
      ? integridadItems[integridadSeleccionado]
      : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-y-auto">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      {/* Tuni con mensaje de ayuda, arriba y más grande */}
      <div className="z-10 max-w-3xl mx-auto w-full flex justify-end items-start gap-2 mb-3">
        <button
          onClick={() => setTuniTipAbierto(v => !v)}
          className="bg-white text-[#142850] font-bold leading-relaxed rounded-2xl shadow-xl text-center border border-blue-50 transition-all"
          style={tuniTipAbierto ? { padding: '16px', maxWidth: '220px', fontSize: '11px' } : { padding: '10px 18px', fontSize: '16px' }}
        >
          {tuniTipAbierto
            ? 'Vas a notar que las letras resaltan al pasar el cursor. Da click en ellas y mira la información completa.'
            : '...!!'}
        </button>
        <img src={tuniPointing} alt="Tuni" className="h-32 md:h-40 object-contain drop-shadow-xl flex-shrink-0" />
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center">
          3.9 Política de integridad de la cooperativa
        </div>
      </div>

      <div className="z-10 max-w-3xl mx-auto w-full mb-3">
        <div className="bg-[#0f2c52]/80 rounded-2xl p-4 border border-white/10">
          <p className="text-white/90 text-[11px] leading-relaxed text-justify">
            Actuar con integridad significa proteger el prestigio de la cooperativa, respetar sus valores y contribuir a un ambiente laboral honesto, confiable y responsable. No es solo una obligación, es parte de lo que nos distingue como institución.
          </p>
        </div>
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-black/40 text-white px-5 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest">
          Lo que nunca está permitido:
        </div>
      </div>

      {/* Rueda interactiva */}
      <div className="flex justify-center z-10 mb-4">
        <div className="relative flex-shrink-0" style={{ width: '320px', height: '320px' }}>

          {/* Segmentos alrededor */}
          {integridadItems.map((item, i) => (
            <button
              key={i}
              onClick={() => setIntegridadSeleccionado(i)}
              className="absolute rounded-full bg-[#1a5c9e] hover:bg-[#1f6db8] border-2 border-white/20 shadow-lg flex items-center justify-center text-center p-2 transition-colors"
              style={{
                width: '98px',
                height: '98px',
                left: `calc(50% + ${posiciones[i].x}px)`,
                top: `calc(50% + ${posiciones[i].y}px)`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <span className="text-white font-black text-[8.5px] uppercase leading-tight">{item.titulo}</span>
            </button>
          ))}

          {/* Centro */}
          <button
            onClick={() => setIntegridadSeleccionado('centro')}
            className="absolute rounded-full bg-[#0d2340] hover:bg-[#123157] border-2 border-white/20 shadow-xl flex items-center justify-center text-center p-3"
            style={{
              width: '128px',
              height: '128px',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: seleccionActual ? 0 : 5
            }}
          >
            <span className="text-white font-black text-[9px] uppercase leading-tight">{integridadCentro.titulo}</span>
          </button>

          {/* Panel de información al centro, al dar click */}
          {seleccionActual && (
            <div
              className="absolute bg-[#eaf3fb] rounded-[32px] shadow-2xl p-5 overflow-y-auto"
              style={{
                width: '280px',
                maxHeight: '300px',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 10
              }}
            >
              <button
                onClick={() => setIntegridadSeleccionado(null)}
                className="absolute top-2 right-3 text-[#142850] text-lg font-black hover:scale-110 transition-transform"
              >
                ✕
              </button>
              <div className="bg-[#142850] inline-block px-3 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-3">
                {seleccionActual.titulo}
              </div>
              {seleccionActual.parrafos.map((p, idx) => (
                <p key={idx} className="text-[#142850] text-[10px] leading-relaxed text-justify mb-2">{p}</p>
              ))}
              {seleccionActual.bullets && (
                <ul className="text-[#142850] text-[10px] leading-relaxed list-disc list-inside space-y-1">
                  {seleccionActual.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Tu obligación de conocer este código */}
      <div className="z-10 max-w-4xl mx-auto w-full mb-3">
        <div className="bg-[#0f2c52]/80 rounded-2xl p-4 border border-white/10">
          <div className="bg-[#142850] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
            Tu obligación de conocer este código
          </div>
          <p className="text-white/90 text-[10px] leading-relaxed text-justify">
            Todos los directivos, socios colaboradores y empleados tienen la obligación de conocer y entender el Código de Ética. Si tienes alguna duda sobre alguna parte, repórtalo a tu jefe inmediato o al Oficial de Cumplimiento para que te lo expliquen.
          </p>
        </div>
      </div>

      {/* Cómo denunciar algo indebido */}
      <div className="z-10 max-w-4xl mx-auto w-full mb-3">
        <div className="bg-[#0f2c52]/80 rounded-2xl p-4 border border-white/10">
          <div className="bg-[#142850] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
            Cómo denunciar algo indebido
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-2">
              <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                Si detectas una conducta que va en contra del Código de Ética o de las normas internas, tienes la responsabilidad de reportarla. Puedes hacerlo a través de los canales de denuncia disponibles, los cuales garantizan tu anonimato y la confidencialidad de la información.
              </p>
              <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                Está estrictamente prohibido tomar represalias contra quien denuncia algo con base en hechos reales. Igualmente, las denuncias deben usarse con responsabilidad: las denuncias falsas también tienen consecuencias.
              </p>
              <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                Si alguien te presiona, intimida o coacciona para que no cumplas con tus funciones, repórtalo de inmediato al Oficial de Cumplimiento o a través de la línea de denuncia. Si tienes dudas sobre cómo hacerlo, contacta al área de Control Interno.
              </p>
            </div>
            <img src={manoAltoImg} alt="Cómo denunciar algo indebido" className="w-full h-32 sm:h-full object-cover rounded-xl shadow-md" />
          </div>
        </div>
      </div>

      {/* Sistemas de control y auditoría */}
      <div className="z-10 max-w-4xl mx-auto w-full mb-3">
        <div className="bg-[#0f2c52]/80 rounded-2xl p-4 border border-white/10">
          <div className="bg-[#142850] inline-block px-4 py-1 rounded-full font-black text-white text-[10px] uppercase tracking-widest mb-2">
            Sistemas de control y auditoría
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <img src={analisisGraficasImg} alt="Sistemas de control y auditoría" className="w-full h-32 sm:h-full object-cover rounded-xl shadow-md" />
            <div className="sm:col-span-2">
              <p className="text-white/90 text-[10px] leading-relaxed text-justify mb-1">
                La cooperativa cuenta con mecanismos permanentes para asegurar que todos actuemos con integridad. El Gerente General, el Oficial de Cumplimiento, el área de Auditoría Interna y la Contraloría son responsables de:
              </p>
              <ul className="text-white/80 text-[10px] leading-relaxed list-disc list-inside space-y-0.5">
                <li>Capacitar a todo el personal en el contenido de este código</li>
                <li>Difundir y explicar el código a todos los niveles de la organización</li>
                <li>Fomentar una cultura de cumplimiento normativo</li>
                <li>Identificar áreas con posibles conflictos de interés y establecer controles preventivos</li>
                <li>Supervisar cambios regulatorios y dar seguimiento a disposiciones de autoridades</li>
                <li>Mantener canales de comunicación claros para reportar problemas, dudas o sugerencias sin necesidad de seguir la línea de mando cuando la urgencia lo requiera</li>
                <li>Revisar la efectividad de los controles implementados para detectar y prevenir soborno, corrupción o incumplimientos</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Identificación de riesgos / ¿Qué pasa si no se cumple? — tarjetas volteables */}
      <div className="z-10 max-w-4xl mx-auto w-full mb-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          {
            titulo: 'Identificación de riesgos: todos somos responsables',
            imagen: riesgoDominosImg,
            texto: 'Si detectas un riesgo para la cooperativa, repórtalo de inmediato al área de Control Interno para que se tomen las medidas necesarias. Los responsables de los sistemas de gestión deben identificar riesgos de forma sistemática y objetiva, sin modificar documentos o controles para beneficiar a un grupo específico.\n\nLas metas y objetivos del Plan General de Operaciones no deben acompañarse de presiones excesivas que lleven a justificar conductas poco éticas. Esto aplica también para los incentivos y bonos que se acuerden.'
          },
          {
            titulo: '¿Qué pasa si no se cumple?',
            imagen: consultaJefeImg,
            texto: 'Las sanciones pueden ir desde amonestación verbal o escrita, acta administrativa, suspensión laboral hasta rescisión de contrato. Si la conducta constituye un delito tipificado en el Código Penal Federal o en la Ley General de Responsabilidades Administrativas, también procederán las denuncias ante las autoridades competentes.'
          }
        ].map((item, idx) => {
          const flipped = integridadFlipped[idx];
          return (
            <div
              key={idx}
              onClick={() => toggleIntegridadCard(idx)}
              className="cursor-pointer select-none"
              style={{ perspective: '1200px', height: '210px' }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  transition: 'transform 0.6s',
                  transformStyle: 'preserve-3d',
                  transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}
              >
                {/* Frente: imagen */}
                <div
                  className="rounded-2xl overflow-hidden shadow-lg border border-white/20"
                  style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}
                >
                  <div className="relative h-full">
                    <img src={item.imagen} alt={item.titulo} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col items-center justify-end p-2 text-center">
                      <p className="text-white font-black text-[10px] uppercase">{item.titulo}</p>
                      <span className="text-white/80 text-[9px] font-bold uppercase tracking-widest bg-black/40 px-2 py-0.5 rounded-full mt-1">
                        Toca para ver más
                      </span>
                    </div>
                  </div>
                </div>

                {/* Reverso: texto */}
                <div
                  className="rounded-2xl shadow-lg border border-white/20 bg-[#0f2c52]"
                  style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <div className="h-full overflow-y-auto p-3">
                    <p className="text-white font-black text-[10px] uppercase mb-1">{item.titulo}</p>
                    <p className="text-white/90 text-[10px] leading-relaxed text-justify whitespace-pre-line">{item.texto}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center mt-2 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('normativas7')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&lt;</button>
<button onClick={() => setView('relaciones')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">&gt;</button>      </div>
    </div>
  );
}

// Datos de los 3 pilares (con imágenes, para el panel expandido)
  const pilaresInfo = [
    {
      titulo: 'INTEGRIDAD',
      texto: 'Ser íntegro significa actuar conforme a tus convicciones, sin importar las consecuencias. Las personas íntegras son congruentes entre lo que dicen y lo que hacen, no engañan ni se aprovechan de otros, y por eso ganan rápidamente el respeto de quienes las rodean.',
      imagenes: [integridad1Img, integridad2Img]
    },
    {
      titulo: 'TRANSPARENCIA',
      texto: 'La transparencia complementa a la integridad. Significa que las reglas son claras para todos y que se respetan sin excepción, generando confianza de que los riesgos y beneficios en cualquier asunto que emprendamos juntos son equitativos.',
      imagenes: [transparencia1Img]
    },
    {
      titulo: 'RECHAZO A LA CORRUPCIÓN',
      texto: 'No basta con ser íntegro y transparente. También se requiere el compromiso personal de rechazar la corrupción en todas sus formas, en cada interacción con socios, proveedores y autoridades.',
      imagenes: [rechazo1Img, rechazo2Img]
    }
  ];

  if (view === 'relaciones') {
    const pilarActivo = relacionSeleccionada !== null ? pilaresInfo[relacionSeleccionada] : null;

    return (
      <div className="min-h-screen bg-gradient-to-b from-[#6b9cc3] via-[#5489b5] to-[#2e6293] p-4 md:p-8 flex flex-col items-center relative font-sans text-white pb-20">

        {/* 1. ETIQUETA SUPERIOR */}
        <div className="bg-[#0b1c38] text-white px-8 py-2 rounded-md font-black text-xs md:text-sm tracking-widest uppercase shadow-md mb-3">
          3.10 RELACIONES
        </div>

        {/* 2. SUBTÍTULO */}
        <div className="bg-[#0b1c38] text-white px-6 py-2 rounded-md font-bold text-xs uppercase tracking-wider mb-5">
          CÓMO RELACIONARTE CON LOS DEMÁS
        </div>

        {/* 3. PÁRRAFO INTRODUCTORIO */}
        <div className="bg-[#0b1c38]/90 text-white/90 rounded-2xl p-5 max-w-4xl w-full text-center text-xs md:text-sm leading-relaxed mb-6 shadow-xl border border-white/10">
          Dentro de la empresa interactuamos con diferentes personas como: empleados, proveedores, otras instituciones financieras y autoridades. En cada una de estas relaciones hay principios que guían como debes actuar. Aquí te los explicamos:
        </div>

        {/* 4. BLOQUE INTERACTIVO DE LOS TRES PILARES */}
        <div className="bg-[#0b1c38] rounded-3xl p-6 max-w-4xl w-full relative mb-8 shadow-2xl border border-white/10">

          <div className="flex items-center gap-2 mb-4">
            <img src={tuniPointing} alt="Tuni" className="h-12 w-12 object-contain drop-shadow-lg" />
            <div className="bg-white text-black font-black px-3 py-1 rounded-2xl text-xs shadow-md">
              ¡¡!!
            </div>
          </div>

          <div className="text-center text-white font-black text-xs md:text-sm tracking-widest uppercase mb-6">
            LOS TRES PILARES DE TODA RELACIÓN
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
            {pilaresInfo.map((pilar, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setRelacionSeleccionada(relacionSeleccionada === idx ? null : idx)}
                className={`bg-[#cce3f7] text-[#0b1c38] rounded-2xl p-6 text-center font-black text-xs md:text-sm uppercase tracking-wider shadow-md transition-all hover:scale-105 border-4 ${
                  relacionSeleccionada === idx ? 'border-[#e2231a] bg-white' : 'border-transparent'
                }`}
              >
                {pilar.titulo}
              </button>
            ))}
          </div>

          {/* Panel expandido del pilar seleccionado, con fotos */}
          {pilarActivo && (
            <div className="bg-[#142850] rounded-2xl mt-4 border border-white/20 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between bg-[#0b1c38] px-5 py-3">
                <span className="font-black text-xs md:text-sm uppercase tracking-widest">{pilarActivo.titulo}</span>
                <button
                  onClick={() => setRelacionSeleccionada(null)}
                  className="text-white/70 hover:text-white text-lg font-black leading-none"
                >
                  ✕
                </button>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <p className="text-white/90 text-xs md:text-sm leading-relaxed text-justify">
                  {pilarActivo.texto}
                </p>
                <div className={`grid ${pilarActivo.imagenes.length > 1 ? 'grid-cols-2' : 'grid-cols-1'} gap-3`}>
                  {pilarActivo.imagenes.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={pilarActivo.titulo}
                      className="w-full h-32 md:h-40 object-cover rounded-xl shadow-lg border border-white/10"
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 5. CON LOS SOCIOS */}
        <div className="max-w-4xl w-full mb-6">
          <div className="bg-[#0b1c38] text-white px-8 py-2 rounded-t-xl font-black text-xs md:text-sm uppercase tracking-widest inline-block">
            CON LOS SOCIOS
          </div>

          <div className="bg-[#0b1c38] text-white rounded-b-2xl rounded-tr-2xl p-6 shadow-xl border border-white/10 mb-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 space-y-2 text-xs leading-relaxed">
                <p className="font-bold text-blue-200">Cuando atiendas a un socio, recuerda esto:</p>
                <ul className="list-disc pl-5 space-y-1 text-white/90">
                  <li>Ofrecer un trato respetuoso y honesto en toda ocasión.</li>
                  <li>Brindar los servicios con la máxima calidad, competencia y con apego a la normatividad interna y a la legislación laboral.</li>
                  <li>Un trato amable y un genuino interés por colaborar con nuestros socios te permitirá ganar y mantener su confianza.</li>
                  <li>Tu entusiasmo vital será determinante en la actitud para que puedas influir positivamente al momento de la prestación de los servicios.</li>
                </ul>
              </div>
              <img src={socios1Img} alt="Atención a socios" className="w-full h-44 object-cover rounded-xl shadow-lg border border-white/20" />
            </div>
          </div>

          <div className="bg-[#0b1c38] text-white rounded-2xl p-6 shadow-xl border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 space-y-3 text-xs leading-relaxed">
                <p className="font-bold text-blue-200">Al ofrecer productos o servicios nuevos debes:</p>
                <ul className="list-disc pl-5 space-y-1 text-white/90">
                  <li>Informar el costo total implicado que sea razonable y no sea un costo excesivo para la cooperativa.</li>
                  <li>Prever los posibles riesgos en la colocación de un producto o servicio.</li>
                  <li>Buscar siempre mejores prácticas en productos y de comercialización.</li>
                </ul>
                <p className="text-white/90 pt-2 border-t border-white/10">
                  <strong className="text-yellow-300">Trato igualitario:</strong> Todos los miembros de un mismo segmento de mercado deben recibir los mismos servicios. Nadie debe recibir un trato preferencial o vejatorio.
                </p>
              </div>
              <img src={socios2Img} alt="Asesoría de productos" className="w-full h-44 object-cover rounded-xl shadow-lg border border-white/20" />
            </div>
          </div>
        </div>

        {/* 6. CON OTRAS INSTITUCIONES FINANCIERAS */}
        <div className="max-w-4xl w-full mb-6">
          <div className="bg-[#0b1c38] text-white px-8 py-2 rounded-t-xl font-black text-xs md:text-sm uppercase tracking-widest inline-block">
            CON OTRAS INSTITUCIONES FINANCIERAS
          </div>
          <div className="bg-[#0b1c38] text-white rounded-b-2xl rounded-tr-2xl p-6 shadow-xl border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <img src={instituciones1Img} alt="Instituciones financieras" className="w-full h-48 object-cover rounded-xl shadow-lg border border-white/20" />
              <div className="md:col-span-2 space-y-3 text-xs leading-relaxed">
                <p className="text-white/90">
                  Cuando tengas contacto con personas de otras entidades, ya sea en reuniones físicas o virtuales, mantén siempre una actitud profesional que refleje los valores de la cooperativa.
                </p>
                <p className="font-bold text-blue-200">Evita hablar sobre:</p>
                <ul className="list-disc pl-5 space-y-1 text-white/90">
                  <li>Estrategias, proyectos o tarifas de la cooperativa.</li>
                  <li>Posibles acuerdos de reparto de territorio o clientes.</li>
                </ul>
                <p className="text-white/80 italic text-[11px] pt-1 border-t border-white/10">
                  Sobre la competencia: Competimos de forma leal, evitando comentarios maliciosos o difundir rumores falsos. No se debe obtener información confidencial de un competidor por medios indebidos.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 7. CON LOS PROVEEDORES */}
        <div className="max-w-4xl w-full mb-6">
          <div className="bg-[#0b1c38] text-white px-8 py-2 rounded-t-xl font-black text-xs md:text-sm uppercase tracking-widest inline-block">
            CON LOS PROVEEDORES
          </div>
          <div className="bg-[#0b1c38] text-white rounded-b-2xl rounded-tr-2xl p-6 shadow-xl border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 space-y-2 text-xs leading-relaxed">
                <ul className="list-disc pl-5 space-y-2 text-white/90">
                  <li>Exige a nuestros socios equidad y honestidad en todo momento.</li>
                  <li>La cooperativa considera como proveedores a quienes comparten sus mismos valores y tienen reputación de integridad.</li>
                  <li>Las compras se realizan mediante procesos transparentes y homogéneos, conforme al Reglamento de Compras y Contrataciones.</li>
                  <li>No aceptarás beneficiarte o beneficiar de un proveedor con otro propósito ni con presiones ajenas a la cooperativa.</li>
                </ul>
              </div>
              <img src={proveedores1Img} alt="Relación con proveedores" className="w-full h-44 object-cover rounded-xl shadow-lg border border-white/20" />
            </div>
          </div>
        </div>

        {/* 8. CON LAS AUTORIDADES */}
        <div className="max-w-4xl w-full mb-8">
          <div className="bg-[#0b1c38] text-white px-8 py-2 rounded-t-xl font-black text-xs md:text-sm uppercase tracking-widest inline-block">
            CON LAS AUTORIDADES
          </div>
          <div className="bg-[#0b1c38] text-white rounded-b-2xl rounded-tr-2xl p-6 shadow-xl border border-white/10">
            <div className="space-y-3 text-xs leading-relaxed mb-4">
              <ul className="list-disc pl-5 space-y-2 text-white/90">
                <li>Colabora en todo momento con las autoridades competentes con amabilidad y respeto.</li>
                <li>Atiende con oportunidad sus requerimientos e insumos de acuerdo a los plazos que la ley permite.</li>
                <li>Entrega a la dirección para la autorización o la persona encargada de algún tema, la atención a la labor de los auditores de forma expedita y en forma directa.</li>
                <li>Coopera abiertamente si te solicitan en inspecciones, citas o diligencias, realiza las referencias con congruencia veraz.</li>
              </ul>
            </div>
            <img src={autoridades1Img} alt="Atención a autoridades" className="w-full h-40 max-w-lg mx-auto object-cover rounded-xl shadow-lg border border-white/20" />
          </div>
        </div>

        {/* NAVEGACIÓN INFERIOR */}
        <div className="flex justify-between items-center max-w-4xl w-full z-10 mt-4">
          <button
  type="button"
  onClick={() => setView('ambientelaboral')}
  className="text-[#e2231a] text-4xl font-black hover:scale-125 transition-transform"
>
  &gt;
</button>

          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />

          <button
            type="button"
            onClick={() => setView('ambientelaboral')}
            className="text-[#e2231a] text-4xl font-black hover:scale-125 transition-transform"
          >
            &gt;
          </button>
        </div>

      </div>
    );
  }

// --- 3.11 AMBIENTE LABORAL ---
  if (view === 'ambientelaboral') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#a8d4f0] via-[#5ba3d9] to-[#1a6aaa] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-40 h-40 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Header */}
        <div className="flex justify-end z-10 mb-2">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-[#142850] text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        {/* Título */}
        <div className="flex justify-center mb-4 z-10">
          <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
            3.11 AMBIENTE LABORAL
          </div>
        </div>

        <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4 space-y-4">

          {/* Introducción */}
          <div className="bg-white/95 rounded-2xl p-4 border border-[#5c92c1]/30 shadow-lg">
            <p className="text-[#142850] text-[11px] leading-relaxed text-justify font-semibold">
              En Los Huastecas creemos que un buen ambiente de trabajo no es un lujo, es una condición necesaria para que las cosas funcionen bien y para que cada persona cuide de la mejor de sí. Las relaciones armoniosas y el respeto mutuo son la base de todo lo que hacemos juntos. Cuando dejas de conocerse de manera moderada, esa disciplina se comunica o se bloquea, la energía del equipo se dispersa y la productividad baja. Por eso, todas somos responsables de cuidar el ambiente en el que trabajamos.
            </p>
          </div>

          {/* Autoridad: cómo debe ejercerse */}
          <div className="bg-white/95 rounded-2xl p-5 border border-[#5c92c1]/30 shadow-lg">
            <div className="bg-white border border-[#142850] inline-block px-4 py-1.5 rounded-md font-black text-[#142850] text-xs uppercase tracking-widest mb-4">
              Autoridad: cómo debe ejercerse
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-3">
                <p className="text-[#142850] text-[11px] leading-relaxed text-justify">
                  La autoridad que tienen los gerentes y jefes de departamento es una herramienta para lograr resultados, no un privilegio personal. Un buen líder:
                </p>
                <ul className="text-[#142850] text-[11px] leading-relaxed list-disc list-inside space-y-1">
                  <li>Le da a su equipo lo que necesita para hacer bien su trabajo</li>
                  <li>Exige lo que corresponde a cada puesto, con objetividad</li>
                  <li>Reconoce a quien lo merece y corrige a quien lo necesita</li>
                  <li>Es consistente: no sanciona según preferencias personales</li>
                </ul>
              </div>
              <img src={ambienteAutoridadImg} alt="Autoridad: cómo debe ejercerse" className="w-full h-32 md:h-full object-cover rounded-xl shadow-md" />
            </div>
          </div>

          {/* ¿Qué es abuso de autoridad? */}
          <div className="bg-white/95 rounded-2xl p-5 border border-[#5c92c1]/30 shadow-lg">
            <div className="bg-white border border-[#142850] inline-block px-4 py-1.5 rounded-md font-black text-[#142850] text-xs uppercase tracking-widest mb-4">
              ¿Qué es abuso de autoridad?
            </div>
            <p className="text-[#142850] text-[11px] leading-relaxed text-justify mb-3">
              Está abusando de su autoridad el gerente o jefe que presiona a sus colaboradores para obtener algo que va más allá de sus funciones. También lo está quien otorga promociones, aumentos, tareas preferentes o ventajas especiales a ciertos colaboradores a cambio de dinero, simpatía o favores.
            </p>
            <p className="text-[#142850] font-black text-[11px] leading-relaxed text-justify">
              Si vives o detectas una situación de este tipo, repórtala a Recursos Humanos o a la Gerencia General.
            </p>
          </div>

          {/* Comunicación dentro del equipo #1 */}
          <div className="bg-white/95 rounded-2xl p-5 border border-[#5c92c1]/30 shadow-lg">
            <div className="bg-white border border-[#142850] inline-block px-4 py-1.5 rounded-md font-black text-[#142850] text-xs uppercase tracking-widest mb-4">
              Comunicación dentro del equipo
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <img src={ambienteComunicacion1Img} alt="Comunicación dentro del equipo" className="w-full h-32 md:h-full object-cover rounded-xl shadow-md order-2 md:order-1" />
              <div className="md:col-span-2 order-1 md:order-2">
                <p className="text-[#142850] text-[11px] leading-relaxed text-justify mb-2">
                  Para que un equipo funcione bien, la comunicación debe tener tres características:
                </p>
                <ul className="text-[#142850] text-[11px] leading-relaxed space-y-1.5">
                  <li><strong>Veraz:</strong> habla de hechos, no de rumores. Si necesitas mencionar algo que no es del todo seguro, dilo claramente.</li>
                  <li><strong>Clara:</strong> asegúrate de que tus mensajes sean bien comprendidos. No tengas miedo de hacer preguntas para confirmar que todo quedó claro.</li>
                  <li><strong>Oportuna:</strong> un mensaje que llega tarde no le sirve a nadie. Procura que tu comunicación llegue a tiempo para que sea útil.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Acoso, hostigamiento y acoso sexual: tolerancia cero */}
          <div className="bg-white/95 rounded-2xl p-5 border border-[#5c92c1]/30 shadow-lg">
            <div className="bg-white border border-[#142850] inline-block px-4 py-1.5 rounded-md font-black text-[#142850] text-xs uppercase tracking-widest mb-4">
              Acoso, hostigamiento y acoso sexual: tolerancia cero
            </div>
            <p className="text-[#142850] text-[11px] leading-relaxed text-justify mb-4">
              La cooperativa está comprometida a ofrecer un lugar de trabajo libre de cualquier forma de acoso. <strong>Esto no es negociable.</strong>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#cce3f7] rounded-xl p-3 border border-white/60">
                  <div className="bg-white border border-[#142850] inline-block px-3 py-1 rounded-md font-black text-[#142850] text-[10px] uppercase mb-2">
                    Acoso sexual
                  </div>
                  <p className="text-[#142850] text-[10px] leading-relaxed text-justify">
                    Está completamente prohibido y condenado. Causa daño moral a quien lo vive y afecta la reputación de la cooperativa. Ante cualquier reporte, se realizará una investigación exhaustiva de los hechos.
                  </p>
                </div>
                <div className="bg-[#cce3f7] rounded-xl p-3 border border-white/60">
                  <div className="bg-white border border-[#142850] inline-block px-3 py-1 rounded-md font-black text-[#142850] text-[10px] uppercase mb-2">
                    Hostigamiento
                  </div>
                  <p className="text-[#142850] text-[10px] leading-relaxed text-justify">
                    También está prohibido. Nadie puede ser molestado por otros colaboradores por ningún nivel de razones de raza, color, sexo, edad, origen, creencias, preferencia sexual o capacidad física.
                  </p>
                </div>
              </div>
              <img src={ambienteAcosoImg} alt="Acoso, hostigamiento y acoso sexual" className="w-full h-32 md:h-full object-cover rounded-xl shadow-md" />
            </div>
          </div>

          {/* Comunicación dentro del equipo #2 (denuncia) */}
          <div className="bg-white/95 rounded-2xl p-5 border border-[#5c92c1]/30 shadow-lg">
            <div className="bg-white border border-[#142850] inline-block px-4 py-1.5 rounded-md font-black text-[#142850] text-xs uppercase tracking-widest mb-4">
              Comunicación dentro del equipo
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <img src={ambienteHostigamientoImg} alt="Cómo reportar" className="w-full h-32 md:h-full object-cover rounded-xl shadow-md" />
              <div className="md:col-span-2 space-y-2">
                <p className="text-[#142850] text-[11px] leading-relaxed text-justify">
                  Si te sientes acosada sexualmente u hostigada de cualquier forma, repórtalo a la Gerencia General y a Recursos Humanos. Aporta todas las evidencias que tengas, incluyendo testimonios de personas que puedan dar fe de los hechos. La Gerencia General iniciará una investigación de forma inmediata y presentará los resultados al Consejo de Administración para su resolución.
                </p>
                <p className="text-[#142850] text-[11px] leading-relaxed text-justify">
                  <strong>Importante:</strong> una denuncia sin fundamento y de mala fe puede tener consecuencias severas tanto para quien la promueva como para quienes hayan testificado falsamente, especialmente en casos de acoso sexual.
                </p>
              </div>
            </div>
          </div>

          {/* ¿Qué pasa si no se cumple? */}
          <div className="bg-[#cce3f7] rounded-2xl p-4 border border-white/60 shadow-lg">
            <div className="bg-white border border-[#142850] inline-block px-3 py-1 rounded-md font-black text-[#142850] text-[10px] uppercase mb-2">
              ¿Qué pasa si no se cumple?
            </div>
            <p className="text-[#142850] text-[10px] leading-relaxed text-justify">
              Las sanciones por faltas en este apartado pueden ir desde amonestación escrita, acta administrativa, suspensión laboral hasta rescisión de contrato, según lo determine Recursos Humanos en conjunto con la Gerencia General.
            </p>
          </div>
        </div>

        {/* Logo centrado abajo */}
        <div className="flex justify-center mt-4 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        {/* Flechas de navegación */}
        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('relaciones')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('promocionpublicidad')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- 3.12 ÉTICA EN LAS LABORES DE PROMOCIÓN Y PUBLICIDAD ---
  if (view === 'promocionpublicidad') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
        <div className="flex justify-end z-10 mb-2">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        <div className="flex justify-center mb-4 z-10">
          <div className="bg-white text-[#0d2340] px-8 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center max-w-2xl">
            3.12 ÉTICA EN LAS LABORES DE PROMOCIÓN Y PUBLICIDAD DE PRODUCTOS Y DE EDUCACIÓN FINANCIERA
          </div>
        </div>

        <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4 space-y-4">

          {/* Introducción */}
          <div className="bg-[#0f2c52]/80 rounded-2xl p-4 border border-white/10 shadow-lg">
            <p className="text-white/90 text-[11px] leading-relaxed text-justify">
              Cuando participas en actividades de promoción, publicidad o educación financiera, ya sea en eventos, redes sociales, reuniones con escuelas o cualquier espacio externo, estás representando a Caja Popular Las Huastecas. Lo que dices, cómo te comportas y cómo te expresas impacta directamente en la imagen de la institución.
            </p>
          </div>

          {/* En cualquier actividad de este tipo */}
          <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg">
            <div className="bg-[#1a3c5a] inline-block px-4 py-1.5 rounded-md font-black text-white text-xs uppercase tracking-widest mb-4">
              En cualquier actividad de este tipo, ten presente lo siguiente:
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ul className="md:col-span-2 text-white/90 text-[11px] leading-relaxed list-disc list-inside space-y-2">
                <li>Dirígete siempre con respeto y amabilidad a jóvenes, prospectos, socios, estudiantes, maestros, padres de familia y cualquier persona involucrada. Sin discriminación, sin prejuicios, sin trato desigual.</li>
                <li>Sé puntual en los eventos a los que te convoquen.</li>
                <li>En reuniones de seguimiento, expresa tus ideas correctamente y mantén un ambiente cordial, sin importar si estás hablando con promotores, maestros, niños o socios.</li>
                <li>Si participas en actividades relacionadas con la carrera de asesor financiera cooperativa, trata con respeto a los estudiantes-aprendices y a todas las personas involucradas en ese proceso.</li>
                <li>Comunícate de forma cordial con estudiantes, promotores y compañeros, tanto dentro como fuera de la cooperativa, evitando cualquier conducta que pueda dañar la reputación de la institución.</li>
                <li>Nunca mientas ni exageres al hablar de los productos y servicios que ofrece la cooperativa. La veracidad es obligatoria.</li>
              </ul>
              <div className="flex flex-col gap-3">
                <img src={promocionEventoImg} alt="Eventos de promoción" className="w-full h-24 object-cover rounded-xl shadow-md" />
                <img src={promocionAudienciaImg} alt="Reuniones y presentaciones" className="w-full h-24 object-cover rounded-xl shadow-md" />
              </div>
            </div>

            <img src={promocionSaludoImg} alt="Trato con respeto" className="w-full h-40 object-cover rounded-xl shadow-md mt-4" />
          </div>

          {/* En redes sociales y publicaciones digitales */}
          <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg">
            <div className="bg-[#1a3c5a] inline-block px-4 py-1.5 rounded-md font-black text-white text-xs uppercase tracking-widest mb-4">
              En redes sociales y publicaciones digitales:
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <img src={promocionCamaraImg} alt="Redes sociales y publicaciones digitales" className="w-full h-40 md:h-full object-cover rounded-xl shadow-md" />
              <div className="md:col-span-2">
                <p className="text-white/90 text-[11px] leading-relaxed text-justify mb-2">
                  Cuando publiques contenido relacionado con la cooperativa o sus productos y servicios, ya sea en redes sociales o en la página web, debes:
                </p>
                <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-inside space-y-1.5">
                  <li>Expresarte con respeto y evitar lenguaje discriminatorio, clasista o que refleje opiniones personales cuando estés representando a la cooperativa</li>
                  <li>Garantizar que la información sobre productos, servicios, términos y condiciones sea veraz y precisa</li>
                  <li>Evitar imágenes, textos, sonidos o gestos que no sean aptos, que puedan ofender al público o dañar la imagen de la cooperativa</li>
                </ul>
              </div>
            </div>
          </div>

          {/* ¿Qué pasa si no se cumple? */}
          <div className="bg-[#1a3c5a] rounded-2xl p-4 border border-white/10 shadow-lg">
            <p className="text-white font-black text-[10px] uppercase mb-1 text-center">¿Qué pasa si no se cumple?</p>
            <p className="text-white/80 text-[10px] leading-relaxed text-justify">
              Las sanciones van desde amonestación verbal o escrita, acta administrativa, suspensión laboral hasta rescisión de contrato. Si la conducta constituye un delito relacionado con agresiones o expresiones de odio o violencia tipificadas en el Código Penal Federal, también procederán las denuncias correspondientes.
            </p>
          </div>
        </div>

        <div className="flex justify-center mt-4 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('ambientelaboral')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('rescisioncontrato')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- 3.13 y 3.14: DIFUSIÓN/CUMPLIMIENTO Y RESCISIÓN DE CONTRATO ---
  if (view === 'rescisioncontrato') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
        <div className="flex justify-end z-10 mb-2">
          <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
        </div>

        <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4 space-y-4">

          {/* 3.13 TÍTULO */}
          <div className="flex justify-center mb-2">
            <div className="bg-white text-[#0d2340] px-8 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center max-w-2xl">
              3.13 DIFUSIÓN, CUMPLIMIENTO Y ADMINISTRACIÓN DEL PRESENTE CÓDIGO
            </div>
          </div>

          <div className="bg-[#0f2c52]/80 rounded-2xl p-4 border border-white/10 shadow-lg">
            <p className="text-white/90 text-[11px] leading-relaxed text-justify">
              El Departamento de Recursos Humanos es el área responsable de supervisar que todos los colaboradores conozcan y cumplan este Código de Ética. También es el área encargada de difundirlo entre el personal y los directivos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#1a3c5a] rounded-xl p-4">
              <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                Para los órganos de dirección, el Consejo de Vigilancia es quien vigila su cumplimiento, y tanto el Consejo de Administración como el de Vigilancia pueden verificar en cualquier momento que las disposiciones del código se estén respetando.
              </p>
            </div>
            <div className="bg-[#1a3c5a] rounded-xl p-4">
              <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                Cuando el Jefe de Recursos Humanos o el Encargado de Reclutamiento y Selección lo considere necesario, propondrá a la Gerencia General las actualizaciones pertinentes al código, las cuales se someterán a consideración y, en su caso, aprobación del Consejo de Administración.
              </p>
            </div>
          </div>

          {/* 3.14 TÍTULO */}
          <div className="flex justify-center mt-6 mb-2">
            <div className="bg-[#1a6aaa] text-white px-8 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center">
              3.14 CUÁNDO PUEDE RESCINDIRSE TU CONTRATO
            </div>
          </div>

          <p className="text-white/90 text-[11px] leading-relaxed text-center">
            La cooperativa puede rescindir la relación laboral en los siguientes casos:
          </p>

          {/* Por conductas que afecten a la cooperativa o a sus socios */}
          <div className="bg-[#0f2c52]/80 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <img src={rescisionContratoImg} alt="Por conductas que afecten a la cooperativa o a sus socios" className="w-full h-48 md:h-full object-cover" />
              <div className="p-4 flex flex-col justify-center">
                <div className="bg-[#1a3c5a] inline-block px-3 py-1 rounded-md font-black text-white text-[10px] uppercase tracking-widest mb-2">
                  Por conductas que afecten a la cooperativa o a sus socios
                </div>
                <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                  Si incurres en actividades que contravengan la normatividad aplicable a la cooperativa o que afecten negativamente sus intereses o los de sus socios, incluyendo los ya establecidos y mencionados en este código.
                </p>
              </div>
            </div>
          </div>

          {/* Por violaciones a la política de integridad */}
          <div className="bg-[#0f2c52]/80 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-4 flex flex-col justify-center order-2 md:order-1">
                <div className="bg-[#1a3c5a] inline-block px-3 py-1 rounded-md font-black text-white text-[10px] uppercase tracking-widest mb-2">
                  Por violaciones a la política de integridad
                </div>
                <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                  Si incurres en alguna de las conductas descritas en el apartado 3.9 (Política de Integridad) o en el apartado 3.11 (abuso de autoridad, actos de violencia, hostigamiento y acoso).
                </p>
              </div>
              <img src={rescisionViolacionesImg} alt="Por violaciones a la política de integridad" className="w-full h-48 md:h-full object-cover order-1 md:order-2" />
            </div>
          </div>

          {/* Por causas establecidas en la LFT */}
          <div className="bg-[#0f2c52]/80 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <img src={rescisionLftImg} alt="Por causas establecidas en la Ley Federal del Trabajo" className="w-full h-48 md:h-full object-cover" />
              <div className="p-4 flex flex-col justify-center">
                <div className="bg-[#1a3c5a] inline-block px-3 py-1 rounded-md font-black text-white text-[10px] uppercase tracking-widest mb-2">
                  Por causas establecidas en la Ley Federal del Trabajo
                </div>
                <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                  Si incurres en alguna de las causas señaladas en las fracciones II, III, IV, VIII, IX, XIV y XV del artículo 47, o en la fracción XI del artículo 135 de la Ley Federal del Trabajo.
                </p>
              </div>
            </div>
          </div>

          {/* ¿Cómo se decide si aplica rescisión o acta administrativa? */}
          <div className="bg-[#0f2c52]/80 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-4 flex flex-col justify-center order-2 md:order-1">
                <div className="bg-[#1a3c5a] inline-block px-3 py-1 rounded-md font-black text-white text-[10px] uppercase tracking-widest mb-2">
                  ¿Cómo se decide si aplica rescisión o acta administrativa?
                </div>
                <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                  Recursos Humanos evalúa la situación junto con el Jefe Inmediato del colaborador involucrado y el Gerente General, y entre los tres determinan el camino de acción.
                </p>
              </div>
              <img src={rescisionDecisionImg} alt="¿Cómo se decide si aplica rescisión o acta administrativa?" className="w-full h-48 md:h-full object-cover order-1 md:order-2" />
            </div>
          </div>

          {/* Situaciones no previstas en este código */}
          <div className="bg-[#0f2c52]/80 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <img src={rescisionNoprevistasImg} alt="Situaciones no previstas en este código" className="w-full h-48 md:h-full object-cover" />
              <div className="p-4 flex flex-col justify-center">
                <div className="bg-[#1a3c5a] inline-block px-3 py-1 rounded-md font-black text-white text-[10px] uppercase tracking-widest mb-2">
                  Situaciones no previstas en este código
                </div>
                <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                  Si detectas una conducta de algún compañero, directivo o socio colaborador que no esté contemplada en este código, pero que puede considerarse un delito según el Código Penal Federal, o que genere un daño económico, legal, operativo o reputacional a la cooperativa, tienes la obligación de reportarlo. Puedes hacerlo de forma presencial, por teléfono, correo electrónico o chat interno. A partir de ese reporte se designará a una instancia responsable de investigar y, dependiendo de los resultados, la sanción puede ir desde una llamada de atención hasta la rescisión del contrato. Si se confirma que es un delito, se presentará la denuncia correspondiente ante las autoridades.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-4 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('promocionpublicidad')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('evaluacionModulo2')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

// --- EVALUACIÓN MÓDULO 2 (CÓDIGO DE ÉTICA) ---
if (view === 'evaluacionModulo2') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e2231a] via-[#c9302c] to-[#f6c9c9] p-6 flex flex-col relative overflow-hidden">
      <div className="absolute top-0 left-0 w-48 h-48 opacity-30 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

      <svg className="absolute bottom-0 left-0 w-1/2 h-40 opacity-40 pointer-events-none" viewBox="0 0 400 150" preserveAspectRatio="none">
        <path d="M0,60 C80,20 160,100 240,50 C300,20 350,70 400,50" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M0,90 C80,50 160,130 240,80 C300,50 350,100 400,80" stroke="white" strokeWidth="1.5" fill="none" opacity="0.4" />
        <path d="M0,120 C80,80 160,150 240,110 C300,80 350,130 400,110" stroke="white" strokeWidth="1.5" fill="none" opacity="0.3" />
      </svg>

      <div className="flex justify-between items-center z-10 mb-6">
        <div></div>
        <img src={logoBlanco} alt="CHO Onboarding" className="h-10 object-contain" />
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white/30 backdrop-blur-sm text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase border border-white/40">
          EVALUACIÓN · MODULO 2
        </div>
      </div>

      <div className="flex-1 relative z-10 max-w-4xl mx-auto w-full">
        <button
          onClick={() => setInstruccionesAbiertas(v => !v)}
          className="w-full bg-white/40 hover:bg-white/50 transition-colors rounded-xl px-5 py-3 flex items-center gap-3 mb-2 shadow-md border border-white/50"
        >
          <span className={`text-[#7a1410] text-lg transition-transform ${instruccionesAbiertas ? 'rotate-180' : ''}`}>🔻</span>
          <span className="text-[#7a1410] font-black text-sm tracking-wide">INSTRUCCIONES</span>
        </button>

        {instruccionesAbiertas && (
          <div className="bg-white/60 rounded-xl p-4 mb-4 text-[#7a1410] text-xs leading-relaxed text-justify shadow-md border border-white/50">
            Lee cuidadosamente cada una de las preguntas y selecciona la respuesta que consideres correcta. Esta es la <strong>evaluación final</strong> del Módulo 2 e incluye todo lo visto a lo largo del Código de Ética. El formulario consta de 15 preguntas y necesitas <strong>al menos {PASS_THRESHOLD} aciertos</strong> para aprobar. Presiona el botón LINK para abrir el formulario aquí mismo; al terminar, presiona "Verificar mi resultado" para continuar.
          </div>
        )}

        <button
          onClick={() => setFormModalOpen(true)}
          className="w-full bg-[#e2231a] hover:bg-[#b31b14] transition-colors text-white rounded-xl px-6 py-4 flex items-center gap-3 mb-8 shadow-lg border-2 border-white/40 text-left"
        >
          <span className="font-black text-xs tracking-widest flex-shrink-0">LINK:</span>
          <span className="font-bold text-sm">Evaluacion modulo 2- Codigo de Ética</span>
        </button>

        <div className="max-w-sm">
          <div className="bg-white/40 rounded-xl px-5 py-3 flex items-center justify-between shadow-md border border-white/50">
            <span className="text-[#7a1410] font-black text-xs tracking-widest">RESULTADO:</span>
            <span
              className="text-white font-black text-sm px-6 py-1.5 rounded-lg shadow-inner flex items-center gap-2"
              style={{ background: resultadoReal?.found ? (resultadoReal.score >= PASS_THRESHOLD ? '#22c55e' : '#e2231a') : '#e2231a' }}
            >
              {resultadoReal?.found ? `${resultadoReal.score}/15` : '0'}
              <span className="text-[10px]">▾</span>
            </span>
          </div>
        </div>

        <div className="flex justify-end items-start gap-1 mt-6">
          <div className="bg-white text-[#142850] text-[11px] font-semibold leading-relaxed rounded-2xl rounded-br-none shadow-xl p-4 max-w-[220px] border border-blue-50">
            ¡Hola otra vez! Una vez más vamos a poner a prueba tus conocimientos. La dinámica será la misma siempre, y si lo necesitas, las instrucciones siempre estarán disponibles para ti. ¡Buena suerte!
          </div>
          <img
            src={tuniEvaluacionImg}
            alt="Tuni"
            className="h-40 md:h-52 object-contain drop-shadow-2xl flex-shrink-0"
          />
        </div>
      </div>

      <div className="flex justify-start items-center z-10 mt-4">
        <button onClick={() => setView('rescisioncontrato')} className="text-[#7a1410] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
      </div>

      {formModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: '90vh' }}>
            <div className="bg-[#7a1410] text-white px-5 py-3 flex items-center justify-between flex-shrink-0">
              <span className="font-black text-xs uppercase tracking-widest">Evaluación módulo 2</span>
              <button onClick={() => setFormModalOpen(false)} className="text-white text-xl leading-none hover:text-red-200">✕</button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <iframe
                src={GOOGLE_FORM_MODULO2_URL_PREFILLED}
                title="Evaluación módulo 2"
                width="100%"
                height="500"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
              >
                Cargando…
              </iframe>
            </div>

            <div className="p-4 border-t border-gray-200 flex-shrink-0 bg-gray-50">
              <button
                onClick={() => verificarResultado('modulo2')}
                disabled={verificando}
                className="w-full mb-3 py-3 rounded-2xl font-black uppercase tracking-widest text-sm shadow-md bg-[#142850] text-white hover:bg-[#0d1c38] transition-colors disabled:opacity-60"
              >
                {verificando ? 'Verificando…' : 'Ya respondí, verificar mi resultado'}
              </button>

              {resultadoReal && !resultadoReal.found && (
                <p className="text-center text-xs font-bold text-[#7a1410] mb-3">
                  {resultadoReal.error
                    ? 'No pudimos conectar con la verificación. Intenta de nuevo.'
                    : 'Aún no encontramos tu respuesta. ¿Ya enviaste el formulario? Espera unos segundos e inténtalo otra vez.'}
                </p>
              )}

              {resultadoReal?.found && (
                <p className={`text-center text-sm font-black mb-3 ${resultadoReal.score >= PASS_THRESHOLD ? 'text-green-600' : 'text-[#7a1410]'}`}>
                  {resultadoReal.score >= PASS_THRESHOLD
                    ? `✅ ¡Aprobado! Obtuviste ${resultadoReal.score}/15.`
                    : `⚠️ Obtuviste ${resultadoReal.score}/15. Necesitas al menos ${PASS_THRESHOLD}. Puedes reenviar otra respuesta en el formulario y volver a verificar.`}
                </p>
              )}

              <button
                disabled={!(resultadoReal?.found && resultadoReal.score >= PASS_THRESHOLD)}
                onClick={() => {
                  guardarProgreso('Módulo 2', resultadoReal.score, 15);
                  setModulo2Aprobado(true);
                  setFormModalOpen(false);
                  setView('modulo2Completado');
                }}
                className={`w-full py-3 rounded-2xl font-black uppercase tracking-widest text-sm shadow-lg transition-colors ${
                  resultadoReal?.found && resultadoReal.score >= PASS_THRESHOLD
                    ? 'bg-[#e2231a] text-white hover:bg-[#b31b14] cursor-pointer'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Continuar →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

  // --- VISTA 2: MÓDULO 2 COMPLETADO EXITOSAMENTE (Basado en la Captura 2) ---
  // --- MÓDULO 2 COMPLETADO EXITOSAMENTE ---
if (view === 'modulo2Completado') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e2231a] via-[#e2585a] to-[#fbdada] flex flex-col relative overflow-hidden p-6">
      <div className="absolute top-0 left-0 w-48 h-48 opacity-30 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {['🎉','🎊','✨','🎈','⭐'].map((emoji, i) => (
          <span
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${10 + i * 18}%`,
              top: `${15 + (i % 3) * 20}%`,
              fontSize: '1.8rem',
              animationDelay: `${i * 0.3}s`,
              animationDuration: '2.2s'
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center z-10 mb-6">
        <div></div>
        <img src={logoBlanco} alt="CHO Onboarding" className="h-10 object-contain" />
      </div>

      <div className="flex justify-center mb-10 z-10">
        <div className="bg-[#7a1410] text-white px-8 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center">
          MODULO 2 COMPLETADO EXITOSAMENTE
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-6 z-10 max-w-3xl mx-auto w-full">
        <div className="bg-white/90 text-[#7a1410] text-sm font-semibold leading-relaxed rounded-[40px] shadow-xl p-8 max-w-xs text-center border border-white/50">
          ¡¡Has finalizado el segundo módulo!! Vamos apenas por la mitad, sigamos así. Presiona el botón de "continuar" para seguir esta aventura juntos.
        </div>
        <img
          src={tuniImg}
          alt="Tuni"
          className="h-64 md:h-80 object-contain drop-shadow-2xl"
        />
      </div>

      <div className="flex justify-center z-10 mb-6">
        <button
          onClick={() => setView('modules')}
          className="bg-[#e2231a] hover:bg-[#b31b14] transition-colors text-white px-14 py-3.5 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl"
        >
          Continuar recorrido
        </button>
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-24 opacity-40 pointer-events-none" viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0,50 C300,10 600,90 900,40 C1050,10 1150,60 1200,40" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M0,70 C300,30 600,110 900,60 C1050,30 1150,80 1200,60" stroke="white" strokeWidth="1.5" fill="none" opacity="0.35" />
      </svg>
    </div>
  );
}

// --- MÓDULO 3: REGLAMENTO INTERNO DE TRABAJO - ÍNDICE ---
if (view === 'modulo3') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="grid grid-cols-3 items-center z-10 mb-6">
        <img src={logoCaja} alt="Caja Huastecas" className="h-14" />
        <div></div>
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none justify-self-end">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-8">
        <div className="bg-[#e2231a] text-white px-8 py-2.5 rounded-md font-black text-sm tracking-wide shadow-md uppercase">
          MODULO 3 REGLAMENTO INTERNO DE TRABAJO
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-start gap-6 z-10">
        <div className="bg-[#f7c9cd] rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-white/20">
          <div className="bg-[#f0a3a6] text-center py-2.5 font-black text-[#142850] text-sm uppercase tracking-wide">
            CONTENIDOS:
          </div>
          <div className="p-6 text-[11px] text-[#142850] font-semibold leading-relaxed">
            <p className="font-bold">1. Objetivo</p>
            <p className="font-bold">2. Normas</p>
            <p className="ml-3">2.1 Generales</p>
            <p className="ml-3">2.2 Obligaciones de los socios colaboradores</p>
            <p className="ml-3">2.3 Lo que está prohibido</p>
            <p className="ml-3">2.4 Jornada de trabajo</p>
            <p className="ml-3">2.5 Días de descanso</p>
            <p className="ml-3">2.6 Derechos y prestaciones</p>
            <p className="ml-3">2.7 Previsión social</p>
            <p className="ml-3">2.8 Sanciones</p>
            <p className="ml-3">2.9 Transitorias</p>
          </div>
        </div>

        <button onClick={() => setView('modulo3objetivo')} className="bg-[#e2231a] text-white px-16 py-3 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl hover:bg-[#b31b14] transition-colors">
          Comenzar
        </button>
      </div>

      <img
        src={tuniPointing}
        alt="Tuni"
        className="absolute bottom-4 right-4 h-40 md:h-52 object-contain z-10 drop-shadow-xl"
      />

      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-30 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-6">
        <button onClick={() => setView('modules')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('modulo3objetivo')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}

// --- MÓDULO 4: PORTADA / CONTENIDOS ---
if (view === 'modulo4') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="grid grid-cols-3 items-center z-10 mb-6">
        <img src={logoCaja} alt="Caja Huastecas" className="h-14" />
        <div></div>
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none justify-self-end">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-8">
        <div className="bg-[#e2231a] text-white px-8 py-2.5 rounded-md font-black text-sm tracking-wide shadow-md uppercase">
          MÓDULO 4 NOM-035-STPS-2018
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-start gap-6 z-10">
        <div className="bg-[#f7c9cd] rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-white/20">
          <div className="bg-[#f0a3a6] text-center py-2.5 font-black text-[#142850] text-sm uppercase tracking-wide">
            CONTENIDOS:
          </div>
          <div className="p-6 text-[11px] text-[#142850] font-semibold leading-relaxed space-y-1">
            <p>1. ¿Qué es la NOM-035 y por qué te importa?</p>
            <p>2. ¿Qué son los factores de riesgo psicosocial?</p>
            <p>3. Lo que la cooperativa hace por ti</p>
            <p>4. Lo que tú debes hacer</p>
            <p>5. Cómo se evalúa el entorno organizacional</p>
            <p>6. Niveles de riesgo y qué significa cada uno</p>
            <p>7. ¿Qué puedes hacer si identificas un riesgo o vives violencia laboral?</p>
            <p>8. Una última nota</p>
          </div>
        </div>

        <button onClick={() => setView('modulo4_1')} className="bg-[#e2231a] text-white px-16 py-3 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl hover:bg-[#b31b14] transition-colors">
          Comenzar
        </button>
      </div>

      <img
        src={tuniPointing}
        alt="Tuni"
        className="absolute bottom-4 right-4 h-40 md:h-52 object-contain z-10 drop-shadow-xl"
      />

      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-30 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-6">
        <button onClick={() => setView('modules')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('modulo4_1')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}

// --- MÓDULO 4: 1. ¿QUÉ ES LA NOM-035 Y POR QUÉ TE IMPORTA? ---
if (view === 'modulo4_1') {
  return (
    <div className="min-h-screen bg-[#14325c] p-6 flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="flex justify-end z-10 mb-4">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center z-10 max-w-2xl mx-auto w-full">
        <div className="bg-[#5c92c1] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase mb-6 text-center">
          1. ¿QUÉ ES LA NOM-035 Y POR QUÉ TE IMPORTA?
        </div>

        <div className="bg-[#0f2c52]/80 rounded-2xl p-6 border border-white/10 shadow-lg">
          <p className="text-white/90 text-[12px] leading-relaxed text-justify">
            La NOM-035-STPS-2018 es una Norma Oficial Mexicana que establece los elementos para identificar, analizar y prevenir los factores de riesgo psicosocial en el trabajo, y para promover un ambiente laboral favorable en todos los centros de trabajo del país.
          </p>
          <p className="text-white/90 text-[12px] leading-relaxed text-justify mt-3">
            En palabras simples: es la norma que obliga a las empresas a cuidar no solo tu seguridad física, sino también tu salud mental y emocional en el trabajo. Y como Caja Popular Las Huastecas tiene más de 50 trabajadores, está obligada a cumplirla en su totalidad.
          </p>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('modulo4')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('modulo4_2')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}

// --- MÓDULO 4: 2. FACTORES DE RIESGO PSICOSOCIAL + 3. LO QUE LA COOPERATIVA HACE POR TI ---
if (view === 'modulo4_2') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-4">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex-1 flex flex-col items-center z-10 max-w-2xl mx-auto w-full">
        <div className="bg-[#0f2c52] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase mb-5 text-center">
          2. ¿QUÉ SON LOS FACTORES DE RIESGO PSICOSOCIAL?
        </div>

        <div className="bg-[#12335e]/70 rounded-2xl p-5 border-2 border-cyan-200/20 shadow-lg">
          <div className="md:float-right md:ml-4 mb-3 w-full md:w-[42%]">
            <img
              src={factoresRiesgoEstresImg}
              alt="Colaboradores con carga de estrés laboral"
              className="rounded-xl shadow-lg w-full object-cover"
            />
          </div>

          <p className="text-white/90 text-[11px] leading-relaxed text-justify mb-2">
            Son condiciones en el trabajo que pueden afectar tu bienestar emocional y tu salud. Incluyen situaciones como:
          </p>
          <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-outside pl-4 space-y-0.5">
            <li>Condiciones peligrosas o insalubres en el ambiente de trabajo</li>
            <li>Cargas de trabajo que superan tu capacidad</li>
            <li>No tener control sobre cómo organizas tus tareas</li>
            <li>Jornadas excesivas o rotación de turnos sin descanso adecuado</li>
            <li>Conflictos entre tu vida laboral y tu vida familiar</li>
            <li>Liderazgo negativo o relaciones difíciles con compañeros o jefes</li>
            <li>Violencia laboral en cualquiera de sus formas</li>
          </ul>

          <p className="text-white/90 text-[11px] leading-relaxed text-justify mt-3 clear-both md:clear-none">
            También existe el concepto de <strong>acontecimiento traumático severo</strong>, que es cualquier evento ocurrido durante o con motivo del trabajo que involucre muerte o riesgo real para la integridad física de una o más personas, como accidentes graves, asaltos, secuestros o actos violentos.
          </p>
        </div>

        <div className="bg-[#0f2c52] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase mt-8 mb-5 text-center">
          3. LO QUE LA COOPERATIVA HACE POR TI
        </div>

        <div className="bg-[#1a4a7a]/60 rounded-2xl p-5 border-2 border-cyan-200/20 shadow-lg">
          <p className="text-white/90 text-[11px] leading-relaxed text-center mb-3">
            Caja Popular Las Huastecas tiene las siguientes obligaciones contigo bajo esta norma:
          </p>

          <div className="md:float-right md:ml-4 mb-3 w-full md:w-[40%]">
            <img
              src={riesgoAnalisisEquipoImg}
              alt="Equipo analizando factores de riesgo psicosocial"
              className="rounded-xl shadow-lg w-full object-cover"
            />
          </div>
          <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-outside pl-4 space-y-1.5">
            <li>Establecer y difundir una política de prevención de riesgos psicosociales que contemple la prevención de factores de riesgo, la prevención de violencia laboral y la promoción de un entorno favorable</li>
            <li>Identificar y analizar los factores de riesgo psicosocial que puedan existir en tu área de trabajo, evaluando también el entorno organizacional</li>
            <li>Adoptar medidas para prevenir y controlar esos riesgos, y atender cualquier práctica que afecte el ambiente laboral o constituya violencia</li>
          </ul>

          <div className="clear-both md:clear-none flex flex-col md:flex-row items-start gap-4 mt-4">
            <img
              src={riesgoAtencionPsicologicaImg}
              alt="Atención médica y psicológica a colaboradores"
              className="rounded-xl shadow-lg w-full md:w-[42%] object-cover"
            />
            <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-outside pl-4 space-y-1.5">
              <li>Identificar a trabajadores que hayan vivido acontecimientos traumáticos severos durante su trabajo y canalizarlos a atención médica o psicológica</li>
              <li>Practicar exámenes médicos y evaluaciones psicológicas cuando existan señales de afectación a la salud por exposición a factores de riesgo o violencia laboral</li>
              <li>Difundir información sobre la política de prevención, las medidas adoptadas, los resultados de las evaluaciones y cómo denunciar situaciones de violencia o prácticas contrarias al entorno favorable</li>
            </ul>
          </div>

          <div className="md:float-right md:ml-4 mt-4 mb-2 w-full md:w-[42%]">
            <img
              src={riesgoQuejasDenunciasImg}
              alt="Canal confidencial de quejas y denuncias"
              className="rounded-xl shadow-lg w-full object-cover"
            />
          </div>
          <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-outside pl-4 space-y-1.5 mt-4">
            <li>Contar con mecanismos seguros y confidenciales para que puedas presentar quejas o denuncias sin miedo a represalias</li>
            <li>Llevar registros de las evaluaciones realizadas y de las medidas adoptadas</li>
          </ul>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('modulo4_1')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('modulo4_3')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
  &gt;
</button>
      </div>
    </div>
  );
}

const responsabilidadesRiesgo = [
  { texto: 'Seguir las medidas de prevención y control que establece la norma y las que defina la cooperativa', imagen: riesgoPrevencionImg },
  { texto: 'Abstenerte de realizar cualquier práctica que afecte el entorno laboral favorable o que constituya violencia laboral', imagen: riesgoViolenciaImg },
  { texto: 'Participar cuando se realicen evaluaciones de factores de riesgo psicosocial o del entorno organizacional', imagen: riesgoEvaluacionFactorImg },
  { texto: 'Informar sobre prácticas contrarias al entorno favorable o denunciar actos de violencia laboral a través de los mecanismos que la cooperativa ponga a tu disposición', imagen: riesgoInformarImg },
  { texto: 'Si viviste o presenciaste un acontecimiento traumático severo en el trabajo, notificarlo por escrito incluyendo la fecha de elaboración, tu nombre, los nombres de las personas involucradas, la fecha del evento y una descripción de lo ocurrido', imagen: riesgoTraumaticoImg },
  { texto: 'Participar en los eventos informativos que organice la cooperativa', imagen: riesgoEventosImg },
  { texto: 'Someterte a los exámenes médicos y evaluaciones psicológicas que la norma o las autoridades de salud determinen', imagen: riesgoExamenesImg },
];

// --- MÓDULO 4: 4. LO QUE LA COOPERATIVA HACE POR TI (responsabilidades) + 5. CÓMO SE EVALÚA EL ENTORNO ---
if (view === 'modulo4_3') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-4">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex-1 flex flex-col items-center z-10 max-w-2xl mx-auto w-full">

        {/* 4. LO QUE LA COOPERATIVA HACE POR TI (responsabilidades del colaborador) */}
        <div className="bg-[#0f2c52] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase mb-5 text-center">
          4. LO QUE LA COOPERATIVA HACE POR TI
        </div>

        <div className="bg-[#12335e]/70 rounded-2xl p-5 border-2 border-cyan-200/20 shadow-lg relative w-full">
          {/* Tuni + burbuja */}
          <div className="flex items-start gap-2 mb-3">
            <img src={tuniPointing} alt="Tuni" className="h-14 w-14 object-contain drop-shadow-lg flex-shrink-0" />
            <button
              onClick={() => setRiesgoTuniTip(v => !v)}
              className="bg-white text-[#142850] font-bold leading-relaxed rounded-2xl rounded-tl-none shadow-xl text-left border border-blue-50 transition-all"
              style={riesgoTuniTip ? { padding: '10px 14px', maxWidth: '260px', fontSize: '11px' } : { padding: '6px 14px', fontSize: '16px' }}
            >
              {riesgoTuniTip
                ? 'Presiona los botones ROJOS para conocer el resto de la información'
                : '...!!'}
            </button>
          </div>

          <p className="text-white text-[11px] font-semibold text-center mb-4">
            Como colaborador de Caja Popular Las Huastecas, también tienes responsabilidades bajo esta norma:
          </p>

          {/* Carrusel */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setRiesgoStep(s => Math.max(0, s - 1))}
              disabled={riesgoStep === 0}
              className={`flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-white text-lg shadow-lg transition-opacity ${
                riesgoStep === 0 ? 'bg-red-500/30 opacity-40 cursor-not-allowed' : 'bg-[#e2231a] hover:bg-[#b31b14]'
              }`}
            >
              ◀
            </button>

            <div className="flex-1 bg-[#0d2340] rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
              <p className="flex-1 text-white/90 text-[11px] leading-relaxed text-justify">
                {responsabilidadesRiesgo[riesgoStep].texto}
              </p>
              <img
                src={responsabilidadesRiesgo[riesgoStep].imagen}
                alt="Responsabilidad del colaborador"
                className="w-full sm:w-40 h-28 object-cover rounded-xl shadow-md flex-shrink-0"
              />
            </div>

            <button
              onClick={() => setRiesgoStep(s => Math.min(responsabilidadesRiesgo.length - 1, s + 1))}
              disabled={riesgoStep === responsabilidadesRiesgo.length - 1}
              className={`flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-white text-lg shadow-lg transition-opacity ${
                riesgoStep === responsabilidadesRiesgo.length - 1 ? 'bg-red-500/30 opacity-40 cursor-not-allowed' : 'bg-[#e2231a] hover:bg-[#b31b14] animate-pulse'
              }`}
            >
              ▶
            </button>
          </div>

          {/* Indicador de progreso */}
          <div className="flex justify-center gap-1.5 mt-3">
            {responsabilidadesRiesgo.map((_, i) => (
              <span key={i} className={`w-2 h-2 rounded-full ${i === riesgoStep ? 'bg-[#e2231a]' : 'bg-white/20'}`}></span>
            ))}
          </div>
        </div>

        {/* 5. CÓMO SE EVALÚA EL ENTORNO ORGANIZACIONAL */}
        <div className="bg-[#0f2c52] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase mt-8 mb-5 text-center">
          5. CÓMO SE EVALÚA EL ENTORNO ORGANIZACIONAL
        </div>

        <div className="bg-[#12335e]/70 rounded-2xl p-5 border-2 border-cyan-200/20 shadow-lg space-y-3 w-full">
          <div className="bg-[#1a4a7a]/60 rounded-xl p-3">
            <p className="text-white/90 text-[11px] leading-relaxed text-justify">
              La cooperativa realiza evaluaciones periódicas para medir qué tan saludable es el ambiente de trabajo.
            </p>
          </div>

          <div className="bg-[#1a4a7a]/60 rounded-xl p-3">
            <p className="text-white font-black text-[10px] uppercase text-center mb-2 bg-[#0f2c52] rounded-md py-1.5">
              Estas evaluaciones consideran:
            </p>
            <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-inside space-y-1">
              <li>Si te sientes parte de la cooperativa</li>
              <li>Si recibes la capacitación necesaria para hacer bien tu trabajo</li>
              <li>Si tus responsabilidades están claramente definidas</li>
              <li>Si existe comunicación abierta y participación entre todos</li>
              <li>Si la carga de trabajo está bien distribuida y los horarios son razonables</li>
              <li>Si tu desempeño es reconocido y evaluado de forma justa</li>
            </ul>
          </div>

          <div className="bg-[#1a4a7a]/60 rounded-xl p-3">
            <p className="text-white/90 text-[11px] leading-relaxed text-justify">
              Estas evaluaciones se realizan al menos cada dos años y sus resultados están disponibles para que los puedas consultar.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('modulo4_2')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('modulo4_4')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}

// --- MÓDULO 4: 6. NIVELES DE RIESGO + 7. QUÉ HACER SI IDENTIFICAS UN RIESGO + 8. UNA ÚLTIMA NOTA ---
if (view === 'modulo4_4') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-4">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex-1 flex flex-col items-center z-10 max-w-2xl mx-auto w-full">

        {/* 6. NIVELES DE RIESGO Y QUÉ SIGNIFICA CADA UNO */}
        <div className="bg-[#0f2c52] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase mb-5 text-center">
          6. NIVELES DE RIESGO Y QUÉ SIGNIFICA CADA UNO
        </div>

        <div className="bg-[#12335e]/70 rounded-2xl p-5 border-2 border-cyan-200/20 shadow-lg w-full">
          <p className="text-white/90 text-[11px] leading-relaxed text-justify mb-3">
            Cuando se realizan las evaluaciones, los resultados se clasifican en cinco niveles que determinan qué acciones tomar:
          </p>

          <div className="bg-[#1a4a7a]/60 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-2 border-b border-white/20 pb-1">
                Nivel de riesgo
              </p>
              <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-inside space-y-1">
                <li>Nulo o despreciable</li>
                <li>Bajo</li>
                <li>Medio</li>
                <li>Alto</li>
                <li>Muy alto</li>
              </ul>
            </div>
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-2 border-b border-white/20 pb-1">
                Qué significa
              </p>
              <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-inside space-y-1">
                <li>No se requieren medidas adicionales</li>
                <li>Se necesita mayor difusión de las políticas de prevención</li>
                <li>Se revisan y refuerzan los programas de prevención</li>
                <li>Se realiza un análisis por área y se diseña un programa de intervención</li>
                <li>Se requiere un programa de intervención con evaluaciones específicas y campañas de sensibilización</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 7. ¿QUÉ PUEDES HACER SI IDENTIFICAS UN RIESGO O VIVES VIOLENCIA LABORAL? */}
        <div className="bg-[#0f2c52] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase mt-8 mb-5 text-center">
          7. ¿QUÉ PUEDES HACER SI IDENTIFICAS UN RIESGO O VIVES VIOLENCIA LABORAL?
        </div>

        <div className="bg-[#12335e]/70 rounded-2xl p-5 border-2 border-cyan-200/20 shadow-lg space-y-4 w-full">
          <p className="text-white/90 text-[11px] leading-relaxed text-justify">
            La cooperativa tiene mecanismos confidenciales para recibir tus quejas o denuncias. Puedes reportar cualquier situación que consideres un factor de riesgo psicosocial, una práctica que afecte el ambiente laboral o un acto de violencia. Nadie puede tomarte represalias por hacer una denuncia fundamentada en hechos reales.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-full sm:w-40 h-28 flex-shrink-0 rounded-xl shadow-md bg-[#0d2340] flex items-center justify-center text-4xl">
              ⚠️
            </div>
            <div className="flex-1 bg-[#1a4a7a]/60 rounded-xl p-3">
              <p className="text-white font-black text-[10px] uppercase mb-2">
                La violencia laboral incluye:
              </p>
              <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-inside space-y-1">
                <li>Acoso o acoso psicológico: intimidación, insultos, humillaciones, marginación o amenazas sistemáticas que dañan tu estabilidad emocional o dignidad</li>
                <li>Hostigamiento: ejercicio de poder por parte de alguien con autoridad sobre ti, expresado en conductas verbales o físicas</li>
                <li>Malos tratos: insultos, burlas o ridiculizaciones realizadas de forma repetida</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 8. UNA ÚLTIMA NOTA */}
        <div className="bg-[#0f2c52] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase mt-8 mb-5 text-center">
          8. UNA ÚLTIMA NOTA
        </div>

        <div className="bg-[#12335e]/70 rounded-2xl p-5 border-2 border-cyan-200/20 shadow-lg w-full">
          <p className="text-white/90 text-[11px] leading-relaxed text-justify">
            Esta norma existe porque tu bienestar en el trabajo importa. No es solo un requisito legal: es el compromiso de Caja Popular Las Huastecas de que el lugar donde trabajas sea un espacio seguro, respetuoso y favorable para ti y para todos tus compañeros.
          </p>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('modulo4_3')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('evaluacionModulo4')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}

// --- EVALUACIÓN · MODULO 4 (NOM-035) ---
if (view === 'evaluacionModulo4') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e2231a] via-[#c9302c] to-[#f6c9c9] p-6 flex flex-col relative overflow-hidden">
      {/* Fondo decorativo de puntos, esquina superior izquierda */}
      <div className="absolute top-0 left-0 w-48 h-48 opacity-30 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

      {/* Líneas onduladas decorativas, esquina inferior izquierda */}
      <svg className="absolute bottom-0 left-0 w-1/2 h-40 opacity-40 pointer-events-none" viewBox="0 0 400 150" preserveAspectRatio="none">
        <path d="M0,60 C80,20 160,100 240,50 C300,20 350,70 400,50" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M0,90 C80,50 160,130 240,80 C300,50 350,100 400,80" stroke="white" strokeWidth="1.5" fill="none" opacity="0.4" />
        <path d="M0,120 C80,80 160,150 240,110 C300,80 350,130 400,110" stroke="white" strokeWidth="1.5" fill="none" opacity="0.3" />
      </svg>

      {/* Header */}
      <div className="flex justify-between items-center z-10 mb-6">
        <div></div>
        <img src={logoBlanco} alt="CHO Onboarding" className="h-10 object-contain" />
      </div>

      {/* Título */}
      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white/30 backdrop-blur-sm text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase border border-white/40">
          EVALUACIÓN · MODULO 4
        </div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 relative z-10 max-w-4xl mx-auto w-full">

        {/* Instrucciones (acordeón) */}
        <button
          onClick={() => setInstruccionesAbiertas(v => !v)}
          className="w-full bg-white/40 hover:bg-white/50 transition-colors rounded-xl px-5 py-3 flex items-center gap-3 mb-2 shadow-md border border-white/50"
        >
          <span className={`text-[#7a1410] text-lg transition-transform ${instruccionesAbiertas ? 'rotate-180' : ''}`}>🔻</span>
          <span className="text-[#7a1410] font-black text-sm tracking-wide">INSTRUCCIONES</span>
        </button>

        {instruccionesAbiertas && (
          <div className="bg-white/60 rounded-xl p-4 mb-4 text-[#7a1410] text-xs leading-relaxed text-justify shadow-md border border-white/50">
            Lee cuidadosamente cada una de las preguntas y selecciona la respuesta que consideres correcta. Esta es la <strong>evaluación final</strong> del Módulo 4 e incluye todo lo visto sobre la NOM-035-STPS-2018: factores de riesgo psicosocial, responsabilidades de la cooperativa y del colaborador, violencia laboral y cómo se evalúa el entorno organizacional. El formulario consta de 15 preguntas y necesitas <strong>al menos {PASS_THRESHOLD} aciertos</strong> para aprobar. Presiona el botón LINK para abrir el formulario aquí mismo; al terminar, presiona "Verificar mi resultado" para continuar.
          </div>
        )}

        {/* Botón LINK a la evaluación */}
        <button
          onClick={() => {
            if (GOOGLE_FORM_MODULO4_URL) {
              setFormModalOpen(true);
            } else {
              alert('El link de la evaluación del Módulo 4 todavía no está disponible. Vuelve pronto.');
            }
          }}
          className="w-full bg-[#e2231a] hover:bg-[#b31b14] transition-colors text-white rounded-xl px-6 py-4 flex items-center gap-3 mb-8 shadow-lg border-2 border-white/40 text-left"
        >
          <span className="font-black text-xs tracking-widest flex-shrink-0">LINK:</span>
          <span className="font-bold text-sm">Evaluacion modulo 4- NOM-035</span>
        </button>

        {/* Resultado */}
        <div className="max-w-sm">
          <div className="bg-white/40 rounded-xl px-5 py-3 flex items-center justify-between shadow-md border border-white/50">
            <span className="text-[#7a1410] font-black text-xs tracking-widest">RESULTADO:</span>
            <span
              className="text-white font-black text-sm px-6 py-1.5 rounded-lg shadow-inner flex items-center gap-2"
              style={{ background: resultadoReal?.found ? (resultadoReal.score >= PASS_THRESHOLD ? '#22c55e' : '#e2231a') : '#e2231a' }}
            >
              {resultadoReal?.found ? `${resultadoReal.score}/15` : '0'}
              <span className="text-[10px]">▾</span>
            </span>
          </div>
        </div>

        {/* Tuni grande con burbuja de diálogo, esquina inferior derecha */}
        <div className="flex justify-end items-start gap-1 mt-6">
          <div className="bg-white text-[#142850] text-[11px] font-semibold leading-relaxed rounded-2xl rounded-br-none shadow-xl p-4 max-w-[220px] border border-blue-50">
            Esta es al última evaluación. no pierdas la racha! la dinámica ya la conoces, y si lo necesitas, las instrucciones siempre estarán disponibles para ti. buena suerte.
          </div>
          <img
            src={tuniEvaluacionImg}
            alt="Tuni"
            className="h-40 md:h-52 object-contain drop-shadow-2xl flex-shrink-0"
          />
        </div>
      </div>

      {/* Flecha de navegación (regresar) */}
      <div className="flex justify-start items-center z-10 mt-4">
        <button onClick={() => setView('modulo4_4')} className="text-[#7a1410] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
      </div>

      {/* MODAL del formulario, sin salir de la app */}
      {formModalOpen && GOOGLE_FORM_MODULO4_URL && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: '90vh' }}>
            {/* Encabezado del modal */}
            <div className="bg-[#7a1410] text-white px-5 py-3 flex items-center justify-between flex-shrink-0">
              <span className="font-black text-xs uppercase tracking-widest">Evaluación módulo 4</span>
              <button onClick={() => setFormModalOpen(false)} className="text-white text-xl leading-none hover:text-red-200">✕</button>
            </div>

            {/* Formulario incrustado */}
            <div className="flex-1 overflow-y-auto">
              <iframe
                src={GOOGLE_FORM_MODULO4_URL_PREFILLED}
                title="Evaluación módulo 4"
                width="100%"
                height="500"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
              >
                Cargando…
              </iframe>
            </div>

            {/* Verificación real del resultado */}
            <div className="p-4 border-t border-gray-200 flex-shrink-0 bg-gray-50">
              <button
                onClick={() => verificarResultado('modulo4')}
                disabled={verificando}
                className="w-full mb-3 py-3 rounded-2xl font-black uppercase tracking-widest text-sm shadow-md bg-[#142850] text-white hover:bg-[#0d1c38] transition-colors disabled:opacity-60"
              >
                {verificando ? 'Verificando…' : 'Ya respondí, verificar mi resultado'}
              </button>

              {resultadoReal && !resultadoReal.found && (
                <p className="text-center text-xs font-bold text-[#7a1410] mb-3">
                  {resultadoReal.error
                    ? 'No pudimos conectar con la verificación. Intenta de nuevo.'
                    : 'Aún no encontramos tu respuesta. ¿Ya enviaste el formulario? Espera unos segundos e inténtalo otra vez.'}
                </p>
              )}

              {resultadoReal?.found && (
                <p className={`text-center text-sm font-black mb-3 ${resultadoReal.score >= PASS_THRESHOLD ? 'text-green-600' : 'text-[#7a1410]'}`}>
                  {resultadoReal.score >= PASS_THRESHOLD
                    ? `✅ ¡Aprobado! Obtuviste ${resultadoReal.score}/15.`
                    : `⚠️ Obtuviste ${resultadoReal.score}/15. Necesitas al menos ${PASS_THRESHOLD}. Puedes reenviar otra respuesta en el formulario y volver a verificar.`}
                </p>
              )}

              <button
                disabled={!(resultadoReal?.found && resultadoReal.score >= PASS_THRESHOLD)}
                onClick={() => {
                  guardarProgreso('Módulo 4', resultadoReal.score, 15);
                  setModulo4Aprobado(true);
                  setFormModalOpen(false);
                  setView('modulo4Completado');
                }}
                className={`w-full py-3 rounded-2xl font-black uppercase tracking-widest text-sm shadow-lg transition-colors ${
                  resultadoReal?.found && resultadoReal.score >= PASS_THRESHOLD
                    ? 'bg-[#e2231a] text-white hover:bg-[#b31b14] cursor-pointer'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Continuar →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- MÓDULO 4 COMPLETADO EXITOSAMENTE ---
if (view === 'modulo4Completado') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e2231a] via-[#e2585a] to-[#fbdada] flex flex-col relative overflow-hidden p-6">
      {/* Fondo decorativo de puntos, esquina superior izquierda */}
      <div className="absolute top-0 left-0 w-48 h-48 opacity-30 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>
      {/* Fondo decorativo de puntos, esquina inferior derecha */}
      <div className="absolute bottom-0 right-0 w-48 h-48 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

      {/* Confeti decorativo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {['🎉','🎊','✨','🎈','⭐'].map((emoji, i) => (
          <span
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${10 + i * 18}%`,
              top: `${15 + (i % 3) * 20}%`,
              fontSize: '1.8rem',
              animationDelay: `${i * 0.3}s`,
              animationDuration: '2.2s'
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {/* Header */}
      <div className="flex justify-between items-center z-10 mb-6">
        <div></div>
        <img src={logoBlanco} alt="CHO Onboarding" className="h-10 object-contain" />
      </div>

      {/* Título */}
      <div className="flex justify-center mb-10 z-10">
        <div className="bg-[#7a1410] text-white px-8 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center">
          MODULO 4 COMPLETADO EXITOSAMENTE
        </div>
      </div>

      {/* Contenido: burbuja izquierda + Tuni + burbuja derecha */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4 z-10 max-w-4xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full">
          <div className="bg-white/90 text-[#7a1410] text-sm font-semibold leading-relaxed rounded-[40px] shadow-xl p-8 max-w-xs text-center border border-white/50">
            Has llegado al final, aunque me entristecen las despedidas debo decir que lo hiciste increíble durante estos 4 módulos. Gracias por tu entrega y dedicación a nuestra empresa. Tu compromiso con nuestra misión es fundamental para nuestro éxito.
          </div>
          <img
            src={tuniImg}
            alt="Tuni"
            className="h-64 md:h-80 object-contain drop-shadow-2xl"
          />
          <div className="bg-white/90 text-[#7a1410] text-xs font-semibold leading-relaxed rounded-[30px] shadow-xl p-6 max-w-[220px] text-center border border-white/50">
            Notifica a tu superior sobre este gran progreso para continuar con los procesos correspondientes a la inducción
          </div>
        </div>
      </div>

      {/* Botón terminar */}
      <div className="flex justify-center z-10 mb-6">
        <button
          onClick={() => setView('modules')}
          className="bg-[#e2231a] hover:bg-[#b31b14] transition-colors text-white px-14 py-3.5 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl"
        >
          Terminar recorrido
        </button>
      </div>

      {/* Líneas onduladas decorativas */}
      <svg className="absolute bottom-0 left-0 w-full h-24 opacity-40 pointer-events-none" viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0,50 C300,10 600,90 900,40 C1050,10 1150,60 1200,40" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M0,70 C300,30 600,110 900,60 C1050,30 1150,80 1200,60" stroke="white" strokeWidth="1.5" fill="none" opacity="0.35" />
      </svg>
    </div>
  );
}

if (view === 'modulo3objetivo') {
  return (
    <div className="min-h-screen bg-[#14325c] p-6 flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="flex justify-end z-10 mb-4">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center z-10 max-w-2xl mx-auto w-full">
        <div className="bg-[#5c92c1] text-white px-8 py-1.5 rounded-full font-black text-xs tracking-widest shadow-md uppercase mb-6">
          1. OBJETIVO
        </div>

        <div className="bg-[#0f2c52]/80 rounded-2xl p-6 border border-white/10 shadow-lg">
          <p className="text-white/90 text-[12px] leading-relaxed text-justify">
            Este reglamento establece las condiciones generales de trabajo en Caja Popular Las Huastecas. Su propósito es que conozcas tus derechos, tus obligaciones y las reglas que rigen la convivencia laboral dentro de la cooperativa, para que puedas desempeñar tu trabajo con claridad y confianza.
          </p>
          <p className="text-white/90 text-[12px] leading-relaxed text-justify mt-3">
            Cualquier situación no prevista aquí será resuelta por el Gerente General, atendiendo a lo establecido en la Ley Federal del Trabajo.
          </p>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <svg className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none">
        <path d="M0,80 C300,20 600,140 900,60 C1050,20 1150,90 1200,70 L1200,150 L0,150 Z" fill="white" opacity="0.15" />
        <path d="M0,100 C300,50 600,150 900,90 C1050,60 1150,110 1200,100 L1200,150 L0,150 Z" fill="white" opacity="0.1" />
      </svg>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('modulo3')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('modulo3normas')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}

const obligacionesSocios = [
  { num: 1, texto: 'Cumplir las disposiciones técnicas y administrativas que se comuniquen mediante órdenes de servicio, circulares, memorándums o disposiciones generales.' },
  { num: 2, texto: 'Desempeñar tu trabajo con cuidado, esmero y puntualidad, bajo la dirección de tu jefe inmediato, incluyendo las responsabilidades adicionales que se te encomienden.' },
  { num: 3, texto: 'Asistir vestido de manera casual, cómoda e inclusiva. Evita prendas con leyendas o imágenes que promuevan causas políticas, religiosas, sexuales o deportivas; ropa en mal estado como rota, sucia, arrugada o decolorada; y en el caso de las damas, ropa muy ceñida o escotes pronunciados en espalda o pecho.' },
  { num: 4, texto: 'Reportar oportunamente a tu jefe inmediato cualquier irregularidad, problema con algún socio o situación inusual que detectes durante tu jornada.' },
  { num: 5, texto: 'Avisar a tu jefe inmediato si no puedes ir a trabajar, confirmándolo por escrito dentro de las 24 horas siguientes.' },
  { num: 6, texto: 'Mantener la compostura dentro de tu jornada y abstenerte de cualquier acto de violencia, injurias o malos tratos hacia compañeros, socios o cualquier persona en el lugar de trabajo.' },
  { num: 7, texto: 'Presentarte a trabajar sin estar bajo los efectos del alcohol o cualquier narcótico o enervante, salvo que sea bajo prescripción médica.' },
  { num: 8, texto: 'Tratar a los socios con respeto, consideración y eficacia en todo momento.' },
  { num: 9, texto: 'Conocer y cumplir los reglamentos, instructivos, procedimientos, normas, políticas y manuales aplicables a tu área.' },
  { num: 10, texto: 'Asistir a todos los cursos, seminarios, reuniones y eventos de capacitación a los que te convoque la cooperativa.' },
  { num: 11, texto: 'Conservar en buen estado el mobiliario, equipo y herramientas que te sean asignados.' },
  { num: 12, texto: 'Abstenerte de organizar o participar en rifas, tandas, colectas o actividades comerciales dentro de las instalaciones.' },
  { num: 13, texto: 'Si decides renunciar, hazlo por escrito con 15 días de anticipación. No abandones tus labores hasta que tu renuncia sea aceptada y hayas entregado todo lo que está bajo tu resguardo, conforme al Procedimiento de Inducción y Contratación PGCPH-06-23.' },
  { num: 14, texto: 'La cooperativa contratará y cubrirá el costo de una fianza de fidelidad a tu nombre.' },
  { num: 15, texto: 'Si cambias de domicilio, notifícalo de inmediato por correo electrónico a tu jefe inmediato, al Encargado de Administración de Personal y al Encargado de Comunicación Interna, conforme a las normas NPRHCPH-06-01-01.' },
  { num: 16, texto: 'Si te enfermas o tienes una urgencia médica que te impida ir a trabajar, avisa a tu jefe inmediato o al Encargado de Administración de Personal por el medio que tengas disponible.' },
];
// --- MÓDULO 3: 2. NORMAS (2.1 GENERALES + 2.2 OBLIGACIONES) ---
if (view === 'modulo3normas') {
  const obligacionActiva = obligacionesSocios.find(o => o.num === obligacionSeleccionada);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          2. Normas
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4 space-y-5">

        {/* 2.1 GENERALES */}
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg">
          <div className="bg-[#1a3c5a] inline-block px-4 py-1.5 rounded-md font-black text-white text-xs uppercase tracking-widest mb-4">
            2.1 Generales
          </div>

          <p className="text-white font-black text-[11px] mb-3">
            ¿Qué tipo de contrato puedes tener? Existen tres tipos de contratación en la cooperativa:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
            <div className="bg-[#1a3c5a] rounded-xl p-3">
              <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                <strong>Base (tiempo indeterminado):</strong> aplica únicamente para socios colaboradores. No tiene fecha de vencimiento.
              </p>
              <p className="text-white/90 text-[10px] leading-relaxed text-justify mt-2">
                <strong>Temporal:</strong> se contrata por un periodo específico. Al concluir ese tiempo, la relación laboral termina automáticamente.
              </p>
            </div>
            <div className="bg-[#1a3c5a] rounded-xl p-3">
              <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                <strong>Por obra determinada:</strong> se contrata para realizar un trabajo específico. Al concluirlo, se extingue la relación laboral.
              </p>
              <p className="text-white/90 text-[10px] leading-relaxed text-justify mt-2">
                La cooperativa puede reubicar tu puesto de trabajo según sus necesidades. Cualquier cambio de este tipo te será comunicado por escrito por el Departamento de Recursos Humanos o por la Gerencia.
              </p>
            </div>
          </div>

          {/* Tuni único, más grande, con globo clicable */}
<div className="flex justify-center items-end gap-2 my-2">
  <img src={tuniPointing} alt="Tuni" className="h-28 md:h-32 object-contain flex-shrink-0 drop-shadow-xl" />
  <button
    onClick={() => setObligacionesTipAbierto(v => !v)}
    className="bg-white text-[#142850] font-bold leading-relaxed rounded-2xl rounded-bl-none shadow-xl text-center border border-blue-50 transition-all"
    style={obligacionesTipAbierto ? { padding: '14px 18px', maxWidth: '240px', fontSize: '11px' } : { padding: '10px 20px', fontSize: '18px' }}
  >
    {obligacionesTipAbierto
      ? 'Presiona los botones con los números para conocer tus obligaciones.'
      : '...!!'}
  </button>
</div>

          <div className="bg-[#1a3c5a] inline-block px-4 py-1.5 rounded-md font-black text-white text-xs uppercase tracking-widest mb-4">
            2.2 Obligaciones de los socios colaboradores
          </div>

          <p className="text-white text-[11px] font-bold mb-3 text-center">
            Estas son las cosas que la cooperativa espera de ti en tu día a día:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Columna de números */}
            <div className="md:col-span-1 grid grid-cols-2 md:grid-cols-1 gap-2 max-h-[380px] overflow-y-auto pr-1">
              {obligacionesSocios.map((item) => (
                <button
                  key={item.num}
                  onClick={() => setObligacionSeleccionada(item.num)}
                  className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-colors ${
                    obligacionSeleccionada === item.num
                      ? 'bg-[#e2231a] text-white shadow-md'
                      : 'bg-[#5c92c1] text-white hover:bg-[#4a7ba8]'
                  }`}
                >
                  {item.num}.-
                </button>
              ))}
            </div>

            {/* Texto de la obligación seleccionada */}
            <div className="md:col-span-2 bg-[#1a3c5a] rounded-xl p-4 flex items-center min-h-[160px]">
              <p className="text-white text-[12px] leading-relaxed text-justify">
                {obligacionActiva?.texto}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('modulo3objetivo')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('modulo3prohibido')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}
// --- MÓDULO 3: 2.3 LO QUE ESTÁ PROHIBIDO + 2.4 JORNADA DE TRABAJO ---
if (view === 'modulo3prohibido') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          2.3 Lo que está prohibido
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4 space-y-5">

        {/* 2.3 LO QUE ESTÁ PROHIBIDO */}
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg">
          <p className="text-white font-black text-[11px] mb-3 text-center">
            Las siguientes conductas no están permitidas dentro de la cooperativa:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
            <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-inside space-y-1.5">
              <li>Llevar familiares o personas ajenas a la cooperativa durante tu jornada, ni introducir mascotas</li>
              <li>Usar el tiempo o los servicios de otros compañeros para asuntos personales</li>
              <li>Registrar la entrada o salida de otro colaborador en el sistema de asistencia</li>
              <li>Sacar información, documentos, útiles o pertenencias de la cooperativa sin autorización de tu jefe de departamento o la Gerencia</li>
              <li>Consumir bebidas alcohólicas, sustancias tóxicas o enervantes dentro de las instalaciones o al conducir vehículos de la cooperativa (salvo prescripción médica, que debes informar a tu jefe)</li>
            </ul>
            <img src={prohibidoFamiliaImg} alt="Prohibido llevar familiares" className="w-full h-40 object-cover rounded-xl shadow-md" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3 border-t border-white/10 pt-3">
            <img src={prohibidoDocumentosImg} alt="Prohibido alterar documentos" className="w-full h-40 object-cover rounded-xl shadow-md order-2 md:order-1" />
            <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-inside space-y-1.5 order-1 md:order-2">
              <li>Salir de las instalaciones durante tu jornada sin autorización de tu jefe inmediato</li>
              <li>Proporcionar información confidencial o privileged de la cooperativa o sus socios a personas o instituciones externas</li>
              <li>Alterar, falsificar o destruir documentos, comprobantes, estadísticas o controles de la cooperativa</li>
              <li>Solicitar o aceptar préstamos, regalos o favores de socios o personas con relación comercial con la cooperativa; ni participar en ninguna forma de corrupción o soborno, conforme al apartado de Política de Integridad del Código de Ética</li>
              <li>Usar el equipo, las herramientas o la conexión a internet de la cooperativa para asuntos personales</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/10 pt-3">
            <ul className="text-white/90 text-[11px] leading-relaxed list-disc list-inside space-y-1.5">
              <li>Usar lenguaje vulgar o soez durante tu jornada</li>
              <li>Realizar operaciones que contravengan la normatividad de la cooperativa o afecten sus intereses o los de sus socios</li>
              <li>Discriminar a compañeros, socios o cualquier persona por motivos de raza, sexo, estado civil, edad, estatus social, religión, orientación política o sexual, o cualquier otra razón</li>
              <li>Presionar o coaccionar a compañeros para obtener dinero, simpatías o favores</li>
              <li>Participar o ser cómplice de violencia, hostigamiento o acoso hacia cualquier persona dentro de la cooperativa</li>
            </ul>
            <img src={prohibidoDiscriminacionImg} alt="Discriminación no permitida" className="w-full h-40 object-cover rounded-xl shadow-md" />
          </div>
        </div>

        {/* 2.4 JORNADA DE TRABAJO */}
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg">
          <div className="bg-[#1a3c5a] inline-block px-4 py-1.5 rounded-md font-black text-white text-xs uppercase tracking-widest mb-4">
            2.4 Jornada de trabajo
          </div>

          <p className="text-white/90 text-[11px] leading-relaxed text-justify mb-4">
            Tu horario será asignado por el Consejo de Administración o el Gerente según las necesidades de la cooperativa y las características de tu puesto. Cualquier cambio de horario te será comunicado oportunamente.
            La jornada semanal es de 48 horas, distribuidas en días laborables. Si tu jornada es continua, tienes derecho a 30 minutos de descanso para alimentos dentro de tu jornada, conforme al artículo 63 de la LFT, siempre que no se ponga en riesgo la operación.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-2 text-center bg-[#1a3c5a] rounded-md py-1.5">Registro de asistencia</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                Debes registrar tu entrada y salida en el reloj checador o el medio que la cooperativa designe. Si realizas trabajo de campo, debes llevar una bitácora diaria de actividades y enviarla a tu jefe de departamento de forma electrónica.
              </p>
              <img src={jornadaRegistroImg} alt="Registro de asistencia" className="w-full h-28 object-cover rounded-xl shadow-md" />
            </div>
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-2 text-center bg-[#1a3c5a] rounded-md py-1.5">Puntualidad</p>
              <ul className="text-white/80 text-[10px] leading-relaxed list-disc list-inside space-y-1 mb-2">
                <li>Se considera retardo llegar entre el minuto 1 y el minuto 10 después de tu hora oficial de entrada. Al acumular 2 retardos en una quincena, pierdes tu premio de puntualidad</li>
                <li>Llegar después del minuto 10 se considera falta y pierdes automáticamente tu premio de asistencia</li>
                <li>Acumular 5 retardos en una quincena equivale automáticamente a una falta</li>
              </ul>
              <img src={jornadaPuntualidadImg} alt="Puntualidad" className="w-full h-28 object-cover rounded-xl shadow-md" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-2 text-center bg-[#1a3c5a] rounded-md py-1.5">Salidas durante la jornada</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                Si necesitas salir, solicita un pase de salida autorizado por el Encargado de Administración de Personal con aprobación de tu jefe inmediato. Si regresas después del tiempo autorizado, se registrará como retardo. Si te ausentas sin justificación, se registrará como falta.
              </p>
              <img src={jornadaSalidasImg} alt="Salidas durante la jornada" className="w-full h-28 object-cover rounded-xl shadow-md" />
            </div>
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-2 text-center bg-[#1a3c5a] rounded-md py-1.5">Trabajo nocturno en comisión</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                Si por una comisión terminas tu jornada después de las 21:00 hrs, puedes solicitar una hora de tolerancia para iniciar al día siguiente, previa certificación del Gerente de la sucursal donde realizaste la comisión.
              </p>
              <img src={jornadaNocturnoImg} alt="Trabajo nocturno en comisión" className="w-full h-28 object-cover rounded-xl shadow-md" />
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-4 mb-2 z-10">
          <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
        </div>

        <div className="flex justify-between items-center z-10 mt-2">
          <button onClick={() => setView('modulo3normas')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &lt;
          </button>
          <button onClick={() => setView('modulo3descanso')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
// --- MÓDULO 3: 2.5 DÍAS DE DESCANSO + 2.6 DERECHOS Y PRESTACIONES ---
if (view === 'modulo3descanso') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          2.5 Días de descanso
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4 space-y-5">

        {/* 2.5 DÍAS DE DESCANSO */}
        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg">
          <p className="text-white/90 text-[11px] leading-relaxed text-justify mb-4">
            Tienes derecho a un día de descanso a la semana con goce de sueldo íntegro, según lo indique tu contrato o el Gerente General.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#1a3c5a] rounded-xl p-4">
              <p className="text-white font-black text-[10px] uppercase mb-3 text-center bg-[#0f2c52] rounded-md py-1.5">
                Días de descanso obligatorio por Ley
              </p>
              <div className="text-white/90 text-[10px] leading-relaxed">
                <div className="grid grid-cols-2 gap-x-2 font-black text-white/70 uppercase text-[9px] border-b border-white/20 pb-1 mb-1">
                  <span>Fecha</span>
                  <span>Descripción</span>
                </div>
                {[
                  ['1 de enero', 'Año Nuevo'],
                  ['Primer lunes de febrero', 'Aniversario de la Constitución'],
                  ['Tercer lunes de marzo', 'Natalicio de Benito Juárez'],
                  ['1 de mayo', 'Día del Trabajo'],
                  ['16 de septiembre', 'Independencia de México'],
                  ['Tercer lunes de noviembre', 'Revolución Mexicana'],
                  ['1 de octubre (cada 6 años)', 'Transmisión del Poder Ejecutivo Federal'],
                  ['25 de diciembre', 'Navidad'],
                  ['Día de jornada electoral', 'Según calendario electoral'],
                ].map(([fecha, desc], i) => (
                  <div key={i} className="grid grid-cols-2 gap-x-2 py-1 border-b border-white/10">
                    <span>{fecha}</span>
                    <span>{desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#1a3c5a] rounded-xl p-4">
              <p className="text-white font-black text-[10px] uppercase mb-3 text-center bg-[#0f2c52] rounded-md py-1.5">
                Días festivos adicionales que otorga la cooperativa
              </p>
              <div className="text-white/90 text-[10px] leading-relaxed">
                <div className="grid grid-cols-2 gap-x-2 font-black text-white/70 uppercase text-[9px] border-b border-white/20 pb-1 mb-1">
                  <span>Fecha</span>
                  <span>Descripción</span>
                </div>
                {[
                  ['Jueves y Viernes Santo', 'Semana Santa'],
                  ['10 de mayo (si es día hábil)', 'Día de las Madres (programado por RH)'],
                  ['2 de noviembre', 'Día de Muertos'],
                  ['12 de diciembre', 'Día de la Virgen de Guadalupe'],
                  ['24 de diciembre', 'Nochebuena'],
                  ['31 de diciembre', 'Fin de año'],
                ].map(([fecha, desc], i) => (
                  <div key={i} className="grid grid-cols-2 gap-x-2 py-1 border-b border-white/10">
                    <span>{fecha}</span>
                    <span>{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2.6 DERECHOS Y PRESTACIONES */}
        <div className="flex justify-center">
          <div className="bg-[#1a3c5a] inline-block px-4 py-1.5 rounded-md font-black text-white text-xs uppercase tracking-widest">
            2.6 Derechos y prestaciones
          </div>
        </div>

        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg space-y-5">

          {/* Pago de sueldo */}
          <div>
            <p className="text-white font-black text-[10px] uppercase mb-2 text-center bg-[#1a3c5a] rounded-md py-1.5">Pago de sueldo</p>
            <p className="text-white/80 text-[10px] leading-relaxed text-justify">
              Tu sueldo se paga los 15 y último de cada mes. Si ese día no es hábil, se paga el día hábil anterior. Los socios colaboradores reciben su pago mediante depósito a su Cuenta Auxiliar Nómina; los empleados pueden recibirlo en efectivo o por transferencia bancaria.
            </p>
          </div>

          {/* Vacaciones */}
          <div>
            <p className="text-white font-black text-[10px] uppercase mb-2 text-center bg-[#1a3c5a] rounded-md py-1.5">Vacaciones</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#1a3c5a] rounded-xl p-3">
                <div className="grid grid-cols-2 gap-x-2 font-black text-white/70 uppercase text-[9px] border-b border-white/20 pb-1 mb-1">
                  <span>Antigüedad</span>
                  <span>Días hábiles de vacaciones</span>
                </div>
                {[
                  ['1 año', '12 días'],
                  ['2 años', '14 días'],
                  ['3 años', '16 días'],
                  ['4 años', '18 días'],
                  ['5 años', '20 días'],
                  ['6 a 10 años', '22 días'],
                  ['11 a 15 años', '24 días'],
                  ['16 a 20 años', '26 días'],
                  ['21 a 25 años', '28 días'],
                  ['26 a 30 años', '30 días'],
                  ['31 a 35 años', '32 días'],
                ].map(([ant, dias], i) => (
                  <div key={i} className="grid grid-cols-2 gap-x-2 py-1 border-b border-white/10 text-white/90 text-[10px]">
                    <span>{ant}</span>
                    <span>{dias}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Tienes derecho a vacaciones pagadas después de cumplir un año de servicio, conforme a la tabla anterior. De tu periodo vacacional debes tomar al menos 12 días continuos. El resto puede distribuirse según tus necesidades y la disponibilidad de fechas, conforme a las normas NPRHCPH-06-01-01. Si tu relación laboral termina antes de cumplir un año, se te pagarán las vacaciones de forma proporcional. Para el cómputo de vacaciones solo se consideran días hábiles de lunes a viernes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <img src={vacacionesFamiliaImg} alt="Vacaciones en familia" className="w-full h-28 object-cover rounded-xl shadow-md mb-2" />
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Prima vacacional</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Recibirás el 50% adicional sobre el pago de tus vacaciones autorizadas.
              </p>
            </div>
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Prima dominical</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                Si trabajas sábado o domingo, recibirás el 25% adicional sobre tu salario correspondiente.
              </p>
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Permiso por fallecimiento</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                La cooperativa puede otorgarte 3 días adicionales por fallecimiento de familiares directos: padres, hijos, esposo(a), concubino(a) o hermanos. Avisa al Encargado de Administración de Personal por el medio que tengas disponible.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <img src={aguinaldoChequeImg} alt="Aguinaldo" className="w-full h-28 object-cover rounded-xl shadow-md mb-2" />
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Aguinaldo</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Tienes derecho a 45 días de sueldo base como aguinaldo anual, pagado conforme al artículo 87 de la LFT. Si llevas menos de un año, se calcula de forma proporcional. La base de cálculo es el promedio de percepciones ordinarias del mes de noviembre.
              </p>
            </div>
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Permisos sin goce de sueldo</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                Puedes solicitarlos cuando hayas agotado tus 3 permisos con goce de sueldo o si aún no tienes contrato por tiempo indeterminado.
              </p>
              <img src={prestamoEmpleadoImg} alt="Préstamo de empleado" className="w-full h-28 object-cover rounded-xl shadow-md mb-2" />
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Préstamo de empleado</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Si tienes al menos 1 año de antigüedad, puedes solicitar un préstamo sin intereses de hasta el 30% de tus ingresos totales de los últimos 12 meses, o hasta $80,000 pesos, lo que sea menor, dependiendo de tu calificación como socio. El plazo máximo de pago es de 24 meses mediante descuento quincenal en nómina. Aplica conforme al procedimiento PGCPH-06-33.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Licencia sin goce de sueldo</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                Con más de 2 años de antigüedad y autorización de la Gerencia General, puedes solicitar una licencia de hasta 3 meses por casos de fuerza mayor, como enfermedad grave de familiares en línea recta en primer grado o del cónyuge.
              </p>
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Premio de puntualidad</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
                Equivalente al 10% del salario base de cotización fijo del puesto de Intendencia más el 5.5% de tu salario base de cotización fijo, por los días laborados en la quincena. Lo pierdes si acumulas retardos.
              </p>
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Premio de asistencia</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Equivalente al 3% de tu salario base de cotización fijo por los días laborados en la quincena. Lo pierdes si tienes faltas.
              </p>
            </div>
            <div>
              <img src={cumpleanosImg} alt="Día de cumpleaños" className="w-full h-28 object-cover rounded-xl shadow-md mb-2" />
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Día de cumpleaños</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Recibirás 1 día de salario como estímulo por tu cumpleaños, pagado en la quincena inmediata.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <img src={permisosGoceSueldoImg} alt="Permisos con goce de sueldo" className="w-full h-28 object-cover rounded-xl shadow-md mb-2" />
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Permisos con goce de sueldo</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Tienes derecho a 3 días al año con goce de sueldo para asuntos personales o familiares. Debes solicitarlos por escrito al Departamento de Recursos Humanos con menos 24 horas de anticipación.
              </p>
            </div>
            <div>
              <p className="text-white font-black text-[10px] uppercase mb-1 text-center bg-[#1a3c5a] rounded-md py-1.5">Cobertura por ausencia de gerente o ejecutivo</p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                Si cubres temporalmente la ausencia de un Gerente de Sucursal, recibirás una gratificación equivalente a la diferencia entre tu sueldo diario y el del gerente durante el tiempo que dure la comisión. Lo mismo aplica para Auxiliares Generales de Crédito que cubran a Ejecutivos Financieros Generales.
              </p>
            </div>
          </div>

          {/* Estímulo anual por cumplimiento laboral */}
          <div>
            <p className="text-white font-black text-[10px] uppercase mb-2 text-center bg-[#1a3c5a] rounded-md py-1.5">Estímulo anual por cumplimiento laboral</p>
            <p className="text-white/80 text-[10px] leading-relaxed text-justify mb-2">
              Si tienes un año o más de antigüedad, puedes acreceder a los siguientes estímulos, pagados en diciembre:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                <strong>Estímulo a la puntualidad:</strong> 5 días netos de salario diario, si no perdiste tu premio de puntualidad por retardos, faltas o licencias sin goce de sueldo en el año.
              </p>
              <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                <strong>Estímulo al cumplimiento:</strong> 5 días netos de salario diario, si no tuviste permisos con goce de sueldo, faltas, licencias sin goce, inasistencias a capacitaciones, asambleas o comisiones, ni más de 3 días acumulados de incapacidad durante el año.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('modulo3prohibido')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('modulo3prevision')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}

const previsionSocialItems = [
  {
    key: 'ahorro',
    titulo: 'Fondo de ahorro:',
    texto: 'La cooperativa aporta una cantidad quincenal y tú contribuyes con el mismo monto, conforme al Reglamento del Fondo de Ahorro NPRFCFHP-06-00-06.',
    imagen: fondoAhorroPrevisionImg,
  },
  {
    key: 'incapacidad',
    titulo: 'Subsidio por incapacidad',
    texto: 'Si el IMSS te emite una incapacidad por enfermedad general, la cooperativa te pagará los primeros 3 días al 100% y los días restantes al 40%.',
    imagen: subsidioIncapacidadImg,
  },
  {
    key: 'despensa',
    titulo: 'Despensa',
    texto: 'Recibes en dinero el equivalente al 40% del valor de la UMA vigente por los días laborados.',
    imagen: despensaImg,
  },
  {
    key: 'gastosMedicos',
    titulo: 'Fondo de apoyo para gastos médicos mayores',
    texto: 'Tienes derecho a participar en los beneficios del Reglamento de Uso de Fondo de Apoyo para Gastos Médicos Mayores NPRUCPH-06-00-09.',
    imagen: gastosMedicosImg,
  },
  {
    key: 'fallecimiento',
    titulo: 'Ayuda por fallecimiento',
    texto: 'En caso de fallecimiento de esposo(a), concubino(a), hijos, padres o hermanos, recibirás $3,500.00 pesos por concepto de marcha.',
    imagen: ayudaFallecimientoImg,
  },
  {
    key: 'transporte',
    titulo: 'Ayuda de transporte',
    texto: 'Recibes el equivalente al 40% del salario mínimo general por días laborados. Adicionalmente, si aplica, puedes recibir vales de gasolina para transporte foráneo conforme a las normas NPRHCPH-06-01-01.',
    imagen: ayudaTransporteImg,
  },
  {
    key: 'seguroVida',
    titulo: 'Seguro de vida',
    texto: 'La cooperativa contrata un seguro de vida a tu nombre durante el tiempo que labores. El monto asegurado es autorizado por el Consejo de Administración y se entrega a la persona que designes como beneficiario.',
    imagen: seguroVidaPrevisionImg,
  },
  {
    key: 'lentes',
    titulo: 'Ayuda para lentes',
    texto: 'Si necesitas lentes y tienes prescripción de oftalmólogo, la cooperativa te apoya con hasta el 70% del costo, sin exceder $3,500 pesos. Si los lentes cuestan $2,500 o menos, el apoyo es del 100%. Debes entregar la receta y la factura a nombre de la cooperativa al Encargado de Seguros y Fianzas.',
    imagen: ayudaLentesImg,
  },
];

// --- MÓDULO 3: 2.7 PREVISIÓN SOCIAL ---
if (view === 'modulo3prevision') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d2340] to-[#3a6ea5] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white text-[#0d2340] px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase">
          2.7 Previsión social
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4">

        <div className="bg-[#0f2c52]/80 rounded-2xl p-5 border border-white/10 shadow-lg mb-5">
          <p className="text-white/90 text-[11px] leading-relaxed text-justify">
            La cooperativa cuenta con un Plan Anual de Previsión Social aprobado por el Consejo de Administración cada diciembre, que define las prestaciones adicionales para socios colaboradores de base. Entre ellas:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {previsionSocialItems.map((item) => {
            const abierta = previsionAbierta === item.key;
            return (
              <div key={item.key} className="bg-[#5c92c1] rounded-xl shadow-md overflow-hidden self-start">
                <button
                  onClick={() => setPrevisionAbierta(abierta ? null : item.key)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#4a7ba8] transition-colors"
                >
                  <span className="bg-[#142850] w-7 h-7 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">🛡</span>
                  <span className="text-white font-bold text-[12px] flex-1">{item.titulo}</span>
                  <span className={`text-white text-sm transition-transform ${abierta ? 'rotate-180' : ''}`}>▾</span>
                </button>

                {abierta && (
                  <div className="px-4 pb-4 pt-1">
                    <div className="flex flex-col sm:flex-row gap-3 items-start">
                      <p className="text-white/90 text-[10px] leading-relaxed text-justify flex-1">
                        {item.texto}
                      </p>
                      <img src={item.imagen} alt={item.titulo} className="w-full sm:w-28 h-20 object-cover rounded-lg shadow-md flex-shrink-0" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('modulo3descanso')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('modulo3sanciones')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}

// --- MÓDULO 3: 2.8 SANCIONES + 2.9 VIGENCIA DEL REGLAMENTO ---
if (view === 'modulo3sanciones') {
  return (
    <div className="min-h-screen bg-[#0a1e3d] p-6 flex flex-col relative overflow-hidden">
      <div className="flex justify-end z-10 mb-2">
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      <div className="flex justify-center mb-4 z-10">
        <div className="bg-[#5c92c1] text-white px-10 py-2 rounded-full font-black text-xs tracking-widest shadow-md uppercase">
          2.8 Sanciones
        </div>
      </div>

      <div className="z-10 max-w-4xl mx-auto w-full flex-1 overflow-y-auto pb-4 space-y-5">

        {/* Errores en captura de datos */}
        <div className="bg-[#14325c] rounded-2xl p-5 border border-white/10 shadow-lg relative">
          <div className="bg-[#5c92c1] inline-block px-4 py-1.5 rounded-md font-black text-white text-[11px] uppercase tracking-wide mb-4 shadow-md">
            Errores en captura de datos
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center mb-6">
            <div>
              <p className="text-white/90 text-[10px] leading-relaxed text-justify mb-2">
                Si cometes un error en la captura de datos de socios, avales, servicios o productos dentro del sistema de la cooperativa o FileMaker, se aplicará una sanción económica:
              </p>
              <ul className="text-white/90 text-[10px] leading-relaxed list-disc list-inside space-y-1 mb-2">
                <li>Primer error: $50.00 pesos</li>
                <li>Reincidencia en el mismo tipo de error: $75.00 pesos</li>
              </ul>
              <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                El descuento se aplica directamente en la nómina de la quincena inmediata siguiente a que el error sea reportado al Encargado de Reclutamiento y Selección, quien te notificará previamente.
              </p>
            </div>
            <img src={errorCapturaImg} alt="Error en captura de datos" className="w-full h-36 object-cover rounded-xl shadow-md" />
          </div>

          {/* Medidas disciplinarias */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center border-t border-white/10 pt-4">
            <img src={salaJuntasImg} alt="Sala de juntas" className="w-full h-36 object-cover rounded-xl shadow-md" />
            <div>
              <div className="bg-[#5c92c1] inline-block px-4 py-1.5 rounded-md font-black text-white text-[11px] uppercase tracking-wide mb-3 shadow-md">
                Medidas disciplinarias
              </div>
              <p className="text-white/90 text-[10px] leading-relaxed mb-1">Las sanciones que puede aplicar la cooperativa son:</p>
              <ul className="text-white/90 text-[10px] leading-relaxed list-disc list-inside space-y-1">
                <li>Amonestación escrita</li>
                <li>Suspensión temporal de 1 a 3 días sin goce de sueldo</li>
                <li>Suspensión temporal de 4 a 8 días sin goce de sueldo</li>
                <li>Rescisión de contrato</li>
                <li>Las que determine el Consejo de Administración conforme a los Estatutos y al Reglamento Interno de Trabajo NPRICPH-06-00-04</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ¿Cuándo aplica cada sanción? */}
        <div className="bg-[#14325c] rounded-2xl p-5 border border-white/10 shadow-lg">
          <div className="bg-[#5c92c1] inline-block px-4 py-1.5 rounded-md font-black text-white text-[11px] uppercase tracking-wide mb-4 shadow-md">
            ¿Cuándo aplica cada sanción?
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="space-y-3">
              <div>
                <p className="text-white font-black text-[10px] uppercase mb-1.5 bg-[#1a3c5a] rounded-md py-1.5 px-3 inline-block">Amonestación escrita</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Cuando incumplas tus obligaciones relacionadas con disposiciones administrativas, desempeño, vestimenta, comunicación de irregularidades, trato a socios, uso indebido del equipo o participación en rifas y colectas; o cuando incurras en las prohibiciones de llevar acompañantes, usar internet para asuntos personales o usar lenguaje vulgar; o cuando hayas acumulado amonestaciones verbales.
                </p>
              </div>
              <div>
                <p className="text-white font-black text-[10px] uppercase mb-1.5 bg-[#1a3c5a] rounded-md py-1.5 px-3 inline-block">Acta administrativa</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Cuando incumplas obligaciones relacionadas con avisar ausencias, guardar compostura, presentarte en estado de sobriedad, conocer la normatividad interna, o cuando incurras en las prohibiciones de usar a tus compañeros para asuntos personales, formar por atrás, salir sin autorización o solicitar favores de socios; o cuando acumules 2 amonestaciones escritas.
                </p>
              </div>
              <div>
                <p className="text-white font-black text-[10px] uppercase mb-1.5 bg-[#1a3c5a] rounded-md py-1.5 px-3 inline-block">Acta administrativa y cambio de departamento o puesto</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Cuando realices operaciones que contravengan la normatividad de la cooperativa o afecten negativamente sus intereses o los de sus socios, mientras se realiza la investigación.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <img src={selloSancionImg} alt="Sello de sanción" className="w-full h-32 object-cover rounded-xl shadow-md" />
              <div>
                <p className="text-white font-black text-[10px] uppercase mb-1.5 bg-[#1a3c5a] rounded-md py-1.5 px-3 inline-block">Suspensión de 4 a 8 días</p>
                <p className="text-white/80 text-[10px] leading-relaxed text-justify">
                  Por inasistencia a eventos de capacitación.
                </p>
              </div>
              <div className="bg-[#1a3c5a] rounded-xl p-3">
                <p className="text-white/90 text-[10px] leading-relaxed text-justify">
                  Antes de aplicar cualquier sanción, tienes derecho a ser escuchado, conforme al artículo 423, fracción X de la LFT. La cooperativa tiene un plazo máximo de 30 días naturales para sancionar, contados desde que tiene conocimiento del hecho. La confidencialidad sobre la situación que motivó la sanción siempre será respetada.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Causas de rescisión de contrato */}
        <div className="bg-[#14325c] rounded-2xl p-5 border border-white/10 shadow-lg">
          <div className="bg-[#5c92c1] inline-block px-4 py-1.5 rounded-md font-black text-white text-[11px] uppercase tracking-wide mb-4 shadow-md">
            Causas de rescisión de contrato
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start mb-3">
            <img src={contratoRotoImg} alt="Contrato roto" className="w-full h-40 object-cover rounded-xl shadow-md" />
            <div>
              <p className="text-white/90 text-[10px] leading-relaxed mb-2">Tu contrato puede rescindirse en los siguientes casos:</p>
              <ol className="text-white/80 text-[10px] leading-relaxed list-decimal list-inside space-y-1.5">
                <li>Acumular 3 actas administrativas</li>
                <li>Incurrir en las prohibiciones de sustraer documentos o pertenencias, consumir alcohol o sustancias dentro de las instalaciones, proporcionar información confidencial a externos, falsificar documentos, solicitar favores de socios, realizar operaciones que afecten a la cooperativa, o cometer actos de coacción hacia compañeros</li>
                <li>Incurrir en cualquiera de las causas de los artículos 47 y 135 de la Ley Federal del Trabajo</li>
                <li>Incurrir en faltas graves del Código de Ética NPCECPH-07-00-03 que representan un riesgo reputacional, operativo o financiero para la cooperativa</li>
                <li>No aprobar en tercera oportunidad la evaluación en materia de Prevención de Operaciones con Recursos de Procedencia Ilícita, verificada por el Comité de Comunicación y Control</li>
              </ol>
            </div>
          </div>

          <p className="text-white/90 text-[10px] leading-relaxed text-justify border-t border-white/10 pt-3">
            Toda rescisión se notificará por escrito con acuse de recibida. Si no firmas de enterado, dos testigos darán constancia de ello y el caso será turnado al Departamento Jurídico.
          </p>
        </div>

        {/* 2.9 VIGENCIA DEL REGLAMENTO */}
        <div className="flex justify-center">
          <div className="bg-[#5c92c1] text-white px-10 py-2 rounded-full font-black text-xs tracking-widest shadow-md uppercase">
            2.9 Vigencia del reglamento
          </div>
        </div>

        <div className="bg-[#14325c] rounded-2xl p-5 border border-white/10 shadow-lg">
          <p className="text-white/90 text-[11px] leading-relaxed text-justify">
            Este reglamento está en vigor desde el 16 de diciembre de 2007 y puede ser revisado, modificado o aprobado exclusivamente por el Consejo de Administración. La modificación al periodo vacacional aprobada el 20 de enero de 2023 aplica para vacaciones generadas a partir del 1 de enero de 2023, conforme al decreto publicado en el Diario Oficial de la Federación del 27 de diciembre de 2022.
          </p>
        </div>
      </div>

      <div className="flex justify-center mt-4 mb-2 z-10">
        <img src={logoBlanco} alt="Caja Huastecas" className="h-10 object-contain" />
      </div>

      <div className="flex justify-between items-center z-10 mt-2">
        <button onClick={() => setView('modulo3prevision')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
        <button onClick={() => setView('evaluacionModulo3')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
          &gt;
        </button>
      </div>
    </div>
  );
}

// --- EVALUACIÓN MÓDULO 3 ---
if (view === 'evaluacionModulo3') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e2231a] via-[#c9302c] to-[#f6c9c9] p-6 flex flex-col relative overflow-hidden">
      {/* Fondo decorativo de puntos, esquina superior izquierda */}
      <div className="absolute top-0 left-0 w-48 h-48 opacity-30 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

      {/* Líneas onduladas decorativas, esquina inferior izquierda */}
      <svg className="absolute bottom-0 left-0 w-1/2 h-40 opacity-40 pointer-events-none" viewBox="0 0 400 150" preserveAspectRatio="none">
        <path d="M0,60 C80,20 160,100 240,50 C300,20 350,70 400,50" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M0,90 C80,50 160,130 240,80 C300,50 350,100 400,80" stroke="white" strokeWidth="1.5" fill="none" opacity="0.4" />
        <path d="M0,120 C80,80 160,150 240,110 C300,80 350,130 400,110" stroke="white" strokeWidth="1.5" fill="none" opacity="0.3" />
      </svg>

      {/* Header */}
      <div className="flex justify-between items-center z-10 mb-6">
        <div></div>
        <img src={logoBlanco} alt="CHO Onboarding" className="h-10 object-contain" />
      </div>

      {/* Título */}
      <div className="flex justify-center mb-4 z-10">
        <div className="bg-white/30 backdrop-blur-sm text-white px-10 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase border border-white/40">
          EVALUACIÓN · MODULO 3
        </div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 relative z-10 max-w-4xl mx-auto w-full">

        {/* Instrucciones (acordeón) */}
        <button
          onClick={() => setInstruccionesAbiertas(v => !v)}
          className="w-full bg-white/40 hover:bg-white/50 transition-colors rounded-xl px-5 py-3 flex items-center gap-3 mb-2 shadow-md border border-white/50"
        >
          <span className={`text-[#7a1410] text-lg transition-transform ${instruccionesAbiertas ? 'rotate-180' : ''}`}>🔻</span>
          <span className="text-[#7a1410] font-black text-sm tracking-wide">INSTRUCCIONES</span>
        </button>

        {instruccionesAbiertas && (
          <div className="bg-white/60 rounded-xl p-4 mb-4 text-[#7a1410] text-xs leading-relaxed text-justify shadow-md border border-white/50">
            Lee cuidadosamente cada una de las preguntas y selecciona la respuesta que consideres correcta. Esta es la <strong>evaluación final</strong> del Módulo 3 e incluye todo lo visto a lo largo del Reglamento Interno de Trabajo: normas, obligaciones, jornada de trabajo, días de descanso, derechos y prestaciones, previsión social y sanciones. El formulario consta de 15 preguntas y necesitas <strong>al menos {PASS_THRESHOLD} aciertos</strong> para aprobar. Presiona el botón LINK para abrir el formulario aquí mismo; al terminar, presiona "Verificar mi resultado" para continuar.
          </div>
        )}

        {/* Botón LINK a la evaluación */}
        <button
          onClick={() => {
            if (GOOGLE_FORM_MODULO3_URL) {
              setFormModalOpen(true);
            } else {
              alert('El link de la evaluación del Módulo 3 todavía no está disponible. Vuelve pronto.');
            }
          }}
          className="w-full bg-[#e2231a] hover:bg-[#b31b14] transition-colors text-white rounded-xl px-6 py-4 flex items-center gap-3 mb-8 shadow-lg border-2 border-white/40 text-left"
        >
          <span className="font-black text-xs tracking-widest flex-shrink-0">LINK:</span>
          <span className="font-bold text-sm">Evaluacion modulo 3- Codigo de Ética</span>
        </button>

        {/* Resultado */}
        <div className="max-w-sm">
          <div className="bg-white/40 rounded-xl px-5 py-3 flex items-center justify-between shadow-md border border-white/50">
            <span className="text-[#7a1410] font-black text-xs tracking-widest">RESULTADO:</span>
            <span
              className="text-white font-black text-sm px-6 py-1.5 rounded-lg shadow-inner flex items-center gap-2"
              style={{ background: resultadoReal?.found ? (resultadoReal.score >= PASS_THRESHOLD ? '#22c55e' : '#e2231a') : '#e2231a' }}
            >
              {resultadoReal?.found ? `${resultadoReal.score}/15` : '0'}
              <span className="text-[10px]">▾</span>
            </span>
          </div>
        </div>

        {/* Tuni grande con burbuja de diálogo, esquina inferior derecha */}
        <div className="flex justify-end items-start gap-1 mt-6">
          <div className="bg-white text-[#142850] text-[11px] font-semibold leading-relaxed rounded-2xl rounded-br-none shadow-xl p-4 max-w-[220px] border border-blue-50">
            ¡Vaya! avanzas con rapidez, así que vamos al grano. la evaluación y las instrucciones son las mismas para por si las olvidaste échales un vistazo. buena suerte.
          </div>
          <img
            src={tuniEvaluacionImg}
            alt="Tuni"
            className="h-40 md:h-52 object-contain drop-shadow-2xl flex-shrink-0"
          />
        </div>
      </div>

      {/* Flecha de navegación (regresar) */}
      <div className="flex justify-start items-center z-10 mt-4">
        <button onClick={() => setView('modulo3sanciones')} className="text-[#7a1410] text-3xl font-black hover:scale-110 transition-transform">
          &lt;
        </button>
      </div>

      {/* MODAL del formulario, sin salir de la app */}
      {formModalOpen && GOOGLE_FORM_MODULO3_URL && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: '90vh' }}>
            {/* Encabezado del modal */}
            <div className="bg-[#7a1410] text-white px-5 py-3 flex items-center justify-between flex-shrink-0">
              <span className="font-black text-xs uppercase tracking-widest">Evaluación módulo 3</span>
              <button onClick={() => setFormModalOpen(false)} className="text-white text-xl leading-none hover:text-red-200">✕</button>
            </div>

            {/* Formulario incrustado */}
            <div className="flex-1 overflow-y-auto">
              <iframe
                src={GOOGLE_FORM_MODULO3_URL_PREFILLED}
                title="Evaluación módulo 3"
                width="100%"
                height="500"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
              >
                Cargando…
              </iframe>
            </div>

            {/* Verificación real del resultado */}
            <div className="p-4 border-t border-gray-200 flex-shrink-0 bg-gray-50">
              <button
                onClick={() => verificarResultado('modulo3')}
                disabled={verificando}
                className="w-full mb-3 py-3 rounded-2xl font-black uppercase tracking-widest text-sm shadow-md bg-[#142850] text-white hover:bg-[#0d1c38] transition-colors disabled:opacity-60"
              >
                {verificando ? 'Verificando…' : 'Ya respondí, verificar mi resultado'}
              </button>

              {resultadoReal && !resultadoReal.found && (
                <p className="text-center text-xs font-bold text-[#7a1410] mb-3">
                  {resultadoReal.error
                    ? 'No pudimos conectar con la verificación. Intenta de nuevo.'
                    : 'Aún no encontramos tu respuesta. ¿Ya enviaste el formulario? Espera unos segundos e inténtalo otra vez.'}
                </p>
              )}

              {resultadoReal?.found && (
                <p className={`text-center text-sm font-black mb-3 ${resultadoReal.score >= PASS_THRESHOLD ? 'text-green-600' : 'text-[#7a1410]'}`}>
                  {resultadoReal.score >= PASS_THRESHOLD
                    ? `✅ ¡Aprobado! Obtuviste ${resultadoReal.score}/15.`
                    : `⚠️ Obtuviste ${resultadoReal.score}/15. Necesitas al menos ${PASS_THRESHOLD}. Puedes reenviar otra respuesta en el formulario y volver a verificar.`}
                </p>
              )}

              <button
                disabled={!(resultadoReal?.found && resultadoReal.score >= PASS_THRESHOLD)}
                onClick={() => {
                  guardarProgreso('Módulo 3', resultadoReal.score, 15);
                  setModulo3Aprobado(true);
                  setFormModalOpen(false);
                  setView('modulo3Completado');
                }}
                className={`w-full py-3 rounded-2xl font-black uppercase tracking-widest text-sm shadow-lg transition-colors ${
                  resultadoReal?.found && resultadoReal.score >= PASS_THRESHOLD
                    ? 'bg-[#e2231a] text-white hover:bg-[#b31b14] cursor-pointer'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Continuar →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- MÓDULO 3 COMPLETADO EXITOSAMENTE ---
if (view === 'modulo3Completado') {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e2231a] via-[#e2585a] to-[#fbdada] flex flex-col relative overflow-hidden p-6">
      {/* Fondo decorativo de puntos, esquina superior izquierda */}
      <div className="absolute top-0 left-0 w-48 h-48 opacity-30 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>
      {/* Fondo decorativo de puntos, esquina inferior derecha */}
      <div className="absolute bottom-0 right-0 w-48 h-48 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

      {/* Confeti decorativo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {['🎉','🎊','✨','🎈','⭐'].map((emoji, i) => (
          <span
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${10 + i * 18}%`,
              top: `${15 + (i % 3) * 20}%`,
              fontSize: '1.8rem',
              animationDelay: `${i * 0.3}s`,
              animationDuration: '2.2s'
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {/* Header */}
      <div className="flex justify-between items-center z-10 mb-6">
        <div></div>
        <img src={logoBlanco} alt="CHO Onboarding" className="h-10 object-contain" />
      </div>

      {/* Título */}
      <div className="flex justify-center mb-10 z-10">
        <div className="bg-[#7a1410] text-white px-8 py-2.5 rounded-md font-black text-sm tracking-widest shadow-md uppercase text-center">
          MODULO 3 COMPLETADO EXITOSAMENTE
        </div>
      </div>

      {/* Contenido: burbuja + Tuni */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-6 z-10 max-w-3xl mx-auto w-full">
        <div className="bg-white/90 text-[#7a1410] text-sm font-semibold leading-relaxed rounded-[40px] shadow-xl p-8 max-w-xs text-center border border-white/50">
          ¡Haz finalizado el tercer módulo!! Cada reto es una oportunidad para crecer. Presiona el botón de "continuar" para seguir esta aventura juntos.
        </div>
        <img
          src={tuniImg}
          alt="Tuni"
          className="h-64 md:h-80 object-contain drop-shadow-2xl"
        />
      </div>

      {/* Botón continuar */}
      <div className="flex justify-center z-10 mb-6">
        <button
          onClick={() => setView('modules')}
          className="bg-[#e2231a] hover:bg-[#b31b14] transition-colors text-white px-14 py-3.5 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl"
        >
          Continuar recorrido
        </button>
      </div>

      {/* Líneas onduladas decorativas */}
      <svg className="absolute bottom-0 left-0 w-full h-24 opacity-40 pointer-events-none" viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0,50 C300,10 600,90 900,40 C1050,10 1150,60 1200,40" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M0,70 C300,30 600,110 900,60 C1050,30 1150,80 1200,60" stroke="white" strokeWidth="1.5" fill="none" opacity="0.35" />
      </svg>
    </div>
  );
}

  // --- 4. PANTALLA DE MÓDULOS (Dashboard Oficial) ---
  return (
    <div className="min-h-screen bg-[#14325c] p-6 relative flex flex-col justify-between overflow-hidden">
      {/* Fondo con malla de puntos finos */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
      
      {/* Header */}
      <div className="grid grid-cols-3 items-center z-10">
        <div></div>
        <img src={logoCaja} alt="Caja Huastecas" className="h-14 mx-auto" />
        <button onClick={() => { setMenuReturnView(view); setMenuOpen(true); }} className="text-white text-3xl focus:outline-none justify-self-end">☰</button>
          {menuOpen && renderMenuOverlay()}
      </div>

      {/* Tablero de Módulos */}
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto z-10">
        
        {/* Columna Izquierda: Modulos */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex justify-start mb-4">
            <div className="bg-[#e2231a] text-white px-14 py-2.5 rounded-lg font-black text-lg tracking-widest shadow-md uppercase">
              MODULOS
            </div>
          </div>

         {/* Progreso */}
<div className="flex items-center gap-4 text-white font-bold text-sm">
<span className="whitespace-nowrap text-base">progreso : {modulo4Aprobado ? '100' : (modulo3Aprobado ? '76.2' : (modulo2Aprobado ? '52.5' : (modulo1Aprobado ? '25' : '5')))}%</span>  <div className="w-full h-5 bg-[#b9d3eb] rounded-full overflow-hidden p-0.5 shadow-inner">
    <div className="bg-[#e2231a] h-full rounded-full transition-all duration-500" style={{ width: modulo4Aprobado ? '100%' : (modulo3Aprobado ? '76.2%' : (modulo2Aprobado ? '52.5%' : (modulo1Aprobado ? '25%' : '5%'))) }}></div>
  </div>
</div>

          {/* Modulo 1 */}
          <div className="bg-[#f0a3a6] rounded-xl p-4 flex justify-between items-center shadow-lg border-b-4 border-[#d17f82]">
            <div className="flex-1 text-center">
              <h3 className="font-black text-[#14325c] uppercase text-lg mb-2">Bienvenida</h3>
              <button onClick={() => setView('modulo1')} className="bg-[#e2231a] text-white px-12 py-2 rounded-lg font-bold text-xs uppercase shadow-md hover:bg-[#b31b14]">
                {modulo1Aprobado ? 'Repasar' : 'Comenzar'}
              </button>
            </div>
            <div className="bg-[#e2231a] w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl shadow-md font-bold">{modulo1Aprobado ? '✅' : '🔓'}</div>
          </div>

         {/* Modulo 2 */}
<div className="bg-[#f0a3a6] rounded-xl p-5 flex justify-between items-center shadow-md border-b-4 border-[#d17f82]">
  <div className="flex-1 text-center px-4">
    <h3 className="font-black text-[#14325c] uppercase text-base">Codigo de ética</h3>
    {modulo1Aprobado ? (
      <button onClick={() => setView('codigoetica')} className="bg-[#e2231a] text-white px-12 py-2 rounded-lg font-bold text-xs uppercase shadow-md hover:bg-[#b31b14] mt-2">
        Comenzar
      </button>
    ) : (
      <p className="text-[11px] font-bold text-[#4a1517] mt-1">¡Aprueba la evaluación de Bienvenida para desbloquear Codigo de ética!</p>
    )}
  </div>
  <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl shadow-md ${modulo1Aprobado ? 'bg-[#e2231a]' : 'bg-[#b31b14]'}`}>
    {modulo1Aprobado ? '🔓' : '🔒'}
  </div>
</div>
{/* Modulo 3 */}
<div className="bg-[#f0a3a6] rounded-xl p-5 flex justify-between items-center shadow-md border-b-4 border-[#d17f82]">
  <div className="flex-1 text-center px-4">
    <h3 className="font-black text-[#14325c] uppercase text-base">Reglamento interno de trabajo</h3>
    {modulo2Aprobado ? (
      reglamentoRevelado ? (
        <button onClick={() => setView('modulo3')} className="bg-[#e2231a] text-white px-12 py-2 rounded-lg font-bold text-xs uppercase shadow-md hover:bg-[#b31b14] mt-2">
          Comenzar
        </button>
      ) : (
        <button disabled className="bg-gray-400 text-white px-12 py-2 rounded-lg font-bold text-xs uppercase shadow-md cursor-not-allowed mt-2">
          Bloqueado
        </button>
      )
    ) : (
      <p className="text-[11px] font-bold text-[#4a1517] mt-1">¡Completa Codigo de ética para desbloquear Reglamento interno de trabajo!</p>
    )}
  </div>
  <button
    onClick={() => { if (modulo2Aprobado) setReglamentoRevelado(true); }}
    className={`w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl shadow-md ${
      modulo2Aprobado ? 'bg-[#e2231a] cursor-pointer hover:bg-[#b31b14]' : 'bg-[#b31b14] cursor-not-allowed'
    }`}
  >
    {modulo2Aprobado ? '🔓' : '🔒'}
  </button>
</div>
          {/* Modulo 4 */}
          <div className="bg-[#f0a3a6] rounded-xl p-5 flex justify-between items-center shadow-md border-b-4 border-[#d17f82]">
            <div className="flex-1 text-center px-4">
              <h3 className="font-black text-[#14325c] uppercase text-base">NOM - 035</h3>
              {modulo3Aprobado ? (
                <button onClick={() => setView('modulo4')} className="bg-[#e2231a] text-white px-12 py-2 rounded-lg font-bold text-xs uppercase shadow-md hover:bg-[#b31b14] mt-2">
                  {modulo4Aprobado ? 'Repasar' : 'Comenzar'}
                </button>
              ) : (
                <p className="text-[11px] font-bold text-[#4a1517] mt-1">¡Completa Reglamento interno de trabajo para desbloquear NOM -035!</p>
              )}
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl shadow-md ${modulo3Aprobado ? 'bg-[#e2231a]' : 'bg-[#b31b14]'}`}>
              {modulo4Aprobado ? '✅' : (modulo3Aprobado ? '🔓' : '🔒')}
            </div>
          </div>
        </div>

        {/* Columna Derecha: Contenedor con Tunim Interactivo (Movible) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative pt-6">
          {/* Burbuja fija */}
          <div className="bg-white text-[#14325c] p-6 rounded-[35px] text-[11px] font-bold leading-relaxed shadow-2xl relative max-w-sm text-center border-2 border-blue-50">
  {modulo2Aprobado 
    ? 'Recuerda siempre que el esfuerzo y la pasión abren puertas. ¡Te deseo todo el éxito! Presiona el candado del siguiente módulo para desbloquearlo por completo.'
    : '¡Mucho gusto, yo soy Tunim, y te acompañare en este viaje de bienvenida a la familia Huastecas! te guiare cada que veas lo siguiente "...!!" Por cierto, hay cosas que necesitan que les eches un ojo dentro del menú superior ¡mucha suerte!'
  }
  <div className="absolute bottom-[-10px] right-1/4 w-5 h-5 bg-white rotate-45 border-r-2 border-b-2 border-blue-50/50"></div>
</div>
          
          {/* TUNIM ARRASTRABLE POR LA PANTALLA */}
          <div 
            onMouseDown={handleMouseDown}
            style={{
              transform: `translate(${tunimPos.x}px, ${tunimPos.y}px)`,
              cursor: isDragging ? 'grabbing' : 'grab'
            }}
            className="mt-6 flex flex-col items-center transition-transform duration-75 select-none active:scale-95 touch-none"
          >
            {/* Círculo contenedor con imagen de Tuni */}
            <div className="h-64 w-64 bg-[#f9a01b] rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20 relative overflow-hidden">
              <img src={tuniImg} alt="Tunim" className="h-48 w-48 object-contain" />
            </div>
            <span className="text-white/80 text-[11px] font-black mt-3 tracking-widest uppercase bg-[#1a3c5a]/60 px-4 py-1 rounded-full border border-white/10">
              MASCOTA TUNIM (¡Arrástrame!)
            </span>
          </div>
        </div>

      </div>

      {/* Botón Volver */}
      <div className="w-full text-left z-10 pt-4">
        <button onClick={() => setView('letter')} className="text-blue-200 text-xs font-bold underline hover:text-white">
          ← Volver a la carta
        </button>
      </div>
    </div>
  );
}