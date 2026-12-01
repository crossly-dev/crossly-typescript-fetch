export interface DeleteBuyerAgentSessionResponse {
	ok: boolean;
}
export function DeleteBuyerAgentSessionResponseFromJSON(json: any): DeleteBuyerAgentSessionResponse {
	return DeleteBuyerAgentSessionResponseFromJSONTyped(json, false);
}
export function DeleteBuyerAgentSessionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerAgentSessionResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
	};
}
export function DeleteBuyerAgentSessionResponseToJSON(value?: DeleteBuyerAgentSessionResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
	};
}
