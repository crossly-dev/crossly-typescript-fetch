export interface CreateOrderImportRequest {
	days: number | null;
	/** `platform` (singular) kept for back-compat with existing callers. */
	platform?: string;
	platforms?: Array<string>;
}
export function CreateOrderImportRequestFromJSON(json: any): CreateOrderImportRequest {
	return CreateOrderImportRequestFromJSONTyped(json, false);
}
export function CreateOrderImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderImportRequest {
	if (json == null) return json;
	return {
		'days': json['days'],
		'platform': json['platform'] ?? undefined,
		'platforms': json['platforms'] ?? undefined,
	};
}
export function CreateOrderImportRequestToJSON(value?: CreateOrderImportRequest | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'platform': value.platform,
		'platforms': value.platforms,
	};
}
