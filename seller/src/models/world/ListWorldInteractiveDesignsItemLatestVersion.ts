export interface ListWorldInteractiveDesignsItemLatestVersion {
	version: number;
	state: string;
	decisionNote?: string | null;
}
export function ListWorldInteractiveDesignsItemLatestVersionFromJSON(json: any): ListWorldInteractiveDesignsItemLatestVersion {
	return ListWorldInteractiveDesignsItemLatestVersionFromJSONTyped(json, false);
}
export function ListWorldInteractiveDesignsItemLatestVersionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldInteractiveDesignsItemLatestVersion {
	if (json == null) return json;
	return {
		'version': json['version'],
		'state': json['state'],
		'decisionNote': json['decisionNote'] ?? undefined,
	};
}
export function ListWorldInteractiveDesignsItemLatestVersionToJSON(value?: ListWorldInteractiveDesignsItemLatestVersion | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'state': value.state,
		'decisionNote': value.decisionNote,
	};
}
