import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import { CSSTransition, SwitchTransition } from 'react-transition-group';

const empresas = {
    ecg_ingenieria: {
        nombre: "CENTRO DE INGENIERÍA Y ABASTECIMIENTO ECG",
        logo: "/logos/ecg_logo.png", // Asegúrate de tener una imagen del logo
        imagen: "/img/ecg_portada.jpg", // Asegúrate de tener una imagen de portada
        objetivo: "Ser el socio estratégico de referencia en soluciones integrales ",
        alcance: "ZONA CENTRO Y BAJÍO (Qro, Gto, Ags, SLP, Mich, Jal, Zac) [cite: 188]",
        mision: "Ofrecer soluciones integrales e inteligentes en ingeniería, capacitación, mantenimiento y abastecimiento. ",
        dedicacion: "Soluciones de ingeniería, sustentabilidad y mantenimiento industrial.",
        color: "#C62828", // Rojo Profundo (Color Principal según PDF)
        colorTexto: "#263238", // Gris Oscuro para texto
        colorSecundario: "#0D47A1", // Azul Profundo (Color Secundario según PDF)
        lema: "NUESTRO ÉXITO DEPENDE DEL ÉXITO DE NUESTROS CLIENTES [cite: 3]",
        navegacion: {
            somos: "Fundada en 2000 en Querétaro por el Ing. Erasmo Cuaya (20+ años de experiencia).\n\nNos hemos consolidado como un socio confiable en soluciones integrales de ingeniería industrial y comercial.\n\nFilosofía: 'Un excelente proveedor es un excelente socio'. [cite: 6, 13]",
            contacto: "📧 Ingeniería: centroecging@gmail.com\n📧 Facturación: facturacionecging@gmail.com\n📞 Cel (Ing. Juan E. Cuaya): 442 6691732\n📱 WhatsApp Oficina: 442 6767490\n📍 Horario: Lunes a Viernes 08:00 - 18:00 hrs [cite: 194-198]",
            miembros: {
                descripcion: "Liderado por expertos con amplia trayectoria en el sector:",
                equipo: [
                    { imagen: "/img/ing_cuaya.jpg", numero: "20+", cargo: "Años de experiencia - Ing. Juan Erasmo Cuaya [cite: 6, 7]" },
                    { imagen: "/img/equipo.jpg", numero: "100%", cargo: "Compromiso con la Calidad y Puntualidad" },
                    { imagen: "/img/clientes.jpg", numero: "TOP", cargo: "Clientes como AIQ, KARTESIS y STANT [cite: 171-184]" }
                ]
            },
            // Estructura de servicios categorizada para mejor visualización
            servicios: {
                ingenieria: "• Energía Industrial Integral (Eléctrico, Neumático, Hidráulico) [cite: 30]\n• Diseño y Montaje de Subestaciones [cite: 36]\n• Optimización de Layout Industrial [cite: 40]\n• Construcción de Almacenes y Pailería Especializada [cite: 44, 46]\n• Maquinaria Especializada [cite: 60]",
                sustentabilidad: "• Proyectos de Eficiencia Energética [cite: 66]\n• Corrección de Factor de Potencia [cite: 70]\n• Sistemas de Cogeneración [cite: 80]\n• Amparos para DAP (Derecho Alumbrado Público) [cite: 82]\n• Abastecimiento Sustentable [cite: 94]",
                mantenimiento: "• Mantenimiento Sustentable (Preventivo/Correctivo) [cite: 100]\n• Transformadores (Secos, Pedestal, Poste) [cite: 107]\n• Abastecimiento Eléctrico (Baja y Media Tensión) [cite: 111]",
                consultoria: "• Sistemas de Gestión Ambiental y Seguridad [cite: 126, 132]\n• Desarrollo Organizacional y Liderazgo [cite: 139]\n• Electricidad Industrial y Código RED [cite: 159, 164]\n• Capacitación Técnica Especializada"
            },
            politicas: "1. Enfoque Proactivo en las Necesidades del Cliente.\n2. Mejora Continua Basada en Retroalimentación.\n3. Medición y Seguimiento de Satisfacción.\n4. Formación y Empoderamiento del Equipo.\n5. Comunicación Clara y Transparente. "
        }
    },
    // Mantengo un placeholder para que el selector funcione si agregas más empresas
    empresa2: {
        nombre: "EcoPower Energía",
        logo: "/logos/logo2.png",
        imagen: "/img/empresa2.jpg",
        objetivo: "Ejemplo de otra empresa",
        alcance: "Internacional",
        mision: "Ejemplo",
        dedicacion: "Energía",
        color: "#E65100",
        colorTexto: "#E65100",
        colorSecundario: "#FB8C00",
        navegacion: {
            somos: "Texto de ejemplo...",
            contacto: "contacto@ejemplo.com",
            miembros: { descripcion: "Equipo", equipo: [] },
            servicios: "Servicio 1\nServicio 2",
            politicas: "Políticas ejemplo"
        }
    }
};

