export interface GetBuyerEventResponseDataDropRef {
	type: GetBuyerEventResponseDataDropRefTypeEnum;
	id: string;
}
export enum GetBuyerEventResponseDataDropRefTypeEnum {
	Brand = 'brand',
	Line = 'line'
}
export function GetBuyerEventResponseDataDropRefFromJSON(json: any): GetBuyerEventResponseDataDropRef {
	return GetBuyerEventResponseDataDropRefFromJSONTyped(json, false);
}
export function GetBuyerEventResponseDataDropRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataDropRef {
	if (json == null) return json;
	return {
		'type': json['type'],
		'id': json['id'],
	};
}
export function GetBuyerEventResponseDataDropRefToJSON(value?: GetBuyerEventResponseDataDropRef | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'id': value.id,
	};
}
