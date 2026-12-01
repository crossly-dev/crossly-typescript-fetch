export interface GetWeb3CrosslistQuoteResponseTensor {
	available: boolean;
	reason?: string | null;
}
export function GetWeb3CrosslistQuoteResponseTensorFromJSON(json: any): GetWeb3CrosslistQuoteResponseTensor {
	return GetWeb3CrosslistQuoteResponseTensorFromJSONTyped(json, false);
}
export function GetWeb3CrosslistQuoteResponseTensorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponseTensor {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetWeb3CrosslistQuoteResponseTensorToJSON(value?: GetWeb3CrosslistQuoteResponseTensor | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reason': value.reason,
	};
}
