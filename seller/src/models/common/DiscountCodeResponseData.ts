import { exists, mapValues } from '../../runtime.ts';
export interface DiscountCodeResponseData {
  id: string;
  name?: string | null;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date | null;
  status: string;
  storefrontId?: string | null;
  kind?: string | null;
  code: string;
  sellerUserId?: string | null;
  batchId?: string | null;
  startsAt?: Date | null;
  discountType: string;
  percentOffBps?: number | null;
  fixedOffCents?: number | null;
  minOrderCents: number;
  platformListingIds?: Array<string> | null;
  maxRedemptions?: number | null;
  redemptionCount: number;
  rules?: { [key: string]: any; } | null;
  givenCents: number;
  parentCodeId?: string | null;
  autoApply: boolean;
}

export function DiscountCodeResponseDataFromJSON(json: any): DiscountCodeResponseData {
  return DiscountCodeResponseDataFromJSONTyped(json, false);
}

export function DiscountCodeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DiscountCodeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'active': json['active'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'expiresAt': !exists(json, 'expiresAt') ? undefined : (json['expiresAt'] === null ? null : new Date(json['expiresAt'])),
    'status': json['status'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'code': json['code'],
    'sellerUserId': !exists(json, 'sellerUserId') ? undefined : json['sellerUserId'],
    'batchId': !exists(json, 'batchId') ? undefined : json['batchId'],
    'startsAt': !exists(json, 'startsAt') ? undefined : (json['startsAt'] === null ? null : new Date(json['startsAt'])),
    'discountType': json['discountType'],
    'percentOffBps': !exists(json, 'percentOffBps') ? undefined : json['percentOffBps'],
    'fixedOffCents': !exists(json, 'fixedOffCents') ? undefined : json['fixedOffCents'],
    'minOrderCents': json['minOrderCents'],
    'platformListingIds': !exists(json, 'platformListingIds') ? undefined : json['platformListingIds'],
    'maxRedemptions': !exists(json, 'maxRedemptions') ? undefined : json['maxRedemptions'],
    'redemptionCount': json['redemptionCount'],
    'rules': !exists(json, 'rules') ? undefined : json['rules'],
    'givenCents': json['givenCents'],
    'parentCodeId': !exists(json, 'parentCodeId') ? undefined : json['parentCodeId'],
    'autoApply': json['autoApply'],
  };
}

export function DiscountCodeResponseDataToJSON(value?: DiscountCodeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'active': value.active,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'expiresAt': value.expiresAt === undefined ? undefined : (value.expiresAt === null ? null : value.expiresAt.toISOString()),
    'status': value.status,
    'storefrontId': value.storefrontId,
    'kind': value.kind,
    'code': value.code,
    'sellerUserId': value.sellerUserId,
    'batchId': value.batchId,
    'startsAt': value.startsAt === undefined ? undefined : (value.startsAt === null ? null : value.startsAt.toISOString()),
    'discountType': value.discountType,
    'percentOffBps': value.percentOffBps,
    'fixedOffCents': value.fixedOffCents,
    'minOrderCents': value.minOrderCents,
    'platformListingIds': value.platformListingIds,
    'maxRedemptions': value.maxRedemptions,
    'redemptionCount': value.redemptionCount,
    'rules': value.rules,
    'givenCents': value.givenCents,
    'parentCodeId': value.parentCodeId,
    'autoApply': value.autoApply,
  };
}

