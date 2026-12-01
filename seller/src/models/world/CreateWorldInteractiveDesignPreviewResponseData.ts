import { GetWorldInteractiveDesignResponseDataValidation, GetWorldInteractiveDesignResponseDataValidationFromJSON, GetWorldInteractiveDesignResponseDataValidationToJSON } from './GetWorldInteractiveDesignResponseDataValidation.ts';
export interface CreateWorldInteractiveDesignPreviewResponseData {
	socketPath: string;
	sandbox: string;
	validation: GetWorldInteractiveDesignResponseDataValidation;
	token: string;
	expiresAt: string;
}
export function CreateWorldInteractiveDesignPreviewResponseDataFromJSON(json: any): CreateWorldInteractiveDesignPreviewResponseData {
	return CreateWorldInteractiveDesignPreviewResponseDataFromJSONTyped(json, false);
}
export function CreateWorldInteractiveDesignPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignPreviewResponseData {
	if (json == null) return json;
	return {
		'socketPath': json['socketPath'],
		'sandbox': json['sandbox'],
		'validation': GetWorldInteractiveDesignResponseDataValidationFromJSON(json['validation']),
		'token': json['token'],
		'expiresAt': json['expiresAt'],
	};
}
export function CreateWorldInteractiveDesignPreviewResponseDataToJSON(value?: CreateWorldInteractiveDesignPreviewResponseData | null): any {
	if (value == null) return value;
	return {
		'socketPath': value.socketPath,
		'sandbox': value.sandbox,
		'validation': GetWorldInteractiveDesignResponseDataValidationToJSON(value.validation),
		'token': value.token,
		'expiresAt': value.expiresAt,
	};
}
