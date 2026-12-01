import { GetCreatorRewardMeResponseDataOneOfExperiences, GetCreatorRewardMeResponseDataOneOfExperiencesFromJSON, GetCreatorRewardMeResponseDataOneOfExperiencesToJSON } from './GetCreatorRewardMeResponseDataOneOfExperiences.ts';
export interface GetCreatorRewardMeResponseData {
	experiences: Array<GetCreatorRewardMeResponseDataOneOfExperiences>;
	yourCents: number;
	month: string;
	formulaVersion?: number;
	retentionBonusBps?: number;
	newPlayerBonusBps?: number;
	termsVersion?: number;
	poolShareBps?: number;
	worldsNetCents?: number;
	crosslyTakeCents?: number;
	fundedCents?: number;
	carriedInCents?: number;
	poolCents?: number;
	distributedCents?: number;
	carriedOutCents?: number;
	countedMinutes?: number;
	weightedMinutes?: number;
	eligibleExperiences?: number;
	exclusions?: { [key: string]: any; };
	calculatedAt?: string;
}
export function GetCreatorRewardMeResponseDataFromJSON(json: any): GetCreatorRewardMeResponseData {
	return GetCreatorRewardMeResponseDataFromJSONTyped(json, false);
}
export function GetCreatorRewardMeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardMeResponseData {
	if (json == null) return json;
	return {
		'experiences': ((json['experiences'] as Array<any>).map(GetCreatorRewardMeResponseDataOneOfExperiencesFromJSON)),
		'yourCents': json['yourCents'],
		'month': json['month'],
		'formulaVersion': json['formulaVersion'] ?? undefined,
		'retentionBonusBps': json['retentionBonusBps'] ?? undefined,
		'newPlayerBonusBps': json['newPlayerBonusBps'] ?? undefined,
		'termsVersion': json['termsVersion'] ?? undefined,
		'poolShareBps': json['poolShareBps'] ?? undefined,
		'worldsNetCents': json['worldsNetCents'] ?? undefined,
		'crosslyTakeCents': json['crosslyTakeCents'] ?? undefined,
		'fundedCents': json['fundedCents'] ?? undefined,
		'carriedInCents': json['carriedInCents'] ?? undefined,
		'poolCents': json['poolCents'] ?? undefined,
		'distributedCents': json['distributedCents'] ?? undefined,
		'carriedOutCents': json['carriedOutCents'] ?? undefined,
		'countedMinutes': json['countedMinutes'] ?? undefined,
		'weightedMinutes': json['weightedMinutes'] ?? undefined,
		'eligibleExperiences': json['eligibleExperiences'] ?? undefined,
		'exclusions': json['exclusions'] ?? undefined,
		'calculatedAt': json['calculatedAt'] ?? undefined,
	};
}
export function GetCreatorRewardMeResponseDataToJSON(value?: GetCreatorRewardMeResponseData | null): any {
	if (value == null) return value;
	return {
		'experiences': ((value.experiences as Array<any>).map(GetCreatorRewardMeResponseDataOneOfExperiencesToJSON)),
		'yourCents': value.yourCents,
		'month': value.month,
		'formulaVersion': value.formulaVersion,
		'retentionBonusBps': value.retentionBonusBps,
		'newPlayerBonusBps': value.newPlayerBonusBps,
		'termsVersion': value.termsVersion,
		'poolShareBps': value.poolShareBps,
		'worldsNetCents': value.worldsNetCents,
		'crosslyTakeCents': value.crosslyTakeCents,
		'fundedCents': value.fundedCents,
		'carriedInCents': value.carriedInCents,
		'poolCents': value.poolCents,
		'distributedCents': value.distributedCents,
		'carriedOutCents': value.carriedOutCents,
		'countedMinutes': value.countedMinutes,
		'weightedMinutes': value.weightedMinutes,
		'eligibleExperiences': value.eligibleExperiences,
		'exclusions': value.exclusions,
		'calculatedAt': value.calculatedAt,
	};
}
