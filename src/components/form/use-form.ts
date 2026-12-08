import { useMemo } from 'react'
import { useForm as useRcForm } from 'rc-field-form'
import type {
  FormInstance as RcFormInstance,
  NamePath,
} from 'rc-field-form/es/interface'
import type { FormInstance } from './form'
import { scrollToField } from './utils'

export type FormInstanceWithScrollToField<Values = any> = FormInstance &
  RcFormInstance<Values>

export function useForm<Values = any>(
  form?: RcFormInstance<Values>
): [FormInstanceWithScrollToField<Values>] {
  const [rcForm] = useRcForm(form)

  const wrapForm = useMemo<FormInstanceWithScrollToField<Values>>(() => {
    const wrapped = { ...rcForm } as FormInstanceWithScrollToField<Values>
    // The form name is registered by `Form` itself, so the lookup can stay
    // scoped to this form instead of matching any id in the document.
    wrapped.scrollToField = (name: NamePath) => scrollToField(name, wrapped)
    return wrapped
  }, [rcForm])

  return [wrapForm]
}
