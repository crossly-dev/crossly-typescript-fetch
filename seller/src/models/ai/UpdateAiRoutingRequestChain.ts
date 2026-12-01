export interface UpdateAiRoutingRequestChain {
	keyId: string;
	model?: string | null;
}
export function UpdateAiRoutingRequestChainFromJSON(json: any): UpdateAiRoutingRequestChain {
	return UpdateAiRoutingRequestChainFromJSONTyped(json, false);
}
export function UpdateAiRoutingRequestChainFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiRoutingRequestChain {
	if (json == null) return json;
	return {
		'keyId': json['keyId'],
		'model': json['model'] ?? undefined,
	};
}
export function UpdateAiRoutingRequestChainToJSON(value?: UpdateAiRoutingRequestChain | null): any {
	if (value == null) return value;
	return {
		'keyId': value.keyId,
		'model': value.model,
	};
}
