import guidesReducer, { addGuide, updateGuideStatus } from './guidesSlice';
import { Guide } from '../components/types/Guide';
// Test AddGuide and updateGuideStatus
describe('guidesSlice', () => {
  const initialState = {
    guides: [
      {
        id: 'HE-332107',
        estado: 'Pendiente' as const,
        origen: 'Monterrey',
        destino: 'Puebla',
        destinatario: 'Maria Lopez',
        fechaCreacion: '2026-11-24',
        ultimaActualizacion: '2026-11-24',
        historial: [{ estado: 'Pendiente' as const, fecha: '2026-11-24 09:15' }]
      }
    ]
  };

  // ---------- Test: addGuide ----------
  test('should add a new guide correctly', () => {
    const newGuide: Guide = {
      id: 'HE-999999',
      estado: 'Pendiente',
      origen: 'CDMX',
      destino: 'Cancun',
      destinatario: 'Pedro Ramirez',
      fechaCreacion: '2026-12-01',
      ultimaActualizacion: '2026-12-01',
      historial: [{ estado: 'Pendiente', fecha: '2026-12-01 10:00' }]
    };

    const newState = guidesReducer(initialState, addGuide(newGuide));

    expect(newState.guides).toHaveLength(2);
    expect(newState.guides[1].id).toBe('HE-999999');
    expect(newState.guides[1].estado).toBe('Pendiente');
  });

  // ---------- Test: updateGuideStatus (Pendiente to En transito) ----------
  test('should update status from Pendiente to En transito', () => {
    const newState = guidesReducer(initialState, updateGuideStatus('HE-332107'));

    expect(newState.guides[0].estado).toBe('En transito');
    expect(newState.guides[0].historial).toHaveLength(2);
    expect(newState.guides[0].historial[1].estado).toBe('En transito');
  });

  // ---------- Test: updateGuideStatus (En transito to Entregado) ----------
  test('should update status from En transito to Entregado', () => {
    // First move to "En transito"
    let state = guidesReducer(initialState, updateGuideStatus('HE-332107'));
    // Then move to "Entregado"
    state = guidesReducer(state, updateGuideStatus('HE-332107'));

    expect(state.guides[0].estado).toBe('Entregado');
    expect(state.guides[0].historial).toHaveLength(3);
  });

  // ---------- Test: should not update if already is "Entregado" ----------
  test('should not update status if guide is already Entregado', () => {
    const deliveredState = {
      guides: [
        {
          ...initialState.guides[0],
          estado: 'Entregado' as const,
          historial: [
            { estado: 'Pendiente' as const, fecha: '2026-11-24 09:15' },
            { estado: 'En transito' as const, fecha: '2026-11-25 10:00' },
            { estado: 'Entregado' as const, fecha: '2026-11-26 12:00' }
          ]
        }
      ]
    };

    const newState = guidesReducer(deliveredState, updateGuideStatus('HE-332107'));

    expect(newState.guides[0].estado).toBe('Entregado');
    expect(newState.guides[0].historial).toHaveLength(3); // no new entry
  });
});