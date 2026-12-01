import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketAutoBuyPauseResponse {
  explainer: string;
  autoBuy: any | null;
}

export function CreateVaultMarketAutoBuyPauseResponseFromJSON(json: any): CreateVaultMarketAutoBuyPauseResponse {
  return CreateVaultMarketAutoBuyPauseResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketAutoBuyPauseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAutoBuyPauseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'explainer': json['explainer'],
    'autoBuy': json['autoBuy'],
  };
}

export function CreateVaultMarketAutoBuyPauseResponseToJSON(value?: CreateVaultMarketAutoBuyPauseResponse | null): any {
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

