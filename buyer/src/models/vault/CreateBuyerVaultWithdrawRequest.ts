import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerVaultWithdrawRequest {
  speed?: CreateBuyerVaultWithdrawRequestSpeedEnum;
}

export enum CreateBuyerVaultWithdrawRequestSpeedEnum {
  Standard = 'standard',
  Expedited = 'expedited'
}

export function CreateBuyerVaultWithdrawRequestFromJSON(json: any): CreateBuyerVaultWithdrawRequest {
  return CreateBuyerVaultWithdrawRequestFromJSONTyped(json, false);
}

export function CreateBuyerVaultWithdrawRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultWithdrawRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'speed': !exists(json, 'speed') ? undefined : json['speed'],
  };
}

export function CreateBuyerVaultWithdrawRequestToJSON(value?: CreateBuyerVaultWithdrawRequest | null): any {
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

