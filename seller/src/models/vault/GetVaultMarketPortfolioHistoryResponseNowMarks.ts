import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPortfolioHistoryResponseNowMarks {
  reliableCents: number;
  indicativeCents: number;
  unmarkedUnits: number;
}

export function GetVaultMarketPortfolioHistoryResponseNowMarksFromJSON(json: any): GetVaultMarketPortfolioHistoryResponseNowMarks {
  return GetVaultMarketPortfolioHistoryResponseNowMarksFromJSONTyped(json, false);
}

export function GetVaultMarketPortfolioHistoryResponseNowMarksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioHistoryResponseNowMarks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reliableCents': json['reliableCents'],
    'indicativeCents': json['indicativeCents'],
    'unmarkedUnits': json['unmarkedUnits'],
  };
}

export function GetVaultMarketPortfolioHistoryResponseNowMarksToJSON(value?: GetVaultMarketPortfolioHistoryResponseNowMarks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reliableCents': value.reliableCents,
    'indicativeCents': value.indicativeCents,
    'unmarkedUnits': value.unmarkedUnits,
  };
}

