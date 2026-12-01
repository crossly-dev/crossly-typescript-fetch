import { CreateWorldExperienceRewardDefinitionResponseData, CreateWorldExperienceRewardDefinitionResponseDataFromJSON, CreateWorldExperienceRewardDefinitionResponseDataToJSON } from './CreateWorldExperienceRewardDefinitionResponseData.ts';
import { CreateWorldExperienceRewardDepositResponseDataPool, CreateWorldExperienceRewardDepositResponseDataPoolFromJSON, CreateWorldExperienceRewardDepositResponseDataPoolToJSON } from './CreateWorldExperienceRewardDepositResponseDataPool.ts';
import { GetWorldExperienceRewardResponseDataLimits, GetWorldExperienceRewardResponseDataLimitsFromJSON, GetWorldExperienceRewardResponseDataLimitsToJSON } from './GetWorldExperienceRewardResponseDataLimits.ts';
import { GetWorldExperienceRewardResponseDataRates, GetWorldExperienceRewardResponseDataRatesFromJSON, GetWorldExperienceRewardResponseDataRatesToJSON } from './GetWorldExperienceRewardResponseDataRates.ts';
import { GetWorldExperienceRewardResponseDataToday, GetWorldExperienceRewardResponseDataTodayFromJSON, GetWorldExperienceRewardResponseDataTodayToJSON } from './GetWorldExperienceRewardResponseDataToday.ts';
export interface GetWorldExperienceRewardResponseData {
	pool: CreateWorldExperienceRewardDepositResponseDataPool;
	today: GetWorldExperienceRewardResponseDataToday;
	definitions: Array<CreateWorldExperienceRewardDefinitionResponseData>;
	limits: GetWorldExperienceRewardResponseDataLimits;
	rates: GetWorldExperienceRewardResponseDataRates;
}
export function GetWorldExperienceRewardResponseDataFromJSON(json: any): GetWorldExperienceRewardResponseData {
	return GetWorldExperienceRewardResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceRewardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRewardResponseData {
	if (json == null) return json;
	return {
		'pool': CreateWorldExperienceRewardDepositResponseDataPoolFromJSON(json['pool']),
		'today': GetWorldExperienceRewardResponseDataTodayFromJSON(json['today']),
		'definitions': ((json['definitions'] as Array<any>).map(CreateWorldExperienceRewardDefinitionResponseDataFromJSON)),
		'limits': GetWorldExperienceRewardResponseDataLimitsFromJSON(json['limits']),
		'rates': GetWorldExperienceRewardResponseDataRatesFromJSON(json['rates']),
	};
}
export function GetWorldExperienceRewardResponseDataToJSON(value?: GetWorldExperienceRewardResponseData | null): any {
	if (value == null) return value;
	return {
		'pool': CreateWorldExperienceRewardDepositResponseDataPoolToJSON(value.pool),
		'today': GetWorldExperienceRewardResponseDataTodayToJSON(value.today),
		'definitions': ((value.definitions as Array<any>).map(CreateWorldExperienceRewardDefinitionResponseDataToJSON)),
		'limits': GetWorldExperienceRewardResponseDataLimitsToJSON(value.limits),
		'rates': GetWorldExperienceRewardResponseDataRatesToJSON(value.rates),
	};
}
