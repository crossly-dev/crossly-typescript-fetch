export interface GetVaultMarketShareInvestorResponseInvestorOfferings {
	/** Null = no limit (accredited). */
	limitCents?: number | null;
	usedCents: number;
	headroomCents?: number | null;
	source: GetVaultMarketShareInvestorResponseInvestorOfferingsSourceEnum;
	seriesId: string;
	code: string;
}
export enum GetVaultMarketShareInvestorResponseInvestorOfferingsSourceEnum {
	Accredited = 'accredited',
	BrokerDealer = 'broker_dealer',
	Attestation = 'attestation'
}
export function GetVaultMarketShareInvestorResponseInvestorOfferingsFromJSON(json: any): GetVaultMarketShareInvestorResponseInvestorOfferings {
	return GetVaultMarketShareInvestorResponseInvestorOfferingsFromJSONTyped(json, false);
}
export function GetVaultMarketShareInvestorResponseInvestorOfferingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareInvestorResponseInvestorOfferings {
	if (json == null) return json;
	return {
		'limitCents': json['limitCents'] ?? undefined,
		'usedCents': json['usedCents'],
		'headroomCents': json['headroomCents'] ?? undefined,
		'source': json['source'],
		'seriesId': json['seriesId'],
		'code': json['code'],
	};
}
export function GetVaultMarketShareInvestorResponseInvestorOfferingsToJSON(value?: GetVaultMarketShareInvestorResponseInvestorOfferings | null): any {
	if (value == null) return value;
	return {
		'limitCents': value.limitCents,
		'usedCents': value.usedCents,
		'headroomCents': value.headroomCents,
		'source': value.source,
		'seriesId': value.seriesId,
		'code': value.code,
	};
}
