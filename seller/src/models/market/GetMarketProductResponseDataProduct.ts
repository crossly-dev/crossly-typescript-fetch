import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketProductResponseDataProductImages,
  GetMarketProductResponseDataProductImagesFromJSON,
  GetMarketProductResponseDataProductImagesFromJSONTyped,
  GetMarketProductResponseDataProductImagesToJSON,
} from './GetMarketProductResponseDataProductImages.ts';
import {
  GetMarketProductResponseDataProductProposedVariants,
  GetMarketProductResponseDataProductProposedVariantsFromJSON,
  GetMarketProductResponseDataProductProposedVariantsFromJSONTyped,
  GetMarketProductResponseDataProductProposedVariantsToJSON,
} from './GetMarketProductResponseDataProductProposedVariants.ts';

export interface GetMarketProductResponseDataProduct {
  images: GetMarketProductResponseDataProductImages;
  id: string;
  brand?: string | null;
  name: string;
  createdAt: Date;
  status: string;
  retailCents?: number | null;
  externalId?: string | null;
  approvedAt?: Date | null;
  imageUrl?: string | null;
  featured: boolean;
  categorySlug: string;
  approvedByUserId?: string | null;
  model?: string | null;
  colorway?: string | null;
  styleCode?: string | null;
  releaseDate?: string | null;
  submittedByUserId?: string | null;
  rejectionReason?: string | null;
  proposedVariants: Array<GetMarketProductResponseDataProductProposedVariants>;
  verification: { [key: string]: any; };
  aiVerdict?: { [key: string]: any; } | null;
  submissionSource?: string | null;
  duplicateOfSkuId?: string | null;
  preferredProviderSlug?: string | null;
  allowPreBid: boolean;
  preBidOpensAt?: Date | null;
  externalSource?: string | null;
  externalSyncedAt?: Date | null;
  gradedGradeKeys: Array<string>;
  lowestAskCents?: number | null;
  highestBidCents?: number | null;
  lastSaleCents?: number | null;
  tradesCount: number;
  popularity: number;
  colorFamily: Array<string>;
  metal?: string | null;
  grossWeightMg?: number | null;
  finenessPpm?: number | null;
  metalForm?: string | null;
}

export function GetMarketProductResponseDataProductFromJSON(json: any): GetMarketProductResponseDataProduct {
  return GetMarketProductResponseDataProductFromJSONTyped(json, false);
}

export function GetMarketProductResponseDataProductFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponseDataProduct {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'images': GetMarketProductResponseDataProductImagesFromJSON(json['images']),
    'id': json['id'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'retailCents': !exists(json, 'retailCents') ? undefined : json['retailCents'],
    'externalId': !exists(json, 'externalId') ? undefined : json['externalId'],
    'approvedAt': !exists(json, 'approvedAt') ? undefined : (json['approvedAt'] === null ? null : new Date(json['approvedAt'])),
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'featured': json['featured'],
    'categorySlug': json['categorySlug'],
    'approvedByUserId': !exists(json, 'approvedByUserId') ? undefined : json['approvedByUserId'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'colorway': !exists(json, 'colorway') ? undefined : json['colorway'],
    'styleCode': !exists(json, 'styleCode') ? undefined : json['styleCode'],
    'releaseDate': !exists(json, 'releaseDate') ? undefined : json['releaseDate'],
    'submittedByUserId': !exists(json, 'submittedByUserId') ? undefined : json['submittedByUserId'],
    'rejectionReason': !exists(json, 'rejectionReason') ? undefined : json['rejectionReason'],
    'proposedVariants': ((json['proposedVariants'] as Array<any>).map(GetMarketProductResponseDataProductProposedVariantsFromJSON)),
    'verification': json['verification'],
    'aiVerdict': !exists(json, 'aiVerdict') ? undefined : json['aiVerdict'],
    'submissionSource': !exists(json, 'submissionSource') ? undefined : json['submissionSource'],
    'duplicateOfSkuId': !exists(json, 'duplicateOfSkuId') ? undefined : json['duplicateOfSkuId'],
    'preferredProviderSlug': !exists(json, 'preferredProviderSlug') ? undefined : json['preferredProviderSlug'],
    'allowPreBid': json['allowPreBid'],
    'preBidOpensAt': !exists(json, 'preBidOpensAt') ? undefined : (json['preBidOpensAt'] === null ? null : new Date(json['preBidOpensAt'])),
    'externalSource': !exists(json, 'externalSource') ? undefined : json['externalSource'],
    'externalSyncedAt': !exists(json, 'externalSyncedAt') ? undefined : (json['externalSyncedAt'] === null ? null : new Date(json['externalSyncedAt'])),
    'gradedGradeKeys': json['gradedGradeKeys'],
    'lowestAskCents': !exists(json, 'lowestAskCents') ? undefined : json['lowestAskCents'],
    'highestBidCents': !exists(json, 'highestBidCents') ? undefined : json['highestBidCents'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'tradesCount': json['tradesCount'],
    'popularity': json['popularity'],
    'colorFamily': json['colorFamily'],
    'metal': !exists(json, 'metal') ? undefined : json['metal'],
    'grossWeightMg': !exists(json, 'grossWeightMg') ? undefined : json['grossWeightMg'],
    'finenessPpm': !exists(json, 'finenessPpm') ? undefined : json['finenessPpm'],
    'metalForm': !exists(json, 'metalForm') ? undefined : json['metalForm'],
  };
}

export function GetMarketProductResponseDataProductToJSON(value?: GetMarketProductResponseDataProduct | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'images': GetMarketProductResponseDataProductImagesToJSON(value.images),
    'id': value.id,
    'brand': value.brand,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'status': value.status,
    'retailCents': value.retailCents,
    'externalId': value.externalId,
    'approvedAt': value.approvedAt === undefined ? undefined : (value.approvedAt === null ? null : value.approvedAt.toISOString()),
    'imageUrl': value.imageUrl,
    'featured': value.featured,
    'categorySlug': value.categorySlug,
    'approvedByUserId': value.approvedByUserId,
    'model': value.model,
    'colorway': value.colorway,
    'styleCode': value.styleCode,
    'releaseDate': value.releaseDate,
    'submittedByUserId': value.submittedByUserId,
    'rejectionReason': value.rejectionReason,
    'proposedVariants': ((value.proposedVariants as Array<any>).map(GetMarketProductResponseDataProductProposedVariantsToJSON)),
    'verification': value.verification,
    'aiVerdict': value.aiVerdict,
    'submissionSource': value.submissionSource,
    'duplicateOfSkuId': value.duplicateOfSkuId,
    'preferredProviderSlug': value.preferredProviderSlug,
    'allowPreBid': value.allowPreBid,
    'preBidOpensAt': value.preBidOpensAt === undefined ? undefined : (value.preBidOpensAt === null ? null : value.preBidOpensAt.toISOString()),
    'externalSource': value.externalSource,
    'externalSyncedAt': value.externalSyncedAt === undefined ? undefined : (value.externalSyncedAt === null ? null : value.externalSyncedAt.toISOString()),
    'gradedGradeKeys': value.gradedGradeKeys,
    'lowestAskCents': value.lowestAskCents,
    'highestBidCents': value.highestBidCents,
    'lastSaleCents': value.lastSaleCents,
    'tradesCount': value.tradesCount,
    'popularity': value.popularity,
    'colorFamily': value.colorFamily,
    'metal': value.metal,
    'grossWeightMg': value.grossWeightMg,
    'finenessPpm': value.finenessPpm,
    'metalForm': value.metalForm,
  };
}

