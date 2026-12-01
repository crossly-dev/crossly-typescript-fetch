export interface DeveloperAppCertificationResponseDataLastRun {
	id: string;
	phase: string;
	finishedAt?: string | null;
}
export function DeveloperAppCertificationResponseDataLastRunFromJSON(json: any): DeveloperAppCertificationResponseDataLastRun {
	return DeveloperAppCertificationResponseDataLastRunFromJSONTyped(json, false);
}
export function DeveloperAppCertificationResponseDataLastRunFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeveloperAppCertificationResponseDataLastRun {
	if (json == null) return json;
	return {
		'id': json['id'],
		'phase': json['phase'],
		'finishedAt': json['finishedAt'] ?? undefined,
	};
}
export function DeveloperAppCertificationResponseDataLastRunToJSON(value?: DeveloperAppCertificationResponseDataLastRun | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'phase': value.phase,
		'finishedAt': value.finishedAt,
	};
}
