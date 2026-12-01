export interface GetOrderEvidenceResponseDataSealSeals {
	position: number;
	spot?: string | null;
	hasDispatch: boolean;
	hasArrival: boolean;
	arrivalSource?: GetOrderEvidenceResponseDataSealSealsArrivalSourceEnum;
	assessment: { [key: string]: any; };
}
export enum GetOrderEvidenceResponseDataSealSealsArrivalSourceEnum {
	Buyer = 'buyer',
	Courier = 'courier'
}
export function GetOrderEvidenceResponseDataSealSealsFromJSON(json: any): GetOrderEvidenceResponseDataSealSeals {
	return GetOrderEvidenceResponseDataSealSealsFromJSONTyped(json, false);
}
export function GetOrderEvidenceResponseDataSealSealsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataSealSeals {
	if (json == null) return json;
	return {
		'position': json['position'],
		'spot': json['spot'] ?? undefined,
		'hasDispatch': json['hasDispatch'],
		'hasArrival': json['hasArrival'],
		'arrivalSource': json['arrivalSource'] ?? undefined,
		'assessment': json['assessment'],
	};
}
export function GetOrderEvidenceResponseDataSealSealsToJSON(value?: GetOrderEvidenceResponseDataSealSeals | null): any {
	if (value == null) return value;
	return {
		'position': value.position,
		'spot': value.spot,
		'hasDispatch': value.hasDispatch,
		'hasArrival': value.hasArrival,
		'arrivalSource': value.arrivalSource,
		'assessment': value.assessment,
	};
}
