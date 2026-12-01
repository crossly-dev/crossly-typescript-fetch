import { exists, mapValues } from '../../runtime.ts';
export interface CreateNftMarketListingResponseListing {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: string;
  soldAt?: Date | null;
  sellerUserId?: string | null;
  merchantId: string;
  buyerUserId?: string | null;
  priceCents: number;
  cosmeticId: string;
  ownershipId: string;
  sellerSubjectId: string;
  txSig?: string | null;
}

export function CreateNftMarketListingResponseListingFromJSON(json: any): CreateNftMarketListingResponseListing {
  return CreateNftMarketListingResponseListingFromJSONTyped(json, false);
}

export function CreateNftMarketListingResponseListingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNftMarketListingResponseListing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'status': json['status'],
    'soldAt': !exists(json, 'soldAt') ? undefined : (json['soldAt'] === null ? null : new Date(json['soldAt'])),
    'sellerUserId': !exists(json, 'sellerUserId') ? undefined : json['sellerUserId'],
    'merchantId': json['merchantId'],
    'buyerUserId': !exists(json, 'buyerUserId') ? undefined : json['buyerUserId'],
    'priceCents': json['priceCents'],
    'cosmeticId': json['cosmeticId'],
    'ownershipId': json['ownershipId'],
    'sellerSubjectId': json['sellerSubjectId'],
    'txSig': !exists(json, 'txSig') ? undefined : json['txSig'],
  };
}

export function CreateNftMarketListingResponseListingToJSON(value?: CreateNftMarketListingResponseListing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'status': value.status,
    'soldAt': value.soldAt === undefined ? undefined : (value.soldAt === null ? null : value.soldAt.toISOString()),
    'sellerUserId': value.sellerUserId,
    'merchantId': value.merchantId,
    'buyerUserId': value.buyerUserId,
    'priceCents': value.priceCents,
    'cosmeticId': value.cosmeticId,
    'ownershipId': value.ownershipId,
    'sellerSubjectId': value.sellerSubjectId,
    'txSig': value.txSig,
  };
}

