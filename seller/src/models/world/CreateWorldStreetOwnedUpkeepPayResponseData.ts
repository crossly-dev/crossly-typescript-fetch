export interface CreateWorldStreetOwnedUpkeepPayResponseData {
	requiresAction?: boolean;
	paymentId?: string;
	clientSecret?: string | null;
	paidThrough?: string;
	upkeep?: CreateWorldStreetOwnedUpkeepPayResponseDataUpkeepEnum;
	paidCents?: number;
}
export enum CreateWorldStreetOwnedUpkeepPayResponseDataUpkeepEnum {
	Active = 'active',
	Grace = 'grace',
	Delinquent = 'delinquent',
	Foreclosed = 'foreclosed'
}
export function CreateWorldStreetOwnedUpkeepPayResponseDataFromJSON(json: any): CreateWorldStreetOwnedUpkeepPayResponseData {
	return CreateWorldStreetOwnedUpkeepPayResponseDataFromJSONTyped(json, false);
}
export function CreateWorldStreetOwnedUpkeepPayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStreetOwnedUpkeepPayResponseData {
	if (json == null) return json;
	return {
		'requiresAction': json['requiresAction'] ?? undefined,
		'paymentId': json['paymentId'] ?? undefined,
		'clientSecret': json['clientSecret'] ?? undefined,
		'paidThrough': json['paidThrough'] ?? undefined,
		'upkeep': json['upkeep'] ?? undefined,
		'paidCents': json['paidCents'] ?? undefined,
	};
}
export function CreateWorldStreetOwnedUpkeepPayResponseDataToJSON(value?: CreateWorldStreetOwnedUpkeepPayResponseData | null): any {
	if (value == null) return value;
	return {
		'requiresAction': value.requiresAction,
		'paymentId': value.paymentId,
		'clientSecret': value.clientSecret,
		'paidThrough': value.paidThrough,
		'upkeep': value.upkeep,
		'paidCents': value.paidCents,
	};
}
