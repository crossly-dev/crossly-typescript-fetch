import { CreateOfferRuleResponseDataConfig, CreateOfferRuleResponseDataConfigFromJSON, CreateOfferRuleResponseDataConfigToJSON } from './CreateOfferRuleResponseDataConfig.ts';
export interface CreateOfferRuleResponseData {
	id: string;
	platform: string;
	mode: CreateOfferRuleResponseDataModeEnum;
	name: string;
	/** The workflow's own `active` flag. */
	active: boolean;
	config: CreateOfferRuleResponseDataConfig;
	workflowId: string;
	storefrontId?: string | null;
	lastRunAt?: string | null;
	runCount: number;
	createdAt: string;
	updatedAt: string;
}
export enum CreateOfferRuleResponseDataModeEnum {
	Watchers = 'watchers',
	Likers = 'likers'
}
export function CreateOfferRuleResponseDataFromJSON(json: any): CreateOfferRuleResponseData {
	return CreateOfferRuleResponseDataFromJSONTyped(json, false);
}
export function CreateOfferRuleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'mode': json['mode'],
		'name': json['name'],
		'active': json['active'],
		'config': CreateOfferRuleResponseDataConfigFromJSON(json['config']),
		'workflowId': json['workflowId'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'lastRunAt': json['lastRunAt'] ?? undefined,
		'runCount': json['runCount'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function CreateOfferRuleResponseDataToJSON(value?: CreateOfferRuleResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'mode': value.mode,
		'name': value.name,
		'active': value.active,
		'config': CreateOfferRuleResponseDataConfigToJSON(value.config),
		'workflowId': value.workflowId,
		'storefrontId': value.storefrontId,
		'lastRunAt': value.lastRunAt,
		'runCount': value.runCount,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
