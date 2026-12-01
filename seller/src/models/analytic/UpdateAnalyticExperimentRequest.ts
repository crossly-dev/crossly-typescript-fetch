import { exists } from '../../runtime.ts';
export interface UpdateAnalyticExperimentRequest {
	name?: string;
	hypothesis?: string | null;
	notes?: string | null;
	plannedEndAt?: Date | null;
}
export function UpdateAnalyticExperimentRequestFromJSON(json: any): UpdateAnalyticExperimentRequest {
	return UpdateAnalyticExperimentRequestFromJSONTyped(json, false);
}
export function UpdateAnalyticExperimentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAnalyticExperimentRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'hypothesis': json['hypothesis'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'plannedEndAt': !exists(json, 'plannedEndAt') ? undefined : (json['plannedEndAt'] === null ? null : new Date(json['plannedEndAt'])),
	};
}
export function UpdateAnalyticExperimentRequestToJSON(value?: UpdateAnalyticExperimentRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'hypothesis': value.hypothesis,
		'notes': value.notes,
		'plannedEndAt': value.plannedEndAt === undefined ? undefined : (value.plannedEndAt === null ? null : value.plannedEndAt.toISOString()),
	};
}
