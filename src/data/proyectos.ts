export interface Proyecto {
  id: 'les-antoja' | 'atelier-decants';
  nombre: string;
  rubro: string;
  ubicacion: string;
  resumen: string;
  objetivo: string;
  resultadosClave: string[];
  imagenFull: string;
  acentoColor: string;
}

export const PROYECTOS: Proyecto[] = [
  {
    id: 'les-antoja',
    nombre: 'Les Antoja?',
    rubro: 'Pastelería Artesanal & Café de Especialidad',
    ubicacion: 'Capiatá, Paraguay',
    resumen:
      'Catálogo digital cálido y apetitoso con control de stock en tiempo real, carrito de pedidos y reservas personalizadas para eventos.',
    objetivo:
      'Facilitar que los clientes vean qué hay disponible hoy en vitrina, armen su pedido y lo confirmen directo por WhatsApp sin demoras.',
    resultadosClave: [
      'Catálogo filtrable por categorías (Cookies, Tortas, Saludables, Eventos) con indicador de stock en vivo.',
      'Sistema claro de pedidos con anticipación y seña del 50% para tortas personalizadas.',
      'Formulario dedicado para presupuestos de mesas dulces y eventos especiales.',
    ],
    imagenFull: '/proyectos/les-antoja-full.png',
    acentoColor: '#D97706',
  },
  {
    id: 'atelier-decants',
    nombre: 'Atelier Decants',
    rubro: 'Perfumería de Autor, Diseñador & Nicho',
    ubicacion: 'Envíos a todo Paraguay',
    resumen:
      'Vitrina de lujo en modo oscuro con selección de tamaños (3ml, 5ml y 10ml), asesor olfativo interactivo y bolsa de compra rápida.',
    objetivo:
      'Transmitir exclusividad y confianza en perfumes 100% originales, guiando al comprador indeciso hacia su fragancia ideal.',
    resultadosClave: [
      'Test interactivo de 3 pasos ("Encuentra una fragancia que hable de ti") que recomienda perfumes según ocasión y estilo.',
      'Guía visual de rendimiento por mililitros y atomizaciones para eliminar dudas antes de comprar.',
      'Bolsa de pedidos integrada con confirmación instantánea por WhatsApp y códigos únicos.',
    ],
    imagenFull: '/proyectos/atelier-decants-full.png',
    acentoColor: '#F59E0B',
  },
];