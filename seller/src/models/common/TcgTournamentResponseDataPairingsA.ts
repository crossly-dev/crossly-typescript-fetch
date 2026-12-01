export interface TcgTournamentResponseDataPairingsA {
	name?: string | null;
	you: boolean;
}
export function TcgTournamentResponseDataPairingsAFromJSON(json: any): TcgTournamentResponseDataPairingsA {
	return TcgTournamentResponseDataPairingsAFromJSONTyped(json, false);
}
export function TcgTournamentResponseDataPairingsAFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgTournamentResponseDataPairingsA {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'you': json['you'],
	};
}
export function TcgTournamentResponseDataPairingsAToJSON(value?: TcgTournamentResponseDataPairingsA | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'you': value.you,
	};
}
