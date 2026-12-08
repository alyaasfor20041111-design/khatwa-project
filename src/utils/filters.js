export function activeChips(groups, values, onChange) {
  return groups.flatMap((g) =>
    [].concat(values[g.key])
      .filter((v) => v !== 'any')
      .map((value) => ({
        label: g.options.find((o) => o.value === value).label,
        remove: () => onChange({ ...values, [g.key]: g.type === 'radio' ? 'any' : values[g.key].filter((v) => v !== value) }),
      })),
  )
}

export const matchesAny = (selected, value) => !selected.length || selected.includes(value)
