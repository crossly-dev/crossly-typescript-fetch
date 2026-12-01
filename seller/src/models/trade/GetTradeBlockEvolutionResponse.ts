import { GetTradeBlockEvolutionResponseUnlocks, GetTradeBlockEvolutionResponseUnlocksFromJSON, GetTradeBlockEvolutionResponseUnlocksToJSON } from './GetTradeBlockEvolutionResponseUnlocks.ts';
export interface GetTradeBlockEvolutionResponse {
	unlocks: Array<GetTradeBlockEvolutionResponseUnlocks>;
}
export function GetTradeBlockEvolutionResponseFromJSON(json: any): GetTradeBlockEvolutionResponse {
	return GetTradeBlockEvolutionResponseFromJSONTyped(json, false);
}
export function GetTradeBlockEvolutionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTradeBlockEvolutionResponse {
	if (json == null) return json;
	return {
		'unlocks': ((json['unlocks'] as Array<any>).map(GetTradeBlockEvolutionResponseUnlocksFromJSON)),
	};
}
export function GetTradeBlockEvolutionResponseToJSON(value?: GetTradeBlockEvolutionResponse | null): any {
	if (value == null) return value;
	return {
		'unlocks': ((value.unlocks as Array<any>).map(GetTradeBlockEvolutionResponseUnlocksToJSON)),
	};
}
