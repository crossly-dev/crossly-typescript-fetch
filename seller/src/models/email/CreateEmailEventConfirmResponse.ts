export interface CreateEmailEventConfirmResponse {
	id: string;
	status: string;
	detail?: string | null;
}
export function CreateEmailEventConfirmResponseFromJSON(json: any): CreateEmailEventConfirmResponse {
	return CreateEmailEventConfirmResponseFromJSONTyped(json, false);
}
export function CreateEmailEventConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailEventConfirmResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'detail': json['detail'] ?? undefined,
	};
}
export function CreateEmailEventConfirmResponseToJSON(value?: CreateEmailEventConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'detail': value.detail,
	};
}
