export interface CreatorCardSetResponseDataDraftCosmSupply {
	common?: number | null;
	uncommon?: number | null;
	rare?: number | null;
	legendary?: number | null;
}
export function CreatorCardSetResponseDataDraftCosmSupplyFromJSON(json: any): CreatorCardSetResponseDataDraftCosmSupply {
	return CreatorCardSetResponseDataDraftCosmSupplyFromJSONTyped(json, false);
}
export function CreatorCardSetResponseDataDraftCosmSupplyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseDataDraftCosmSupply {
	if (json == null) return json;
	return {
		'common': json['common'] ?? undefined,
		'uncommon': json['uncommon'] ?? undefined,
		'rare': json['rare'] ?? undefined,
		'legendary': json['legendary'] ?? undefined,
	};
}
export function CreatorCardSetResponseDataDraftCosmSupplyToJSON(value?: CreatorCardSetResponseDataDraftCosmSupply | null): any {
	if (value == null) return value;
	return {
		'common': value.common,
		'uncommon': value.uncommon,
		'rare': value.rare,
		'legendary': value.legendary,
	};
}
