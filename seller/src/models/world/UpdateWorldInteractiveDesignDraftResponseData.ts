import { GetWorldInteractiveDesignResponseDataValidation, GetWorldInteractiveDesignResponseDataValidationFromJSON, GetWorldInteractiveDesignResponseDataValidationToJSON } from './GetWorldInteractiveDesignResponseDataValidation.ts';
export interface UpdateWorldInteractiveDesignDraftResponseData {
	validation: GetWorldInteractiveDesignResponseDataValidation;
	savedAt: Date;
}
export function UpdateWorldInteractiveDesignDraftResponseDataFromJSON(json: any): UpdateWorldInteractiveDesignDraftResponseData {
	return UpdateWorldInteractiveDesignDraftResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldInteractiveDesignDraftResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldInteractiveDesignDraftResponseData {
	if (json == null) return json;
	return {
		'validation': GetWorldInteractiveDesignResponseDataValidationFromJSON(json['validation']),
		'savedAt': (new Date(json['savedAt'])),
	};
}
export function UpdateWorldInteractiveDesignDraftResponseDataToJSON(value?: UpdateWorldInteractiveDesignDraftResponseData | null): any {
	if (value == null) return value;
	return {
		'validation': GetWorldInteractiveDesignResponseDataValidationToJSON(value.validation),
		'savedAt': (value.savedAt.toISOString()),
	};
}
