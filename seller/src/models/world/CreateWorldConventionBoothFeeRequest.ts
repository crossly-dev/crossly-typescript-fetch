export interface CreateWorldConventionBoothFeeRequest {
	rail: CreateWorldConventionBoothFeeRequestRailEnum;
}
export enum CreateWorldConventionBoothFeeRequestRailEnum {
	Cash = 'cash',
	Cbx = 'cbx'
}
export function CreateWorldConventionBoothFeeRequestFromJSON(json: any): CreateWorldConventionBoothFeeRequest {
	return CreateWorldConventionBoothFeeRequestFromJSONTyped(json, false);
}
export function CreateWorldConventionBoothFeeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionBoothFeeRequest {
	if (json == null) return json;
	return {
		'rail': json['rail'],
	};
}
export function CreateWorldConventionBoothFeeRequestToJSON(value?: CreateWorldConventionBoothFeeRequest | null): any {
	if (value == null) return value;
	return {
		'rail': value.rail,
	};
}
