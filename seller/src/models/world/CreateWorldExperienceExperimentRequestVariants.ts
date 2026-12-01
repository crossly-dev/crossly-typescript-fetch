export interface CreateWorldExperienceExperimentRequestVariants {
	name: string;
	weight: number;
	values?: { [key: string]: any; };
}
export function CreateWorldExperienceExperimentRequestVariantsFromJSON(json: any): CreateWorldExperienceExperimentRequestVariants {
	return CreateWorldExperienceExperimentRequestVariantsFromJSONTyped(json, false);
}
export function CreateWorldExperienceExperimentRequestVariantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperimentRequestVariants {
	if (json == null) return json;
	return {
		'name': json['name'],
		'weight': json['weight'],
		'values': json['values'] ?? undefined,
	};
}
export function CreateWorldExperienceExperimentRequestVariantsToJSON(value?: CreateWorldExperienceExperimentRequestVariants | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'weight': value.weight,
		'values': value.values,
	};
}
