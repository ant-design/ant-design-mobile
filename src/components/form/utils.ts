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

/**
 * The id `Form.Item` assigns to its child: `${formName}_${fieldPath}` when the
 * form has a name, `${fieldPath}` otherwise.
 */
export function getFieldId(name: NamePath, formName?: string): string {
  const fieldPath = toArray(name).join('_')
  return formName ? `${formName}_${fieldPath}` : fieldPath
}

const formNames = new WeakMap<object, string>()

export function registerFormName(form: object, name?: string): void {
  if (name) {
    formNames.set(form, name)
  } else {
    formNames.delete(form)
  }
}

/**
 * Scrolls to the element `Form.Item` rendered for `name`. The id lookup is exact
 * and scoped to the form the instance belongs to, so neither `address` inside a
 * form that also has `billing_address` nor a field of another form can be
 * picked by mistake.
 */
export function scrollToField(name: NamePath, form?: object): void {
  const formName = form ? formNames.get(form) : undefined
  const fieldElement = document.getElementById(getFieldId(name, formName))
  fieldElement?.scrollIntoView({ block: 'nearest' })
}
