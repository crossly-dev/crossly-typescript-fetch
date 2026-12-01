import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3LaunchToolResponseSupply {
  max: number;
  minted: number;
}

export function GetWeb3LaunchToolResponseSupplyFromJSON(json: any): GetWeb3LaunchToolResponseSupply {
  return GetWeb3LaunchToolResponseSupplyFromJSONTyped(json, false);
}

export function GetWeb3LaunchToolResponseSupplyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchToolResponseSupply {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'max': json['max'],
    'minted': json['minted'],
  };
}

export function GetWeb3LaunchToolResponseSupplyToJSON(value?: GetWeb3LaunchToolResponseSupply | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'max': value.max,
    'minted': value.minted,
  };
}

