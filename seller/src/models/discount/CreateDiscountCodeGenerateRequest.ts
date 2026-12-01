export interface CreateDiscountCodeGenerateRequest {
	count: number;
	prefix?: string;
	length?: number;
}
export function CreateDiscountCodeGenerateRequestFromJSON(json: any): CreateDiscountCodeGenerateRequest {
	return CreateDiscountCodeGenerateRequestFromJSONTyped(json, false);
}
export function CreateDiscountCodeGenerateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeGenerateRequest {
	if (json == null) return json;
	return {
		'count': json['count'],
		'prefix': json['prefix'] ?? undefined,
		'length': json['length'] ?? undefined,
	};
}
export function CreateDiscountCodeGenerateRequestToJSON(value?: CreateDiscountCodeGenerateRequest | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'prefix': value.prefix,
		'length': value.length,
	};
}
