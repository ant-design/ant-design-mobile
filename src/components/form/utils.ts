import type { NamePath } from 'rc-field-form/es/interface'
import { isMemo, isFragment } from 'react-is'
export function toArray<T>(candidate?: T | T[] | false): T[] {
  if (candidate === undefined || candidate === false) return []

  return Array.isArray(candidate) ? candidate : [candidate]
}

// eslint-disable-next-line @typescript-eslint/ban-types
function shouldConstruct(Component: Function) {
  const prototype = Component.prototype
  return !!(prototype && prototype.isReactComponent)
}
// https://github.com/facebook/react/blob/ce13860281f833de8a3296b7a3dad9caced102e9/packages/react-reconciler/src/ReactFiber.new.js#L225
function isSimpleFunctionComponent(type: any) {
  return (
    typeof type === 'function' &&
    !shouldConstruct(type) &&
    type.defaultProps === undefined
  )
}

export function isSafeSetRefComponent(component: any): boolean {
  if (isFragment(component)) return false
  if (isMemo(component)) return isSafeSetRefComponent(component.type)

  return !isSimpleFunctionComponent(component.type)
}

export function getFieldId(name: NamePath): string {
  return toArray(name).join('_')
}

export function scrollToField(name: NamePath): void {
  const fieldId = getFieldId(name)
  const fieldElement =
    document.getElementById(fieldId) ??
    Array.from(document.querySelectorAll<HTMLElement>('[id]')).find(element =>
      element.id.endsWith(`_${fieldId}`)
    )
  fieldElement?.scrollIntoView({ block: 'nearest' })
}
