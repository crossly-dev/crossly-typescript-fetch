export interface GetBuyerPassportResponseDataHolder {
	kind: string;
	since?: string;
	channel?: string;
}
export function GetBuyerPassportResponseDataHolderFromJSON(json: any): GetBuyerPassportResponseDataHolder {
	return GetBuyerPassportResponseDataHolderFromJSONTyped(json, false);
}
export function GetBuyerPassportResponseDataHolderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataHolder {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'since': json['since'] ?? undefined,
		'channel': json['channel'] ?? undefined,
	};
}
export function GetBuyerPassportResponseDataHolderToJSON(value?: GetBuyerPassportResponseDataHolder | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'since': value.since,
		'channel': value.channel,
	};
}
