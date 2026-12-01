export interface CreateBuyerScanSessionRequest {
	device?: CreateBuyerScanSessionRequestDeviceEnum;
	label?: string;
}
export enum CreateBuyerScanSessionRequestDeviceEnum {
	Phone = 'phone',
	Glasses = 'glasses'
}
export function CreateBuyerScanSessionRequestFromJSON(json: any): CreateBuyerScanSessionRequest {
	return CreateBuyerScanSessionRequestFromJSONTyped(json, false);
}
export function CreateBuyerScanSessionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerScanSessionRequest {
	if (json == null) return json;
	return {
		'device': json['device'] ?? undefined,
		'label': json['label'] ?? undefined,
	};
}
export function CreateBuyerScanSessionRequestToJSON(value?: CreateBuyerScanSessionRequest | null): any {
	if (value == null) return value;
	return {
		'device': value.device,
		'label': value.label,
	};
}
