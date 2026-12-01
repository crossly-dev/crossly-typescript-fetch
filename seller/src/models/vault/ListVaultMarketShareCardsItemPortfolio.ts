import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareCardsItemPortfolio {
  markedUnits: number;
  unmarkedUnits: number;
}

export function ListVaultMarketShareCardsItemPortfolioFromJSON(json: any): ListVaultMarketShareCardsItemPortfolio {
  return ListVaultMarketShareCardsItemPortfolioFromJSONTyped(json, false);
}

export function ListVaultMarketShareCardsItemPortfolioFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemPortfolio {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'markedUnits': json['markedUnits'],
    'unmarkedUnits': json['unmarkedUnits'],
  };
}

export function ListVaultMarketShareCardsItemPortfolioToJSON(value?: ListVaultMarketShareCardsItemPortfolio | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'markedUnits': value.markedUnits,
    'unmarkedUnits': value.unmarkedUnits,
  };
}

