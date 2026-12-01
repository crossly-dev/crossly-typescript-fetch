export interface CreateGradingVerifyCertResponse {
	graderSlug?: string;
	certNumber?: string;
	/** As the grader writes it in our grade vocabulary: '10', '8.5', 'Authentic'. */
	grade?: string | null;
	/** The grader's own label, e.g. 'GEM MT 10'. */
	label?: string | null;
	/** What the grader says the item is: year, set, subject, number. */
	description?: string | null;
	/** How many the grader has graded at this grade, and higher — when it publishes them. */
	population?: number | null;
	popHigher?: number | null;
	found: boolean;
}
export function CreateGradingVerifyCertResponseFromJSON(json: any): CreateGradingVerifyCertResponse {
	return CreateGradingVerifyCertResponseFromJSONTyped(json, false);
}
export function CreateGradingVerifyCertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGradingVerifyCertResponse {
	if (json == null) return json;
	return {
		'graderSlug': json['graderSlug'] ?? undefined,
		'certNumber': json['certNumber'] ?? undefined,
		'grade': json['grade'] ?? undefined,
		'label': json['label'] ?? undefined,
		'description': json['description'] ?? undefined,
		'population': json['population'] ?? undefined,
		'popHigher': json['popHigher'] ?? undefined,
		'found': json['found'],
	};
}
export function CreateGradingVerifyCertResponseToJSON(value?: CreateGradingVerifyCertResponse | null): any {
	if (value == null) return value;
	return {
		'graderSlug': value.graderSlug,
		'certNumber': value.certNumber,
		'grade': value.grade,
		'label': value.label,
		'description': value.description,
		'population': value.population,
		'popHigher': value.popHigher,
		'found': value.found,
	};
}
