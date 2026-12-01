export interface UpdateListingRequestOverridesValueValueAnyOf3 {
	ids: Array<string>;
}
export function UpdateListingRequestOverridesValueValueAnyOf3FromJSON(json: any): UpdateListingRequestOverridesValueValueAnyOf3 {
	return UpdateListingRequestOverridesValueValueAnyOf3FromJSONTyped(json, false);
}
export function UpdateListingRequestOverridesValueValueAnyOf3FromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingRequestOverridesValueValueAnyOf3 {
	if (json == null) return json;
	return {
		'ids': json['ids'],
	};
}
export function UpdateListingRequestOverridesValueValueAnyOf3ToJSON(value?: UpdateListingRequestOverridesValueValueAnyOf3 | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
	};
}
