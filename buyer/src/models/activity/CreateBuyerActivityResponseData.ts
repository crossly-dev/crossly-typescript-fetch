import { exists } from '../../runtime.ts';
import { CreateBuyerActivityResponseDataMatch, CreateBuyerActivityResponseDataMatchFromJSON, CreateBuyerActivityResponseDataMatchToJSON } from './CreateBuyerActivityResponseDataMatch.ts';
export interface CreateBuyerActivityResponseData {
	observationId?: string | null;
	match?: CreateBuyerActivityResponseDataMatch | null;
}
export function CreateBuyerActivityResponseDataFromJSON(json: any): CreateBuyerActivityResponseData {
	return CreateBuyerActivityResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerActivityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityResponseData {
	if (json == null) return json;
	return {
		'observationId': json['observationId'] ?? undefined,
		'match': !exists(json, 'match') ? undefined : CreateBuyerActivityResponseDataMatchFromJSON(json['match']),
	};
}
export function CreateBuyerActivityResponseDataToJSON(value?: CreateBuyerActivityResponseData | null): any {
	if (value == null) return value;
	return {
		'observationId': value.observationId,
		'match': CreateBuyerActivityResponseDataMatchToJSON(value.match),
	};
}
