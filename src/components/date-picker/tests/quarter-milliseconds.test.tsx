import * as React from 'react'
import MockDate from 'mockdate'
import { fireEvent, render, waitFor } from '@testing-library/react'
import DatePicker from '..'
import * as quarterUtils from '../date-picker-quarter-utils'
import * as dateUtils from '../date-picker-date-utils'
import * as weekUtils from '../date-picker-week-utils'

const clock = (millisecond: number) =>
  new Date(2025, 1, 10, 12, 34, 56, millisecond)

afterEach(() => {
  MockDate.reset()
})

describe('quarter precision milliseconds', () => {
  test.each([
    [0, 1],
    [0, 2],
    [0, 4],
    [1, 1],
    [1, 2],
    [1, 4],
    [789, 1],
    [789, 2],
    [789, 4],
  ])(
    'normalizes clock %i when converting quarter %i',
    (millisecond, quarter) => {
      MockDate.set(clock(millisecond))

      const result = quarterUtils.convertStringArrayToDate([
        '2025',
        quarter.toString(),
      ])

      // Keep the original current-month offset and day within the selected quarter.
      expect(result.getFullYear()).toBe(2025)
      expect(result.getMonth()).toBe((quarter - 1) * 3 + 1)
      expect(result.getDate()).toBe(10)
      expect(result.getHours()).toBe(0)
      expect(result.getMinutes()).toBe(0)
      expect(result.getSeconds()).toBe(0)
      expect(result.getMilliseconds()).toBe(0)
      expect(quarterUtils.convertDateToStringArray(result)).toEqual([
        '2025',
        quarter.toString(),
      ])
    }
  )

  test('keeps ordinary date conversion normalized', () => {
    MockDate.set(clock(789))
    const result = dateUtils.convertStringArrayToDate(['2025', '2', '10'])
    expect(result.getTime()).toBe(new Date(2025, 1, 10).getTime())
  })

  test('keeps ISO week conversion normalized', () => {
    MockDate.set(clock(789))
    const result = weekUtils.convertStringArrayToDate(['2025', '7', '1'])
    expect(result.getTime()).toBe(new Date(2025, 1, 10).getTime())
  })

  test.each([1, 789])(
    'returns a normalized DatePicker confirmation with clock %i',
    async millisecond => {
      MockDate.set(clock(millisecond))
      const onConfirm = jest.fn()
      const { getByText } = render(
        <DatePicker
          visible
          precision='quarter'
          value={new Date(2025, 1, 10)}
          min={new Date(2024, 0, 1)}
          max={new Date(2026, 11, 31)}
          onConfirm={onConfirm}
        />
      )

      await waitFor(() => {
        fireEvent.click(getByText('确定'))
        expect(onConfirm).toHaveBeenCalled()
      })

      expect(onConfirm.mock.calls[0][0].getTime()).toBe(
        new Date(2025, 1, 10).getTime()
      )
    }
  )

  test('returns a normalized DatePicker selection', async () => {
    MockDate.set(clock(789))
    const onSelect = jest.fn()
    const { getByText } = render(
      <DatePicker
        visible
        precision='quarter'
        value={new Date(2025, 1, 10)}
        min={new Date(2024, 0, 1)}
        max={new Date(2026, 11, 31)}
        renderLabel={(precision, value) => `${precision}-${value}`}
        onSelect={onSelect}
      />
    )

    await waitFor(() => {
      fireEvent.click(getByText('quarter-2'))
      expect(onSelect).toHaveBeenCalled()
    })

    expect(onSelect.mock.calls[0][0].getTime()).toBe(
      new Date(2025, 4, 10).getTime()
    )
  })

  test('keeps the public day confirmation normalized', async () => {
    MockDate.set(clock(789))
    const onConfirm = jest.fn()
    const { getByText } = render(
      <DatePicker
        visible
        precision='day'
        value={new Date(2025, 1, 10)}
        min={new Date(2024, 0, 1)}
        max={new Date(2026, 11, 31)}
        onConfirm={onConfirm}
      />
    )

    await waitFor(() => {
      fireEvent.click(getByText('确定'))
      expect(onConfirm).toHaveBeenCalled()
    })

    expect(onConfirm.mock.calls[0][0].getTime()).toBe(
      new Date(2025, 1, 10).getTime()
    )
  })
})
