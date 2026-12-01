import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialPropertyDeedListResponseData {
  id: string;
  createdAt: Date;
  status: string;
  storefrontId?: string | null;
  sellerUserId: string;
  closedAt?: Date | null;
  buyerUserId?: string | null;
  priceCents: number;
  deedId: string;
}

export function CreateSpatialPropertyDeedListResponseDataFromJSON(json: any): CreateSpatialPropertyDeedListResponseData {
  return CreateSpatialPropertyDeedListResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialPropertyDeedListResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedListResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'sellerUserId': json['sellerUserId'],
    'closedAt': !exists(json, 'closedAt') ? undefined : (json['closedAt'] === null ? null : new Date(json['closedAt'])),
    'buyerUserId': !exists(json, 'buyerUserId') ? undefined : json['buyerUserId'],
    'priceCents': json['priceCents'],
    'deedId': json['deedId'],
  };
}

export function CreateSpatialPropertyDeedListResponseDataToJSON(value?: CreateSpatialPropertyDeedListResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'status': value.status,
    'storefrontId': value.storefrontId,
    'sellerUserId': value.sellerUserId,
    'closedAt': value.closedAt === undefined ? undefined : (value.closedAt === null ? null : value.closedAt.toISOString()),
    'buyerUserId': value.buyerUserId,
    'priceCents': value.priceCents,
    'deedId': value.deedId,
  };
}

