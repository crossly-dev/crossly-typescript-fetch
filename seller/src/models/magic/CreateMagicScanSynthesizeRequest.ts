export interface CreateMagicScanSynthesizeRequest {
	confirmedMatchKeys?: Array<string>;
	chosenPriceCents?: any | null;
	/**
	 * Post-scan correction, applied to the write-up. Overrides the run's
	 * pre-scan hint when both exist — see synthesize/seller-note.ts.
	 */
	note?: string;
}
export function CreateMagicScanSynthesizeRequestFromJSON(json: any): CreateMagicScanSynthesizeRequest {
	return CreateMagicScanSynthesizeRequestFromJSONTyped(json, false);
}
export function CreateMagicScanSynthesizeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanSynthesizeRequest {
	if (json == null) return json;
	return {
		'confirmedMatchKeys': json['confirmedMatchKeys'] ?? undefined,
		'chosenPriceCents': json['chosenPriceCents'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function CreateMagicScanSynthesizeRequestToJSON(value?: CreateMagicScanSynthesizeRequest | null): any {
	if (value == null) return value;
	return {
		'confirmedMatchKeys': value.confirmedMatchKeys,
		'chosenPriceCents': value.chosenPriceCents,
		'note': value.note,
	};
}
