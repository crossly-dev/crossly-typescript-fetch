export interface ListCbxRedemptionServicesItem {
	serviceKind: string;
	label: ListCbxRedemptionServicesItemLabelEnum;
}
export enum ListCbxRedemptionServicesItemLabelEnum {
	CardComicGradingSubmission = 'Card / comic grading submission',
	ItemAuthentication = 'Item authentication',
	CrosslySubscription = 'Crossly subscription'
}
export function ListCbxRedemptionServicesItemFromJSON(json: any): ListCbxRedemptionServicesItem {
	return ListCbxRedemptionServicesItemFromJSONTyped(json, false);
}
export function ListCbxRedemptionServicesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxRedemptionServicesItem {
	if (json == null) return json;
	return {
		'serviceKind': json['serviceKind'],
		'label': json['label'],
	};
}
export function ListCbxRedemptionServicesItemToJSON(value?: ListCbxRedemptionServicesItem | null): any {
	if (value == null) return value;
	return {
		'serviceKind': value.serviceKind,
		'label': value.label,
	};
}
