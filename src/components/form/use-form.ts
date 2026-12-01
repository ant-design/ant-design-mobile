import { useMemo } from 'react'
import { useForm as useRcForm } from 'rc-field-form'
import type { FormInstance as RcFormInstance } from 'rc-field-form/es/interface'
import type { FormInstance } from './form'
import { scrollToField } from './utils'

export type FormInstanceWithScrollToField = FormInstance & RcFormInstance

export function useForm(): [FormInstanceWithScrollToField] {
  const [rcForm] = useRcForm()

  const wrapForm = useMemo(
    () => ({
      ...rcForm,
      scrollToField,
    }),
    [rcForm]
  )

  return [wrapForm]
}
