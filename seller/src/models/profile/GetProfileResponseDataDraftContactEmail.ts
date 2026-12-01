export interface GetProfileResponseDataDraftContactEmail {
	enabled: boolean;
	address?: string | null;
}
export function GetProfileResponseDataDraftContactEmailFromJSON(json: any): GetProfileResponseDataDraftContactEmail {
	return GetProfileResponseDataDraftContactEmailFromJSONTyped(json, false);
}
export function GetProfileResponseDataDraftContactEmailFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftContactEmail {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'address': json['address'] ?? undefined,
	};
}
export function GetProfileResponseDataDraftContactEmailToJSON(value?: GetProfileResponseDataDraftContactEmail | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'address': value.address,
	};
}
