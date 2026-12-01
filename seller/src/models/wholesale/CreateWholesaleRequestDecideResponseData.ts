export interface CreateWholesaleRequestDecideResponseData {
	status: string;
	grantId?: string | null;
}
export function CreateWholesaleRequestDecideResponseDataFromJSON(json: any): CreateWholesaleRequestDecideResponseData {
	return CreateWholesaleRequestDecideResponseDataFromJSONTyped(json, false);
}
export function CreateWholesaleRequestDecideResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleRequestDecideResponseData {
	if (json == null) return json;
	return {
		'status': json['status'],
		'grantId': json['grantId'] ?? undefined,
	};
}
export function CreateWholesaleRequestDecideResponseDataToJSON(value?: CreateWholesaleRequestDecideResponseData | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'grantId': value.grantId,
	};
}
