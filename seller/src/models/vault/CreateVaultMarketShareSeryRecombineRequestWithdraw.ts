import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryRecombineRequestWithdraw {
  speed: CreateVaultMarketShareSeryRecombineRequestWithdrawSpeedEnum;
}

export enum CreateVaultMarketShareSeryRecombineRequestWithdrawSpeedEnum {
  Standard = 'standard',
  Expedited = 'expedited'
}

export function CreateVaultMarketShareSeryRecombineRequestWithdrawFromJSON(json: any): CreateVaultMarketShareSeryRecombineRequestWithdraw {
  return CreateVaultMarketShareSeryRecombineRequestWithdrawFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryRecombineRequestWithdrawFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryRecombineRequestWithdraw {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'speed': json['speed'],
  };
}

export function CreateVaultMarketShareSeryRecombineRequestWithdrawToJSON(value?: CreateVaultMarketShareSeryRecombineRequestWithdraw | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'speed': value.speed,
  };
}

