import { PathMessage, PathMessageFromJSON, PathMessageToJSON } from '../common/PathMessage.ts';
export interface CreateTcgCreatorGameCheckResponseData {
	ok: boolean;
	issues: Array<PathMessage>;
	cards: number;
}
export function CreateTcgCreatorGameCheckResponseDataFromJSON(json: any): CreateTcgCreatorGameCheckResponseData {
	return CreateTcgCreatorGameCheckResponseDataFromJSONTyped(json, false);
}
export function CreateTcgCreatorGameCheckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGameCheckResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'issues': ((json['issues'] as Array<any>).map(PathMessageFromJSON)),
		'cards': json['cards'],
	};
}
export function CreateTcgCreatorGameCheckResponseDataToJSON(value?: CreateTcgCreatorGameCheckResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'issues': ((value.issues as Array<any>).map(PathMessageToJSON)),
		'cards': value.cards,
	};
}
