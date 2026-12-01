import { CreateWorldExperienceRewardDepositResponseDataPool, CreateWorldExperienceRewardDepositResponseDataPoolFromJSON, CreateWorldExperienceRewardDepositResponseDataPoolToJSON } from './CreateWorldExperienceRewardDepositResponseDataPool.ts';
export interface UpdateWorldExperienceRewardPoolResponse {
	data: CreateWorldExperienceRewardDepositResponseDataPool;
}
export function UpdateWorldExperienceRewardPoolResponseFromJSON(json: any): UpdateWorldExperienceRewardPoolResponse {
	return UpdateWorldExperienceRewardPoolResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperienceRewardPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceRewardPoolResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceRewardDepositResponseDataPoolFromJSON(json['data']),
	};
}
export function UpdateWorldExperienceRewardPoolResponseToJSON(value?: UpdateWorldExperienceRewardPoolResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceRewardDepositResponseDataPoolToJSON(value.data),
	};
}
