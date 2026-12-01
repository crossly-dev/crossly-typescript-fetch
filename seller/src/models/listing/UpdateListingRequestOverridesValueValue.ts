export interface UpdateListingRequestOverridesValueValue {
	ids: Array<string>;
}
export function UpdateListingRequestOverridesValueValueFromJSON(json: any): UpdateListingRequestOverridesValueValue {
	return UpdateListingRequestOverridesValueValueFromJSONTyped(json, false);
}
export function UpdateListingRequestOverridesValueValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingRequestOverridesValueValue {
	if (json == null) return json;
	return {
		'ids': json['ids'],
	};
}
export function UpdateListingRequestOverridesValueValueToJSON(value?: UpdateListingRequestOverridesValueValue | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
	};
}
