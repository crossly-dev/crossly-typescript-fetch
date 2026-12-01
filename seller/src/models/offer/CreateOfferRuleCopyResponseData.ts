import { exists } from '../../runtime.ts';
export interface CreateOfferRuleCopyResponseData {
	platform: string;
	status: CreateOfferRuleCopyResponseDataStatusEnum;
	ruleSetId?: string | null;
	message?: string | null;
}
export enum CreateOfferRuleCopyResponseDataStatusEnum {
	Created = 'created',
	Unsupported = 'unsupported',
	Exists = 'exists',
	Updated = 'updated',
	Invalid = 'invalid'
}
export function CreateOfferRuleCopyResponseDataFromJSON(json: any): CreateOfferRuleCopyResponseData {
	return CreateOfferRuleCopyResponseDataFromJSONTyped(json, false);
}
export function CreateOfferRuleCopyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleCopyResponseData {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'status': json['status'],
		'ruleSetId': json['ruleSetId'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function CreateOfferRuleCopyResponseDataToJSON(value?: CreateOfferRuleCopyResponseData | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'status': value.status,
		'ruleSetId': value.ruleSetId,
		'message': value.message,
	};
}
