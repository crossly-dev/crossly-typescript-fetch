export interface CreateReturnDeclineRequest {
	reason: string;
}
export function CreateReturnDeclineRequestFromJSON(json: any): CreateReturnDeclineRequest {
	return CreateReturnDeclineRequestFromJSONTyped(json, false);
}
export function CreateReturnDeclineRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnDeclineRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'],
	};
}
export function CreateReturnDeclineRequestToJSON(value?: CreateReturnDeclineRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
	};
}
