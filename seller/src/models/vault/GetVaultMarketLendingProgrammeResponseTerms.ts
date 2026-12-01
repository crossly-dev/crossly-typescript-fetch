import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketLendingProgrammeResponseTerms {
  open: number;
  term30: number;
  term90: number;
  returnInKind: number;
}

export function GetVaultMarketLendingProgrammeResponseTermsFromJSON(json: any): GetVaultMarketLendingProgrammeResponseTerms {
  return GetVaultMarketLendingProgrammeResponseTermsFromJSONTyped(json, false);
}

export function GetVaultMarketLendingProgrammeResponseTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLendingProgrammeResponseTerms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'open': json['open'],
    'term30': json['term30'],
    'term90': json['term90'],
    'returnInKind': json['returnInKind'],
  };
}

export function GetVaultMarketLendingProgrammeResponseTermsToJSON(value?: GetVaultMarketLendingProgrammeResponseTerms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'open': value.open,
    'term30': value.term30,
    'term90': value.term90,
    'returnInKind': value.returnInKind,
  };
}

