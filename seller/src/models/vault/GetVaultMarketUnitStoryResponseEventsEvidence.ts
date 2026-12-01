export interface GetVaultMarketUnitStoryResponseEventsEvidence {
	kind: string;
	label: string;
	url?: string | null;
	previewUrl?: string | null;
}
export function GetVaultMarketUnitStoryResponseEventsEvidenceFromJSON(json: any): GetVaultMarketUnitStoryResponseEventsEvidence {
	return GetVaultMarketUnitStoryResponseEventsEvidenceFromJSONTyped(json, false);
}
export function GetVaultMarketUnitStoryResponseEventsEvidenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseEventsEvidence {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'label': json['label'],
		'url': json['url'] ?? undefined,
		'previewUrl': json['previewUrl'] ?? undefined,
	};
}
export function GetVaultMarketUnitStoryResponseEventsEvidenceToJSON(value?: GetVaultMarketUnitStoryResponseEventsEvidence | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'label': value.label,
		'url': value.url,
		'previewUrl': value.previewUrl,
	};
}
