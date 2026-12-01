export interface CreateTcgTournamentRequest {
	name: string;
	topCut?: any | null;
	roundMinutes?: number;
	maxPlayers?: number;
	startsAt?: string | null;
}
export function CreateTcgTournamentRequestFromJSON(json: any): CreateTcgTournamentRequest {
	return CreateTcgTournamentRequestFromJSONTyped(json, false);
}
export function CreateTcgTournamentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgTournamentRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'topCut': json['topCut'] ?? undefined,
		'roundMinutes': json['roundMinutes'] ?? undefined,
		'maxPlayers': json['maxPlayers'] ?? undefined,
		'startsAt': json['startsAt'] ?? undefined,
	};
}
export function CreateTcgTournamentRequestToJSON(value?: CreateTcgTournamentRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'topCut': value.topCut,
		'roundMinutes': value.roundMinutes,
		'maxPlayers': value.maxPlayers,
		'startsAt': value.startsAt,
	};
}
