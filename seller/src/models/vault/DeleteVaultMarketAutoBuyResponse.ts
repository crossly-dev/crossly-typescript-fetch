import { exists, mapValues } from '../../runtime.ts';
export interface DeleteVaultMarketAutoBuyResponse {
  explainer: string;
  autoBuy: any | null;
}

export function DeleteVaultMarketAutoBuyResponseFromJSON(json: any): DeleteVaultMarketAutoBuyResponse {
  return DeleteVaultMarketAutoBuyResponseFromJSONTyped(json, false);
}

export function DeleteVaultMarketAutoBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketAutoBuyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'explainer': json['explainer'],
    'autoBuy': json['autoBuy'],
  };
}

export function DeleteVaultMarketAutoBuyResponseToJSON(value?: DeleteVaultMarketAutoBuyResponse | null): any {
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

