import React, { forwardRef, useImperativeHandle, useMemo } from 'react'
import type { ReactNode } from 'react'
import classNames from 'classnames'
import { NativeProps } from '../../utils/native-props'
import List, { ListProps } from '../list'
import RcForm from 'rc-field-form'
import type {
  FormProps as RcFormProps,
  FormInstance as RCFormInstance,
} from 'rc-field-form'
import { defaultFormContext, FormContext, FormContextType } from './context'
import { mergeProps } from '../../utils/with-default-props'
import { Header } from './header'
import { useConfig } from '../config-provider'
import merge from 'deepmerge'
import { FormArray } from './form-array'
import { traverseReactNode } from '../../utils/traverse-react-node'
import { useForm } from './use-form'
import { registerFormName, scrollToField } from './utils'
import type { NamePath, ValidateErrorEntity } from 'rc-field-form/es/interface'

const classPrefix = 'adm-form'

export type FormInstance = Pick<
  RCFormInstance,
  | 'getFieldValue'
  | 'getFieldsValue'
  | 'getFieldError'
  | 'getFieldsError'
  | 'isFieldTouched'
  | 'isFieldsTouched'
  | 'resetFields'
  | 'setFields'
  | 'setFieldValue'
  | 'setFieldsValue'
  | 'submit'
  | 'validateFields'
> & {
  scrollToField: (name: NamePath) => void
}

export type FormProps = Pick<
  RcFormProps,
  | 'form'
  | 'initialValues'
  | 'name'
  | 'preserve'
  | 'validateMessages'
  | 'validateTrigger'
  | 'onFieldsChange'
  | 'onFinish'
  | 'onFinishFailed'
  | 'onValuesChange'
  | 'children'
> &
  NativeProps<
    '--border-inner' | '--border-top' | '--border-bottom' | '--prefix-width'
  > &
  Partial<FormContextType> & {
    footer?: ReactNode
    mode?: ListProps['mode']
    scrollToFirstError?: boolean
  }

const defaultProps = defaultFormContext

export const Form = forwardRef<FormInstance, FormProps>((p, ref) => {
  const props = mergeProps(defaultProps, p)
  const {
    className,
    style,
    hasFeedback,
    children,
    layout,
    footer,
    mode,
    disabled,
    requiredMarkStyle,
    scrollToFirstError,
    ...formProps
  } = props

  const [internalForm] = useForm()
  const form = useMemo<FormInstance & RCFormInstance>(() => {
    // `form` may be a raw rc-field-form instance, which has no scrollToField:
    // wrap it so the ref and the rendered form both implement FormInstance.
    const instance = (formProps.form ?? internalForm) as RCFormInstance
    registerFormName(instance, formProps.name)
    return {
      ...instance,
      scrollToField: (name: NamePath) => scrollToField(name, instance),
    } as FormInstance & RCFormInstance
  }, [formProps.form, formProps.name, internalForm])

  useImperativeHandle(ref, () => form)

  const { locale } = useConfig()

  const validateMessages = useMemo(
    () =>
      merge(
        locale.Form.defaultValidateMessages,
        formProps.validateMessages || {}
      ),
    [locale.Form.defaultValidateMessages, formProps.validateMessages]
  )

  const lists: ReactNode[] = []

  let currentHeader: ReactNode = null
  let items: ReactNode[] = []
  let count = 0
  function collect() {
    if (items.length === 0) return
    count += 1
    lists.push(
      <List header={currentHeader} key={count} mode={mode}>
        {items}
      </List>
    )
    items = []
  }
  traverseReactNode(props.children as ReactNode, child => {
    if (React.isValidElement(child)) {
      if (child.type === Header) {
        collect()
        currentHeader = child.props.children
        return
      }
      if (child.type === FormArray) {
        collect()
        lists.push(child)
        return
      }
    }
    items.push(child)
  })
  collect()

  return (
    <RcForm
      className={classNames(classPrefix, className)}
      style={style}
      {...formProps}
      form={form}
      onFinishFailed={(errorInfo: ValidateErrorEntity) => {
        if (scrollToFirstError) {
          const firstErrorName = errorInfo.errorFields?.[0]?.name
          if (firstErrorName) {
            form.scrollToField(firstErrorName)
          }
        }
        formProps.onFinishFailed?.(errorInfo)
      }}
      validateMessages={validateMessages}
    >
      <FormContext.Provider
        value={{
          name: formProps.name,
          hasFeedback,
          layout,
          requiredMarkStyle,
          disabled,
        }}
      >
        {lists}
      </FormContext.Provider>
      {footer && <div className={`${classPrefix}-footer`}>{footer}</div>}
    </RcForm>
  )
})
