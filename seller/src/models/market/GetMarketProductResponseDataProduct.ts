import { exists } from '../../runtime.ts';
import { GetMarketProductResponseDataProductImages, GetMarketProductResponseDataProductImagesFromJSON, GetMarketProductResponseDataProductImagesToJSON } from './GetMarketProductResponseDataProductImages.ts';
import { GetMarketProductResponseDataProductProposedVariants, GetMarketProductResponseDataProductProposedVariantsFromJSON, GetMarketProductResponseDataProductProposedVariantsToJSON } from './GetMarketProductResponseDataProductProposedVariants.ts';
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
	if (json == null) return json;
	return {
		'images': GetMarketProductResponseDataProductImagesFromJSON(json['images']),
		'id': json['id'],
		'brand': json['brand'] ?? undefined,
		'name': json['name'],
		'createdAt': (new Date(json['createdAt'])),
		'status': json['status'],
		'retailCents': json['retailCents'] ?? undefined,
		'externalId': json['externalId'] ?? undefined,
		'approvedAt': !exists(json, 'approvedAt') ? undefined : (json['approvedAt'] === null ? null : new Date(json['approvedAt'])),
		'imageUrl': json['imageUrl'] ?? undefined,
		'featured': json['featured'],
		'categorySlug': json['categorySlug'],
		'approvedByUserId': json['approvedByUserId'] ?? undefined,
		'model': json['model'] ?? undefined,
		'colorway': json['colorway'] ?? undefined,
		'styleCode': json['styleCode'] ?? undefined,
		'releaseDate': json['releaseDate'] ?? undefined,
		'submittedByUserId': json['submittedByUserId'] ?? undefined,
		'rejectionReason': json['rejectionReason'] ?? undefined,
		'proposedVariants': ((json['proposedVariants'] as Array<any>).map(GetMarketProductResponseDataProductProposedVariantsFromJSON)),
		'verification': json['verification'],
		'aiVerdict': json['aiVerdict'] ?? undefined,
		'submissionSource': json['submissionSource'] ?? undefined,
		'duplicateOfSkuId': json['duplicateOfSkuId'] ?? undefined,
		'preferredProviderSlug': json['preferredProviderSlug'] ?? undefined,
		'allowPreBid': json['allowPreBid'],
		'preBidOpensAt': !exists(json, 'preBidOpensAt') ? undefined : (json['preBidOpensAt'] === null ? null : new Date(json['preBidOpensAt'])),
		'externalSource': json['externalSource'] ?? undefined,
		'externalSyncedAt': !exists(json, 'externalSyncedAt') ? undefined : (json['externalSyncedAt'] === null ? null : new Date(json['externalSyncedAt'])),
		'gradedGradeKeys': json['gradedGradeKeys'],
		'lowestAskCents': json['lowestAskCents'] ?? undefined,
		'highestBidCents': json['highestBidCents'] ?? undefined,
		'lastSaleCents': json['lastSaleCents'] ?? undefined,
		'tradesCount': json['tradesCount'],
		'popularity': json['popularity'],
		'colorFamily': json['colorFamily'],
		'metal': json['metal'] ?? undefined,
		'grossWeightMg': json['grossWeightMg'] ?? undefined,
		'finenessPpm': json['finenessPpm'] ?? undefined,
		'metalForm': json['metalForm'] ?? undefined,
	};
}
export function GetMarketProductResponseDataProductToJSON(value?: GetMarketProductResponseDataProduct | null): any {
	if (value == null) return value;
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
