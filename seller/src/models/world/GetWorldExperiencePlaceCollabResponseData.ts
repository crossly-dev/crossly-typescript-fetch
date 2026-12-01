import { GetWorldExperiencePlaceCollabResponseDataDoc, GetWorldExperiencePlaceCollabResponseDataDocFromJSON, GetWorldExperiencePlaceCollabResponseDataDocToJSON } from './GetWorldExperiencePlaceCollabResponseDataDoc.ts';
import { GetWorldExperiencePlaceCollabResponseDataYou, GetWorldExperiencePlaceCollabResponseDataYouFromJSON, GetWorldExperiencePlaceCollabResponseDataYouToJSON } from './GetWorldExperiencePlaceCollabResponseDataYou.ts';
export interface GetWorldExperiencePlaceCollabResponseData {
	epoch: number;
	seq: number;
	doc: GetWorldExperiencePlaceCollabResponseDataDoc;
	draftRevision: number;
	you: GetWorldExperiencePlaceCollabResponseDataYou;
}
export function GetWorldExperiencePlaceCollabResponseDataFromJSON(json: any): GetWorldExperiencePlaceCollabResponseData {
	return GetWorldExperiencePlaceCollabResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceCollabResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabResponseData {
	if (json == null) return json;
	return {
		'epoch': json['epoch'],
		'seq': json['seq'],
		'doc': GetWorldExperiencePlaceCollabResponseDataDocFromJSON(json['doc']),
		'draftRevision': json['draftRevision'],
		'you': GetWorldExperiencePlaceCollabResponseDataYouFromJSON(json['you']),
	};
}
export function GetWorldExperiencePlaceCollabResponseDataToJSON(value?: GetWorldExperiencePlaceCollabResponseData | null): any {
	if (value == null) return value;
	return {
		'epoch': value.epoch,
		'seq': value.seq,
		'doc': GetWorldExperiencePlaceCollabResponseDataDocToJSON(value.doc),
		'draftRevision': value.draftRevision,
		'you': GetWorldExperiencePlaceCollabResponseDataYouToJSON(value.you),
	};
}
