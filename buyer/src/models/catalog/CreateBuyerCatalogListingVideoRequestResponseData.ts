import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCatalogListingVideoRequestResponseData {
  id: string;
  createdAt: Date;
  status: string;
  videoUrl?: string | null;
  platformListingId: string;
  note?: string | null;
  sellerUserId: string;
  buyerUserId: string;
  answeredAt?: Date | null;
  sellerNote?: string | null;
}

export function CreateBuyerCatalogListingVideoRequestResponseDataFromJSON(json: any): CreateBuyerCatalogListingVideoRequestResponseData {
  return CreateBuyerCatalogListingVideoRequestResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingVideoRequestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingVideoRequestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
    'platformListingId': json['platformListingId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'sellerUserId': json['sellerUserId'],
    'buyerUserId': json['buyerUserId'],
    'answeredAt': !exists(json, 'answeredAt') ? undefined : (json['answeredAt'] === null ? null : new Date(json['answeredAt'])),
    'sellerNote': !exists(json, 'sellerNote') ? undefined : json['sellerNote'],
  };
}

export function CreateBuyerCatalogListingVideoRequestResponseDataToJSON(value?: CreateBuyerCatalogListingVideoRequestResponseData | null): any {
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
    'videoUrl': value.videoUrl,
    'platformListingId': value.platformListingId,
    'note': value.note,
    'sellerUserId': value.sellerUserId,
    'buyerUserId': value.buyerUserId,
    'answeredAt': value.answeredAt === undefined ? undefined : (value.answeredAt === null ? null : value.answeredAt.toISOString()),
    'sellerNote': value.sellerNote,
  };
}

