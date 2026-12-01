export interface GetBuyerEventResponseDataPromo {
	code: string;
	label: string;
}
export function GetBuyerEventResponseDataPromoFromJSON(json: any): GetBuyerEventResponseDataPromo {
	return GetBuyerEventResponseDataPromoFromJSONTyped(json, false);
}
export function GetBuyerEventResponseDataPromoFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataPromo {
	if (json == null) return json;
	return {
		'code': json['code'],
		'label': json['label'],
	};
}
export function GetBuyerEventResponseDataPromoToJSON(value?: GetBuyerEventResponseDataPromo | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'label': value.label,
	};
}
