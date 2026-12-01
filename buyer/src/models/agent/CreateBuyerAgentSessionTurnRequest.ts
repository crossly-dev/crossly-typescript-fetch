export interface CreateBuyerAgentSessionTurnRequest {
	text?: string;
	/** "Find me this": a photo, base64 (a data: prefix is fine). Clients downscale to ~1024px first. */
	imageBase64?: string;
}
export function CreateBuyerAgentSessionTurnRequestFromJSON(json: any): CreateBuyerAgentSessionTurnRequest {
	return CreateBuyerAgentSessionTurnRequestFromJSONTyped(json, false);
}
export function CreateBuyerAgentSessionTurnRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionTurnRequest {
	if (json == null) return json;
	return {
		'text': json['text'] ?? undefined,
		'imageBase64': json['imageBase64'] ?? undefined,
	};
}
export function CreateBuyerAgentSessionTurnRequestToJSON(value?: CreateBuyerAgentSessionTurnRequest | null): any {
	if (value == null) return value;
	return {
		'text': value.text,
		'imageBase64': value.imageBase64,
	};
}
