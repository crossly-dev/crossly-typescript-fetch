import { exists, mapValues } from '../../runtime.ts';
/**
 * The newest eligible trade in this book key on or before the statement day.
 */
export interface CreateVaultMarketValuationStatementResponseUnitsLastTrade {
  cents: number;
  at: string;
}

export function CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSON(json: any): CreateVaultMarketValuationStatementResponseUnitsLastTrade {
  return CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseUnitsLastTrade {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': json['cents'],
    'at': json['at'],
  };
}

export function CreateVaultMarketValuationStatementResponseUnitsLastTradeToJSON(value?: CreateVaultMarketValuationStatementResponseUnitsLastTrade | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'at': value.at,
  };
}

