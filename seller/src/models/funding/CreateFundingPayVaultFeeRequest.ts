import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingPayVaultFeeRequest {
  vaultItemId: string;
  speed?: CreateFundingPayVaultFeeRequestSpeedEnum;
}

export enum CreateFundingPayVaultFeeRequestSpeedEnum {
  Standard = 'standard',
  Expedited = 'expedited'
}

export function CreateFundingPayVaultFeeRequestFromJSON(json: any): CreateFundingPayVaultFeeRequest {
  return CreateFundingPayVaultFeeRequestFromJSONTyped(json, false);
}

export function CreateFundingPayVaultFeeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayVaultFeeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'speed': !exists(json, 'speed') ? undefined : json['speed'],
  };
}

export function CreateFundingPayVaultFeeRequestToJSON(value?: CreateFundingPayVaultFeeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'speed': value.speed,
  };
}

