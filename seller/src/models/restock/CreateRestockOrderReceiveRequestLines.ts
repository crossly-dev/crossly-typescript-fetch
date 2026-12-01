export interface CreateRestockOrderReceiveRequestLines {
	lineId: string;
	qty: number;
}
export function CreateRestockOrderReceiveRequestLinesFromJSON(json: any): CreateRestockOrderReceiveRequestLines {
	return CreateRestockOrderReceiveRequestLinesFromJSONTyped(json, false);
}
export function CreateRestockOrderReceiveRequestLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderReceiveRequestLines {
	if (json == null) return json;
	return {
		'lineId': json['lineId'],
		'qty': json['qty'],
	};
}
export function CreateRestockOrderReceiveRequestLinesToJSON(value?: CreateRestockOrderReceiveRequestLines | null): any {
	if (value == null) return value;
	return {
		'lineId': value.lineId,
		'qty': value.qty,
	};
}
