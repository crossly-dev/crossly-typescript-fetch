import { exists } from '../../runtime.ts';
import { CreateWorldAttendantTestChatResponseDataReply, CreateWorldAttendantTestChatResponseDataReplyFromJSON, CreateWorldAttendantTestChatResponseDataReplyToJSON } from './CreateWorldAttendantTestChatResponseDataReply.ts';
import { CreateWorldAttendantTestChatResponseDataTokens, CreateWorldAttendantTestChatResponseDataTokensFromJSON, CreateWorldAttendantTestChatResponseDataTokensToJSON } from './CreateWorldAttendantTestChatResponseDataTokens.ts';
export interface CreateWorldAttendantTestChatResponseData {
	reply?: CreateWorldAttendantTestChatResponseDataReply | null;
	tokens: CreateWorldAttendantTestChatResponseDataTokens;
	provider: string;
	model: string;
}
export function CreateWorldAttendantTestChatResponseDataFromJSON(json: any): CreateWorldAttendantTestChatResponseData {
	return CreateWorldAttendantTestChatResponseDataFromJSONTyped(json, false);
}
export function CreateWorldAttendantTestChatResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatResponseData {
	if (json == null) return json;
	return {
		'reply': !exists(json, 'reply') ? undefined : CreateWorldAttendantTestChatResponseDataReplyFromJSON(json['reply']),
		'tokens': CreateWorldAttendantTestChatResponseDataTokensFromJSON(json['tokens']),
		'provider': json['provider'],
		'model': json['model'],
	};
}
export function CreateWorldAttendantTestChatResponseDataToJSON(value?: CreateWorldAttendantTestChatResponseData | null): any {
	if (value == null) return value;
	return {
		'reply': CreateWorldAttendantTestChatResponseDataReplyToJSON(value.reply),
		'tokens': CreateWorldAttendantTestChatResponseDataTokensToJSON(value.tokens),
		'provider': value.provider,
		'model': value.model,
	};
}
