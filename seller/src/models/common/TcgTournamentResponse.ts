import { TcgTournamentResponseData, TcgTournamentResponseDataFromJSON, TcgTournamentResponseDataToJSON } from './TcgTournamentResponseData.ts';
export interface TcgTournamentResponse {
	data: TcgTournamentResponseData;
}
export function TcgTournamentResponseFromJSON(json: any): TcgTournamentResponse {
	return TcgTournamentResponseFromJSONTyped(json, false);
}
export function TcgTournamentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgTournamentResponse {
	if (json == null) return json;
	return {
		'data': TcgTournamentResponseDataFromJSON(json['data']),
	};
}
export function TcgTournamentResponseToJSON(value?: TcgTournamentResponse | null): any {
	if (value == null) return value;
	return {
		'data': TcgTournamentResponseDataToJSON(value.data),
	};
}
