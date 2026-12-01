import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketGradingOrderPayRequest {
  savedCard?: boolean;
}

export function CreateVaultMarketGradingOrderPayRequestFromJSON(json: any): CreateVaultMarketGradingOrderPayRequest {
  return CreateVaultMarketGradingOrderPayRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketGradingOrderPayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderPayRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'savedCard': !exists(json, 'savedCard') ? undefined : json['savedCard'],
  };
}

export function CreateVaultMarketGradingOrderPayRequestToJSON(value?: CreateVaultMarketGradingOrderPayRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'savedCard': value.savedCard,
  };
}

