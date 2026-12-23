import { factory } from '../../utils/factory.js'

export const createCompareUnits = /* #__PURE__ */ factory(
  'compareUnits', ['typed'], ({ typed }) => ({
    'Unit, Unit': typed.referToSelf(self => (x, y) => {
      if (!x.equalBase(y)) {
        throw new Error('Cannot compare units with different base')
      }
      const yUnit = y.clone()
      yUnit.value = null
      const xValue = x.toNumeric(yUnit)
      const yValue = y.toNumeric(yUnit)
      return typed.find(self, [x.valueType(), y.valueType()])(xValue, yValue)
    })
  })
)
