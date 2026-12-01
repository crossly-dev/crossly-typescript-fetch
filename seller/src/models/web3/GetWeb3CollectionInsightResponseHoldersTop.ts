export interface GetWeb3CollectionInsightResponseHoldersTop {
	address: string;
	tokens: number;
}
export function GetWeb3CollectionInsightResponseHoldersTopFromJSON(json: any): GetWeb3CollectionInsightResponseHoldersTop {
	return GetWeb3CollectionInsightResponseHoldersTopFromJSONTyped(json, false);
}
export function GetWeb3CollectionInsightResponseHoldersTopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionInsightResponseHoldersTop {
	if (json == null) return json;
	return {
		'address': json['address'],
		'tokens': json['tokens'],
	};
}
export function GetWeb3CollectionInsightResponseHoldersTopToJSON(value?: GetWeb3CollectionInsightResponseHoldersTop | null): any {
	if (value == null) return value;
	return {
		'address': value.address,
		'tokens': value.tokens,
	};
}
