export interface CreateWorldStreetOwnedUpkeepPayRequest {
	weeks: number;
	rail?: CreateWorldStreetOwnedUpkeepPayRequestRailEnum;
}
export enum CreateWorldStreetOwnedUpkeepPayRequestRailEnum {
	Cash = 'cash',
	Cbx = 'cbx'
}
export function CreateWorldStreetOwnedUpkeepPayRequestFromJSON(json: any): CreateWorldStreetOwnedUpkeepPayRequest {
	return CreateWorldStreetOwnedUpkeepPayRequestFromJSONTyped(json, false);
}
export function CreateWorldStreetOwnedUpkeepPayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStreetOwnedUpkeepPayRequest {
	if (json == null) return json;
	return {
		'weeks': json['weeks'],
		'rail': json['rail'] ?? undefined,
	};
}
export function CreateWorldStreetOwnedUpkeepPayRequestToJSON(value?: CreateWorldStreetOwnedUpkeepPayRequest | null): any {
	if (value == null) return value;
	return {
		'weeks': value.weeks,
		'rail': value.rail,
	};
}
