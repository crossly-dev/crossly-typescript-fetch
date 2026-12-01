import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStreetOwnedResponseDataUpkeep {
  weeklyCents: number;
  paidThrough?: string | null;
  status?: GetWorldStreetOwnedResponseDataUpkeepStatusEnum;
}

export enum GetWorldStreetOwnedResponseDataUpkeepStatusEnum {
  Active = 'active',
  Grace = 'grace',
  Delinquent = 'delinquent',
  Foreclosed = 'foreclosed'
}

export function GetWorldStreetOwnedResponseDataUpkeepFromJSON(json: any): GetWorldStreetOwnedResponseDataUpkeep {
  return GetWorldStreetOwnedResponseDataUpkeepFromJSONTyped(json, false);
}

export function GetWorldStreetOwnedResponseDataUpkeepFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponseDataUpkeep {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weeklyCents': json['weeklyCents'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function GetWorldStreetOwnedResponseDataUpkeepToJSON(value?: GetWorldStreetOwnedResponseDataUpkeep | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'weeklyCents': value.weeklyCents,
    'paidThrough': value.paidThrough,
    'status': value.status,
  };
}

