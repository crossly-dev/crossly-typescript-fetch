import { exists } from '../../runtime.ts';
import { CreateProfilePublishResponseDataDocument, CreateProfilePublishResponseDataDocumentFromJSON, CreateProfilePublishResponseDataDocumentToJSON } from './CreateProfilePublishResponseDataDocument.ts';
export interface CreateProfilePublishResponseData {
	handle: string;
	document?: CreateProfilePublishResponseDataDocument | null;
	publishedAt?: string | null;
}
export function CreateProfilePublishResponseDataFromJSON(json: any): CreateProfilePublishResponseData {
	return CreateProfilePublishResponseDataFromJSONTyped(json, false);
}
export function CreateProfilePublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfilePublishResponseData {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'document': !exists(json, 'document') ? undefined : CreateProfilePublishResponseDataDocumentFromJSON(json['document']),
		'publishedAt': json['publishedAt'] ?? undefined,
	};
}
export function CreateProfilePublishResponseDataToJSON(value?: CreateProfilePublishResponseData | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'document': CreateProfilePublishResponseDataDocumentToJSON(value.document),
		'publishedAt': value.publishedAt,
	};
}
