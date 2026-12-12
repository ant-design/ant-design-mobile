import React, { useRef, useState } from 'react'
import { Popup } from 'antd-mobile'
import { fireEvent, render, userEvent, waitFor } from 'testing'
import {
  reduceMotion,
  restoreMotion,
} from '../../../utils/reduce-and-restore-motion'
import SwipeAction, { Action, SwipeActionRef } from '..'

describe('SwipeAction action callback parent updates', () => {
  const width = 80
  const originalWidth = Object.getOwnPropertyDescriptor(
    HTMLElement.prototype,
    'offsetWidth'
  )

  beforeAll(() => {
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
      configurable: true,
      value: width,
    })
  })

  afterAll(() => {
    if (originalWidth) {
      Object.defineProperty(HTMLElement.prototype, 'offsetWidth', originalWidth)
    }
  })

  beforeEach(() => {
    // Exercise the real spring with the same public motion input in both arms.
    restoreMotion()
  })

  afterEach(() => {
    reduceMotion()
  })

  test.each(['left', 'right'] as const)(
    'restores child interaction when the %s action closes and opens a popup',
    async side => {
      const onContentClick = jest.fn()
      const afterShow = jest.fn()
      const afterClose = jest.fn()

      const App = () => {
        const ref = useRef<SwipeActionRef>(null)
        const [visible, setVisible] = useState(false)
        const [updates, setUpdates] = useState(0)
        const actions: Action[] = [
          {
            key: 'open',
            text: 'Open popup',
            onClick: () => {
              ref.current?.close()
              setUpdates(value => value + 1)
              setVisible(true)
            },
          },
        ]

        return (
          <>
            <button onClick={() => ref.current?.show(side)}>
              Show actions
            </button>
            <SwipeAction
              ref={ref}
              closeOnAction={false}
              leftActions={side === 'left' ? actions : []}
              rightActions={side === 'right' ? actions : []}
            >
              <button onClick={onContentClick}>Item {updates}</button>
            </SwipeAction>
            <Popup
              visible={visible}
              afterShow={afterShow}
              afterClose={afterClose}
            >
              <button onClick={() => setVisible(false)}>Close popup</button>
            </Popup>
          </>
        )
      }

      const { container, getByText } = render(<App />)
      const track = container.querySelector(
        '.adm-swipe-action-track'
      ) as HTMLElement
      const content = container.querySelector(
        '.adm-swipe-action-content > div'
      ) as HTMLElement

      fireEvent.click(getByText('Show actions'))
      await waitFor(() =>
        expect(track).toHaveStyle(
          `transform: translate3d(${side === 'left' ? width : -width}px,0,0)`
        )
      )
      await waitFor(() => expect(content.style.pointerEvents).toBe('none'))

      await userEvent.click(getByText('Open popup'))
      await waitFor(() => expect(afterShow).toHaveBeenCalled())
      afterClose.mockClear()
      await userEvent.click(getByText('Close popup'))
      await waitFor(() => expect(afterClose).toHaveBeenCalledTimes(1))
      await waitFor(() => expect(track).toHaveStyle('transform: none'))

      expect(content).toHaveTextContent('Item 1')
      expect(content.style.pointerEvents).toBe('auto')
      await userEvent.click(getByText('Item 1'))
      expect(onContentClick).toHaveBeenCalledTimes(1)
    }
  )
})
