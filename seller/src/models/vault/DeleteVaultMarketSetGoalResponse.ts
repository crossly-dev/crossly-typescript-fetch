export interface DeleteVaultMarketSetGoalResponse {
	id: string;
	status: string;
	basketCancelled: boolean;
}
export function DeleteVaultMarketSetGoalResponseFromJSON(json: any): DeleteVaultMarketSetGoalResponse {
	return DeleteVaultMarketSetGoalResponseFromJSONTyped(json, false);
}
export function DeleteVaultMarketSetGoalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketSetGoalResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'basketCancelled': json['basketCancelled'],
	};
}
export function DeleteVaultMarketSetGoalResponseToJSON(value?: DeleteVaultMarketSetGoalResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'basketCancelled': value.basketCancelled,
	};
}
