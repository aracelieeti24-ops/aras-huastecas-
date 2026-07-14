import React, { useState, useEffect } from 'react';
import { auth, googleProvider } from './firebase';
import { 
  signInWithPopup, 
  onAuthStateChanged,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from 'firebase/auth';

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

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
  const [formConfirmado, setFormConfirmado] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);

  // 👉 PEGA AQUÍ EL LINK DE TU GOOGLE FORM (termina en ?embedded=true)
  const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfUgqve09I891cNhvyggmneRqsuc70clVjLsZMTQh0lgxhUgQ/viewform?embedded=true";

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

  // ESTADOS PARA EL MOVIMIENTO DE TUNIM (Arrastrar con el mouse)
  const [tunimPos, setTunimPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // Marca el módulo 1 como aprobado cuando el resultado final sea 9 o 10 de 10
  useEffect(() => {
    if (quizFinished && quizScore >= 9) {
      setModulo1Aprobado(true);
    }
  }, [quizFinished, quizScore]);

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

  // --- 1. PANTALLA DE REGISTRO ---
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-[40px] shadow-2xl w-full max-w-md text-center border border-gray-100">
          <img src={logoCaja} alt="Logo" className="h-16 mx-auto mb-6" />
          <h2 className="text-[#142850] text-2xl font-black mb-8">Registrar Usuario</h2>
          <form onSubmit={handleAuth} className="space-y-5">
            <button type="button" onClick={() => signInWithPopup(auth, googleProvider)} className="w-full border-2 border-black py-3 rounded-2xl flex items-center justify-center gap-3 font-bold text-gray-600 text-sm">
              <img src="https://www.google.com/favicon.ico" className="w-4" alt="G" />
              Ingresar con Google
            </button>
            <div className="text-left">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Correo electrónico</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@domain.com" className="w-full p-4 bg-[#eff6ff] rounded-2xl outline-none mt-1 text-sm" />
            </div>
            <div className="text-left relative">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Contraseña</label>
              <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full p-4 bg-[#eff6ff] rounded-2xl outline-none mt-1 text-sm" />
              <button type="button" onClick={() => sendPasswordResetEmail(auth, email)} className="text-[10px] text-blue-600 font-bold uppercase mt-2 w-full text-right hover:underline">¿OLVIDASTE TU CONTRASEÑA?</button>
            </div>
            <button type="submit" className="w-full bg-[#142850] text-white py-4 rounded-2xl font-bold uppercase text-xs tracking-widest shadow-lg">REGISTRARTE</button>
          </form>
        </div>
      </div>
    );
  }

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
          <button className="text-white text-3xl focus:outline-none justify-self-end">☰</button>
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
          <button className="text-[#142850] text-3xl focus:outline-none">☰</button>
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
          <button className="text-white text-3xl focus:outline-none">☰</button>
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
          <button className="text-[#142850] text-3xl focus:outline-none">☰</button>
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
              Lee cuidadosamente cada una de las preguntas y selecciona la respuesta que consideres correcta. Esta es la <strong>evaluación final</strong> del Módulo 1 e incluye todo lo visto a lo largo del recorrido: la carta de bienvenida, generalidades (misión, visión y valores), quiénes somos, el catálogo de servicios, el organigrama, la relación laboral, derechos y prestaciones, previsión social y contacto. Presiona el botón LINK para abrir el formulario aquí mismo, contéstalo y al terminar confirma para continuar.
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
                style={{ background: formConfirmado ? '#22c55e' : '#e2231a' }}
              >
                {formConfirmado ? '✔' : '0'}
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
          <button onClick={() => setView('contacto')} className="text-[#7a1410] text-3xl font-black hover:scale-110 transition-transform">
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

              {/* Formulario incrustado */}
              <div className="flex-1 overflow-y-auto">
                <iframe
                  src={GOOGLE_FORM_URL}
                  title="Evaluación módulo 1"
                  width="100%"
                  height="500"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                >
                  Cargando…
                </iframe>
              </div>

              {/* Confirmación y continuar */}
              <div className="p-4 border-t border-gray-200 flex-shrink-0 bg-gray-50">
                <label className="flex items-start gap-3 cursor-pointer mb-3">
                  <input
                    type="checkbox"
                    checked={formConfirmado}
                    onChange={(e) => setFormConfirmado(e.target.checked)}
                    className="mt-0.5 w-4 h-4 flex-shrink-0"
                  />
                  <span className="text-[#7a1410] text-xs font-bold leading-relaxed">
                    Confirmo que ya respondí el formulario y obtuve 9 o 10 aciertos.
                  </span>
                </label>
                <button
                  disabled={!formConfirmado}
                  onClick={() => { setModulo1Aprobado(true); setFormModalOpen(false); setView('moduloCompletado'); }}
                  className={`w-full py-3 rounded-2xl font-black uppercase tracking-widest text-sm shadow-lg transition-colors ${
                    formConfirmado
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
          <button className="text-white text-3xl focus:outline-none">☰</button>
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
          <button className="text-[#142850] text-3xl focus:outline-none">☰</button>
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
          <button className="text-white text-3xl focus:outline-none">☰</button>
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
          <button className="text-white text-3xl focus:outline-none">☰</button>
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
          <button onClick={() => setView('contacto')} className="text-[#e2231a] text-3xl font-black hover:scale-110 transition-transform">
            &gt;
          </button>
        </div>
      </div>
    );
  }

  // --- NUEVA: PANTALLA 8. CONTACTO + 9. ANEXOS ---
  if (view === 'contacto') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#a9cbe8] via-[#4f7fb0] to-[#0d2340] p-6 flex flex-col relative overflow-hidden">
        {/* Fondo decorativo de puntos, esquina superior izquierda */}
        <div className="absolute top-0 left-0 w-40 h-40 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:14px_14px]"></div>

        {/* Header */}
        <div className="flex justify-end z-10 mb-2">
          <button className="text-white text-3xl focus:outline-none">☰</button>
        </div>

        {/* Contenido: Tuni grande a la izquierda + textos a la derecha */}
        <div className="flex-1 flex flex-col lg:flex-row items-center gap-6 z-10 max-w-5xl mx-auto w-full">
          
          {/* Tuni grande, columna izquierda */}
          <div className="flex-shrink-0 flex items-center justify-center lg:w-1/3">
            <img
              src={tuniImg}
              alt="Tuni"
              className="h-56 md:h-72 lg:h-80 object-contain drop-shadow-2xl"
            />
          </div>

          {/* Columna derecha: contenido */}
          <div className="flex-1 flex flex-col gap-4 w-full">
            {/* 8. CONTACTO */}
            <div className="bg-[#5c92c1]/70 rounded-xl overflow-hidden border border-white/30 shadow-lg">
              <div className="bg-[#142850] text-center py-2 font-black text-white text-sm uppercase tracking-widest">
                8. CONTACTO
              </div>
              <ol className="p-4 text-white text-[11px] leading-relaxed space-y-3 list-decimal list-inside text-justify">
                <li>
                  Caja Huastecas, es un equipo de trabajo que a pesar de las distancias y mediante una comunicación constante, se identifica como una institución sólida y confiable. A partir de hoy, <strong>eres pieza elemental</strong> en la organización de esta tu nueva Familia Huastecas.
                </li>
                <li>
                  Para cualquier información el departamento de Recursos Humanos se encuentra a tu disposición en las instalaciones del Corporativo Caja Huastecas en la línea telefónica (442) 3486695, Extensión 13, o bien podrás contactarnos por mensajero interno o por celular corporativo en donde con gusto podremos apoyarte en cualquier situación que se te presente.
                </li>
              </ol>
            </div>

            {/* 9. ANEXOS */}
            <div className="bg-[#5c92c1]/70 rounded-xl overflow-hidden border border-white/30 shadow-lg">
              <div className="bg-[#142850] text-center py-2 font-black text-white text-sm uppercase tracking-widest">
                9. ANEXOS
              </div>
              <p className="p-4 text-white text-[11px] leading-relaxed text-justify">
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
      const aprobado = quizScore >= 9;
      return (
        <div className="min-h-screen bg-[#14325c] flex flex-col items-center justify-center p-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>

          <div className="bg-white/10 border border-white/20 rounded-3xl p-10 max-w-lg w-full text-center z-10 shadow-2xl">
            <div className="text-7xl mb-4">{aprobado ? '🏆' : '💪'}</div>
            <h2 className="text-white font-black text-3xl mb-2 uppercase tracking-wide">
              {aprobado ? '¡Felicidades!' : '¡Sigue intentando!'}
            </h2>
            <p className="text-blue-200 text-sm mb-6">
              {aprobado ? '¡Aprobaste la evaluación!' : 'Necesitas 9 o 10 aciertos para aprobar. ¡No te rindas!'}
            </p>

            {/* Círculo de puntaje */}
            <div className={`mx-auto w-36 h-36 rounded-full flex flex-col items-center justify-center mb-6 shadow-xl border-4 ${aprobado ? 'border-green-400 bg-green-500/20' : 'border-red-400 bg-red-500/20'}`}>
              <span className="text-white font-black text-4xl">{pct}%</span>
              <span className="text-white/70 text-xs">{quizScore}/{totalPreguntas}</span>
            </div>

            <div className="flex flex-col gap-3">
              {aprobado ? (
                <button onClick={() => setView('organigrama')} className="bg-[#e2231a] text-white py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#b31b14] transition-colors shadow-lg">
                  Para terminar debes darle siguiente y descubre nuevas aventuras
                </button>
              ) : (
                <button onClick={resetQuiz} className="bg-[#e2231a] text-white py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-[#b31b14] transition-colors shadow-lg">
                  Intentar de nuevo
                </button>
              )}
              {aprobado && (
                <button onClick={resetQuiz} className="bg-white/20 text-white py-3 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/30 transition-colors">
                  Intentar de nuevo
                </button>
              )}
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

  // --- 4. PANTALLA DE MÓDULOS (Dashboard Oficial) ---
  return (
    <div className="min-h-screen bg-[#14325c] p-6 relative flex flex-col justify-between overflow-hidden">
      {/* Fondo con malla de puntos finos */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
      
      {/* Header */}
      <div className="grid grid-cols-3 items-center z-10">
        <div></div>
        <img src={logoCaja} alt="Caja Huastecas" className="h-14 mx-auto" />
        <button className="text-white text-3xl focus:outline-none justify-self-end">☰</button>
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
            <span className="whitespace-nowrap text-base">progreso : {modulo1Aprobado ? '25' : '5'}%</span>
            <div className="w-full h-5 bg-[#b9d3eb] rounded-full overflow-hidden p-0.5 shadow-inner">
              <div className="bg-[#e2231a] h-full rounded-full transition-all duration-500" style={{ width: modulo1Aprobado ? '25%' : '5%' }}></div>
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
                <p className="text-[11px] font-bold text-[#4a1517] mt-1">¡Ya lo desbloqueaste! Muy pronto disponible.</p>
              ) : (
                <p className="text-[11px] font-bold text-[#4a1517] mt-1">¡Aprueba la evaluación de Bienvenida (9 o 10 aciertos) para desbloquear Codigo de ética!</p>
              )}
            </div>
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl shadow-md ${modulo1Aprobado ? 'bg-[#e2231a]' : 'bg-[#b31b14]'}`}>
              {modulo1Aprobado ? '🔓' : '🔒'}
            </div>
          </div>

          {/* Modulo 3 */}
          <div className="bg-[#f0a3a6] rounded-xl p-5 flex justify-between items-center shadow-md border-b-4 border-[#d17f82]">
            <div className="flex-1 text-center px-4">
              <h3 className="font-black text-[#14325c] uppercase text-base">Reglamento interno</h3>
              <p className="text-[11px] font-bold text-[#4a1517] mt-1">¡Completa Codigo de ética para desbloquear Reglamento interno!</p>
            </div>
            <div className="bg-[#b31b14] w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl shadow-md">🔒</div>
          </div>

          {/* Modulo 4 */}
          <div className="bg-[#f0a3a6] rounded-xl p-5 flex justify-between items-center shadow-md border-b-4 border-[#d17f82]">
            <div className="flex-1 text-center px-4">
              <h3 className="font-black text-[#14325c] uppercase text-base">NOM - 035</h3>
              <p className="text-[11px] font-bold text-[#4a1517] mt-1">¡Completa Codigo de ética para desbloquear NOM -035!</p>
            </div>
            <div className="bg-[#b31b14] w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl shadow-md">🔒</div>
          </div>
        </div>

        {/* Columna Derecha: Contenedor con Tunim Interactivo (Movible) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative pt-6">
          {/* Burbuja fija */}
          <div className="bg-white text-[#14325c] p-6 rounded-[35px] text-[11px] font-bold leading-relaxed shadow-2xl relative max-w-sm text-center border-2 border-blue-50">
            ¡Mucho gusto, yo soy Tunim, y te acompañare en este viaje de bienvenida a la familia Huastecas! te guiare cada que veas lo siguiente "...!!" Por cierto, hay cosas que necesitan que les eches un ojo dentro del menú superior ¡mucha suerte!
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