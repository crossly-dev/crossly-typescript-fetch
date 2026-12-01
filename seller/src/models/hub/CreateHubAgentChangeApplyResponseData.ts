import { ListHubAgentChangesItem, ListHubAgentChangesItemFromJSON, ListHubAgentChangesItemToJSON } from './ListHubAgentChangesItem.ts';
export interface CreateHubAgentChangeApplyResponseData {
	change: ListHubAgentChangesItem;
	statusCode: number;
}
export function CreateHubAgentChangeApplyResponseDataFromJSON(json: any): CreateHubAgentChangeApplyResponseData {
	return CreateHubAgentChangeApplyResponseDataFromJSONTyped(json, false);
}
export function CreateHubAgentChangeApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateHubAgentChangeApplyResponseData {
	if (json == null) return json;
	return {
		'change': ListHubAgentChangesItemFromJSON(json['change']),
		'statusCode': json['statusCode'],
	};
}
export function CreateHubAgentChangeApplyResponseDataToJSON(value?: CreateHubAgentChangeApplyResponseData | null): any {
	if (value == null) return value;
	return {
		'change': ListHubAgentChangesItemToJSON(value.change),
		'statusCode': value.statusCode,
	};
}
