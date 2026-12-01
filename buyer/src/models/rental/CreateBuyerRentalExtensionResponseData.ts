export interface CreateBuyerRentalExtensionResponseData {
	extensionId: string;
	status: string;
	cents: number;
	freeDays: number;
	clientSecret?: any | null;
	note?: string;
}
export function CreateBuyerRentalExtensionResponseDataFromJSON(json: any): CreateBuyerRentalExtensionResponseData {
	return CreateBuyerRentalExtensionResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerRentalExtensionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionResponseData {
	if (json == null) return json;
	return {
		'extensionId': json['extensionId'],
		'status': json['status'],
		'cents': json['cents'],
		'freeDays': json['freeDays'],
		'clientSecret': json['clientSecret'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function CreateBuyerRentalExtensionResponseDataToJSON(value?: CreateBuyerRentalExtensionResponseData | null): any {
	if (value == null) return value;
	return {
		'extensionId': value.extensionId,
		'status': value.status,
		'cents': value.cents,
		'freeDays': value.freeDays,
		'clientSecret': value.clientSecret,
		'note': value.note,
	};
}
