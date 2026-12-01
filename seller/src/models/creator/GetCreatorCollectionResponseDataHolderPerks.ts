export interface GetCreatorCollectionResponseDataHolderPerks {
	id: string;
	/** e.g. percent_off, early_access, world_item, loyalty_tier */
	type: string;
	label: string;
	detail?: string | null;
}
export function GetCreatorCollectionResponseDataHolderPerksFromJSON(json: any): GetCreatorCollectionResponseDataHolderPerks {
	return GetCreatorCollectionResponseDataHolderPerksFromJSONTyped(json, false);
}
export function GetCreatorCollectionResponseDataHolderPerksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataHolderPerks {
	if (json == null) return json;
	return {
		'id': json['id'],
		'type': json['type'],
		'label': json['label'],
		'detail': json['detail'] ?? undefined,
	};
}
export function GetCreatorCollectionResponseDataHolderPerksToJSON(value?: GetCreatorCollectionResponseDataHolderPerks | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'type': value.type,
		'label': value.label,
		'detail': value.detail,
	};
}
