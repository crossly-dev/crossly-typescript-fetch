export interface GetProductionCandidateResponseCandidatesDesignBrief {
	materials?: string | null;
	finish?: string | null;
	colorway?: string | null;
	/** Free-text packaging note (kept for back-compat; prefer `box` for detail). */
	packaging?: string | null;
	dimensions?: string | null;
	notes?: string | null;
	referenceImageUrls?: Array<string> | null;
	/** Full designer control of the box / presentation. */
	box?: { [key: string]: any; } | null;
}
export function GetProductionCandidateResponseCandidatesDesignBriefFromJSON(json: any): GetProductionCandidateResponseCandidatesDesignBrief {
	return GetProductionCandidateResponseCandidatesDesignBriefFromJSONTyped(json, false);
}
export function GetProductionCandidateResponseCandidatesDesignBriefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionCandidateResponseCandidatesDesignBrief {
	if (json == null) return json;
	return {
		'materials': json['materials'] ?? undefined,
		'finish': json['finish'] ?? undefined,
		'colorway': json['colorway'] ?? undefined,
		'packaging': json['packaging'] ?? undefined,
		'dimensions': json['dimensions'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'referenceImageUrls': json['referenceImageUrls'] ?? undefined,
		'box': json['box'] ?? undefined,
	};
}
export function GetProductionCandidateResponseCandidatesDesignBriefToJSON(value?: GetProductionCandidateResponseCandidatesDesignBrief | null): any {
	if (value == null) return value;
	return {
		'materials': value.materials,
		'finish': value.finish,
		'colorway': value.colorway,
		'packaging': value.packaging,
		'dimensions': value.dimensions,
		'notes': value.notes,
		'referenceImageUrls': value.referenceImageUrls,
		'box': value.box,
	};
}
