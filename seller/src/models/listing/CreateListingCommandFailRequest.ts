export interface CreateListingCommandFailRequest {
	reason: string;
	permanent?: boolean;
}
export function CreateListingCommandFailRequestFromJSON(json: any): CreateListingCommandFailRequest {
	return CreateListingCommandFailRequestFromJSONTyped(json, false);
}
export function CreateListingCommandFailRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCommandFailRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'permanent': json['permanent'] ?? undefined,
	};
}
export function CreateListingCommandFailRequestToJSON(value?: CreateListingCommandFailRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'permanent': value.permanent,
	};
}
