import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketBullionKeyResponsePegs {
  liveBids: number;
  liveAsks: number;
  pulled: number;
}

export function GetVaultMarketBullionKeyResponsePegsFromJSON(json: any): GetVaultMarketBullionKeyResponsePegs {
  return GetVaultMarketBullionKeyResponsePegsFromJSONTyped(json, false);
}

export function GetVaultMarketBullionKeyResponsePegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionKeyResponsePegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'liveBids': json['liveBids'],
    'liveAsks': json['liveAsks'],
    'pulled': json['pulled'],
  };
}

export function GetVaultMarketBullionKeyResponsePegsToJSON(value?: GetVaultMarketBullionKeyResponsePegs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'liveBids': value.liveBids,
    'liveAsks': value.liveAsks,
    'pulled': value.pulled,
  };
}

