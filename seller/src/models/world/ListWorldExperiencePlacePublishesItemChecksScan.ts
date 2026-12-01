export interface ListWorldExperiencePlacePublishesItemChecksScan {
	verdict: string;
	findings: number;
	flagged?: Array<{ [key: string]: any; }> | null;
}
export function ListWorldExperiencePlacePublishesItemChecksScanFromJSON(json: any): ListWorldExperiencePlacePublishesItemChecksScan {
	return ListWorldExperiencePlacePublishesItemChecksScanFromJSONTyped(json, false);
}
export function ListWorldExperiencePlacePublishesItemChecksScanFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacePublishesItemChecksScan {
	if (json == null) return json;
	return {
		'verdict': json['verdict'],
		'findings': json['findings'],
		'flagged': json['flagged'] ?? undefined,
	};
}
export function ListWorldExperiencePlacePublishesItemChecksScanToJSON(value?: ListWorldExperiencePlacePublishesItemChecksScan | null): any {
	if (value == null) return value;
	return {
		'verdict': value.verdict,
		'findings': value.findings,
		'flagged': value.flagged,
	};
}
