import { exists, mapValues } from '../../runtime.ts';
/**
 * From the book only: the mark and the best bid for the unit's grade.
 */
export interface ListVaultMarketGradeToVaultItemMarket {
  markCents?: number | null;
  bestBidCents?: number | null;
  notes: Array<string>;
}

export function ListVaultMarketGradeToVaultItemMarketFromJSON(json: any): ListVaultMarketGradeToVaultItemMarket {
  return ListVaultMarketGradeToVaultItemMarketFromJSONTyped(json, false);
}

export function ListVaultMarketGradeToVaultItemMarketFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemMarket {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'notes': json['notes'],
  };
}

export function ListVaultMarketGradeToVaultItemMarketToJSON(value?: ListVaultMarketGradeToVaultItemMarket | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'markCents': value.markCents,
    'bestBidCents': value.bestBidCents,
    'notes': value.notes,
  };
}

