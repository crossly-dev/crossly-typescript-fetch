export interface TcgTournamentResponseDataPairingsB {
	name?: string | null;
	you: boolean;
}
export function TcgTournamentResponseDataPairingsBFromJSON(json: any): TcgTournamentResponseDataPairingsB {
	return TcgTournamentResponseDataPairingsBFromJSONTyped(json, false);
}
export function TcgTournamentResponseDataPairingsBFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgTournamentResponseDataPairingsB {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'you': json['you'],
	};
}
export function TcgTournamentResponseDataPairingsBToJSON(value?: TcgTournamentResponseDataPairingsB | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'you': value.you,
	};
}
