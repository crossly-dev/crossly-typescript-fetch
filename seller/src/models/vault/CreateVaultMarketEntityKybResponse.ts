import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketEntityKybResponse {
  kybStatus: CreateVaultMarketEntityKybResponseKybStatusEnum;
  onboardingUrl?: string | null;
}

export enum CreateVaultMarketEntityKybResponseKybStatusEnum {
  Pending = 'pending',
  Rejected = 'rejected',
  Approved = 'approved',
  Restricted = 'restricted'
}

export function CreateVaultMarketEntityKybResponseFromJSON(json: any): CreateVaultMarketEntityKybResponse {
  return CreateVaultMarketEntityKybResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketEntityKybResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityKybResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kybStatus': json['kybStatus'],
    'onboardingUrl': !exists(json, 'onboardingUrl') ? undefined : json['onboardingUrl'],
  };
}

export function CreateVaultMarketEntityKybResponseToJSON(value?: CreateVaultMarketEntityKybResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kybStatus': value.kybStatus,
    'onboardingUrl': value.onboardingUrl,
  };
}

