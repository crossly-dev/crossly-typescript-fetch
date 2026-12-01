export interface ListBrandingDropsItemConfigWorldAvatarGate {
	minLevel?: number | null;
	wearableIds?: Array<string> | null;
}
export function ListBrandingDropsItemConfigWorldAvatarGateFromJSON(json: any): ListBrandingDropsItemConfigWorldAvatarGate {
	return ListBrandingDropsItemConfigWorldAvatarGateFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigWorldAvatarGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWorldAvatarGate {
	if (json == null) return json;
	return {
		'minLevel': json['minLevel'] ?? undefined,
		'wearableIds': json['wearableIds'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigWorldAvatarGateToJSON(value?: ListBrandingDropsItemConfigWorldAvatarGate | null): any {
	if (value == null) return value;
	return {
		'minLevel': value.minLevel,
		'wearableIds': value.wearableIds,
	};
}
