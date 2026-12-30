// Keep the plus centered independently of the label font and its baseline.
export const plus = '<svg class="plus" aria-hidden="true" viewBox="0 0 20 20"><path d="M5 10h10 M10 5v10"/></svg>'

export const detail = (key,label) =>
  `<button class="more" data-detail="${key}" aria-haspopup="dialog">${plus}${label}</button>`
