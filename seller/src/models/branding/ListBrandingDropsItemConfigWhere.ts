import { ListBrandingDropsItemConfigWherePlacementsItem, ListBrandingDropsItemConfigWherePlacementsItemFromJSON, ListBrandingDropsItemConfigWherePlacementsItemToJSON } from './ListBrandingDropsItemConfigWherePlacementsItem.ts';
export interface ListBrandingDropsItemConfigWhere {
	placements: Array<ListBrandingDropsItemConfigWherePlacementsItem>;
	liveStreamId?: string | null;
	embedIds?: Array<string> | null;
	wholesaleOnly?: boolean | null;
}
export function ListBrandingDropsItemConfigWhereFromJSON(json: any): ListBrandingDropsItemConfigWhere {
	return ListBrandingDropsItemConfigWhereFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigWhereFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWhere {
	if (json == null) return json;
	return {
		'placements': ((json['placements'] as Array<any>).map(ListBrandingDropsItemConfigWherePlacementsItemFromJSON)),
		'liveStreamId': json['liveStreamId'] ?? undefined,
		'embedIds': json['embedIds'] ?? undefined,
		'wholesaleOnly': json['wholesaleOnly'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigWhereToJSON(value?: ListBrandingDropsItemConfigWhere | null): any {
	if (value == null) return value;
	return {
		'placements': ((value.placements as Array<any>).map(ListBrandingDropsItemConfigWherePlacementsItemToJSON)),
		'liveStreamId': value.liveStreamId,
		'embedIds': value.embedIds,
		'wholesaleOnly': value.wholesaleOnly,
	};
}
