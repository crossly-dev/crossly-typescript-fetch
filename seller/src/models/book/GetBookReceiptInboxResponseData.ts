export interface GetBookReceiptInboxResponseData {
	address: string;
	isActive: boolean;
	pendingCount: number;
	lastReceivedAt?: string | null;
}
export function GetBookReceiptInboxResponseDataFromJSON(json: any): GetBookReceiptInboxResponseData {
	return GetBookReceiptInboxResponseDataFromJSONTyped(json, false);
}
export function GetBookReceiptInboxResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookReceiptInboxResponseData {
	if (json == null) return json;
	return {
		'address': json['address'],
		'isActive': json['isActive'],
		'pendingCount': json['pendingCount'],
		'lastReceivedAt': json['lastReceivedAt'] ?? undefined,
	};
}
export function GetBookReceiptInboxResponseDataToJSON(value?: GetBookReceiptInboxResponseData | null): any {
	if (value == null) return value;
	return {
		'address': value.address,
		'isActive': value.isActive,
		'pendingCount': value.pendingCount,
		'lastReceivedAt': value.lastReceivedAt,
	};
}