function App() {
    const [empresaActual, setEmpresaActual] = useState('ecg_ingenieria');
    const [seccionActual, setSeccionActual] = useState('inicio');
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuAbierto, setMenuAbierto] = useState(false);
    const [mostrarSelectorEmpresas, setMostrarSelectorEmpresas] = useState(false);
    const nodeRef = useRef(null);
    const titleRef = useRef(null);
    const empresa = empresas[empresaActual];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const cambiarEmpresa = (key) => {
        setEmpresaActual(key);
        setSeccionActual('inicio');
        setMenuAbierto(false);
        setMostrarSelectorEmpresas(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cambiarSeccion = (seccion) => {
        setSeccionActual(seccion);
        setMenuAbierto(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const SeccionMiembros = ({ descripcion, equipo }) => (
        <SwitchTransition mode="out-in">
            <CSSTransition
                key={`${empresaActual}-miembros`}
                timeout={300}
                classNames="fade"
                nodeRef={nodeRef}
            >
                <div ref={nodeRef} className="info-section">
                    <h3>Nuestro Equipo</h3>
                    <p className="section-description">{descripcion}</p>
                    <div className="miembros-container">
                        {equipo.map((miembro, index) => (
                            <div key={index} className="miembro-card">
                                <div className="miembro-imagen-container" style={{borderColor: empresa.colorSecundario}}>
                                    <img 
                                        src={miembro.imagen} 
                                        alt={`Miembro ${index + 1}`} 
                                        className="miembro-imagen"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="miembro-info">
                                    <h4 style={{color: empresa.color}}>{miembro.numero}</h4>
                                    <p>{miembro.cargo}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </CSSTransition>
        </SwitchTransition>
    );

    // Nuevo componente para Servicios Categorizados
    const SeccionServicios = ({ servicios }) => (
        <SwitchTransition mode="out-in">
            <CSSTransition
                key={`${empresaActual}-servicios`}
                timeout={300}
                classNames="fade"
                nodeRef={nodeRef}
            >
                <div ref={nodeRef} className="info-section">
                    <h3>Nuestros Servicios Integrales</h3>
                    <div className="servicios-grid">
                        {Object.entries(servicios).map(([key, content]) => (
                            <div key={key} className="servicio-card" style={{borderTopColor: empresa.color}}>
                                <h4 style={{color: empresa.colorSecundario}}>
                                    {key.charAt(0).toUpperCase() + key.slice(1)}
                                </h4>
                                <div className="section-content">
                                    {content.split('\n').map((line, i) => (
                                        <p key={i} className="servicio-item">{line}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </CSSTransition>
        </SwitchTransition>
    );

    const SeccionContenido = ({ titulo, contenido }) => (
        <SwitchTransition mode="out-in">
            <CSSTransition
                key={`${empresaActual}-${titulo}`}
                timeout={300}
                classNames="fade"
                nodeRef={nodeRef}
            >
                <div ref={nodeRef} className="info-section">
                    <h3>{titulo}</h3>
                    <div className="section-content" style={{ whiteSpace: 'pre-line' }}>
                        {contenido.split('\n').map((paragraph, i) => (
                            <p key={i}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            </CSSTransition>
        </SwitchTransition>
    );

    const renderSeccion = () => {
        switch(seccionActual) {
            case 'somos': 
                return <SeccionContenido titulo="¿Quiénes somos?" contenido={empresa.navegacion.somos} />;
            case 'contacto': 
                return <SeccionContenido titulo="Contacto" contenido={empresa.navegacion.contacto} />;
            case 'miembros': 
                return <SeccionMiembros {...empresa.navegacion.miembros} />;
            case 'servicios': 
                // Detecta si es objeto (nuevo formato ECG) o string
                return typeof empresa.navegacion.servicios === 'object' 
                    ? <SeccionServicios servicios={empresa.navegacion.servicios} />
                    : <SeccionContenido titulo="Nuestros Servicios" contenido={empresa.navegacion.servicios} />;
            case 'Politicas': 
                return <SeccionContenido titulo="Políticas de Calidad" contenido={empresa.navegacion.politicas} />;
            default: 
                return (
                    <div className="inicio-container">
                        <div className="portada-container">
                            <img 
                                src={empresa.imagen} 
                                alt="Portada Corporativa" 
                                className="portada-image" 
                                loading="eager"
                            />
                            <div className="overlay-text">
                                <h2>{empresa.lema}</h2>
                            </div>
                        </div>
                        
                        <div className="inicio-grid">
                            <div className="tarjeta-inicio" style={{ borderLeftColor: empresa.color }}>
                                <h4 style={{color: empresa.colorSecundario}}>Objetivo</h4>
                                <p>{empresa.objetivo}</p>
                            </div>
                            <div className="tarjeta-inicio" style={{ borderLeftColor: empresa.color }}>
                                <h4 style={{color: empresa.colorSecundario}}>Alcance</h4>
                                <p>{empresa.alcance}</p>
                            </div>
                            <div className="tarjeta-inicio" style={{ borderLeftColor: empresa.color }}>
                                <h4 style={{color: empresa.colorSecundario}}>Misión</h4>
                                <p>{empresa.mision}</p>
                            </div>
                            <div className="tarjeta-inicio" style={{ borderLeftColor: empresa.color }}>
                                <h4 style={{color: empresa.colorSecundario}}>Dedicación</h4>
                                <p>{empresa.dedicacion}</p>
                            </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="App" style={{ color: empresa.colorTexto }}>
            <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
                <div className="header-content">
                    <div className="header-top">
                        <SwitchTransition mode="out-in">
                            <CSSTransition
                                key={empresaActual}
                                nodeRef={titleRef}
                                timeout={300}
                                classNames="title-animation"
                            >
                                <h1 
                                    className="titulo" 
                                    ref={titleRef} 
                                    style={{ color: empresa.color }}
                                    onClick={() => setMostrarSelectorEmpresas(!mostrarSelectorEmpresas)}
                                >
                                    {empresa.nombre}
                                </h1>
                            </CSSTransition>
                        </SwitchTransition>
                        
                        <button className="menu-button" onClick={() => setMenuAbierto(!menuAbierto)}>
                            <svg viewBox="0 0 24 24" width="24" height="24">
                                <path fill={empresa.color} d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
                            </svg>
                        </button>
                    </div>
                    
                    <div className={`logo-container ${mostrarSelectorEmpresas ? 'abierto' : ''}`}>
                        {Object.keys(empresas).map((key) => (
                            <div 
                                key={key}
                                className={`logo-wrapper ${empresaActual === key ? 'active' : ''}`}
                                onClick={() => cambiarEmpresa(key)}
                                style={{ borderColor: empresaActual === key ? empresa.color : 'transparent' }}
                            >
                                <img src={empresas[key].logo} alt="Logo" className="logo" />
                            </div>
                        ))}
                    </div>
                </div>
            </header>

            <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${menuAbierto ? 'abierto' : ''}`} style={{backgroundColor: empresa.colorSecundario}}>
                <ul>
                    {['inicio', 'somos', 'servicios', 'miembros', 'Politicas', 'contacto'].map((item) => (
                        <li 
                            key={item}
                            className={seccionActual === item ? 'active' : ''}
                            onClick={() => cambiarSeccion(item)}
                            style={{
                                borderBottom: seccionActual === item ? `3px solid ${empresa.color}` : 'none',
                                color: '#fff' 
                            }}
                        >
                            {item === 'inicio' ? 'Inicio' : 
                             item === 'somos' ? 'Nosotros' : 
                             item.charAt(0).toUpperCase() + item.slice(1)}
                        </li>
                    ))}
                </ul>
            </nav>

            <main className="main-content">
                <SwitchTransition mode="out-in">
                    <CSSTransition
                        key={`${empresaActual}-${seccionActual}`}
                        timeout={500}
                        classNames="content-animation"
                        nodeRef={nodeRef}
                    >
                        <div ref={nodeRef} className="empresa-info">
                            {renderSeccion()}
                        </div>
                    </CSSTransition>
                </SwitchTransition>
            </main>

            <footer className="footer" style={{backgroundColor: empresa.color}}>
                <p>© {new Date().getFullYear()} {empresa.nombre}</p>
                <div className="footer-links">
                    <a href="#contacto">Contacto</a>
                </div>
            </footer>
        </div>
    );
}

export default App;