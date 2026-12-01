export interface CreatePrintMailJobConfirmRequest {
	acknowledgeCharges: boolean;
	pieces: number;
}
export function CreatePrintMailJobConfirmRequestFromJSON(json: any): CreatePrintMailJobConfirmRequest {
	return CreatePrintMailJobConfirmRequestFromJSONTyped(json, false);
}
export function CreatePrintMailJobConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobConfirmRequest {
	if (json == null) return json;
	return {
		'acknowledgeCharges': json['acknowledgeCharges'],
		'pieces': json['pieces'],
	};
}
export function CreatePrintMailJobConfirmRequestToJSON(value?: CreatePrintMailJobConfirmRequest | null): any {
	if (value == null) return value;
	return {
		'acknowledgeCharges': value.acknowledgeCharges,
		'pieces': value.pieces,
	};
}
