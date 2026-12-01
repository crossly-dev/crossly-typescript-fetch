import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibility {
  eligible: boolean;
  minEquityCents: number;
  reasons: Array<string>;
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibility {
  return CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityFromJSONTyped(json, false);
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibility {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eligible': json['eligible'],
    'minEquityCents': json['minEquityCents'],
    'reasons': json['reasons'],
  };
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibilityToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOfEligibility | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eligible': value.eligible,
    'minEquityCents': value.minEquityCents,
    'reasons': value.reasons,
  };
}

