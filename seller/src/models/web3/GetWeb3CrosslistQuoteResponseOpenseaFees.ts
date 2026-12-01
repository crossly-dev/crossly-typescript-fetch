export interface GetWeb3CrosslistQuoteResponseOpenseaFees {
	recipient: string;
	basisPoints: number;
	required: boolean;
}
export function GetWeb3CrosslistQuoteResponseOpenseaFeesFromJSON(json: any): GetWeb3CrosslistQuoteResponseOpenseaFees {
	return GetWeb3CrosslistQuoteResponseOpenseaFeesFromJSONTyped(json, false);
}
export function GetWeb3CrosslistQuoteResponseOpenseaFeesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponseOpenseaFees {
	if (json == null) return json;
	return {
		'recipient': json['recipient'],
		'basisPoints': json['basisPoints'],
		'required': json['required'],
	};
}
export function GetWeb3CrosslistQuoteResponseOpenseaFeesToJSON(value?: GetWeb3CrosslistQuoteResponseOpenseaFees | null): any {
	if (value == null) return value;
	return {
		'recipient': value.recipient,
		'basisPoints': value.basisPoints,
		'required': value.required,
	};
}
