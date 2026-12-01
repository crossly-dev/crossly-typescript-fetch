export interface GetGradingWorthResponseWorthGraders {
	rawCents?: number | null;
	costCents: number;
	outcomes: Array<{ [key: string]: any; }>;
	breakEvenGradeKey?: string | null;
	graderSlug: string;
	graderName: string;
	via: GetGradingWorthResponseWorthGradersViaEnum;
	runId?: string | null;
}
export enum GetGradingWorthResponseWorthGradersViaEnum {
	Single = 'single',
	Run = 'run'
}
export function GetGradingWorthResponseWorthGradersFromJSON(json: any): GetGradingWorthResponseWorthGraders {
	return GetGradingWorthResponseWorthGradersFromJSONTyped(json, false);
}
export function GetGradingWorthResponseWorthGradersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingWorthResponseWorthGraders {
	if (json == null) return json;
	return {
		'rawCents': json['rawCents'] ?? undefined,
		'costCents': json['costCents'],
		'outcomes': json['outcomes'],
		'breakEvenGradeKey': json['breakEvenGradeKey'] ?? undefined,
		'graderSlug': json['graderSlug'],
		'graderName': json['graderName'],
		'via': json['via'],
		'runId': json['runId'] ?? undefined,
	};
}
export function GetGradingWorthResponseWorthGradersToJSON(value?: GetGradingWorthResponseWorthGraders | null): any {
	if (value == null) return value;
	return {
		'rawCents': value.rawCents,
		'costCents': value.costCents,
		'outcomes': value.outcomes,
		'breakEvenGradeKey': value.breakEvenGradeKey,
		'graderSlug': value.graderSlug,
		'graderName': value.graderName,
		'via': value.via,
		'runId': value.runId,
	};
}
