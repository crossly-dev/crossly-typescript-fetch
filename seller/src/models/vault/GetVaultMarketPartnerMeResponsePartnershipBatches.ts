import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPartnerMeResponsePartnershipBatches {
  id: string;
  units: number;
  labelUrl?: string | null;
  trackingCode?: string | null;
  labelError?: string | null;
  createdAt: string;
}

export function GetVaultMarketPartnerMeResponsePartnershipBatchesFromJSON(json: any): GetVaultMarketPartnerMeResponsePartnershipBatches {
  return GetVaultMarketPartnerMeResponsePartnershipBatchesFromJSONTyped(json, false);
}

export function GetVaultMarketPartnerMeResponsePartnershipBatchesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPartnerMeResponsePartnershipBatches {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'units': json['units'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'trackingCode': !exists(json, 'trackingCode') ? undefined : json['trackingCode'],
    'labelError': !exists(json, 'labelError') ? undefined : json['labelError'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketPartnerMeResponsePartnershipBatchesToJSON(value?: GetVaultMarketPartnerMeResponsePartnershipBatches | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'units': value.units,
    'labelUrl': value.labelUrl,
    'trackingCode': value.trackingCode,
    'labelError': value.labelError,
    'createdAt': value.createdAt,
  };
}

