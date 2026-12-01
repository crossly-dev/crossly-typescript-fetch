import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialShopStaffPayResponseData {
  grantId: string;
  paidCents: number;
  paidThrough: string;
}

export function CreateSpatialShopStaffPayResponseDataFromJSON(json: any): CreateSpatialShopStaffPayResponseData {
  return CreateSpatialShopStaffPayResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialShopStaffPayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialShopStaffPayResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grantId': json['grantId'],
    'paidCents': json['paidCents'],
    'paidThrough': json['paidThrough'],
  };
}

export function CreateSpatialShopStaffPayResponseDataToJSON(value?: CreateSpatialShopStaffPayResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grantId': value.grantId,
    'paidCents': value.paidCents,
    'paidThrough': value.paidThrough,
  };
}

