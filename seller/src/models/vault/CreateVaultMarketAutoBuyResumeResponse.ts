import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketAutoBuyResumeResponse {
  explainer: string;
  autoBuy: any | null;
}

export function CreateVaultMarketAutoBuyResumeResponseFromJSON(json: any): CreateVaultMarketAutoBuyResumeResponse {
  return CreateVaultMarketAutoBuyResumeResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketAutoBuyResumeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAutoBuyResumeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'explainer': json['explainer'],
    'autoBuy': json['autoBuy'],
  };
}

export function CreateVaultMarketAutoBuyResumeResponseToJSON(value?: CreateVaultMarketAutoBuyResumeResponse | null): any {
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

