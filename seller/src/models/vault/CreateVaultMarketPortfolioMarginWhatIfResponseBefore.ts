import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPortfolioMarginWhatIfResponseBefore {
  requirementCents: number;
  equityCents: number;
  excessCents: number;
}

export function CreateVaultMarketPortfolioMarginWhatIfResponseBeforeFromJSON(json: any): CreateVaultMarketPortfolioMarginWhatIfResponseBefore {
  return CreateVaultMarketPortfolioMarginWhatIfResponseBeforeFromJSONTyped(json, false);
}

export function CreateVaultMarketPortfolioMarginWhatIfResponseBeforeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginWhatIfResponseBefore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requirementCents': json['requirementCents'],
    'equityCents': json['equityCents'],
    'excessCents': json['excessCents'],
  };
}

export function CreateVaultMarketPortfolioMarginWhatIfResponseBeforeToJSON(value?: CreateVaultMarketPortfolioMarginWhatIfResponseBefore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requirementCents': value.requirementCents,
    'equityCents': value.equityCents,
    'excessCents': value.excessCents,
  };
}

