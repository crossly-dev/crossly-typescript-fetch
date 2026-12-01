import { exists } from '../../runtime.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'status': json['status'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'closedAt': !exists(json, 'closedAt') ? undefined : (json['closedAt'] === null ? null : new Date(json['closedAt'])),
		'buyerUserId': json['buyerUserId'] ?? undefined,
		'priceCents': json['priceCents'],
		'deedId': json['deedId'],
	};
}
export function CreateSpatialPropertyDeedListResponseDataToJSON(value?: CreateSpatialPropertyDeedListResponseData | null): any {
	if (value == null) return value;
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
