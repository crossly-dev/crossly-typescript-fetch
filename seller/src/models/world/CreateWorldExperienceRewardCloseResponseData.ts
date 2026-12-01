import { exists } from '../../runtime.ts';
import { CreateWorldExperienceRewardCloseResponseDataPool, CreateWorldExperienceRewardCloseResponseDataPoolFromJSON, CreateWorldExperienceRewardCloseResponseDataPoolToJSON } from './CreateWorldExperienceRewardCloseResponseDataPool.ts';
export interface CreateWorldExperienceRewardCloseResponseData {
	refundedCents: number;
	returnedToCardCents: number;
	pool?: CreateWorldExperienceRewardCloseResponseDataPool | null;
}
export function CreateWorldExperienceRewardCloseResponseDataFromJSON(json: any): CreateWorldExperienceRewardCloseResponseData {
	return CreateWorldExperienceRewardCloseResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceRewardCloseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardCloseResponseData {
	if (json == null) return json;
	return {
		'refundedCents': json['refundedCents'],
		'returnedToCardCents': json['returnedToCardCents'],
		'pool': !exists(json, 'pool') ? undefined : CreateWorldExperienceRewardCloseResponseDataPoolFromJSON(json['pool']),
	};
}
export function CreateWorldExperienceRewardCloseResponseDataToJSON(value?: CreateWorldExperienceRewardCloseResponseData | null): any {
	if (value == null) return value;
	return {
		'refundedCents': value.refundedCents,
		'returnedToCardCents': value.returnedToCardCents,
		'pool': CreateWorldExperienceRewardCloseResponseDataPoolToJSON(value.pool),
	};
}
