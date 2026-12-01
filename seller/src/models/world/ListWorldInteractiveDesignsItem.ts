import { exists } from '../../runtime.ts';
import { ListWorldInteractiveDesignsItemLatestVersion, ListWorldInteractiveDesignsItemLatestVersionFromJSON, ListWorldInteractiveDesignsItemLatestVersionToJSON } from './ListWorldInteractiveDesignsItemLatestVersion.ts';
export interface ListWorldInteractiveDesignsItem {
	latestVersion?: ListWorldInteractiveDesignsItemLatestVersion | null;
	inReview: boolean;
	id: string;
	handle: string;
	name: string;
	description?: string | null;
	footprint: string;
	tint: string;
	priceBaseUnits: string;
	maxSupply?: number | null;
	model: string;
	decorValue: string;
	cosmeticId?: string | null;
	liveVersion?: number | null;
	withdrawnReason?: string | null;
	archivedAt?: Date | null;
	draftUpdatedAt: Date;
	createdAt: Date;
}
export function ListWorldInteractiveDesignsItemFromJSON(json: any): ListWorldInteractiveDesignsItem {
	return ListWorldInteractiveDesignsItemFromJSONTyped(json, false);
}
export function ListWorldInteractiveDesignsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldInteractiveDesignsItem {
	if (json == null) return json;
	return {
		'latestVersion': !exists(json, 'latestVersion') ? undefined : ListWorldInteractiveDesignsItemLatestVersionFromJSON(json['latestVersion']),
		'inReview': json['inReview'],
		'id': json['id'],
		'handle': json['handle'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'footprint': json['footprint'],
		'tint': json['tint'],
		'priceBaseUnits': json['priceBaseUnits'],
		'maxSupply': json['maxSupply'] ?? undefined,
		'model': json['model'],
		'decorValue': json['decorValue'],
		'cosmeticId': json['cosmeticId'] ?? undefined,
		'liveVersion': json['liveVersion'] ?? undefined,
		'withdrawnReason': json['withdrawnReason'] ?? undefined,
		'archivedAt': !exists(json, 'archivedAt') ? undefined : (json['archivedAt'] === null ? null : new Date(json['archivedAt'])),
		'draftUpdatedAt': (new Date(json['draftUpdatedAt'])),
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListWorldInteractiveDesignsItemToJSON(value?: ListWorldInteractiveDesignsItem | null): any {
	if (value == null) return value;
	return {
		'latestVersion': ListWorldInteractiveDesignsItemLatestVersionToJSON(value.latestVersion),
		'inReview': value.inReview,
		'id': value.id,
		'handle': value.handle,
		'name': value.name,
		'description': value.description,
		'footprint': value.footprint,
		'tint': value.tint,
		'priceBaseUnits': value.priceBaseUnits,
		'maxSupply': value.maxSupply,
		'model': value.model,
		'decorValue': value.decorValue,
		'cosmeticId': value.cosmeticId,
		'liveVersion': value.liveVersion,
		'withdrawnReason': value.withdrawnReason,
		'archivedAt': value.archivedAt === undefined ? undefined : (value.archivedAt === null ? null : value.archivedAt.toISOString()),
		'draftUpdatedAt': (value.draftUpdatedAt.toISOString()),
		'createdAt': (value.createdAt.toISOString()),
	};
}
