export interface BuyerRentalResponseDataInspection {
	item: string;
	ok: boolean;
}
export function BuyerRentalResponseDataInspectionFromJSON(json: any): BuyerRentalResponseDataInspection {
	return BuyerRentalResponseDataInspectionFromJSONTyped(json, false);
}
export function BuyerRentalResponseDataInspectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRentalResponseDataInspection {
	if (json == null) return json;
	return {
		'item': json['item'],
		'ok': json['ok'],
	};
}
export function BuyerRentalResponseDataInspectionToJSON(value?: BuyerRentalResponseDataInspection | null): any {
	if (value == null) return value;
	return {
		'item': value.item,
		'ok': value.ok,
	};
}
