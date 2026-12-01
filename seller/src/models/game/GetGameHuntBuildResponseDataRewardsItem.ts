export interface GetGameHuntBuildResponseDataRewardsItem {
	kind: string;
	discountCodeId?: string;
	centsEach?: number;
	cosmeticId?: string;
	pointsEach?: number;
}
export function GetGameHuntBuildResponseDataRewardsItemFromJSON(json: any): GetGameHuntBuildResponseDataRewardsItem {
	return GetGameHuntBuildResponseDataRewardsItemFromJSONTyped(json, false);
}
export function GetGameHuntBuildResponseDataRewardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponseDataRewardsItem {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'discountCodeId': json['discountCodeId'] ?? undefined,
		'centsEach': json['centsEach'] ?? undefined,
		'cosmeticId': json['cosmeticId'] ?? undefined,
		'pointsEach': json['pointsEach'] ?? undefined,
	};
}
export function GetGameHuntBuildResponseDataRewardsItemToJSON(value?: GetGameHuntBuildResponseDataRewardsItem | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'discountCodeId': value.discountCodeId,
		'centsEach': value.centsEach,
		'cosmeticId': value.cosmeticId,
		'pointsEach': value.pointsEach,
	};
}
