import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialShopStaffResponseDataOneOf1Staff {
  pending: boolean;
  acceptedAt?: string | null;
  wagePaidThrough?: string | null;
  grantId: string;
  userId?: string | null;
  name?: string | null;
  wageWeeklyCents?: number | null;
}

export function GetSpatialShopStaffResponseDataOneOf1StaffFromJSON(json: any): GetSpatialShopStaffResponseDataOneOf1Staff {
  return GetSpatialShopStaffResponseDataOneOf1StaffFromJSONTyped(json, false);
}

export function GetSpatialShopStaffResponseDataOneOf1StaffFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialShopStaffResponseDataOneOf1Staff {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pending': json['pending'],
    'acceptedAt': !exists(json, 'acceptedAt') ? undefined : json['acceptedAt'],
    'wagePaidThrough': !exists(json, 'wagePaidThrough') ? undefined : json['wagePaidThrough'],
    'grantId': json['grantId'],
    'userId': !exists(json, 'userId') ? undefined : json['userId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'wageWeeklyCents': !exists(json, 'wageWeeklyCents') ? undefined : json['wageWeeklyCents'],
  };
}

export function GetSpatialShopStaffResponseDataOneOf1StaffToJSON(value?: GetSpatialShopStaffResponseDataOneOf1Staff | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pending': value.pending,
    'acceptedAt': value.acceptedAt,
    'wagePaidThrough': value.wagePaidThrough,
    'grantId': value.grantId,
    'userId': value.userId,
    'name': value.name,
    'wageWeeklyCents': value.wageWeeklyCents,
  };
}

