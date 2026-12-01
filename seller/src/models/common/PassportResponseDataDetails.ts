export interface PassportResponseDataDetails {
	/** Overrides the item title on the passport and its labels. */
	title?: string | null;
	serial?: string | null;
	condition?: string | null;
	maker?: string | null;
	year?: string | null;
	materials?: string | null;
	notes?: string | null;
}
export function PassportResponseDataDetailsFromJSON(json: any): PassportResponseDataDetails {
	return PassportResponseDataDetailsFromJSONTyped(json, false);
}
export function PassportResponseDataDetailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportResponseDataDetails {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'serial': json['serial'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'maker': json['maker'] ?? undefined,
		'year': json['year'] ?? undefined,
		'materials': json['materials'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function PassportResponseDataDetailsToJSON(value?: PassportResponseDataDetails | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'serial': value.serial,
		'condition': value.condition,
		'maker': value.maker,
		'year': value.year,
		'materials': value.materials,
		'notes': value.notes,
	};
}
