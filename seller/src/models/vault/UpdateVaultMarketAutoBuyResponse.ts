import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketAutoBuyResponse {
  explainer: string;
  autoBuy: any | null;
}

export function UpdateVaultMarketAutoBuyResponseFromJSON(json: any): UpdateVaultMarketAutoBuyResponse {
  return UpdateVaultMarketAutoBuyResponseFromJSONTyped(json, false);
}

export function UpdateVaultMarketAutoBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketAutoBuyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'explainer': json['explainer'],
    'autoBuy': json['autoBuy'],
  };
}

export function UpdateVaultMarketAutoBuyResponseToJSON(value?: UpdateVaultMarketAutoBuyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'explainer': value.explainer,
    'autoBuy': value.autoBuy,
  };
}

