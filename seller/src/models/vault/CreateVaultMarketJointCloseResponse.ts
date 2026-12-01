export interface CreateVaultMarketJointCloseResponse {
	status: string;
	unitsReturned: number;
}
export function CreateVaultMarketJointCloseResponseFromJSON(json: any): CreateVaultMarketJointCloseResponse {
	return CreateVaultMarketJointCloseResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketJointCloseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointCloseResponse {
	if (json == null) return json;
	return {
		'status': json['status'],
		'unitsReturned': json['unitsReturned'],
	};
}
export function CreateVaultMarketJointCloseResponseToJSON(value?: CreateVaultMarketJointCloseResponse | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'unitsReturned': value.unitsReturned,
	};
}
