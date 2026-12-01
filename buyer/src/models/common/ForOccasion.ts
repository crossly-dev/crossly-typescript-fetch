/** The brief is a gift: the card offers "send as a gift" (recipient's name and email). */
export interface ForOccasion {
	_for?: string | null;
	occasion?: string | null;
}
export function ForOccasionFromJSON(json: any): ForOccasion {
	return ForOccasionFromJSONTyped(json, false);
}
export function ForOccasionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ForOccasion {
	if (json == null) return json;
	return {
		'_for': json['for'] ?? undefined,
		'occasion': json['occasion'] ?? undefined,
	};
}
export function ForOccasionToJSON(value?: ForOccasion | null): any {
	if (value == null) return value;
	return {
		'for': value._for,
		'occasion': value.occasion,
	};
}
