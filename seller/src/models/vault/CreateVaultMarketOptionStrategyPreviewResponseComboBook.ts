import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionStrategyPreviewResponseComboBook {
  bestBidCents: number;
  bestAskCents: number;
}

export function CreateVaultMarketOptionStrategyPreviewResponseComboBookFromJSON(json: any): CreateVaultMarketOptionStrategyPreviewResponseComboBook {
  return CreateVaultMarketOptionStrategyPreviewResponseComboBookFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionStrategyPreviewResponseComboBookFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionStrategyPreviewResponseComboBook {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bestBidCents': json['bestBidCents'],
    'bestAskCents': json['bestAskCents'],
  };
}

export function CreateVaultMarketOptionStrategyPreviewResponseComboBookToJSON(value?: CreateVaultMarketOptionStrategyPreviewResponseComboBook | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
  };
}

