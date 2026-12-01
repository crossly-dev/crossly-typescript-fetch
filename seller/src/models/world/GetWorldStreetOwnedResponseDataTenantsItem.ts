import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStreetOwnedResponseDataTenantsItem {
  kind: string;
  leaseId: any | null;
  number: number;
  label: string;
  tenant?: string | null;
  status: string;
  rentWeeklyCents: number;
  paidThrough?: any | null;
}

export function GetWorldStreetOwnedResponseDataTenantsItemFromJSON(json: any): GetWorldStreetOwnedResponseDataTenantsItem {
  return GetWorldStreetOwnedResponseDataTenantsItemFromJSONTyped(json, false);
}

export function GetWorldStreetOwnedResponseDataTenantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponseDataTenantsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'leaseId': json['leaseId'],
    'number': json['number'],
    'label': json['label'],
    'tenant': !exists(json, 'tenant') ? undefined : json['tenant'],
    'status': json['status'],
    'rentWeeklyCents': json['rentWeeklyCents'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
  };
}

export function GetWorldStreetOwnedResponseDataTenantsItemToJSON(value?: GetWorldStreetOwnedResponseDataTenantsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'leaseId': value.leaseId,
    'number': value.number,
    'label': value.label,
    'tenant': value.tenant,
    'status': value.status,
    'rentWeeklyCents': value.rentWeeklyCents,
    'paidThrough': value.paidThrough,
  };
}

