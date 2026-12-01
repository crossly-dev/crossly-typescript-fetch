export interface CreateVaultMarketJointRespondResponse {
	status: CreateVaultMarketJointRespondResponseStatusEnum;
}
export enum CreateVaultMarketJointRespondResponseStatusEnum {
	Active = 'active',
	Declined = 'declined'
}
export function CreateVaultMarketJointRespondResponseFromJSON(json: any): CreateVaultMarketJointRespondResponse {
	return CreateVaultMarketJointRespondResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketJointRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointRespondResponse {
	if (json == null) return json;
	return {
		'status': json['status'],
	};
}
export function CreateVaultMarketJointRespondResponseToJSON(value?: CreateVaultMarketJointRespondResponse | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
	};
}
