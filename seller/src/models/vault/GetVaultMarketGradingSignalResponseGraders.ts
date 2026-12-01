export interface GetVaultMarketGradingSignalResponseGraders {
	graderSlug: string;
	graderName: string;
	costCents?: number | null;
	via?: GetVaultMarketGradingSignalResponseGradersViaEnum;
	runId?: string | null;
	breakEvenGradeKey?: string | null;
	worthIt?: boolean | null;
}
export enum GetVaultMarketGradingSignalResponseGradersViaEnum {
	Single = 'single',
	Run = 'run'
}
export function GetVaultMarketGradingSignalResponseGradersFromJSON(json: any): GetVaultMarketGradingSignalResponseGraders {
	return GetVaultMarketGradingSignalResponseGradersFromJSONTyped(json, false);
}
export function GetVaultMarketGradingSignalResponseGradersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingSignalResponseGraders {
	if (json == null) return json;
	return {
		'graderSlug': json['graderSlug'],
		'graderName': json['graderName'],
		'costCents': json['costCents'] ?? undefined,
		'via': json['via'] ?? undefined,
		'runId': json['runId'] ?? undefined,
		'breakEvenGradeKey': json['breakEvenGradeKey'] ?? undefined,
		'worthIt': json['worthIt'] ?? undefined,
	};
}
export function GetVaultMarketGradingSignalResponseGradersToJSON(value?: GetVaultMarketGradingSignalResponseGraders | null): any {
	if (value == null) return value;
	return {
		'graderSlug': value.graderSlug,
		'graderName': value.graderName,
		'costCents': value.costCents,
		'via': value.via,
		'runId': value.runId,
		'breakEvenGradeKey': value.breakEvenGradeKey,
		'worthIt': value.worthIt,
	};
}
