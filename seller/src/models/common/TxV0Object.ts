export interface TxV0Object {
	txV0: string;
}
export function TxV0ObjectFromJSON(json: any): TxV0Object {
	return TxV0ObjectFromJSONTyped(json, false);
}
export function TxV0ObjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): TxV0Object {
	if (json == null) return json;
	return {
		'txV0': json['txV0'],
	};
}
export function TxV0ObjectToJSON(value?: TxV0Object | null): any {
	if (value == null) return value;
	return {
		'txV0': value.txV0,
	};
}
