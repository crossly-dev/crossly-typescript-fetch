import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBrandingBrandSellerRequest {
  sellerUserId: string;
  status: UpdateBrandingBrandSellerRequestStatusEnum;
  note?: string | null;
}

export enum UpdateBrandingBrandSellerRequestStatusEnum {
  Active = 'active',
  Revoked = 'revoked'
}

export function UpdateBrandingBrandSellerRequestFromJSON(json: any): UpdateBrandingBrandSellerRequest {
  return UpdateBrandingBrandSellerRequestFromJSONTyped(json, false);
}

export function UpdateBrandingBrandSellerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingBrandSellerRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': json['sellerUserId'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function UpdateBrandingBrandSellerRequestToJSON(value?: UpdateBrandingBrandSellerRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
    'status': value.status,
    'note': value.note,
  };
}

