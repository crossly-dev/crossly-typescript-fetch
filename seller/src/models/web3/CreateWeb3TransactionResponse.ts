export interface CreateWeb3TransactionResponse {
	filled: Array<string>;
	cancelled: Array<string>;
}
export function CreateWeb3TransactionResponseFromJSON(json: any): CreateWeb3TransactionResponse {
	return CreateWeb3TransactionResponseFromJSONTyped(json, false);
}
export function CreateWeb3TransactionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3TransactionResponse {
	if (json == null) return json;
	return {
		'filled': json['filled'],
		'cancelled': json['cancelled'],
	};
}
export function CreateWeb3TransactionResponseToJSON(value?: CreateWeb3TransactionResponse | null): any {
	if (value == null) return value;
	return {
		'filled': value.filled,
		'cancelled': value.cancelled,
	};
}
