import { CreateBrandingDropResponseDataDrop, CreateBrandingDropResponseDataDropFromJSON, CreateBrandingDropResponseDataDropToJSON } from './CreateBrandingDropResponseDataDrop.ts';
import { PathMessage, PathMessageFromJSON, PathMessageToJSON } from '../common/PathMessage.ts';
export interface CreateBrandingDropResponseData {
	drop: CreateBrandingDropResponseDataDrop;
	problems: Array<PathMessage>;
}
export function CreateBrandingDropResponseDataFromJSON(json: any): CreateBrandingDropResponseData {
	return CreateBrandingDropResponseDataFromJSONTyped(json, false);
}
export function CreateBrandingDropResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropResponseData {
	if (json == null) return json;
	return {
		'drop': CreateBrandingDropResponseDataDropFromJSON(json['drop']),
		'problems': ((json['problems'] as Array<any>).map(PathMessageFromJSON)),
	};
}
export function CreateBrandingDropResponseDataToJSON(value?: CreateBrandingDropResponseData | null): any {
	if (value == null) return value;
	return {
		'drop': CreateBrandingDropResponseDataDropToJSON(value.drop),
		'problems': ((value.problems as Array<any>).map(PathMessageToJSON)),
	};
}
