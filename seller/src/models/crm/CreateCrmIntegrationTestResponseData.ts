import { exists } from '../../runtime.ts';
import { CreateCrmIntegrationTestResponseDataLog, CreateCrmIntegrationTestResponseDataLogFromJSON, CreateCrmIntegrationTestResponseDataLogToJSON } from './CreateCrmIntegrationTestResponseDataLog.ts';
export interface CreateCrmIntegrationTestResponseData {
	ok: boolean;
	/** One sanitized line: what happened. */
	message: string;
	log?: CreateCrmIntegrationTestResponseDataLog | null;
}
export function CreateCrmIntegrationTestResponseDataFromJSON(json: any): CreateCrmIntegrationTestResponseData {
	return CreateCrmIntegrationTestResponseDataFromJSONTyped(json, false);
}
export function CreateCrmIntegrationTestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationTestResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'message': json['message'],
		'log': !exists(json, 'log') ? undefined : CreateCrmIntegrationTestResponseDataLogFromJSON(json['log']),
	};
}
export function CreateCrmIntegrationTestResponseDataToJSON(value?: CreateCrmIntegrationTestResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'message': value.message,
		'log': CreateCrmIntegrationTestResponseDataLogToJSON(value.log),
	};
}
