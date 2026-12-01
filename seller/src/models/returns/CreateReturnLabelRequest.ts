export interface CreateReturnLabelRequest {
	sendToBuyer?: boolean;
}
export function CreateReturnLabelRequestFromJSON(json: any): CreateReturnLabelRequest {
	return CreateReturnLabelRequestFromJSONTyped(json, false);
}
export function CreateReturnLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnLabelRequest {
	if (json == null) return json;
	return {
		'sendToBuyer': json['sendToBuyer'] ?? undefined,
	};
}
export function CreateReturnLabelRequestToJSON(value?: CreateReturnLabelRequest | null): any {
	if (value == null) return value;
	return {
		'sendToBuyer': value.sendToBuyer,
	};
}
