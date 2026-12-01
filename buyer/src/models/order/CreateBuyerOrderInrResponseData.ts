export interface CreateBuyerOrderInrResponseData {
	ok: boolean;
	caseId?: string | null;
}
export function CreateBuyerOrderInrResponseDataFromJSON(json: any): CreateBuyerOrderInrResponseData {
	return CreateBuyerOrderInrResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerOrderInrResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderInrResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'caseId': json['caseId'] ?? undefined,
	};
}
export function CreateBuyerOrderInrResponseDataToJSON(value?: CreateBuyerOrderInrResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'caseId': value.caseId,
	};
}
