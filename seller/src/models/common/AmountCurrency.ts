import { exists, mapValues } from '../../runtime.ts';
export interface AmountCurrency {
  amount: number;
  currency: string;
}

export function AmountCurrencyFromJSON(json: any): AmountCurrency {
  return AmountCurrencyFromJSONTyped(json, false);
}

export function AmountCurrencyFromJSONTyped(json: any, ignoreDiscriminator: boolean): AmountCurrency {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amount': json['amount'],
    'currency': json['currency'],
  };
}

export function AmountCurrencyToJSON(value?: AmountCurrency | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amount': value.amount,
    'currency': value.currency,
  };
}

