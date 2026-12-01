import { exists } from '../../runtime.ts';
export interface ListListingDiscrepanciesItem {
	id: string;
	createdAt: Date;
	updatedAt: Date;
	userId: string;
	platform: string;
	accountSlot: number;
	marketplaceId: string;
	source: string;
	listingId: string;
	lastError?: string | null;
	field: string;
	ourValue?: string | null;
	remoteValue?: string | null;
	firstDetectedAt: Date;
	lastDetectedAt: Date;
	dismissedAt?: Date | null;
	dismissedRemoteValue?: string | null;
}
export function ListListingDiscrepanciesItemFromJSON(json: any): ListListingDiscrepanciesItem {
	return ListListingDiscrepanciesItemFromJSONTyped(json, false);
}
export function ListListingDiscrepanciesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingDiscrepanciesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'userId': json['userId'],
		'platform': json['platform'],
		'accountSlot': json['accountSlot'],
		'marketplaceId': json['marketplaceId'],
		'source': json['source'],
		'listingId': json['listingId'],
		'lastError': json['lastError'] ?? undefined,
		'field': json['field'],
		'ourValue': json['ourValue'] ?? undefined,
		'remoteValue': json['remoteValue'] ?? undefined,
		'firstDetectedAt': (new Date(json['firstDetectedAt'])),
		'lastDetectedAt': (new Date(json['lastDetectedAt'])),
		'dismissedAt': !exists(json, 'dismissedAt') ? undefined : (json['dismissedAt'] === null ? null : new Date(json['dismissedAt'])),
		'dismissedRemoteValue': json['dismissedRemoteValue'] ?? undefined,
	};
}
export function ListListingDiscrepanciesItemToJSON(value?: ListListingDiscrepanciesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'userId': value.userId,
		'platform': value.platform,
		'accountSlot': value.accountSlot,
		'marketplaceId': value.marketplaceId,
		'source': value.source,
		'listingId': value.listingId,
		'lastError': value.lastError,
		'field': value.field,
		'ourValue': value.ourValue,
		'remoteValue': value.remoteValue,
		'firstDetectedAt': (value.firstDetectedAt.toISOString()),
		'lastDetectedAt': (value.lastDetectedAt.toISOString()),
		'dismissedAt': value.dismissedAt === undefined ? undefined : (value.dismissedAt === null ? null : value.dismissedAt.toISOString()),
		'dismissedRemoteValue': value.dismissedRemoteValue,
	};
}
