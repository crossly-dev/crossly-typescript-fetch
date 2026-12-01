export interface ListBrandingDropsItemConfigWhatNftTwin {
	launchId: string;
}
export function ListBrandingDropsItemConfigWhatNftTwinFromJSON(json: any): ListBrandingDropsItemConfigWhatNftTwin {
	return ListBrandingDropsItemConfigWhatNftTwinFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigWhatNftTwinFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWhatNftTwin {
	if (json == null) return json;
	return {
		'launchId': json['launchId'],
	};
}
export function ListBrandingDropsItemConfigWhatNftTwinToJSON(value?: ListBrandingDropsItemConfigWhatNftTwin | null): any {
	if (value == null) return value;
	return {
		'launchId': value.launchId,
	};
}
