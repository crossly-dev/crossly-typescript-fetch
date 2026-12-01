import { CreateHubAgentChangeApplyResponseData, CreateHubAgentChangeApplyResponseDataFromJSON, CreateHubAgentChangeApplyResponseDataToJSON } from './CreateHubAgentChangeApplyResponseData.ts';
export interface CreateHubAgentChangeApplyResponse {
	data: CreateHubAgentChangeApplyResponseData;
}
export function CreateHubAgentChangeApplyResponseFromJSON(json: any): CreateHubAgentChangeApplyResponse {
	return CreateHubAgentChangeApplyResponseFromJSONTyped(json, false);
}
export function CreateHubAgentChangeApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateHubAgentChangeApplyResponse {
	if (json == null) return json;
	return {
		'data': CreateHubAgentChangeApplyResponseDataFromJSON(json['data']),
	};
}
export function CreateHubAgentChangeApplyResponseToJSON(value?: CreateHubAgentChangeApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateHubAgentChangeApplyResponseDataToJSON(value.data),
	};
}
