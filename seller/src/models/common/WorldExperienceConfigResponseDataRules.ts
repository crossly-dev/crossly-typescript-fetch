import { ListWorldExperienceExperimentsItemTargeting, ListWorldExperienceExperimentsItemTargetingFromJSON, ListWorldExperienceExperimentsItemTargetingToJSON } from '../world/ListWorldExperienceExperimentsItemTargeting.ts';
export interface WorldExperienceConfigResponseDataRules {
	id: string;
	description?: string | null;
	when: ListWorldExperienceExperimentsItemTargeting;
	values: { [key: string]: any; };
}
export function WorldExperienceConfigResponseDataRulesFromJSON(json: any): WorldExperienceConfigResponseDataRules {
	return WorldExperienceConfigResponseDataRulesFromJSONTyped(json, false);
}
export function WorldExperienceConfigResponseDataRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceConfigResponseDataRules {
	if (json == null) return json;
	return {
		'id': json['id'],
		'description': json['description'] ?? undefined,
		'when': ListWorldExperienceExperimentsItemTargetingFromJSON(json['when']),
		'values': json['values'],
	};
}
export function WorldExperienceConfigResponseDataRulesToJSON(value?: WorldExperienceConfigResponseDataRules | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'description': value.description,
		'when': ListWorldExperienceExperimentsItemTargetingToJSON(value.when),
		'values': value.values,
	};
}
