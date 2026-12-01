import { ListMagicAutoRunDecisionsItem, ListMagicAutoRunDecisionsItemFromJSON, ListMagicAutoRunDecisionsItemToJSON } from './ListMagicAutoRunDecisionsItem.ts';
export interface CreateMagicAutoRunSwipeResponse {
	decision: ListMagicAutoRunDecisionsItem;
}
export function CreateMagicAutoRunSwipeResponseFromJSON(json: any): CreateMagicAutoRunSwipeResponse {
	return CreateMagicAutoRunSwipeResponseFromJSONTyped(json, false);
}
export function CreateMagicAutoRunSwipeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoRunSwipeResponse {
	if (json == null) return json;
	return {
		'decision': ListMagicAutoRunDecisionsItemFromJSON(json['decision']),
	};
}
export function CreateMagicAutoRunSwipeResponseToJSON(value?: CreateMagicAutoRunSwipeResponse | null): any {
	if (value == null) return value;
	return {
		'decision': ListMagicAutoRunDecisionsItemToJSON(value.decision),
	};
}
