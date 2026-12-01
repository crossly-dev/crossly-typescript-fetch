import { exists } from '../../runtime.ts';
import { CreateWorldExperiencePlaceAssistantRequestHistory, CreateWorldExperiencePlaceAssistantRequestHistoryFromJSON, CreateWorldExperiencePlaceAssistantRequestHistoryToJSON } from './CreateWorldExperiencePlaceAssistantRequestHistory.ts';
export interface CreateWorldExperiencePlaceAssistantRequest {
	mode?: CreateWorldExperiencePlaceAssistantRequestModeEnum;
	question?: string;
	scriptPath?: string;
	scriptSource?: string;
	error?: string;
	selection?: Array<string>;
	history?: Array<CreateWorldExperiencePlaceAssistantRequestHistory>;
	project?: any | null;
	useOwnKey?: boolean;
}
export enum CreateWorldExperiencePlaceAssistantRequestModeEnum {
	Edit = 'edit',
	Explain = 'explain',
	Build = 'build'
}
export function CreateWorldExperiencePlaceAssistantRequestFromJSON(json: any): CreateWorldExperiencePlaceAssistantRequest {
	return CreateWorldExperiencePlaceAssistantRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceAssistantRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantRequest {
	if (json == null) return json;
	return {
		'mode': json['mode'] ?? undefined,
		'question': json['question'] ?? undefined,
		'scriptPath': json['scriptPath'] ?? undefined,
		'scriptSource': json['scriptSource'] ?? undefined,
		'error': json['error'] ?? undefined,
		'selection': json['selection'] ?? undefined,
		'history': !exists(json, 'history') ? undefined : ((json['history'] as Array<any>).map(CreateWorldExperiencePlaceAssistantRequestHistoryFromJSON)),
		'project': json['project'] ?? undefined,
		'useOwnKey': json['useOwnKey'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceAssistantRequestToJSON(value?: CreateWorldExperiencePlaceAssistantRequest | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'question': value.question,
		'scriptPath': value.scriptPath,
		'scriptSource': value.scriptSource,
		'error': value.error,
		'selection': value.selection,
		'history': value.history === undefined ? undefined : ((value.history as Array<any>).map(CreateWorldExperiencePlaceAssistantRequestHistoryToJSON)),
		'project': value.project,
		'useOwnKey': value.useOwnKey,
	};
}
