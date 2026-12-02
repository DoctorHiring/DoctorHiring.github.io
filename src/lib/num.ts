const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']

/** Arabic-Indic digits, matching the rest of the brand's copy. */
export const ar = (n: number | string) =>
  String(n).replace(/[0-9]/g, (d) => AR[Number(d)])

export const ar2 = (n: number) => (n < 10 ? '٠' + ar(n) : ar(n))
