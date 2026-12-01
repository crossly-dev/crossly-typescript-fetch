import { exists } from '../../runtime.ts';
import { CodeName, CodeNameFromJSON, CodeNameToJSON } from '../common/CodeName.ts';
import { CreatorCardSetResponseDataDraftCosm, CreatorCardSetResponseDataDraftCosmFromJSON, CreatorCardSetResponseDataDraftCosmToJSON } from '../common/CreatorCardSetResponseDataDraftCosm.ts';
import { GetTcgCreatorGameResponseDataCards, GetTcgCreatorGameResponseDataCardsFromJSON, GetTcgCreatorGameResponseDataCardsToJSON } from './GetTcgCreatorGameResponseDataCards.ts';
import { GetTcgCreatorGameResponseDataFrame, GetTcgCreatorGameResponseDataFrameFromJSON, GetTcgCreatorGameResponseDataFrameToJSON } from './GetTcgCreatorGameResponseDataFrame.ts';
export interface GetTcgCreatorGameResponseData {
	id: string;
	name: string;
	version: string;
	set: CodeName;
	description: string;
	minutes: number;
	rating: GetTcgCreatorGameResponseDataRatingEnum;
	frame?: GetTcgCreatorGameResponseDataFrame | null;
	cosm: CreatorCardSetResponseDataDraftCosm;
	thumbUrl?: string | null;
	cards: Array<GetTcgCreatorGameResponseDataCards>;
}
export enum GetTcgCreatorGameResponseDataRatingEnum {
	Everyone = 'everyone',
	Teen = 'teen'
}
export function GetTcgCreatorGameResponseDataFromJSON(json: any): GetTcgCreatorGameResponseData {
	return GetTcgCreatorGameResponseDataFromJSONTyped(json, false);
}
export function GetTcgCreatorGameResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'version': json['version'],
		'set': CodeNameFromJSON(json['set']),
		'description': json['description'],
		'minutes': json['minutes'],
		'rating': json['rating'],
		'frame': !exists(json, 'frame') ? undefined : GetTcgCreatorGameResponseDataFrameFromJSON(json['frame']),
		'cosm': CreatorCardSetResponseDataDraftCosmFromJSON(json['cosm']),
		'thumbUrl': json['thumbUrl'] ?? undefined,
		'cards': ((json['cards'] as Array<any>).map(GetTcgCreatorGameResponseDataCardsFromJSON)),
	};
}
export function GetTcgCreatorGameResponseDataToJSON(value?: GetTcgCreatorGameResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'version': value.version,
		'set': CodeNameToJSON(value.set),
		'description': value.description,
		'minutes': value.minutes,
		'rating': value.rating,
		'frame': GetTcgCreatorGameResponseDataFrameToJSON(value.frame),
		'cosm': CreatorCardSetResponseDataDraftCosmToJSON(value.cosm),
		'thumbUrl': value.thumbUrl,
		'cards': ((value.cards as Array<any>).map(GetTcgCreatorGameResponseDataCardsToJSON)),
	};
}
