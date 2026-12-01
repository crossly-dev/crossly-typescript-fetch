export interface CreateTcgTableRequest {
	starter?: string;
}
export function CreateTcgTableRequestFromJSON(json: any): CreateTcgTableRequest {
	return CreateTcgTableRequestFromJSONTyped(json, false);
}
export function CreateTcgTableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgTableRequest {
	if (json == null) return json;
	return {
		'starter': json['starter'] ?? undefined,
	};
}
export function CreateTcgTableRequestToJSON(value?: CreateTcgTableRequest | null): any {
	if (value == null) return value;
	return {
		'starter': value.starter,
	};
}
