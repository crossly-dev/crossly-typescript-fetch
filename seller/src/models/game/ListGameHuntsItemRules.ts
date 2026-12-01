/** A hunt built in the world (hunt-config.ts): its rules as a player needs them. Absent on older hunts. */
export interface ListGameHuntsItemRules {
	ordered: boolean;
	hints: boolean;
	timeLimitMinutes?: number | null;
	winners: number;
	winnersLeft: number;
}
export function ListGameHuntsItemRulesFromJSON(json: any): ListGameHuntsItemRules {
	return ListGameHuntsItemRulesFromJSONTyped(json, false);
}
export function ListGameHuntsItemRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameHuntsItemRules {
	if (json == null) return json;
	return {
		'ordered': json['ordered'],
		'hints': json['hints'],
		'timeLimitMinutes': json['timeLimitMinutes'] ?? undefined,
		'winners': json['winners'],
		'winnersLeft': json['winnersLeft'],
	};
}
export function ListGameHuntsItemRulesToJSON(value?: ListGameHuntsItemRules | null): any {
	if (value == null) return value;
	return {
		'ordered': value.ordered,
		'hints': value.hints,
		'timeLimitMinutes': value.timeLimitMinutes,
		'winners': value.winners,
		'winnersLeft': value.winnersLeft,
	};
}
