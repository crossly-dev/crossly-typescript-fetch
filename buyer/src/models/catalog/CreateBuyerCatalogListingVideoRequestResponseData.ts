import { exists } from '../../runtime.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'status': json['status'],
		'videoUrl': json['videoUrl'] ?? undefined,
		'platformListingId': json['platformListingId'],
		'note': json['note'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'buyerUserId': json['buyerUserId'],
		'answeredAt': !exists(json, 'answeredAt') ? undefined : (json['answeredAt'] === null ? null : new Date(json['answeredAt'])),
		'sellerNote': json['sellerNote'] ?? undefined,
	};
}
export function CreateBuyerCatalogListingVideoRequestResponseDataToJSON(value?: CreateBuyerCatalogListingVideoRequestResponseData | null): any {
	if (value == null) return value;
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
