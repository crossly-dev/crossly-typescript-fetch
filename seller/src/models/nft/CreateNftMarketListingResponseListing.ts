import { exists } from '../../runtime.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'status': json['status'],
		'soldAt': !exists(json, 'soldAt') ? undefined : (json['soldAt'] === null ? null : new Date(json['soldAt'])),
		'sellerUserId': json['sellerUserId'] ?? undefined,
		'merchantId': json['merchantId'],
		'buyerUserId': json['buyerUserId'] ?? undefined,
		'priceCents': json['priceCents'],
		'cosmeticId': json['cosmeticId'],
		'ownershipId': json['ownershipId'],
		'sellerSubjectId': json['sellerSubjectId'],
		'txSig': json['txSig'] ?? undefined,
	};
}
export function CreateNftMarketListingResponseListingToJSON(value?: CreateNftMarketListingResponseListing | null): any {
	if (value == null) return value;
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
