import { CreateWorldExperienceConfigRollbackRequest, CreateWorldExperienceConfigRollbackRequestFromJSON, CreateWorldExperienceConfigRollbackRequestToJSON } from '../world/CreateWorldExperienceConfigRollbackRequest.ts';
export interface UpdateLookbookDesignResponse {
	data: CreateWorldExperienceConfigRollbackRequest;
}
export function UpdateLookbookDesignResponseFromJSON(json: any): UpdateLookbookDesignResponse {
	return UpdateLookbookDesignResponseFromJSONTyped(json, false);
}
export function UpdateLookbookDesignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLookbookDesignResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceConfigRollbackRequestFromJSON(json['data']),
	};
}
export function UpdateLookbookDesignResponseToJSON(value?: UpdateLookbookDesignResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceConfigRollbackRequestToJSON(value.data),
	};
}
