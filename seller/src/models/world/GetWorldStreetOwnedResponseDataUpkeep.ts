export interface GetWorldStreetOwnedResponseDataUpkeep {
	weeklyCents: number;
	paidThrough?: string | null;
	status?: GetWorldStreetOwnedResponseDataUpkeepStatusEnum;
}
export enum GetWorldStreetOwnedResponseDataUpkeepStatusEnum {
	Active = 'active',
	Grace = 'grace',
	Delinquent = 'delinquent',
	Foreclosed = 'foreclosed'
}
export function GetWorldStreetOwnedResponseDataUpkeepFromJSON(json: any): GetWorldStreetOwnedResponseDataUpkeep {
	return GetWorldStreetOwnedResponseDataUpkeepFromJSONTyped(json, false);
}
export function GetWorldStreetOwnedResponseDataUpkeepFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponseDataUpkeep {
	if (json == null) return json;
	return {
		'weeklyCents': json['weeklyCents'],
		'paidThrough': json['paidThrough'] ?? undefined,
		'status': json['status'] ?? undefined,
	};
}
export function GetWorldStreetOwnedResponseDataUpkeepToJSON(value?: GetWorldStreetOwnedResponseDataUpkeep | null): any {
	if (value == null) return value;
	return {
		'weeklyCents': value.weeklyCents,
		'paidThrough': value.paidThrough,
		'status': value.status,
	};
}
