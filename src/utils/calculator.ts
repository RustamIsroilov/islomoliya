export interface MurabahaResult {
  monthlyPayment: number
  totalAmount: number
  totalProfit: number
}

export interface IjarahResult {
  monthlyRent: number
  totalAmount: number
}

/**
 * Murabaha: bank aktiv narxiga foiz qo'shib mijozga bo'lib-bo'lib to'lattiradi.
 * profitRate — yillik foiz (masalan, 24 => 24%)
 */
export function calculateMurabaha(
  principal: number,
  profitRate: number,
  termMonths: number
): MurabahaResult {
  const totalProfit = (principal * (profitRate / 100) * termMonths) / 12
  const totalAmount = principal + totalProfit
  const monthlyPayment = totalAmount / termMonths
  return {
    monthlyPayment: Math.round(monthlyPayment),
    totalAmount: Math.round(totalAmount),
    totalProfit: Math.round(totalProfit),
  }
}

/**
 * Ijarah: ijara to'lovi — aktiv qiymatidan oylik ijarani hisoblaydi.
 * profitRate — yillik foiz stavkasi
 */
export function calculateIjarah(
  assetValue: number,
  profitRate: number,
  termMonths: number
): IjarahResult {
  const monthlyRent = (assetValue * (profitRate / 100)) / 12
  const totalAmount = monthlyRent * termMonths
  return {
    monthlyRent: Math.round(monthlyRent),
    totalAmount: Math.round(totalAmount),
  }
}
