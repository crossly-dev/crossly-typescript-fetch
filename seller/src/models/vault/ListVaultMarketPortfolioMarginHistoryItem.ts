import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPortfolioMarginHistoryItem {
  computedAt: string;
  equityCents: number;
  requirementCents: number;
  excessCents: number;
  scenarioCents: number;
  floorCents: number;
  grossCents: number;
  state: string;
}

export function ListVaultMarketPortfolioMarginHistoryItemFromJSON(json: any): ListVaultMarketPortfolioMarginHistoryItem {
  return ListVaultMarketPortfolioMarginHistoryItemFromJSONTyped(json, false);
}

export function ListVaultMarketPortfolioMarginHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPortfolioMarginHistoryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'computedAt': json['computedAt'],
    'equityCents': json['equityCents'],
    'requirementCents': json['requirementCents'],
    'excessCents': json['excessCents'],
    'scenarioCents': json['scenarioCents'],
    'floorCents': json['floorCents'],
    'grossCents': json['grossCents'],
    'state': json['state'],
  };
}

export function ListVaultMarketPortfolioMarginHistoryItemToJSON(value?: ListVaultMarketPortfolioMarginHistoryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'computedAt': value.computedAt,
    'equityCents': value.equityCents,
    'requirementCents': value.requirementCents,
    'excessCents': value.excessCents,
    'scenarioCents': value.scenarioCents,
    'floorCents': value.floorCents,
    'grossCents': value.grossCents,
    'state': value.state,
  };
}

