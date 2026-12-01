import { exists, mapValues } from '../../runtime.ts';
/**
 * Trailing 12 months: direct sales with no US state on file (pickup without a store state, a blank address).
 */
export interface SalesCentsTransactions {
  salesCents: number;
  transactions: number;
}

export function SalesCentsTransactionsFromJSON(json: any): SalesCentsTransactions {
  return SalesCentsTransactionsFromJSONTyped(json, false);
}

export function SalesCentsTransactionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SalesCentsTransactions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'salesCents': json['salesCents'],
    'transactions': json['transactions'],
  };
}

export function SalesCentsTransactionsToJSON(value?: SalesCentsTransactions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'salesCents': value.salesCents,
    'transactions': value.transactions,
  };
}

