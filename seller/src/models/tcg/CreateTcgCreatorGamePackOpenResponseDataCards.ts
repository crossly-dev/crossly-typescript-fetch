export interface CreateTcgCreatorGamePackOpenResponseDataCards {
	cardId: string;
	ownershipId: string;
	editionNumber?: number | null;
}
export function CreateTcgCreatorGamePackOpenResponseDataCardsFromJSON(json: any): CreateTcgCreatorGamePackOpenResponseDataCards {
	return CreateTcgCreatorGamePackOpenResponseDataCardsFromJSONTyped(json, false);
}
export function CreateTcgCreatorGamePackOpenResponseDataCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGamePackOpenResponseDataCards {
	if (json == null) return json;
	return {
		'cardId': json['cardId'],
		'ownershipId': json['ownershipId'],
		'editionNumber': json['editionNumber'] ?? undefined,
	};
}
export function CreateTcgCreatorGamePackOpenResponseDataCardsToJSON(value?: CreateTcgCreatorGamePackOpenResponseDataCards | null): any {
	if (value == null) return value;
	return {
		'cardId': value.cardId,
		'ownershipId': value.ownershipId,
		'editionNumber': value.editionNumber,
	};
}
