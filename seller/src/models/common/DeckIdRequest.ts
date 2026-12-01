export interface DeckIdRequest {
	deckId: string;
}
export function DeckIdRequestFromJSON(json: any): DeckIdRequest {
	return DeckIdRequestFromJSONTyped(json, false);
}
export function DeckIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeckIdRequest {
	if (json == null) return json;
	return {
		'deckId': json['deckId'],
	};
}
export function DeckIdRequestToJSON(value?: DeckIdRequest | null): any {
	if (value == null) return value;
	return {
		'deckId': value.deckId,
	};
}
