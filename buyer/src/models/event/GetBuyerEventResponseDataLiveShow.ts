export interface GetBuyerEventResponseDataLiveShow {
	id: string;
	title: string;
	status: string;
	scheduledAt: string;
}
export function GetBuyerEventResponseDataLiveShowFromJSON(json: any): GetBuyerEventResponseDataLiveShow {
	return GetBuyerEventResponseDataLiveShowFromJSONTyped(json, false);
}
export function GetBuyerEventResponseDataLiveShowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataLiveShow {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'status': json['status'],
		'scheduledAt': json['scheduledAt'],
	};
}
export function GetBuyerEventResponseDataLiveShowToJSON(value?: GetBuyerEventResponseDataLiveShow | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'status': value.status,
		'scheduledAt': value.scheduledAt,
	};
}
