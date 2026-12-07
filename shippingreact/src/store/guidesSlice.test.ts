import guidesReducer from './guidesSlice';

describe('guidesSlice', () => {
  const initialState = {
    guides: [],
    loading: false,
    error: null,
  };

  test('should return the initial state', () => {
    expect(guidesReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });
});