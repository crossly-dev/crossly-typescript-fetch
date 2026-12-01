export interface GetBuyerPassportResponseDataTimeline {
	kind: string;
	at: string;
	channel?: string | null;
}
export function GetBuyerPassportResponseDataTimelineFromJSON(json: any): GetBuyerPassportResponseDataTimeline {
	return GetBuyerPassportResponseDataTimelineFromJSONTyped(json, false);
}
export function GetBuyerPassportResponseDataTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataTimeline {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'at': json['at'],
		'channel': json['channel'] ?? undefined,
	};
}
export function GetBuyerPassportResponseDataTimelineToJSON(value?: GetBuyerPassportResponseDataTimeline | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'at': value.at,
		'channel': value.channel,
	};
}
